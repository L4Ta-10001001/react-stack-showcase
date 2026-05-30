import { addTodoSchema } from '../schemas';

describe('addTodoSchema', () => {
  it('passes with valid text', () => {
    const result = addTodoSchema.safeParse({ text: 'Buy groceries' });
    expect(result.success).toBe(true);
  });

  it('fails when text is too short', () => {
    const result = addTodoSchema.safeParse({ text: 'AB' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toMatch(/3 characters/);
    }
  });

  it('fails when text is too long', () => {
    const result = addTodoSchema.safeParse({ text: 'A'.repeat(101) });
    expect(result.success).toBe(false);
  });

  it('fails when text is empty', () => {
    const result = addTodoSchema.safeParse({ text: '' });
    expect(result.success).toBe(false);
  });
});
