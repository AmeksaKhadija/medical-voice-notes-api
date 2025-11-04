import express from 'express';
import { PatientController } from '../controllers/patientController';
import { validate } from '../middleware/validate';
import { patientSchema, patientUpdateSchema } from '../schemas/patientSchema';

const router = express.Router();
const patientController = new PatientController();

router.post('/', validate(patientSchema), patientController.createPatient.bind(patientController));
router.get('/', patientController.getAllPatients.bind(patientController));
router.get('/:id', patientController.getPatient.bind(patientController));
router.put('/:id', validate(patientUpdateSchema), patientController.updatePatient.bind(patientController));
router.delete('/:id', patientController.deletePatient.bind(patientController));

export default router;
