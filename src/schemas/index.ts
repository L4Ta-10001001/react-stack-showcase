import { z } from 'zod';

export const addTodoSchema = z.object({
  text: z.string().min(3, 'Todo must be at least 3 characters').max(100, 'Todo too long'),
});

export type AddTodoFormData = z.infer<typeof addTodoSchema>;

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type LoginFormData = z.infer<typeof loginSchema>;
