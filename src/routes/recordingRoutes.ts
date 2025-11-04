import express from 'express';
import { RecordingController } from '../controllers/recordingController';
import { validate } from '../middleware/validate';
import { recordingSchema, recordingUpdateSchema } from '../schemas/recordingSchema';

const router = express.Router();
const recordingController = new RecordingController();

router.post('/', validate(recordingSchema), recordingController.createRecording.bind(recordingController));
router.get('/', recordingController.getAllRecordings.bind(recordingController));
router.get('/patient/:patientId', recordingController.getRecordingsByPatient.bind(recordingController));
router.get('/doctor/:doctorId', recordingController.getRecordingsByDoctor.bind(recordingController));
router.get('/:id', recordingController.getRecording.bind(recordingController));
router.put('/:id', validate(recordingUpdateSchema), recordingController.updateRecording.bind(recordingController));
router.delete('/:id', recordingController.deleteRecording.bind(recordingController));

export default router;
