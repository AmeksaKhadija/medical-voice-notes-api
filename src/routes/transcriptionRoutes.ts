import express from 'express';
import { TranscriptionController } from '../controllers/transcriptionController';
import { validate } from '../middleware/validate';
import {
  transcriptionSchema,
  transcriptionUpdateSchema,
} from '../schemas/transcriptionSchema';

const router = express.Router();
const transcriptionController = new TranscriptionController();

router.post('/', validate(transcriptionSchema), transcriptionController.createTranscription.bind(transcriptionController));
router.get('/recording/:recordingId', transcriptionController.getTranscriptionByRecording.bind(transcriptionController));
router.get('/:id', transcriptionController.getTranscription.bind(transcriptionController));
router.put('/:id', validate(transcriptionUpdateSchema), transcriptionController.updateTranscription.bind(transcriptionController));
router.delete('/:id', transcriptionController.deleteTranscription.bind(transcriptionController));

export default router;
