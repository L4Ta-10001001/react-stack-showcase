import { z } from 'zod';

export const addTodoSchema = z.object({
  text: z.string().min(3, 'Todo must be at least 3 characters').max(100, 'Todo too long'),
});

export type AddTodoFormData = z.infer<typeof addTodoSchema>;
