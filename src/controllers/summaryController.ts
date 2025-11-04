import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Summary } from '../models/summaryModel';
import { summarySchema } from '../schemas/summarySchema';
import { ZodError } from 'zod';
import { getDb } from '../db/sqlite';
import logger from '../utils/logger';

export class SummaryController {

  async createSummary(req: Request, res: Response) {
    try {
      const validatedData = summarySchema.shape.body.parse(req.body);
      const db = getDb();

      const newSummary: Summary = {
        id: uuidv4(),
        ...validatedData,
        symptoms: validatedData.symptoms || [],
        recommendations: validatedData.recommendations || [],
        reviewStatus: validatedData.reviewStatus || 'pending',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await db.create('summaries', newSummary);

      return res.status(201).json({
        success: true,
        data: newSummary,
      });
    } catch (error) {
      logger.error('Error creating summary:', error);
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

  async getSummary(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const db = getDb();
      const summary = await db.findById('summaries', id);
      
      if (summary) {
        return res.status(200).json({
          success: true,
          data: summary,
        });
      } else {
        return res.status(404).json({
          success: false,
          error: 'Summary not found',
        });
      }
    } catch (error) {
      logger.error('Error retrieving summary:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to retrieve summary',
      });
    }
  }

  async getSummaryByTranscription(req: Request, res: Response) {
    try {
      const { transcriptionId } = req.params;
      const db = getDb();
      const summary = await db.findOne(
        'summaries',
        (s: Summary) => s.transcriptionId === transcriptionId
      );
      
      if (summary) {
        return res.status(200).json({
          success: true,
          data: summary,
        });
      } else {
        return res.status(404).json({
          success: false,
          error: 'Summary not found',
        });
      }
    } catch (error) {
      logger.error('Error retrieving summary by transcription:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to retrieve summary',
      });
    }
  }

  async updateSummary(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const validatedData = summarySchema.shape.body.partial().parse(req.body);
      const db = getDb();

      const existingSummary = await db.findById('summaries', id);
      if (!existingSummary) {
        return res.status(404).json({
          success: false,
          error: 'Summary not found',
        });
      }

      const updatedSummary = await db.update('summaries', id, {
        ...validatedData,
        updatedAt: new Date(),
      });

      return res.status(200).json({
        success: true,
        data: updatedSummary,
      });
    } catch (error) {
      logger.error('Error updating summary:', error);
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

  async reviewSummary(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { reviewStatus, reviewerId } = req.body;
      const db = getDb();

      const existingSummary = await db.findById('summaries', id);
      if (!existingSummary) {
        return res.status(404).json({
          success: false,
          error: 'Summary not found',
        });
      }

      const updatedSummary = await db.update('summaries', id, {
        reviewStatus,
        reviewerId,
        updatedAt: new Date(),
      });

      return res.status(200).json({
        success: true,
        data: updatedSummary,
      });
    } catch (error) {
      logger.error('Error reviewing summary:', error);
      return res.status(500).json({
        success: false,
        error: 'Invalid review data',
      });
    }
  }

  async getPendingReviews(req: Request, res: Response) {
    try {
      const db = getDb();
      const pendingSummaries = await db.findAll(
        'summaries',
        (s: Summary) => s.reviewStatus === 'pending'
      );
      
      return res.status(200).json({
        success: true,
        data: pendingSummaries,
      });
    } catch (error) {
      logger.error('Error retrieving pending summaries:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to retrieve pending summaries',
      });
    }
  }

  async deleteSummary(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const db = getDb();

      const existingSummary = await db.findById('summaries', id);
      if (!existingSummary) {
        return res.status(404).json({
          success: false,
          error: 'Summary not found',
        });
      }

      await db.delete('summaries', id);
      return res.status(204).send();
    } catch (error) {
      logger.error('Error deleting summary:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to delete summary',
      });
    }
  }
}
