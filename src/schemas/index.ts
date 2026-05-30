import { z } from 'zod';

export const feedbackSchema = z.object({
  studentName: z.string().min(2, 'Student name is required'),
  course: z.string().min(2, 'Course is required'),
  rating: z.coerce
    .number()
    .min(1, 'Rating must be at least 1')
    .max(5, 'Rating must be at most 5'),
  comment: z.string().min(10, 'Comment must be at least 10 characters'),
});

export type FeedbackFormData = z.infer<typeof feedbackSchema>;
