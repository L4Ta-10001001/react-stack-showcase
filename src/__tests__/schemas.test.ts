import { loginSchema, contactSchema } from '../schemas';

describe('loginSchema', () => {
  it('passes with valid credentials', () => {
    const result = loginSchema.safeParse({ email: 'user@test.com', password: 'secret123' });
    expect(result.success).toBe(true);
  });

  it('fails with invalid email', () => {
    const result = loginSchema.safeParse({ email: 'not-an-email', password: 'secret123' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Invalid email address');
    }
  });

  it('fails with short password', () => {
    const result = loginSchema.safeParse({ email: 'user@test.com', password: '123' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Password must be at least 6 characters');
    }
  });
});

describe('contactSchema', () => {
  it('passes with valid contact data', () => {
    const result = contactSchema.safeParse({
      name: 'Alice',
      email: 'alice@test.com',
      message: 'Hello, this is a test message.',
    });
    expect(result.success).toBe(true);
  });

  it('fails when name is too short', () => {
    const result = contactSchema.safeParse({
      name: 'A',
      email: 'alice@test.com',
      message: 'Hello, this is a test message.',
    });
    expect(result.success).toBe(false);
  });

  it('fails when message is too short', () => {
    const result = contactSchema.safeParse({
      name: 'Alice',
      email: 'alice@test.com',
      message: 'Short',
    });
    expect(result.success).toBe(false);
  });
});
