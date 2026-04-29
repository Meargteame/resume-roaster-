# 🔑 How to Get Your Anthropic API Key

## The Issue

Your API key in `backend/.env` is **incomplete**. It shows:
```
ANTHROPIC_API_KEY=sk-ant-api03-txp_jAal
```

But a full API key is **much longer** (100+ characters).

## Get Your Full API Key

### Step 1: Go to Anthropic Console

Open: **https://console.anthropic.com/settings/keys**

### Step 2: Copy Your Key

You'll see your API keys listed. Click **"Copy"** next to your key.

The full key looks like:
```
sk-ant-api03-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

### Step 3: Paste in .env

Open `resume-roaster/backend/.env` and replace the incomplete key:

```bash
PORT=3001
ANTHROPIC_API_KEY=sk-ant-api03-paste-your-full-key-here
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

### Step 4: Restart Backend

```bash
# Kill backend
lsof -ti:3001 | xargs kill -9

# Start backend
cd resume-roaster
npm run dev:backend
```

You should see:
```
🔑 API Key loaded: Yes
🔑 API Key length: 108
✅ Anthropic API Key found, length: 108
🔥 Resume Roaster API running on http://localhost:3001
```

## Don't Have a Key Yet?

### Create a New Key

1. Go to https://console.anthropic.com/settings/keys
2. Click **"Create Key"**
3. Give it a name (e.g., "Resume Roaster")
4. Click **"Create Key"**
5. **Copy it immediately** (you won't see it again!)
6. Paste in `backend/.env`

## Verify It Works

```bash
# Test backend
curl http://localhost:3001/health

# Should return: {"status":"ok"}
```

Then upload a resume at http://localhost:3000

## Still Not Working?

### Check API Key Length

```bash
cd resume-roaster/backend
cat .env | grep ANTHROPIC_API_KEY | wc -c
```

Should be **100+ characters**. If it's less than 50, it's incomplete.

### Check You Have Credits

Go to https://console.anthropic.com/settings/billing

Make sure you have API credits available.

---

**That's it!** The main issue is the incomplete API key. Get the full key and it will work! 🔥
