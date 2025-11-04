import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Patient } from '../models/patientModel';
import { patientSchema } from '../schemas/patientSchema';
import { ZodError } from 'zod';
import { getDb } from '../db/sqlite';
import logger from '../utils/logger';

export class PatientController {
  async createPatient(req: Request, res: Response) {
    try {
      const validatedData = patientSchema.shape.body.parse(req.body);
      const db = getDb();

      const newPatient: Patient = {
        id: uuidv4(),
        ...validatedData,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await db.create('patients', newPatient);

      return res.status(201).json({
        success: true,
        data: newPatient,
      });
    } catch (error) {
      logger.error('Error creating patient:', error);
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: false,
          errors: error.errors.map((err) => ({
            path: err.path.join('.'),
            message: err.message,
          })),
        });
      }
      return res.status(500).json({
        success: false,
        error: 'Internal server error',
      });
    }
  }

  async getPatient(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const db = getDb();
      const patient = await db.findById('patients', id);

      if (!patient) {
        return res.status(404).json({
          success: false,
          error: 'Patient not found',
        });
      }

      return res.status(200).json({
        success: true,
        data: patient,
      });
    } catch (error) {
      logger.error('Error retrieving patient:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to retrieve patient',
      });
    }
  }

  async updatePatient(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const validatedData = patientSchema.shape.body.partial().parse(req.body);
      const db = getDb();

      const existingPatient = await db.findById('patients', id);
      if (!existingPatient) {
        return res.status(404).json({
          success: false,
          error: 'Patient not found',
        });
      }

      const updatedPatient = await db.update('patients', id, {
        ...validatedData,
        updatedAt: new Date(),
      });

      return res.status(200).json({
        success: true,
        data: updatedPatient,
      });
    } catch (error) {
      logger.error('Error updating patient:', error);
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: false,
          errors: error.errors.map((err) => ({
            path: err.path.join('.'),
            message: err.message,
          })),
        });
      }
      return res.status(500).json({
        success: false,
        error: 'Failed to update patient',
      });
    }
  }

  async deletePatient(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const db = getDb();

      const existingPatient = await db.findById('patients', id);
      if (!existingPatient) {
        return res.status(404).json({
          success: false,
          error: 'Patient not found',
        });
      }

      await db.delete('patients', id);
      return res.status(204).send();
    } catch (error) {
      logger.error('Error deleting patient:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to delete patient',
      });
    }
  }

  async getAllPatients(req: Request, res: Response) {
    try {
      const db = getDb();
      const patients = await db.findAll('patients');
      
      return res.status(200).json({
        success: true,
        data: patients,
      });
    } catch (error) {
      logger.error('Error retrieving patients:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to retrieve patients',
      });
    }
  }
}