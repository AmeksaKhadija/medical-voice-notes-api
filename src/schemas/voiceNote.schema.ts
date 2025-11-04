import { z } from "zod";

export const voiceNoteSchema = z.object({
  id: z.string().uuid().optional(),
  patientId: z.string().uuid(),
  note: z.string().min(1, "Voice note cannot be empty"),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export type VoiceNote = z.infer<typeof voiceNoteSchema>;