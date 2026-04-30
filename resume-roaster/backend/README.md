# Resume Roaster - Backend API

Express.js + TypeScript backend with Google Gemini AI integration.

## 🏗️ Architecture

```
backend/
├── src/
│   ├── index.ts                  # Express server setup
│   ├── routes/
│   │   └── roast.ts             # API endpoint handler
│   └── services/
│       ├── pdfProcessor.ts      # PDF validation & processing
│       ├── resumeAnalyzer.ts    # Resume analysis orchestration
│       └── gemini.ts            # Gemini AI integration
├── .env                         # Configuration
└── package.json                 # Dependencies
```

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Get Gemini API Key

1. Go to https://aistudio.google.com/app/apikey
2. Click "Create API Key"
3. Copy the key

### 3. Configure Environment

Edit `.env`:
```bash
PORT=3001
GEMINI_API_KEY=your_gemini_api_key_here
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

### 4. Start Server
```bash
npm run dev
```

Server runs on `http://localhost:3001`

## 📡 API Endpoints

### POST `/api/roast`
Analyze a resume and get feedback.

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
    "Fix 1 with specific example",
    "Fix 2 with specific example",
    "Fix 3 with specific example"
  ],
  "reviewTime": 34
}
```

**Error Response:**
```json
{
  "error": "Only PDF files are accepted"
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

## 🔧 Service Layer

### PDFProcessor
Handles file validation and processing:
- Validates file type (PDF only)
- Validates file size (max 10MB)
- Converts to base64

### ResumeAnalyzer
Orchestrates the analysis:
- Calls Gemini API
- Validates results
- Handles errors

### Gemini Service
Integrates with Google Gemini AI:
- Sends PDF + prompt to Gemini
- Parses JSON response
- Calculates review time

## 🛡️ Security

- File type validation (PDF only)
- File size limits (10MB)
- CORS restricted to frontend
- Helmet security headers
- Error message sanitization

## 🔑 Environment Variables

- `PORT` - Server port (default: 3001)
- `GEMINI_API_KEY` - Google Gemini API key (required)
- `FRONTEND_URL` - CORS origin (default: http://localhost:3000)
- `NODE_ENV` - Environment (development/production)

## 📦 Dependencies

- **express** - Web framework
- **@google/generative-ai** - Gemini AI SDK
- **express-fileupload** - File upload handling
- **cors** - CORS middleware
- **helmet** - Security headers
- **morgan** - HTTP logger
- **dotenv** - Environment variables
- **tsx** - TypeScript execution

## 🐛 Troubleshooting

**"Failed to analyze resume"**
- Check Gemini API key is correct
- Verify you have API quota
- Check backend logs for details

**"Only PDF files are accepted"**
- Ensure file is actually a PDF
- Check file extension

**"File size must be under 10MB"**
- Compress the PDF
- Remove images if possible

## 🚢 Deployment

### Railway
```bash
railway up
```

### Render
```bash
render deploy
```

### Environment Variables (Production)
```
GEMINI_API_KEY=your_production_key
FRONTEND_URL=https://your-frontend.vercel.app
NODE_ENV=production
```

## 💰 Cost

- Gemini API: Free tier available
- ~$0.001-0.01 per resume analysis
- Much cheaper than Claude/GPT-4

## 📄 License

MIT
