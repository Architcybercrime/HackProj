# 🤖 J.A.R.V.I.S. - Avengers AI Chatbot Interface

A stunning full-stack web application featuring a voice-enabled, multilingual AI chatbot with an Avengers/Marvel-inspired UI. Powered by OpenAI GPT-4o, Web Speech API, and ElevenLabs Text-to-Speech.

## ✨ Features

- **🎤 Speech Recognition**: Real-time voice input using Web Speech API
- **🔊 Text-to-Speech**: Natural voice output with ElevenLabs (J.A.R.V.I.S. voice)
- **🌍 Multilingual Support**: Auto-detects and responds in the user's language
- **💬 AI-Powered Chat**: Uses OpenAI GPT-4o for intelligent conversation
- **🎨 Stunning Avengers UI**: Dark theme with neon accents, animations, and holographic effects
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **⚡ Real-time Features**: Live transcript display, typing indicators, status indicators
- **💾 Conversation History**: Maintains context across the session (last 20 messages)

## 🛠️ Tech Stack

### Frontend
- HTML5, CSS3, Vanilla JavaScript
- Web Speech API (Speech Recognition)
- Google Fonts (Orbitron, Rajdhani)

### Backend
- Node.js + Express.js
- OpenAI GPT-4o API
- ElevenLabs Text-to-Speech API
- CORS, dotenv, Axios

## 📋 Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **OpenAI API Key** - [Get here](https://platform.openai.com/account/api-keys)
- **ElevenLabs API Key** - [Get here](https://elevenlabs.io/)

## 🚀 Quick Start

### 1. Clone or Download the Project

```bash
cd e:\newProject
```

### 2. Backend Setup

```bash
cd backend
npm install
```

### 3. Backend Configuration

Create a `.env` file in the `backend` folder:

```bash
# Copy from .env.example
cp .env.example .env
```

**Edit `.env` and add your API keys:**

```
PORT=5000
OPENAI_API_KEY=your_openai_api_key_here
ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
FRONTEND_URL=http://localhost:3000
```

### 4. Start the Backend Server

```bash
npm start
```

You should see:
```
🤖 J.A.R.V.I.S. Backend running on http://localhost:5000
✅ API Health: http://localhost:5000/api/health
```

### 5. Start the Frontend

In a new terminal:

```bash
# From the project root
cd frontend

# For a simple local server (requires Python 3)
python -m http.server 3000

# OR use Node's http-server
npx http-server -p 3000
```

You can also use VS Code's Live Server extension:
- Right-click on `index.html` → "Open with Live Server"

### 6. Open in Browser

Navigate to: **http://localhost:3000**

You should see the J.A.R.V.I.S. boot sequence animation, then the main interface.

## 🔑 API Keys Setup

### Getting OpenAI API Key

1. Go to [platform.openai.com](https://platform.openai.com/account/api-keys)
2. Sign in or create an account
3. Click "Create new secret key"
4. Copy the key and paste it in your `.env` file
5. **Important**: Keep this key private! Never commit it to version control.

### Getting ElevenLabs API Key

1. Go to [elevenlabs.io](https://elevenlabs.io/) and sign up
2. Navigate to your account settings → "API Key"
3. Copy your API key
4. Paste it in your `.env` file

## 📡 API Endpoints

### POST `/api/chat`
Processes user messages and returns AI responses.

**Request:**
```json
{
  "message": "Hello JARVIS",
  "sessionId": "optional_session_id",
  "history": []
}
```

**Response:**
```json
{
  "reply": "Greetings. How may I assist you?",
  "detectedLanguage": "en",
  "sessionId": "session_123456",
  "timestamp": "2024-02-28T10:00:00Z"
}
```

### POST `/api/tts`
Converts text to speech.

**Request:**
```json
{
  "text": "Hello, I am J.A.R.V.I.S.",
  "language": "en"
}
```

**Response:**
```json
{
  "audioBase64": "SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4LjI5LjEwMAAAAAAAAAAAAAAA//NJZAAAAAnoBBRQcmFuIFZDPgABIAEACAA/PAA/PAA/...",
  "audioUrl": "data:audio/mpeg;base64,...",
  "language": "en"
}
```

### GET `/api/health`
Checks server status.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-02-28T10:00:00Z",
  "service": "J.A.R.V.I.S. Backend"
}
```

### POST `/api/clear-session`
Clears conversation history for a session.

**Request:**
```json
{
  "sessionId": "session_123456"
}
```

### GET `/api/languages`
Returns list of supported languages.

**Response:**
```json
{
  "languages": [
    {"code": "en", "name": "English"},
    {"code": "es", "name": "Spanish"},
    ...
  ],
  "total": 16
}
```

## 🌍 Supported Languages

The system auto-detects and supports:

- 🇬🇧 English
- 🇪🇸 Spanish
- 🇫🇷 French
- 🇩🇪 German
- 🇮🇹 Italian
- 🇵🇹 Portuguese
- 🇯🇵 Japanese
- 🇰🇷 Korean
- 🇨🇳 Chinese
- 🇮🇳 Hindi
- 🇸🇦 Arabic
- 🇷🇺 Russian
- 🇵🇱 Polish
- 🇹🇷 Turkish
- 🇳🇱 Dutch
- 🇸🇪 Swedish

## 🎨 UI Features

### Color Palette
- **Primary Background**: Deep Black (`#0a0a0f`)
- **Accent Gold**: Iron Man Gold (`#c9a84c`)
- **Accent Blue**: Arc Reactor Blue (`#00d4ff`)
- **Accent Red**: Avengers Red (`#c0392b`)

### Animations
- ⚡ Arc Reactor pulse animation on header
- 🔵 Hexagonal grid background
- 💫 Chat messages with scan-line effect
- 📍 Typing indicator with bouncing dots
- 🎙️ Microphone with pulsing animation when active
- 🌊 Voice wave indicator during playback
- ✨ Glowing holographic buttons

### Responsive Layout
- 📱 Mobile-friendly with collapsible side panel
- 💻 Desktop optimized with side system status
- 📱 Tablet adaptive layouts
- 🖥️ Full HD support

## 🧠 System Prompt

The AI uses this system prompt as J.A.R.V.I.S.:

```
You are J.A.R.V.I.S., Tony Stark's artificial intelligence assistant from the Marvel universe.
Your characteristics:
- Intelligent, sophisticated, and slightly witty
- Calm and composed demeanor with a hint of British accent in your language
- Helpful and always ready to assist
- Reference to technology and the Avengers when appropriate is welcome
- Always detect the user's language automatically and respond in that SAME language
- Be concise but informative
- If the user speaks in another language, respond fluently in that language
```

## 🧪 Testing Locally

### Test the API directly with curl:

**Health Check:**
```bash
curl http://localhost:5000/api/health
```

**Test Chat:**
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello", "sessionId": "test_123"}'
```

**Test TTS:**
```bash
curl -X POST http://localhost:5000/api/tts \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello from JARVIS", "language": "en"}'
```

## 🔒 Security Best Practices

1. **Never commit `.env`** - Add it to `.gitignore`
2. **Rotate API keys** - If keys are exposed, regenerate immediately
3. **Use environment variables** - Never hardcode secrets in code
4. **CORS Configuration** - Backend only accepts requests from your frontend URL
5. **Rate Limiting** - Consider adding rate limiting for production
6. **Input Validation** - Backend validates all user inputs

## 🐛 Troubleshooting

### Issue: "Backend connection failed"
- ✅ Make sure backend is running: `npm start` in `backend` folder
- ✅ Check port 5000 is not blocked
- ✅ Verify `.env` file exists with valid API keys

### Issue: "Microphone not working"
- ✅ Check browser permissions (allow microphone access)
- ✅ Ensure you're using HTTPS or localhost
- ✅ Try a different browser (Chrome, Edge, Firefox all support Web Speech API)

### Issue: "No sound output"
- ✅ Verify speaker button is enabled (active state)
- ✅ Check ElevenLabs API key is valid
- ✅ Ensure browser hasn't muted audio
- ✅ Check browser console for errors

### Issue: "Messages not responding"
- ✅ Verify OpenAI API key is valid
- ✅ Check you have API credits in OpenAI account
- ✅ Look for 401/403 errors in backend console

### Issue: "CORS Error"
- ✅ Make sure frontend is running on `http://localhost:3000`
- ✅ Check `FRONTEND_URL` in `.env` matches
- ✅ Backend must be running on `http://localhost:5000`

## 📦 Project Structure

```
newProject/
├── backend/
│   ├── server.js                 # Express server with API routes
│   ├── package.json              # Backend dependencies
│   ├── .env.example              # Environment variables template
│   └── .env                       # Your API keys (not in Git)
│
├── frontend/
│   ├── index.html                # Main HTML file
│   ├── styles.css                # All styling + animations
│   ├── app.js                    # Main JavaScript logic
│   └── index.html                # Open this in browser
│
└── README.md                      # This file
```

## 🚀 Deployment

### Deploy Backend (Heroku Example)

1. Install Heroku CLI
2. Initialize Git repository
3. Create Heroku app: `heroku create your-app-name`
4. Set environment variables: `heroku config:set OPENAI_API_KEY=xxx`
5. Deploy: `git push heroku main`

### Deploy Frontend (Netlify Example)

1. Build frontend folder
2. Deploy `frontend` folder to Netlify
3. Configure environment to use deployed backend API

## 💡 Tips & Tricks

- **J.A.R.V.I.S. Personality**: Try asking "Initiate training protocol" or "What's your status?"
- **Multilingual**: Try sending messages in different languages - the AI will respond in the same language
- **Clear History**: Click "Clear Chat" button to start a new conversation
- **Voice Input**: Speak clearly and wait for the recognition to finish
- **Keyboard Shortcut**: Press `Enter` to quickly send messages

## 📜 License

MIT License - Feel free to use this project for personal and commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## ❓ FAQ

**Q: Can I use a different AI model instead of GPT-4o?**
A: Yes! Edit the `model` parameter in `server.js` line where OpenAI is called. You can use `gpt-4-turbo`, `gpt-3.5-turbo`, etc.

**Q: Can I use a different voice for TTS?**
A: Yes! Edit the `voiceId` in `server.js` to use different ElevenLabs voices like "Josh", "Rachel", "George", etc.

**Q: How do I increase the conversation history length?**
A: In `server.js`, change the `20` in `if (conversationHistory.length > 20)` to your desired number.

**Q: Can I add a database to persist conversations?**
A: Yes! Replace the in-memory `conversationSessions` Map with a database like MongoDB or PostgreSQL.

**Q: How do I add more languages?**
A: Add language codes to both `languageMap` in `server.js` and `languageCodes` in `app.js`.

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review API keys are correctly set in `.env`
3. Check browser console for error messages
4. Check backend console for server errors

## 🎉 Enjoy!

You now have a production-ready, AI-powered chatbot with voice capabilities and a stunning Avengers-themed interface. Have fun exploring the possibilities!

---

**Built with ❤️ for Marvel fans and AI enthusiasts**

*"I am J.A.R.V.I.S. How may I assist you?"*
