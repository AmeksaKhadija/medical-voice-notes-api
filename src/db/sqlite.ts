import * as fs from 'fs';
import logger from '../utils/logger';

// Simple JSON-based database for development
interface Database {
  patients: any[];
  recordings: any[];
  transcriptions: any[];
  summaries: any[];
  users: any[];
}

let db: Database = {
  patients: [],
  recordings: [],
  transcriptions: [],
  summaries: [],
  users: []
};

const dbPath = process.env.DATABASE_PATH || './database.json';

export const initDatabase = async () => {
  try {
    // Load existing data if file exists
    if (fs.existsSync(dbPath)) {
      const data = fs.readFileSync(dbPath, 'utf8');
      db = JSON.parse(data);
    } else {
      // Create initial database file
      saveDatabase();
    }
    
    logger.info('Database initialized successfully');
    return db;
  } catch (error) {
    logger.error('Database initialization failed:', error);
    throw error;
  }
};

const saveDatabase = () => {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
  } catch (error) {
    logger.error('Failed to save database:', error);
  }
};

// Generic database operations
export const getDb = () => {
  return {
    // Generic operations for any collection
    create: async (collection: keyof Database, data: any) => {
      (db[collection] as any[]).push(data);
      saveDatabase();
      return data;
    },

    findById: async (collection: keyof Database, id: string) => {
      return (db[collection] as any[]).find((item: any) => item.id === id);
    },

    findOne: async (collection: keyof Database, filter: (item: any) => boolean) => {
      return (db[collection] as any[]).find(filter);
    },

    findAll: async (collection: keyof Database, filter?: (item: any) => boolean) => {
      const items = db[collection] as any[];
      if (filter) {
        return items.filter(filter);
      }
      return items.sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();
        return dateB - dateA;
      });
    },

    update: async (collection: keyof Database, id: string, data: any) => {
      const index = (db[collection] as any[]).findIndex((item: any) => item.id === id);
      if (index !== -1) {
        (db[collection] as any[])[index] = { ...(db[collection] as any[])[index], ...data };
        saveDatabase();
        return (db[collection] as any[])[index];
      }
      return null;
    },

    delete: async (collection: keyof Database, id: string) => {
      const index = (db[collection] as any[]).findIndex((item: any) => item.id === id);
      if (index !== -1) {
        (db[collection] as any[]).splice(index, 1);
        saveDatabase();
        return true;
      }
      return false;
    }
  };
};