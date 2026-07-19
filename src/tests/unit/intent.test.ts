import { describe, it, expect } from 'vitest';
import { detectIntent } from '@/lib/engine/intent';

describe('Intent Detection', () => {
  it('detects greetings', () => {
    expect(detectIntent('hello there')).toBe('GREETING');
    expect(detectIntent('hi')).toBe('GREETING');
  });

  it('detects coding questions', () => {
    expect(detectIntent('how to write a react component')).toBe('CODING');
    expect(detectIntent('can you fix this bug?')).toBe('CODING');
  });

  it('detects summarization tasks', () => {
    expect(detectIntent('please summarize this text')).toBe('SUMMARIZATION');
    expect(detectIntent('give me a tldr')).toBe('SUMMARIZATION');
  });

  it('defaults to QUESTION if there is a question mark', () => {
    expect(detectIntent('what time is it?')).toBe('QUESTION');
  });

  it('defaults to GENERAL if no keywords match', () => {
    expect(detectIntent('I just wanted to chat')).toBe('GENERAL');
  });
});
