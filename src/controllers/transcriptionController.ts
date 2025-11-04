import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Transcription } from '../models/transcriptionModel';
import { transcriptionSchema } from '../schemas/transcriptionSchema';
import { ZodError } from 'zod';
import { getDb } from '../db/sqlite';
import logger from '../utils/logger';

export class TranscriptionController {

  async createTranscription(req: Request, res: Response) {
    try {
      const validatedData = transcriptionSchema.shape.body.parse(req.body);
      const db = getDb();

      const newTranscription: Transcription = {
        id: uuidv4(),
        ...validatedData,
        content: validatedData.content || '',
        status: validatedData.status || 'pending',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await db.create('transcriptions', newTranscription);

      return res.status(201).json({
        success: true,
        data: newTranscription,
      });
    } catch (error) {
      logger.error('Error creating transcription:', error);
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

  async getTranscription(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const db = getDb();
      const transcription = await db.findById('transcriptions', id);
      
      if (transcription) {
        return res.status(200).json({
          success: true,
          data: transcription,
        });
      } else {
        return res.status(404).json({
          success: false,
          error: 'Transcription not found',
        });
      }
    } catch (error) {
      logger.error('Error retrieving transcription:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to retrieve transcription',
      });
    }
  }

  async getTranscriptionByRecording(req: Request, res: Response) {
    try {
      const { recordingId } = req.params;
      const db = getDb();
      const transcription = await db.findOne(
        'transcriptions',
        (t: Transcription) => t.recordingId === recordingId
      );
      
      if (transcription) {
        return res.status(200).json({
          success: true,
          data: transcription,
        });
      } else {
        return res.status(404).json({
          success: false,
          error: 'Transcription not found',
        });
      }
    } catch (error) {
      logger.error('Error retrieving transcription by recording:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to retrieve transcription',
      });
    }
  }

  async updateTranscription(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const validatedData = transcriptionSchema.shape.body.partial().parse(req.body);
      const db = getDb();

      const existingTranscription = await db.findById('transcriptions', id);
      if (!existingTranscription) {
        return res.status(404).json({
          success: false,
          error: 'Transcription not found',
        });
      }

      const updatedTranscription = await db.update('transcriptions', id, {
        ...validatedData,
        updatedAt: new Date(),
      });

      return res.status(200).json({
        success: true,
        data: updatedTranscription,
      });
    } catch (error) {
      logger.error('Error updating transcription:', error);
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

  async deleteTranscription(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const db = getDb();

      const existingTranscription = await db.findById('transcriptions', id);
      if (!existingTranscription) {
        return res.status(404).json({
          success: false,
          error: 'Transcription not found',
        });
      }

      await db.delete('transcriptions', id);
      return res.status(204).send();
    } catch (error) {
      logger.error('Error deleting transcription:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to delete transcription',
      });
    }
  }
}
