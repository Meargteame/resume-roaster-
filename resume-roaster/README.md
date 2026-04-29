# 🔥 Resume Roaster

AI-powered resume feedback that actually hurts (but helps).

## 📁 Clean Monorepo Structure

```
resume-roaster/
├── frontend/              # Next.js 14 App
├── backend/               # Express API
├── package.json           # Root scripts
└── README.md             # You are here
```

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Add API Key

Edit `backend/.env`:
```bash
ANTHROPIC_API_KEY=sk-ant-api03-your-full-key-here
```

Get your key from: https://console.anthropic.com/settings/keys

### 3. Start Both Servers
```bash
npm run dev
```

Opens:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001

## 📦 Commands

```bash
npm run dev              # Start both servers
npm run dev:frontend     # Frontend only
npm run dev:backend      # Backend only
npm run install:all      # Install all dependencies
```

## 🐛 Troubleshooting

### Backend not connecting?
```bash
# Check if backend is running
curl http://localhost:3001/health

# Should return: {"status":"ok"}
```

### Port already in use?
```bash
lsof -ti:3001 | xargs kill -9
npm run dev
```

### API key error?
- Get full key from https://console.anthropic.com/
- Paste in `backend/.env`
- Restart backend

## 📚 Documentation

- **frontend/** - Next.js app with landing page
- **backend/** - Express API with Claude AI integration

## 🎯 Features

✅ Landing page with file upload  
✅ Claude AI resume analysis  
✅ Real-time results display  
✅ Score, roast, and 3 fixes  

## 🚢 Deployment

**Frontend (Vercel):**
```bash
cd frontend && vercel deploy
```

**Backend (Railway):**
```bash
cd backend && railway up
```

## 💰 Cost

- Claude API: ~$0.01-0.03 per roast
- Hosting: Free tiers available

## 📄 License

MIT
