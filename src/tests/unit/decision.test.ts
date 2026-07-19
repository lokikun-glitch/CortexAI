import { describe, it, expect } from 'vitest';
import { makeDecision } from '@/lib/engine/decision';

describe('Decision Engine', () => {
  const mockContext = { messages: [] };

  it('answers simple greetings directly', () => {
    const decision = makeDecision('hello', 'GREETING', mockContext);
    expect(decision.action).toBe('ANSWER_DIRECTLY');
  });

  it('asks for clarification on short questions', () => {
    const decision = makeDecision('why?', 'QUESTION', mockContext);
    expect(decision.action).toBe('ASK_CLARIFICATION');
  });

  it('calls AI for coding tasks', () => {
    const decision = makeDecision('write a react app', 'CODING', mockContext);
    expect(decision.action).toBe('CALL_AI');
  });

  it('calls AI for complex questions', () => {
    const decision = makeDecision('what is the meaning of life?', 'QUESTION', mockContext);
    expect(decision.action).toBe('CALL_AI');
  });
});
