import { feedbackSchema } from '../schemas';

describe('feedbackSchema', () => {
  const validInput = {
    studentName: 'Alice',
    course: 'React',
    rating: 5,
    comment: 'Great content and practical examples.',
  };

  it('passes with valid input', () => {
    expect(feedbackSchema.safeParse(validInput).success).toBe(true);
  });

  it('fails with empty student name', () => {
    const result = feedbackSchema.safeParse({ ...validInput, studentName: '' });
    expect(result.success).toBe(false);
  });

  it('fails with rating out of range', () => {
    const result = feedbackSchema.safeParse({ ...validInput, rating: 6 });
    expect(result.success).toBe(false);
  });

  it('fails with short comment', () => {
    const result = feedbackSchema.safeParse({ ...validInput, comment: 'Too short' });
    expect(result.success).toBe(false);
  });
});
