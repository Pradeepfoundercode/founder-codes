import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  email: z.string().trim().email('Please enter a valid email address'),
  phone: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => !val || val === '+91' || /^\+91\s?\d{10}$/.test(val),
      {
        message: 'Please enter a valid 10-digit phone number',
      },
    ),
  company: z.string().trim().optional(),
  service: z.string().optional(),
  message: z.string().trim().min(10, 'Message must be at least 10 characters'),
});
