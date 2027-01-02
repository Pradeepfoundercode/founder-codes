import { z } from 'zod';

export const feedbackSchema = z.object({
  rating: z
    .number()
    .int()
    .min(1, 'Please select a star rating')
    .max(5, 'Rating must be between 1 and 5'),
  name: z.string().trim().min(2, 'Please enter your name'),
  email: z.string().trim().email('Please enter a valid email address'),
  review: z.string().trim().min(5, 'Review must be at least 5 characters'),
});
