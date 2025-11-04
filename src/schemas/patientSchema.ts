import { z } from 'zod';

export const patientSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email format'),
    phone: z.string().min(10, 'Phone number must be at least 10 characters'),
    dateOfBirth: z.string().optional(),
    medicalHistory: z.string().optional(),
  }),
});

export const patientUpdateSchema = z.object({
  body: patientSchema.shape.body.partial(),
  params: z.object({
    id: z.string().uuid(),
  }),
});
