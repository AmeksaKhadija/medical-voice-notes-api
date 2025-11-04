import { z } from 'zod';

export const recordingSchema = z.object({
  body: z.object({
    doctorId: z.string().uuid(),
    patientId: z.string().uuid(),
    duration: z.number().min(0),
    filePath: z.string().optional(),
    isPersonal: z.boolean().optional().default(false),
    status: z
      .enum(['pending', 'processing', 'completed', 'failed'])
      .optional()
      .default('pending'),
  }),
});

export const recordingUpdateSchema = z.object({
  body: recordingSchema.shape.body.partial(),
  params: z.object({
    id: z.string().uuid(),
  }),
});
