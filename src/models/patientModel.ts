import { z } from 'zod';

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth?: string;
  createdAt: Date;
  updatedAt: Date;
}

export const patientSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email format'),
  phone: z.string().min(10, 'Phone number is required'),
  dateOfBirth: z.string().optional(),
});

export type PatientInput = z.infer<typeof patientSchema>;
