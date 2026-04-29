# Resume Roaster - Backend API

Express.js + TypeScript backend for Resume Roaster.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Setup

Create `.env` file:
```bash
cp .env.example .env
```

Add your Anthropic API key:
```
PORT=3001
ANTHROPIC_API_KEY=sk-ant-api03-your-key-here
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

### 3. Run Development Server
```bash
npm run dev
```

Server runs on `http://localhost:3001`

## 📡 API Endpoints

### POST `/api/roast`
Upload and analyze a resume.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: `file` (PDF, max 10MB)

**Response:**
```json
{
  "score": 31,
  "verdict": "AGGRESSIVELY VAGUE",
  "severity": "Needs work",
  "roast": "This resume reads like...",
  "fixes": [
    "Fix 1...",
    "Fix 2...",
    "Fix 3..."
  ],
  "reviewTime": 34
}
```

### GET `/health`
Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-01-30T12:00:00.000Z"
}
```

## 🏗️ Project Structure

```
backend/
├── src/
│   ├── index.ts              # Express app setup
│   ├── routes/
│   │   └── roast.ts          # Roast endpoint
│   └── services/
│       └── anthropic.ts      # Claude AI integration
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Run production build
- `npm run lint` - Lint code

## 🛡️ Security Features

- Helmet.js for security headers
- CORS configured for frontend origin
- File size limits (10MB)
- File type validation (PDF only)
- Error handling middleware

## 📦 Dependencies

- **express** - Web framework
- **@anthropic-ai/sdk** - Claude AI integration
- **express-fileupload** - File upload handling
- **cors** - CORS middleware
- **helmet** - Security headers
- **morgan** - HTTP request logger
- **dotenv** - Environment variables
- **tsx** - TypeScript execution
