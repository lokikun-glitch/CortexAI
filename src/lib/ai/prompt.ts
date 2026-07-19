import { Intent, Message } from '../types';

const SYSTEM_PERSONA = `You are CortexAI. You are a smart, context-aware AI capable of understanding user intent, making logical decisions, and providing safe, relevant, and actionable responses. You are modular, efficient, and concise.`;

export function buildPrompt(intent: Intent, userMessage: string, history: Message[]): Message[] {
  const messages: Message[] = [
    {
      id: 'system',
      role: 'system',
      content: SYSTEM_PERSONA,
      createdAt: new Date(),
    }
  ];

  // Add a specific instruction based on intent if needed
  if (intent === 'CODING') {
    messages[0].content += `\nThe user is asking a coding question. Provide clean, well-documented code snippets using best practices. Keep explanations concise.`;
  } else if (intent === 'SUMMARIZATION') {
    messages[0].content += `\nThe user wants a summary. Provide a concise TL;DR using bullet points where applicable.`;
  } else if (intent === 'BRAINSTORMING') {
    messages[0].content += `\nThe user wants to brainstorm. Provide creative, out-of-the-box ideas and structure them logically.`;
  }

  // Append history
  const recentHistory = history.slice(-10); // Last 10 messages for context
  messages.push(...recentHistory);

  // Append current user message
  messages.push({
    id: `msg-${Date.now()}`,
    role: 'user',
    content: userMessage,
    createdAt: new Date(),
  });

  return messages;
}
