import { z } from 'zod';

export const checkoutSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;
