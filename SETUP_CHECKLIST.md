# ✅ J.A.R.V.I.S. Setup Checklist

Complete this checklist to ensure everything is working correctly.

## Phase 1: Prerequisites ✓

- [ ] Node.js v14+ installed (`node -v` to check)
- [ ] npm installed (`npm -v` to check)
- [ ] Git installed (optional but recommended)
- [ ] Text editor/IDE open (VS Code recommended)

## Phase 2: Get API Keys ✓

### OpenAI GPT-4o
- [ ] Visit https://platform.openai.com/account/api-keys
- [ ] Create account or sign in
- [ ] Click "Create new secret key"
- [ ] Copy the key (starts with `sk-proj-`)
- [ ] Save it somewhere temporarily

### ElevenLabs Text-to-Speech
- [ ] Visit https://elevenlabs.io/
- [ ] Sign up for free account
- [ ] Go to Account Settings → API Key
- [ ] Copy your API key
- [ ] Save it somewhere temporarily

## Phase 3: Backend Setup ✓

### 3.1 Configure Environment
- [ ] Navigate to: `backend/` folder
- [ ] Find: `.env.example` file
- [ ] Create: New file `.env` in same folder
- [ ] Copy all content from `.env.example` to `.env`
- [ ] In `.env`, replace:
  - `OPENAI_API_KEY=sk-proj-XXXXX` with your actual key
  - `ELEVENLABS_API_KEY=sk_XXXXX` with your actual key
- [ ] Save the `.env` file
- [ ] ⚠️ **NEVER** commit `.env` to Git

### 3.2 Install Dependencies
```bash
cd backend
npm install
```
- [ ] Wait for npm to finish (may take 1-2 minutes)
- [ ] No errors should appear (warnings are okay)
- [ ] Verify `node_modules` folder was created

### 3.3 Test Backend Server
```bash
npm start
```
- [ ] You should see: `🤖 J.A.R.V.I.S. Backend running on http://localhost:5000`
- [ ] You should see: `✅ API Health: http://localhost:5000/api/health`
- [ ] Leave this terminal running (don't close it)

### 3.4 Verify Backend in Another Terminal
```bash
curl http://localhost:5000/api/health
```
- [ ] Response should be: `{"status":"ok",...}`
- [ ] If not, backend isn't running

## Phase 4: Frontend Setup ✓

### 4.1 In New Terminal Window
```bash
cd frontend

# Option A: Using Python (most reliable)
python -m http.server 3000

# Option B: Using npx http-server
npx http-server -p 3000

# Option C: Using VS Code Live Server extension
# - Right-click index.html
# - Select "Open with Live Server"
```
- [ ] No errors should appear
- [ ] You should see: `Serving HTTP on http://localhost:3000`
- [ ] Leave this terminal running

## Phase 5: Browser Testing ✓

### 5.1 Open Application
- [ ] Open browser (Chrome, Edge, or Firefox)
- [ ] Navigate to: `http://localhost:3000`
- [ ] Wait for boot animation (2-3 seconds)
- [ ] You should see the J.A.R.V.I.S. interface

### 5.2 Run Diagnostics
- [ ] Visit: `http://localhost:3000/diagnostics.html`
- [ ] Click: "Run All Diagnostics"
- [ ] Check for any red error badges
- [ ] All should be green or warning

### 5.3 Test Chat
- [ ] Type: "Hello JARVIS"
- [ ] Click Send
- [ ] Wait for response
- [ ] You should get a reply from J.A.R.V.I.S.

### 5.4 Test Microphone
- [ ] Click the Microphone button
- [ ] Speak clearly: "Hello"
- [ ] Wait for recognition
- [ ] Text should appear in input box
- [ ] Message should auto-send after 0.5 seconds
- [ ] Response should appear in chat

### 5.5 Test Speaker
- [ ] Make sure Speaker button is active (blue glow)
- [ ] Send another message
- [ ] You should hear J.A.R.V.I.S. speaking (audio may be quiet)
- [ ] Toggle speaker button to disable/enable

### 5.6 Test Multilingual
- [ ] Type in Spanish: "Hola, ¿cómo estás?"
- [ ] Send message
- [ ] Check language badge changes to "ES" (Spanish)
- [ ] Response should be in Spanish
- [ ] Repeat with other languages (French, German, etc.)

### 5.7 Test Clear Conversation
- [ ] Click the "Clear Chat" button in right panel
- [ ] Confirm in chat window
- [ ] Message count should reset to 0
- [ ] Welcome message should reappear

## Phase 6: Advanced Testing ✓

### 6.1 API Testing with Postman (Optional)
- [ ] Install [Postman](https://www.postman.com/downloads/)
- [ ] Create new GET request: `http://localhost:5000/api/health`
- [ ] Send - should get 200 response
- [ ] Create new POST request: `http://localhost:5000/api/chat`
- [ ] Body (JSON): `{"message": "Hello"}`
- [ ] Send - should get reply from J.A.R.V.I.S.

### 6.2 Test Error Handling
- [ ] Send empty message
- [ ] Should show warning toast
- [ ] Send message when backend is offline
- [ ] Should show error toast with retry option
- [ ] Try with invalid API keys (intentional test)
- [ ] Should show appropriate error

### 6.3 Test Mobile Responsiveness
- [ ] Open DevTools (F12)
- [ ] Click Device Toggle (mobile view)
- [ ] Try different screen sizes
- [ ] All buttons should be accessible
- [ ] Text should be readable
- [ ] Layout should adapt

## Phase 7: Performance Check ✓

- [ ] First message takes ~2-5 seconds ✓
- [ ] Subsequent messages take ~2-5 seconds ✓
- [ ] TTS response ~1-3 seconds ✓
- [ ] Microphone activates instantly ✓
- [ ] UI is smooth and responsive ✓

## Phase 8: Production Preparation ✓

### 8.1 Security Review
- [ ] `.env` file contains API keys ✓
- [ ] `.env` is in `.gitignore` ✓
- [ ] No API keys in JavaScript code ✓
- [ ] CORS only allows localhost ✓

### 8.2 Code Review
- [ ] No console errors (F12)
- [ ] No console warnings (critical ones)
- [ ] All buttons function correctly
- [ ] No broken links
- [ ] All animations working

### 8.3 Documentation Review
- [ ] README.md read and understood
- [ ] QUICK_START.md verified
- [ ] API_DOCUMENTATION.md accessible
- [ ] PROJECT_SUMMARY.md reviewed

## Phase 9: Common Issues ✓

### If Backend Won't Start
- [ ] Check `.env` file exists in `backend/` folder
- [ ] Check API keys are valid (not empty)
- [ ] Check port 5000 is not in use: `netstat -an | find "5000"`
- [ ] Delete `backend/node_modules`, run `npm install` again
- [ ] Check Node.js version: `node -v` (should be 14+)

**Solution**: Try these steps in order

### If Frontend Won't Load
- [ ] Check frontend server is running `http://localhost:3000`
- [ ] Check browser console (F12) for errors
- [ ] Clear browser cache and reload (Ctrl+Shift+R)
- [ ] Try different browser
- [ ] Check CORS in backend logs

**Solution**: Run `python -m http.server 3000` in frontend folder

### If No Audio Output
- [ ] Check Speaker button is enabled (blue glow)
- [ ] Check browser volume isn't muted
- [ ] Check system volume isn't muted
- [ ] Check ElevenLabs API key is valid
- [ ] Look for errors in browser console (F12)

**Solution**: Run diagnostics page

### If Microphone Doesn't Work
- [ ] Check browser hasn't denied microphone access
- [ ] Grant permission when browser asks
- [ ] Check System audio devices (Settings → Sound)
- [ ] Verify microphone is working in system settings
- [ ] Try a different browser

**Solution**: Use Chrome or Edge for best compatibility

### If Messages Don't Get Responses
- [ ] Check backend is running
- [ ] Check OpenAI API key is valid
- [ ] Check OpenAI account has API credits
- [ ] Check no error in backend console
- [ ] Visit: `http://localhost:5000/api/health`

**Solution**: Verify backend and API keys

## Phase 10: Final Verification ✓

After completing all above:

- [ ] ✅ Backend running on port 5000
- [ ] ✅ Frontend running on port 3000
- [ ] ✅ Can type and send messages
- [ ] ✅ Can use microphone
- [ ] ✅ Can hear voice responses
- [ ] ✅ Language detection working
- [ ] ✅ No critical errors in console
- [ ] ✅ Diagnostics page shows all systems OK

## ✨ Congratulations! 

Your J.A.R.V.I.S. system is fully operational! 🚀

### What's Next?

1. **Explore Features**
   - Try different languages
   - Test voice input in quiet/noisy environments
   - Ask J.A.R.V.I.S. different types of questions

2. **Customize (Optional)**
   - Edit `frontend/config.js` to change colors/fonts
   - Change system prompt in `backend/server.js`
   - Change voice in ElevenLabs settings

3. **Deploy (Optional)**
   - Deploy backend to Heroku, AWS, or similar
   - Deploy frontend to Netlify, Vercel, or similar
   - Configure custom domain

4. **Share**
   - Show friends and family
   - Get feedback
   - Improve based on feedback

---

## 📞 Need Help?

1. **Check this checklist** - Most issues are covered
2. **Run diagnostics** - `http://localhost:3000/diagnostics.html`
3. **Read QUICK_START.md** - Fast troubleshooting
4. **Read README.md** - Comprehensive guide
5. **Check API_DOCUMENTATION.md** - API reference

---

**Good luck! May the force be with you. 🎬**

*"I am J.A.R.V.I.S. At your service."*
