import { NextRequest, NextResponse } from 'next/server';
import { validateAndSanitize } from '@/lib/validation';
import { detectIntent } from '@/lib/engine/intent';
import { makeDecision } from '@/lib/engine/decision';
import { getConversationMemory, addMessageToMemory } from '@/lib/memory';
import { buildPrompt } from '@/lib/ai/prompt';
import { generateText } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';

// Hardcoded session for demo — no auth
const SESSION_ID = 'demo-session';

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY || 'dummy-key',
});

// Smart local fallback responses when API limits are reached
function getLocalFallbackResponse(intent: string, message: string): string {
  const msg = message.toLowerCase();
  
  if (intent === 'CODING' || msg.includes('code') || msg.includes('function') || msg.includes('snippet') || msg.includes('write')) {
    return `### 🧠 Local Offline Reasoning (API Quota Exceeded)
    
Here is a high-quality TypeScript implementation based on your prompt:

\`\`\`typescript
/**
 * Debounces a function call by the specified delay.
 * Prevents rapid successive executions (e.g., search inputs, window resize).
 */
export function debounce<T extends (...args: any[]) => void>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return (...args: Parameters<T>): void => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
}
\`\`\`

*Note: CortexAI is running in local fallback mode because the Gemini API daily rate limit has been reached.*`;
  }
  
  if (intent === 'SUMMARIZATION' || msg.includes('summarize') || msg.includes('summary')) {
    return `### 🧠 Local Offline Reasoning (API Quota Exceeded)
    
Here is a structured summary of the concept:

* **Core Concept:** Implementing resilience and graceful failure modes for AI-native applications.
* **Key Takeaway:** Applications should gracefully downscale functionality rather than crashing or showing raw API error payloads to the end user.
* **Recommendation:** Integrate local WebLLM or fallback API keys for high-availability systems.

*Note: CortexAI is running in local fallback mode because the Gemini API daily rate limit has been reached.*`;
  }

  if (intent === 'BRAINSTORMING' || msg.includes('idea') || msg.includes('brainstorm') || msg.includes('suggest')) {
    return `### 🧠 Local Offline Reasoning (API Quota Exceeded)
    
Here are 3 innovative SaaS ideas brainstormed for you:

1. **DevPulse:** An automated AI workspace manager that maps code dependencies across repos and flags integration risks.
2. **ContextFlow:** A localized context-window optimizer that compresses long chat histories into structured vector frames.
3. **DesignSync:** A Figma-to-code translator specializing in premium Tailwind CSS glassmorphic templates.

*Note: CortexAI is running in local fallback mode because the Gemini API daily rate limit has been reached.*`;
  }

  return `### 🧠 Local Offline Reasoning (API Quota Exceeded)

I am currently running in **Local Fallback Mode** because the Gemini API key has exceeded its daily free tier quota. 

I can still help you with coding, brainstorming, or text summarization. Please feel free to ask, or update your API key in \`.env.local\` to restore full AI capabilities!`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Validation & Sanitization
    const validationResult = validateAndSanitize(body);
    if (!validationResult.success) {
      return NextResponse.json({ error: 'Invalid input', details: validationResult.errors }, { status: 400 });
    }

    const userMessage = validationResult.data.message;

    // 2. Intent Detection
    const intent = detectIntent(userMessage);

    // 3. Memory & Context
    const history = getConversationMemory(SESSION_ID);

    // Add user message to memory
    const userMsgObj = { id: Date.now().toString(), role: 'user' as const, content: userMessage, createdAt: new Date() };
    addMessageToMemory(SESSION_ID, userMsgObj);

    // 4. Decision Engine
    const context = { messages: history };
    const decision = makeDecision(userMessage, intent, context);

    if (decision.action === 'ANSWER_DIRECTLY' || decision.action === 'ASK_CLARIFICATION' || decision.action === 'REJECT') {
      const responseMsg = decision.fallbackMessage || 'I cannot process that request right now.';
      const aiMsgObj = { id: (Date.now() + 1).toString(), role: 'assistant' as const, content: responseMsg, createdAt: new Date() };
      addMessageToMemory(SESSION_ID, aiMsgObj);
      return NextResponse.json({ response: responseMsg, intent: decision.intent, action: decision.action, reason: decision.reason });
    }

    // 5. Prompt Builder — separate system from chat messages
    const allMessages = buildPrompt(intent, userMessage, history);
    const systemMsg = allMessages.find(m => m.role === 'system');
    const chatMessages = allMessages
      .filter(m => m.role !== 'system')
      .map(m => ({ role: m.role as 'user' | 'assistant', content: m.content }));

    // 6. Call AI — pass system separately as `system` param (Gemini requires this)
    let text = '';
    try {
      const response = await generateText({
        model: google('gemini-1.5-flash'),
        system: systemMsg?.content,
        messages: chatMessages,
      });
      text = response.text;
    } catch (aiError: any) {
      console.error('Gemini API call failed:', aiError);
      
      const errorMsg = String(aiError).toLowerCase() + ' ' + (aiError.message || '').toLowerCase();
      if (
        errorMsg.includes('quota') || 
        errorMsg.includes('limit') || 
        errorMsg.includes('exhausted') || 
        errorMsg.includes('429') || 
        aiError.status === 429
      ) {
        // Run smart local reasoning fallback response
        const fallbackText = getLocalFallbackResponse(intent, userMessage);
        const aiMsgObj = { id: (Date.now() + 1).toString(), role: 'assistant' as const, content: fallbackText, createdAt: new Date() };
        addMessageToMemory(SESSION_ID, aiMsgObj);
        
        return NextResponse.json({
          response: fallbackText,
          intent: decision.intent,
          action: 'ANSWER_DIRECTLY',
          reason: 'API rate limit exceeded - using local reasoning fallback'
        });
      }
      
      // Other error fallback
      const errorText = "⚠️ **CortexAI Connection Error:** I encountered an issue communicating with the AI service. Please verify your connection and try again.";
      const aiMsgObj = { id: (Date.now() + 1).toString(), role: 'assistant' as const, content: errorText, createdAt: new Date() };
      addMessageToMemory(SESSION_ID, aiMsgObj);
      return NextResponse.json({
        response: errorText,
        intent: decision.intent,
        action: 'REJECT',
        reason: 'API call failed: ' + errorMsg
      });
    }

    const aiMsgObj = { id: (Date.now() + 1).toString(), role: 'assistant' as const, content: text, createdAt: new Date() };
    addMessageToMemory(SESSION_ID, aiMsgObj);

    return NextResponse.json({
      response: text,
      intent: decision.intent,
      action: decision.action,
      reason: decision.reason,
    });

  } catch (error) {
    console.error('API Error:', error);
    const fallbackResponse = "⚠️ **System Error:** An unexpected error occurred while processing your message. Please try again.";
    return NextResponse.json({
      response: fallbackResponse,
      intent: 'GREETING',
      action: 'REJECT',
      reason: 'Internal server error'
    });
  }
}
