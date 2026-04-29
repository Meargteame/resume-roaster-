# 🚀 START HERE

Get Resume Roaster running in 3 steps.

## Step 1: Install

```bash
npm run install:all
```

## Step 2: Add Your FULL API Key

⚠️ **IMPORTANT:** The API key in `backend/.env` is incomplete!

1. Go to **https://console.anthropic.com/settings/keys**
2. Click **"Copy"** next to your API key
3. Open `backend/.env`
4. Replace the incomplete key with your **FULL key** (100+ characters)

```bash
# backend/.env
ANTHROPIC_API_KEY=sk-ant-api03-your-full-key-here-should-be-very-long
```

**The key should be 100+ characters long!** If it's shorter, it's incomplete.

## Step 3: Start

```bash
npm run dev
```

You should see:
```
🔑 API Key loaded: Yes
🔑 API Key length: 108
✅ Anthropic API Key found, length: 108
🔥 Resume Roaster API running on http://localhost:3001
```

## Step 4: Test

Open **http://localhost:3000** and upload a resume!

---

## 🐛 Troubleshooting

### "API Key loaded: No"
→ API key not in `backend/.env`. Add it and restart.

### "API Key length: 20"
→ Key is incomplete. Get the full key from Anthropic console.

### "Could not resolve authentication method"
→ API key is incomplete or wrong. Replace with full key.

### Backend not running?
```bash
curl http://localhost:3001/health
```

### Port in use?
```bash
lsof -ti:3001 | xargs kill -9
npm run dev
```

---

**Need help getting your API key?** Read [GET_API_KEY.md](./GET_API_KEY.md)

That's it! 🔥
