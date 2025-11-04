import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Recording } from '../models/recordingModel';
import { recordingSchema } from '../schemas/recordingSchema';
import { ZodError } from 'zod';
import { getDb } from '../db/sqlite';
import logger from '../utils/logger';

export class RecordingController {
  async createRecording(req: Request, res: Response) {
    try {
      const validatedData = recordingSchema.shape.body.parse(req.body);
      const db = getDb();

      const newRecording: Recording = {
        id: uuidv4(),
        ...validatedData,
        status: validatedData.status || 'pending',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await db.create('recordings', newRecording);

      return res.status(201).json({
        success: true,
        data: newRecording,
      });
    } catch (error) {
      logger.error('Error creating recording:', error);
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

  async getRecording(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const db = getDb();
      const recording = await db.findById('recordings', id);
      
      if (recording) {
        return res.status(200).json({
          success: true,
          data: recording,
        });
      } else {
        return res.status(404).json({
          success: false,
          error: 'Recording not found',
        });
      }
    } catch (error) {
      logger.error('Error retrieving recording:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to retrieve recording',
      });
    }
  }

  async getRecordingsByPatient(req: Request, res: Response) {
    try {
      const { patientId } = req.params;
      const db = getDb();
      const recordings = await db.findAll('recordings', (r: Recording) => r.patientId === patientId);
      
      return res.status(200).json({
        success: true,
        data: recordings,
      });
    } catch (error) {
      logger.error('Error retrieving recordings by patient:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to retrieve recordings',
      });
    }
  }

  async getRecordingsByDoctor(req: Request, res: Response) {
    try {
      const { doctorId } = req.params;
      const db = getDb();
      const recordings = await db.findAll('recordings', (r: Recording) => r.doctorId === doctorId);
      
      return res.status(200).json({
        success: true,
        data: recordings,
      });
    } catch (error) {
      logger.error('Error retrieving recordings by doctor:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to retrieve recordings',
      });
    }
  }

  async updateRecording(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const validatedData = recordingSchema.shape.body.partial().parse(req.body);
      const db = getDb();

      const existingRecording = await db.findById('recordings', id);
      if (!existingRecording) {
        return res.status(404).json({
          success: false,
          error: 'Recording not found',
        });
      }

      const updatedRecording = await db.update('recordings', id, {
        ...validatedData,
        updatedAt: new Date(),
      });

      return res.status(200).json({
        success: true,
        data: updatedRecording,
      });
    } catch (error) {
      logger.error('Error updating recording:', error);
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
        error: 'Invalid update data',
      });
    }
  }

  async deleteRecording(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const db = getDb();

      const existingRecording = await db.findById('recordings', id);
      if (!existingRecording) {
        return res.status(404).json({
          success: false,
          error: 'Recording not found',
        });
      }

      await db.delete('recordings', id);
      return res.status(204).send();
    } catch (error) {
      logger.error('Error deleting recording:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to delete recording',
      });
    }
  }

  async getAllRecordings(req: Request, res: Response) {
    try {
      const db = getDb();
      const recordings = await db.findAll('recordings');
      
      return res.status(200).json({
        success: true,
        data: recordings,
      });
    } catch (error) {
      logger.error('Error retrieving recordings:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to retrieve recordings',
      });
    }
  }
}
