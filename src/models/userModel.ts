import { z } from 'zod';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'doctor' | 'reviewer' | 'admin';
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Schema de validation avec Zod
export const userSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['doctor', 'reviewer', 'admin']),
  isActive: z.boolean().optional(),
});

export type UserInput = z.infer<typeof userSchema>;
