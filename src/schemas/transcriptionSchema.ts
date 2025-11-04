import { z } from 'zod';

export const transcriptionSchema = z.object({
  body: z.object({
    recordingId: z.string().uuid(),
    content: z.string(),
    language: z.string().optional(),
    confidence: z.number().min(0).max(1).optional(),
    status: z
      .enum(['pending', 'completed', 'failed'])
      .optional()
      .default('pending'),
  }),
});

export const transcriptionUpdateSchema = z.object({
  body: transcriptionSchema.shape.body.partial(),
  params: z.object({
    id: z.string().uuid(),
  }),
});
