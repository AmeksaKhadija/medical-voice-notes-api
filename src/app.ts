import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import patientRoutes from './routes/patientRoutes';
import recordingRoutes from './routes/recordingRoutes';
import transcriptionRoutes from './routes/transcriptionRoutes';
import summaryRoutes from './routes/summaryRoutes';
import errorHandler from './middleware/errorHandler';
import auth from './middleware/auth';
import { initDatabase } from './db/sqlite';

const app = express();

// Initialize database
initDatabase().catch(console.error);

app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Apply authentication to all API routes
app.use('/api/patients', auth, patientRoutes);
app.use('/api/recordings', auth, recordingRoutes);
app.use('/api/transcriptions', auth, transcriptionRoutes);
app.use('/api/summaries', auth, summaryRoutes);

app.use(errorHandler);

export default app;
