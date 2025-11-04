import { z } from 'zod';

export interface Summary {
  id: string;
  transcriptionId: string;
  content: string;
  symptoms: string[]; // extracted symptom keywords
  recommendations: string[]; // simple recommendations
  reviewStatus: 'pending' | 'approved' | 'rejected';
  reviewerId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export const summaryCreateSchema = z.object({
  transcriptionId: z.string().uuid(),
  content: z.string().min(1),
  symptoms: z.array(z.string()).optional().default([]),
  recommendations: z.array(z.string()).optional().default([]),
  reviewStatus: z
    .enum(['pending', 'approved', 'rejected'])
    .optional()
    .default('pending'),
  reviewerId: z.string().uuid().optional(),
});

export const summaryUpdateSchema = summaryCreateSchema.partial();

export type SummaryCreateInput = z.infer<typeof summaryCreateSchema>;
export type SummaryUpdateInput = z.infer<typeof summaryUpdateSchema>;
