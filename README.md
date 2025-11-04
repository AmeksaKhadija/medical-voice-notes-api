# Patient Voice API

## Overview
The Patient Voice API is a comprehensive RESTful API designed to manage patients and their medical voice recordings. It provides a complete workflow for healthcare professionals to manage patient records, voice recordings, transcriptions, and medical summaries.

## Features
**Core Features**
- Complete CRUD operations for patients, recordings, transcriptions, and summaries
- User management with role-based access (doctor, reviewer, admin)
- API key authentication for secure access
- Comprehensive request validation with Zod schemas
- Centralized error handling and logging

**Security**
- Password hashing with bcrypt
- API key authentication middleware
- Environment variable configuration

## Technologies
- Node.js + TypeScript
- Express.js
- Zod validation
- bcrypt, helmet, cors
- Winston logging

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Configure environment:
```bash
cp .env.example .env
# Edit .env with your values
```

3. Start server:
```bash
npm run dev
```

4. Test:
```bash
curl http://localhost:3000/health
```

## API Endpoints

All endpoints require `x-api-key` header (except `/health`)

### Patients
- `POST /api/patients` - Create patient
- `GET /api/patients` - List all patients
- `GET /api/patients/:id` - Get patient
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Delete patient

### Recordings
- `POST /api/recordings` - Create recording
- `GET /api/recordings` - List all recordings
- `GET /api/recordings/:id` - Get recording
- `GET /api/recordings/patient/:patientId` - Get by patient
- `GET /api/recordings/doctor/:doctorId` - Get by doctor
- `PUT /api/recordings/:id` - Update recording
- `DELETE /api/recordings/:id` - Delete recording

### Transcriptions
- `POST /api/transcriptions` - Create transcription
- `GET /api/transcriptions/:id` - Get transcription
- `GET /api/transcriptions/recording/:recordingId` - Get by recording
- `PUT /api/transcriptions/:id` - Update transcription
- `DELETE /api/transcriptions/:id` - Delete transcription

### Summaries
- `POST /api/summaries` - Create summary
- `GET /api/summaries/:id` - Get summary
- `GET /api/summaries/pending` - Get pending reviews
- `GET /api/summaries/transcription/:transcriptionId` - Get by transcription
- `PUT /api/summaries/:id` - Update summary
- `PATCH /api/summaries/:id/review` - Review summary
- `DELETE /api/summaries/:id` - Delete summary

## Development

```bash
npm run dev      # Development with hot reload
npm run build    # Build TypeScript
npm test         # Run tests
npm run lint     # Lint code
npm run format   # Format code
```# medical-voice-notes-api
