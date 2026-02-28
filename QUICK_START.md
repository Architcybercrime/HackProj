# 🚀 QUICK START GUIDE

## 5-Minute Setup

### Step 1: Get Your API Keys (2 minutes)

**OpenAI GPT-4o:**
1. Visit: https://platform.openai.com/account/api-keys
2. Click "Create new secret key"
3. Copy the key

**ElevenLabs TTS:**
1. Visit: https://elevenlabs.io/
2. Sign up for free
3. Go to Account Settings → API Key
4. Copy the key

### Step 2: Configure Backend (1 minute)

1. Open `backend/.env.example`
2. Create new file: `backend/.env`
3. Copy content from `.env.example`
4. Replace the placeholders:

```env
PORT=5000
OPENAI_API_KEY=sk-proj-XXXXXXXXXXXXXXXXXXXXX
ELEVENLABS_API_KEY=sk_XXXXXXXXXXXXXXXXXXXXX
FRONTEND_URL=http://localhost:3000
```

### Step 3: Install & Run Backend (1 minute)

**Open PowerShell/Terminal in the project root:**

```powershell
cd backend
npm install
npm start
```

You'll see: `🤖 J.A.R.V.I.S. Backend running on http://localhost:5000`

### Step 4: Start Frontend (1 minute)

**Open ANOTHER PowerShell/Terminal window:**

```powershell
cd frontend

# Option A: Using Python (if installed)
python -m http.server 3000

# Option B: Using Node (if you have http-server)
npx http-server -p 3000

# Option C: Using VS Code Live Server
# - Right-click index.html in VS Code
# - Select "Open with Live Server"
```

### Step 5: Open Browser

Go to: **http://localhost:3000**

## ✅ Verification Checklist

- [ ] Backend running (http://localhost:5000/api/health returns `{"status":"ok"}`)
- [ ] Frontend loads (http://localhost:3000 shows boot screen)
- [ ] No CORS errors in browser console
- [ ] API keys in `.env` are valid
- [ ] Microphone works (browser permission granted)
- [ ] Audio plays (speaker button enabled)

## 🎯 Test It Out

1. **Text Chat**: Type "Hello JARVIS" and click Send
2. **Voice Input**: Click mic button and speak
3. **Language**: Type in Spanish: "Hola, ¿cómo estás?"
4. **Voice Output**: Click speaker button and send a message

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| CORS Error | Backend not running. Do `npm start` in backend folder |
| No audio | Check API key valid, speaker button enabled |
| No microphone | Grant browser permission, use Chrome/Edge/Firefox |
| Backend won't start | Delete `node_modules`, run `npm install` again |
| Port already in use | Change PORT in `.env` or kill process using port 5000 |

## 📞 Need Help?

1. Check the main README.md
2. Verify .env file has API keys
3. Look at browser console (F12) for errors
4. Check backend console output

---

**You're all set! Enjoy J.A.R.V.I.S.! 🤖**
