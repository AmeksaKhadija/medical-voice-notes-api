import express from 'express';
import { SummaryController } from '../controllers/summaryController';
import { validate } from '../middleware/validate';
import { summarySchema, summaryUpdateSchema } from '../schemas/summarySchema';

const router = express.Router();
const summaryController = new SummaryController();

router.post('/', validate(summarySchema), summaryController.createSummary.bind(summaryController));
router.get('/pending', summaryController.getPendingReviews.bind(summaryController));
router.get('/transcription/:transcriptionId', summaryController.getSummaryByTranscription.bind(summaryController));
router.get('/:id', summaryController.getSummary.bind(summaryController));
router.put('/:id', validate(summaryUpdateSchema), summaryController.updateSummary.bind(summaryController));
router.patch('/:id/review', summaryController.reviewSummary.bind(summaryController));
router.delete('/:id', summaryController.deleteSummary.bind(summaryController));

export default router;
