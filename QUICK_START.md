# Quick Start Guide - Patient Voice API

## ⚡ Fast Setup (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
The `.env` file is already configured with development defaults:
```env
PORT=3000
API_KEY=dev-api-key-12345
DATABASE_PATH=./database.json
```

### 3. Start the Server
```bash
npm run dev
```

You should see:
```
Database initialized successfully
Server is running on http://localhost:3000
```

### 4. Test the API

#### Test Health Endpoint (No Auth Required)
```bash
curl http://localhost:3000/health
```

Expected response:
```json
{"status":"OK","timestamp":"2025-11-04T..."}
```

#### Create a Patient (Requires Auth)
```bash
curl -X POST http://localhost:3000/api/patients \
  -H "Content-Type: application/json" \
  -H "x-api-key: dev-api-key-12345" \
  -d '{
    "name": "John Doe",
    "email": "john.doe@example.com",
    "phone": "1234567890",
    "dateOfBirth": "1990-01-01"
  }'
```

Expected response:
```json
{
  "success": true,
  "data": {
    "id": "uuid-here",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "phone": "1234567890",
    "dateOfBirth": "1990-01-01",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

#### Get All Patients
```bash
curl -X GET http://localhost:3000/api/patients \
  -H "x-api-key: dev-api-key-12345"
```

---

## 🎯 Common Operations

### Patient Management
```bash
# Create
POST /api/patients + body + auth header

# Get all
GET /api/patients + auth header

# Get one
GET /api/patients/:id + auth header

# Update
PUT /api/patients/:id + body + auth header

# Delete
DELETE /api/patients/:id + auth header
```

### Recording Management
```bash
# Create
POST /api/recordings + body + auth header
# Body: { doctorId, patientId, duration, filePath?, isPersonal? }

# Get by patient
GET /api/recordings/patient/:patientId + auth header

# Get by doctor
GET /api/recordings/doctor/:doctorId + auth header
```

### Transcription Management
```bash
# Create
POST /api/transcriptions + body + auth header
# Body: { recordingId, content?, language?, confidence? }

# Get by recording
GET /api/transcriptions/recording/:recordingId + auth header
```

### Summary Management
```bash
# Create
POST /api/summaries + body + auth header
# Body: { transcriptionId, content, symptoms?, recommendations? }

# Get pending reviews
GET /api/summaries/pending + auth header

# Review a summary
PATCH /api/summaries/:id/review + body + auth header
# Body: { reviewStatus: 'approved'|'rejected', reviewerId }
```

---

## 🔑 Authentication

All API endpoints (except `/health`) require the `x-api-key` header:

```bash
-H "x-api-key: dev-api-key-12345"
```

Change this in `.env` for production!

---

## 📁 Data Storage

Data is stored in `database.json` (created automatically).

Structure:
```json
{
  "patients": [],
  "recordings": [],
  "transcriptions": [],
  "summaries": [],
  "users": []
}
```

---

## 🛠️ Available Scripts

```bash
npm run dev      # Start with hot reload (development)
npm start        # Start production server
npm run build    # Build TypeScript
npm test         # Run tests
npm run lint     # Check code quality
npm run format   # Format code
```

---

## 📊 Monitoring

Logs are written to:
- `combined.log` - All logs
- `error.log` - Errors only
- Console - Development mode

---

## ⚠️ Troubleshooting

### Port Already in Use
```bash
# Change port in .env
PORT=3001
```

### Cannot Find Module Error
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Database Not Persisting
```bash
# Check write permissions
ls -la database.json

# Check DATABASE_PATH in .env
DATABASE_PATH=./database.json
```

### Auth Not Working
```bash
# Verify API key in .env matches your requests
# Default: dev-api-key-12345
```

---

## 🎓 Learning Path

1. ✅ Start server and test `/health`
2. ✅ Create a patient (learn auth)
3. ✅ Create a recording for the patient
4. ✅ Create a transcription for the recording
5. ✅ Create a summary for the transcription
6. ✅ Review the summary
7. ✅ Explore other endpoints

---

## 🚀 Ready for Production?

Before deploying to production:

1. [ ] Change API_KEY in .env
2. [ ] Set NODE_ENV=production
3. [ ] Use proper database (PostgreSQL/MongoDB)
4. [ ] Enable HTTPS
5. [ ] Add rate limiting
6. [ ] Set up monitoring
7. [ ] Configure backups
8. [ ] Add CI/CD pipeline
9. [ ] Security audit
10. [ ] Load testing

---

## 📚 Documentation

- `README.md` - Full documentation
- `CODE_REVIEW_SUMMARY.md` - All fixes and improvements
- `.env.example` - Environment configuration template

---

## 🆘 Need Help?

1. Check the logs in `error.log`
2. Review `CODE_REVIEW_SUMMARY.md`
3. Read `README.md` for detailed docs
4. Check TypeScript compilation: `npm run build`
5. Verify environment: check `.env` file

---

## ✅ Quick Health Check

Run this to verify everything works:

```bash
# 1. Server is running
curl http://localhost:3000/health

# 2. Auth is working (should fail without header)
curl http://localhost:3000/api/patients

# 3. Auth is working (should succeed)
curl -H "x-api-key: dev-api-key-12345" http://localhost:3000/api/patients
```

---

**Happy Coding! 🎉**
