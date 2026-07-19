import { describe, it, expect } from 'vitest';
import { validateAndSanitize, containsMaliciousPayload, sanitizeInput } from '@/lib/validation';

describe('Validation Layer', () => {
  it('validates a normal message successfully', () => {
    const result = validateAndSanitize({ message: 'Hello AI' });
    expect(result.success).toBe(true);
    expect(result.data?.message).toBe('Hello AI');
  });

  it('fails on empty message', () => {
    const result = validateAndSanitize({ message: '   ' });
    expect(result.success).toBe(false);
  });

  it('strips HTML tags', () => {
    const input = '<script>alert(1)</script>Hello';
    expect(sanitizeInput(input)).toBe('alert(1)Hello');
  });

  it('detects SQL injection patterns', () => {
    expect(containsMaliciousPayload('SELECT * FROM users')).toBe(true);
    expect(containsMaliciousPayload('DROP TABLE data')).toBe(true);
    expect(containsMaliciousPayload('normal text')).toBe(false);
  });

  it('rejects malicious payloads via validateAndSanitize', () => {
    const result = validateAndSanitize({ message: 'SELECT * FROM secrets' });
    expect(result.success).toBe(false);
    expect(result.errors?.[0].message).toBe('Malicious payload detected');
  });
});
