import { z } from 'zod';

export const UserInputSchema = z.object({
  message: z.string().trim().min(1, 'Message cannot be empty').max(1000, 'Message is too long'),
  // Add more fields if needed, e.g., sessionId, etc.
});

export type UserInput = z.infer<typeof UserInputSchema>;

const sqlInjectionPatterns = [/select.*from/i, /insert.*into/i, /drop.*table/i, /update.*set/i, /delete.*from/i, /--/];
const htmlPatterns = /<[^>]*>?/gm; // Simple HTML tag matcher

export function sanitizeInput(input: string): string {
  // Strip basic HTML tags to prevent XSS
  return input.replace(htmlPatterns, '');
}

export function containsMaliciousPayload(input: string): boolean {
  return sqlInjectionPatterns.some((pattern) => pattern.test(input));
}

type ValidationResult = 
  | { success: true; errors: null; data: UserInput }
  | { success: false; errors: any; data: null };

export function validateAndSanitize(input: unknown): ValidationResult {
  const result = UserInputSchema.safeParse(input);
  if (!result.success) {
    return { success: false, errors: result.error.issues, data: null };
  }

  if (containsMaliciousPayload(result.data.message)) {
    return { success: false, errors: [{ message: 'Malicious payload detected' }], data: null };
  }

  const sanitizedMessage = sanitizeInput(result.data.message);
  return { success: true, errors: null, data: { ...result.data, message: sanitizedMessage } };
}
