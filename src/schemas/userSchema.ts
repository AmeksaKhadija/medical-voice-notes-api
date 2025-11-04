import { z } from 'zod';

export const userSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email format'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    role: z.enum(['doctor', 'reviewer', 'admin']),
    isActive: z.boolean().optional().default(true),
  }),
});

export const userUpdateSchema = z.object({
  body: userSchema.shape.body.partial(),
  params: z.object({
    id: z.string().uuid(),
  }),
});
