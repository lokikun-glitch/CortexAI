import { Decision, Intent, ConversationContext } from '../types';

export function makeDecision(message: string, intent: Intent, context: ConversationContext): Decision {
  // If the message is just a simple greeting, answer directly without AI to save cost and latency.
  if (intent === 'GREETING') {
    return {
      action: 'ANSWER_DIRECTLY',
      reason: 'Simple greeting detected, no need for AI.',
      intent,
      fallbackMessage: 'Hello! How can I help you today?',
    };
  }

  // Example heuristic: If it's a very short question that might need clarification
  if (intent === 'QUESTION' && message.length < 10) {
     return {
        action: 'ASK_CLARIFICATION',
        reason: 'Question is too short, might need more context.',
        intent,
        fallbackMessage: 'Could you please elaborate on your question?',
     };
  }

  // For complex intents like CODING, SUMMARIZATION, BRAINSTORMING, or general questions, call the AI.
  return {
    action: 'CALL_AI',
    reason: 'Complex request requires LLM reasoning.',
    intent,
  };
}
