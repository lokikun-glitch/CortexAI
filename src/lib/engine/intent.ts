import { Intent } from '../types';

/**
 * A lightweight intent detector using regex/keywords.
 * For a more robust system, this could be an LLM call or a smaller NLP model.
 */
export function detectIntent(message: string): Intent {
  const lowerMessage = message.toLowerCase();

  const greetings = ['hello', 'hi', 'hey', 'greetings', 'sup'];
  if (greetings.some((g) => lowerMessage === g || lowerMessage.startsWith(g + ' '))) {
    return 'GREETING';
  }

  if (lowerMessage.includes('summarize') || lowerMessage.includes('tldr')) {
    return 'SUMMARIZATION';
  }

  if (lowerMessage.includes('brainstorm') || lowerMessage.includes('ideas for')) {
    return 'BRAINSTORMING';
  }

  if (
    lowerMessage.includes('code') ||
    lowerMessage.includes('function') ||
    lowerMessage.includes('bug') ||
    lowerMessage.includes('react') ||
    lowerMessage.includes('typescript') ||
    lowerMessage.includes('javascript')
  ) {
    return 'CODING';
  }

  if (lowerMessage.includes('translate')) {
    return 'TRANSLATION';
  }

  if (lowerMessage.includes('?')) {
    return 'QUESTION';
  }

  const tasks = ['create', 'make', 'generate', 'write', 'do'];
  if (tasks.some((t) => lowerMessage.startsWith(t))) {
    return 'TASK';
  }

  return 'GENERAL';
}
