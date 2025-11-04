import { z } from 'zod';

export interface Recording {
  id: string;
  doctorId: string;
  patientId: string;
  duration: number; // seconds
  filePath?: string; // optional metadata (no file handling in this test)
  isPersonal: boolean;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: Date;
  updatedAt: Date;
}

export const recordingCreateSchema = z.object({
  doctorId: z.string().uuid(),
  patientId: z.string().uuid(),
  duration: z.number().min(0),
  filePath: z.string().optional(),
  isPersonal: z.boolean().optional().default(false),
});

export const recordingUpdateSchema = recordingCreateSchema.partial().extend({
  status: z.enum(['pending', 'processing', 'completed', 'failed']).optional(),
});

export type RecordingCreateInput = z.infer<typeof recordingCreateSchema>;
export type RecordingUpdateInput = z.infer<typeof recordingUpdateSchema>;
