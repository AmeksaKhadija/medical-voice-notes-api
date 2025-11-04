import { z } from 'zod';

export const summarySchema = z.object({
  body: z.object({
    transcriptionId: z.string().uuid(),
    content: z.string().min(1),
    symptoms: z.array(z.string()).optional().default([]),
    recommendations: z.array(z.string()).optional().default([]),
    reviewStatus: z
      .enum(['pending', 'approved', 'rejected'])
      .optional()
      .default('pending'),
    reviewerId: z.string().uuid().optional(),
  }),
});

export const summaryUpdateSchema = z.object({
  body: summarySchema.shape.body.partial(),
  params: z.object({
    id: z.string().uuid(),
  }),
});
