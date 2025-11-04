# Patient Voice API

## Overview
The Patient Voice API is a RESTful API designed to manage patients and their voice-note metadata. It allows healthcare professionals to record and manage voice notes associated with patient consultations, ensuring efficient data handling and retrieval.

## Features
- Create, read, update, and delete patient records.
- Manage voice notes linked to patients.
- Simple and clean API structure.
- Validation of request data using schemas.
- Error handling middleware for robust application behavior.

## Technologies Used
- Node.js
- TypeScript
- Express
- SQLite for data persistence
- Zod for data validation
- ESLint and Prettier for code quality and formatting

## Project Structure
```
patient-voice-api
├── src
│   ├── app.ts
│   ├── server.ts
│   ├── controllers
│   │   ├── patientController.ts
│   │   └── voiceNoteController.ts
│   ├── models
│   │   ├── patientModel.ts
│   │   └── voiceNoteModel.ts
│   ├── routes
│   │   ├── patientRoutes.ts
│   │   └── voiceNoteRoutes.ts
│   ├── middleware
│   │   ├── auth.ts
│   │   ├── validate.ts
│   │   └── errorHandler.ts
│   ├── schemas
│   │   ├── patient.schema.ts
│   │   └── voiceNote.schema.ts
│   ├── services
│   │   └── persistence.ts
│   ├── db
│   │   └── sqlite.ts
│   ├── utils
│   │   └── logger.ts
│   └── types
│       └── index.ts
├── tests
│   ├── patient.test.ts
│   └── voiceNote.test.ts
├── package.json
├── tsconfig.json
├── .eslintrc.json
├── .prettierrc
└── README.md
```

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   cd patient-voice-api
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Run the application:
   ```
   npm start
   ```

4. Run tests:
   ```
   npm test
   ```

## Usage
- The API endpoints can be accessed via the base URL `http://localhost:3000`.
- Use tools like Postman or curl to interact with the API.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.