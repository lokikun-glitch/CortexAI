import { Message } from '../types';

/**
 * A simple in-memory store for conversations.
 * In a production app, this would use Redis, a database, or at least be session-based.
 */
const conversationStore = new Map<string, Message[]>();

export function getConversationMemory(sessionId: string): Message[] {
  if (!conversationStore.has(sessionId)) {
    conversationStore.set(sessionId, []);
  }
  return conversationStore.get(sessionId)!;
}

export function addMessageToMemory(sessionId: string, message: Message): void {
  const memory = getConversationMemory(sessionId);
  memory.push(message);
  
  // Maintain context window limit (e.g., last 20 messages)
  if (memory.length > 20) {
    memory.shift();
  }
}

export function clearMemory(sessionId: string): void {
  conversationStore.delete(sessionId);
}
