import { checkoutSchema } from '../schemas';

describe('checkoutSchema', () => {
  const valid = {
    name: 'Alice Smith',
    email: 'alice@example.com',
    address: '123 Main Street',
    city: 'Springfield',
  };

  it('passes with valid data', () => {
    expect(checkoutSchema.safeParse(valid).success).toBe(true);
  });

  it('fails with short name', () => {
    const result = checkoutSchema.safeParse({ ...valid, name: 'A' });
    expect(result.success).toBe(false);
  });

  it('fails with invalid email', () => {
    const result = checkoutSchema.safeParse({ ...valid, email: 'not-email' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Invalid email address');
    }
  });

  it('fails with short address', () => {
    const result = checkoutSchema.safeParse({ ...valid, address: 'Hwy' });
    expect(result.success).toBe(false);
  });
});
