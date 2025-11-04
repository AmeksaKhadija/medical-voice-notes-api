import { z } from 'zod';

export interface Transcription {
  id: string;
  recordingId: string;
  content: string;
  language?: string;
  confidence?: number; // 0..1
  status: 'pending' | 'completed' | 'failed';
  createdAt: Date;
  updatedAt: Date;
}

export const transcriptionCreateSchema = z.object({
  recordingId: z.string().uuid(),
  content: z.string().optional().default(''),
  language: z.string().optional(),
  confidence: z.number().min(0).max(1).optional(),
});

export const transcriptionUpdateSchema = transcriptionCreateSchema
  .partial()
  .extend({
    status: z.enum(['pending', 'completed', 'failed']).optional(),
  });

export type TranscriptionCreateInput = z.infer<
  typeof transcriptionCreateSchema
>;
export type TranscriptionUpdateInput = z.infer<
  typeof transcriptionUpdateSchema
>;
