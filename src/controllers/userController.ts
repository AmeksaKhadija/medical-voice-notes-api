import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcrypt';
import { User } from '../models/userModel';
import { userSchema } from '../schemas/userSchema';
import { ZodError } from 'zod';
import { getDb } from '../db/sqlite';
import logger from '../utils/logger';

export class UserController {

  async createUser(req: Request, res: Response) {
    try {
      const validatedData = userSchema.shape.body.parse(req.body);
      const db = getDb();
      const hashedPassword = await bcrypt.hash(validatedData.password, 10);

      const newUser: User = {
        id: uuidv4(),
        ...validatedData,
        password: hashedPassword,
        isActive: validatedData.isActive !== undefined ? validatedData.isActive : true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await db.create('users', newUser);
      const { password, ...userWithoutPassword } = newUser;

      return res.status(201).json({
        success: true,
        data: userWithoutPassword,
      });
    } catch (error) {
      logger.error('Error creating user:', error);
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
        error: 'Failed to create user',
      });
    }
  }

  async getUser(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const db = getDb();
      const user = await db.findById('users', id);

      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'User not found',
        });
      }

      const { password, ...userWithoutPassword } = user;
      return res.status(200).json({
        success: true,
        data: userWithoutPassword,
      });
    } catch (error) {
      logger.error('Error retrieving user:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to retrieve user',
      });
    }
  }

  async updateUser(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const validatedData = userSchema.shape.body.partial().parse(req.body);
      const db = getDb();

      const existingUser = await db.findById('users', id);
      if (!existingUser) {
        return res.status(404).json({
          success: false,
          error: 'User not found',
        });
      }

      if (validatedData.password) {
        validatedData.password = await bcrypt.hash(validatedData.password, 10);
      }

      const updatedUser = await db.update('users', id, {
        ...validatedData,
        updatedAt: new Date(),
      });

      const { password, ...userWithoutPassword } = updatedUser;

      return res.status(200).json({
        success: true,
        data: userWithoutPassword,
      });
    } catch (error) {
      logger.error('Error updating user:', error);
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
        error: 'Failed to update user',
      });
    }
  }

  async deleteUser(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const db = getDb();

      const existingUser = await db.findById('users', id);
      if (!existingUser) {
        return res.status(404).json({
          success: false,
          error: 'User not found',
        });
      }

      await db.delete('users', id);
      return res.status(204).send();
    } catch (error) {
      logger.error('Error deleting user:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to delete user',
      });
    }
  }

  async getAllUsers(req: Request, res: Response) {
    try {
      const db = getDb();
      const users = await db.findAll('users');
      const usersWithoutPasswords = users.map((user: User) => {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
      });

      return res.status(200).json({
        success: true,
        data: usersWithoutPasswords,
      });
    } catch (error) {
      logger.error('Error retrieving users:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to retrieve users',
      });
    }
  }
}
