export type Intent =
  | 'GREETING'
  | 'QUESTION'
  | 'TASK'
  | 'SUMMARIZATION'
  | 'BRAINSTORMING'
  | 'CODING'
  | 'TRANSLATION'
  | 'GENERAL'
  | 'UNKNOWN';

export type Role = 'user' | 'assistant' | 'system';

export interface Message {
  id: string;
  role: Role;
  content: string;
  createdAt: Date;
}

export interface ConversationContext {
  messages: Message[];
  preferences?: Record<string, any>;
  recentTasks?: string[];
}

export type ActionType = 
  | 'ANSWER_DIRECTLY'
  | 'USE_CACHE'
  | 'CALL_AI'
  | 'ASK_CLARIFICATION'
  | 'REJECT';

export interface Decision {
  action: ActionType;
  reason: string;
  intent: Intent;
  fallbackMessage?: string;
}
