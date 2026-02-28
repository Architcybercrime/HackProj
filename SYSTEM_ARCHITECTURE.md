# 🏗️ J.A.R.V.I.S. System Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        J.A.R.V.I.S. SYSTEM                             │
│                     Avengers AI Chatbot Platform                        │
└─────────────────────────────────────────────────────────────────────────┘

                            Internet
                               │
                    ┌──────────┴──────────┐
                    │                     │
            ┌───────▼────────┐    ┌────────▼──────┐
            │  OpenAI        │    │  ElevenLabs   │
            │  (GPT-4o)      │    │  (Text-to-   │
            │                │    │   Speech)     │
            └────────────────┘    └───────────────┘
                    ▲                      ▲
                    │                      │
                    └──────────┬───────────┘
                               │
                    ┌──────────▼───────────┐
                    │  BACKEND SERVER     │
                    │  (Node.js/Express)  │
                    │  :5000              │
                    │                     │
                    │  • API Endpoints    │
                    │  • Session Mgmt     │
                    │  • Language Detect  │
                    │  • Chat History     │
                    └──────────┬───────────┘
                               │
                    ┌──────────▼───────────┐
                    │  FRONTEND BROWSER   │
                    │  (HTML/CSS/JS)      │
                    │  :3000              │
                    │                     │
                    │  • UI Display       │
                    │  • Speech Input     │
                    │  • Audio Output     │
                    │  • User Interaction │
                    └─────────────────────┘
                               ▲
                               │
                    ┌──────────┴──────────┐
                    │                     │
            ┌───────▼────────┐   ┌────────▼──────┐
            │  Microphone    │   │  Speaker     │
            │  (Web Speech   │   │  (Audio      │
            │   API)         │   │   Playback)  │
            └────────────────┘   └───────────────┘
```

---

## Data Flow Diagrams

### 1. Text Chat Flow

```
User Types Message
        │
        ▼
Input Message Box
        │
        ▼
[FRONTEND] Send Button Clicked
        │
        ▼
POST /api/chat
  {
    message: "Hello",
    sessionId: "...",
    history: [...]
  }
        │
        ▼
[BACKEND] Receives Request
        │
        ▼
OpenAI GPT-4o API Call
  • System Prompt: "You are J.A.R.V.I.S..."
  • User Message
  • Conversation History
        │
        ▼
OpenAI Returns Response
        │
        ▼
Detect Language
        │
        ▼
Send Response Back
  {
    reply: "Greetings...",
    detectedLanguage: "en",
    sessionId: "...",
    timestamp: "..."
  }
        │
        ▼
[FRONTEND] Display Bot Message
        │
        ▼
Check Speaker Enabled?
        │
        ├─── YES ──► POST /api/tts
        │              (see TTS flow below)
        │
        └─── NO ──► Done
```

### 2. Voice Input Flow

```
User Clicks Microphone
        │
        ▼
[FRONTEND] Start Speech Recognition
        │
        ▼
Browser Web Speech API Activates
        │
        ▼
Show Live Transcript
        │
        ▼
User Speaks
        │
        ▼
Speech Recognition Processes Audio
        │
        ▼
Show Live Interim Results
        │
        ▼
Speech Ends
        │
        ▼
Final Transcript Received
        │
        ▼
Fill Input Box with Transcript
        │
        ▼
Auto-Send Message (0.5 sec delay)
        │
        ▼
Follow Text Chat Flow (above)
```

### 3. Text-to-Speech Flow

```
Bot Response Generated
        │
        ▼
Check Speaker Enabled?
        │
        ├─── NO ──► Skip TTS
        │
        └─── YES ──► POST /api/tts
                      {
                        text: "Response text",
                        language: "en"
                      }
                           │
                           ▼
                    [BACKEND] Receives Request
                           │
                           ▼
                    ElevenLabs API Call
                    • Voice ID: "Antoni"
                    • Text: Response
                    • Language: Detected
                           │
                           ▼
                    ElevenLabs Returns Audio
                           │
                           ▼
                    Convert to Base64
                           │
                           ▼
                    Return Audio Data
                      {
                        audioBase64: "SUQz...",
                        audioUrl: "data:audio/...",
                        language: "en"
                      }
                           │
                           ▼
                    [FRONTEND] Receives Audio
                           │
                           ▼
                    Load into Audio Element
                           │
                           ▼
                    Play Audio
                           │
                           ▼
                    User Hears J.A.R.V.I.S.
```

### 4. Language Detection Flow

```
User Sends Message
(in any language)
        │
        ▼
[BACKEND] Receives: "Hola, ¿cómo estás?"
        │
        ▼
Send to GPT-4o for Language Detection
  Prompt: "Detect language, respond with 2-letter ISO code"
        │
        ▼
GPT-4o Returns: "es"
        │
        ▼
Update TTS Language to Spanish
        │
        ▼
Process Message in Spanish
        │
        ▼
GPT-4o Responds in Spanish
  "Greetings. I am J.A.R.V.I.S. How may I assist you?"
        │
        ▼
[FRONTEND] Displays "ES" Badge
        │
        ▼
Speech Recognition Language Updated to Spanish
        │
        ▼
TTS Responds in Spanish Voice
```

---

## Component Architecture

### Frontend Components

```
┌──────────────────────────────────────────────────┐
│                   index.html                      │
│         (UI Structure & Components)               │
├──────────────────────────────────────────────────┤
│                                                   │
│  ┌──────────────────────────────────────────┐   │
│  │  HEADER COMPONENT                        │   │
│  │  • Avengers Logo                         │   │
│  │  • App Title                             │   │
│  │  • Arc Reactor Animation                 │   │
│  │  • Status Indicator                      │   │
│  └──────────────────────────────────────────┘   │
│                                                   │
│  ┌──────────────────────────────────────────┐   │
│  │  SIDE PANEL COMPONENT                    │   │
│  │  • Language Badge                        │   │
│  │  • Voice Status                          │   │
│  │  • Message Counter                       │   │
│  │  • Clear Chat Button                     │   │
│  └──────────────────────────────────────────┘   │
│                                                   │
│  ┌──────────────────────────────────────────┐   │
│  │  CHAT COMPONENT                          │   │
│  │  • Message History                       │   │
│  │  • Chat Bubbles (User/Bot)              │   │
│  │  • Typing Indicator                      │   │
│  │  • Live Transcript Display               │   │
│  └──────────────────────────────────────────┘   │
│                                                   │
│  ┌──────────────────────────────────────────┐   │
│  │  INPUT COMPONENT                         │   │
│  │  • Text Input Field                      │   │
│  │  • Send Button                           │   │
│  │  • Microphone Button                     │   │
│  │  • Speaker Toggle Button                 │   │
│  │  • Voice Wave Indicator                  │   │
│  └──────────────────────────────────────────┘   │
│                                                   │
│  ┌──────────────────────────────────────────┐   │
│  │  TOAST NOTIFICATIONS                     │   │
│  │  • Success Messages                      │   │
│  │  • Error Messages                        │   │
│  │  • Warning Messages                      │   │
│  └──────────────────────────────────────────┘   │
│                                                   │
└──────────────────────────────────────────────────┘
```

### Backend Structure

```
┌──────────────────────────────────────────────────┐
│              server.js (Express)                  │
│         (API Endpoints & Business Logic)          │
├──────────────────────────────────────────────────┤
│                                                   │
│  ┌──────────────────────────────────────────┐   │
│  │  MIDDLEWARE LAYER                       │   │
│  │  • CORS Configuration                   │   │
│  │  • JSON Body Parsing                    │   │
│  │  • Error Handling                       │   │
│  └──────────────────────────────────────────┘   │
│                                                   │
│  ┌──────────────────────────────────────────┐   │
│  │  API ENDPOINTS                           │   │
│  │  • GET /api/health                       │   │
│  │  • POST /api/chat                        │   │
│  │  • POST /api/tts                         │   │
│  │  • POST /api/clear-session               │   │
│  │  • GET /api/languages                    │   │
│  └──────────────────────────────────────────┘   │
│                                                   │
│  ┌──────────────────────────────────────────┐   │
│  │  SESSION MANAGEMENT                      │   │
│  │  • Session ID Generation                 │   │
│  │  • Conversation History Tracking         │   │
│  │  • History Pruning (last 20 messages)   │   │
│  └──────────────────────────────────────────┘   │
│                                                   │
│  ┌──────────────────────────────────────────┐   │
│  │  LANGUAGE DETECTION                      │   │
│  │  • GPT-4o Language Detection             │   │
│  │  • Language Code Mapping                 │   │
│  │  • Validation                            │   │
│  └──────────────────────────────────────────┘   │
│                                                   │
│  ┌──────────────────────────────────────────┐   │
│  │  EXTERNAL API INTEGRATION                │   │
│  │  • OpenAI GPT-4o API                     │   │
│  │  • ElevenLabs TTS API                    │   │
│  │  • Error Handling & Retries              │   │
│  └──────────────────────────────────────────┘   │
│                                                   │
└──────────────────────────────────────────────────┘
```

---

## Technology Stack

```
┌──────────────────────────────────────────────────┐
│            FRONTEND TECHNOLOGIES                  │
├──────────────────────────────────────────────────┤
│                                                   │
│  ⭐ HTML5                                        │
│     - Semantic HTML structure                    │
│     - Audio element for playback                 │
│     - Accessibility features                     │
│                                                   │
│  ⭐ CSS3                                         │
│     - CSS Grid & Flexbox                         │
│     - CSS Animations & Transitions               │
│     - CSS Variables for theme                    │
│     - Media Queries for responsiveness           │
│     - Gradient backgrounds & effects             │
│                                                   │
│  ⭐ Vanilla JavaScript (ES6+)                    │
│     - No frameworks (lightweight)                │
│     - Fetch API for HTTP requests                │
│     - async/await for async operations           │
│     - Event handling & DOM manipulation          │
│                                                   │
│  ⭐ Web APIs                                     │
│     - Web Speech API (SpeechRecognition)         │
│     - Web Audio API                              │
│     - Fetch API                                  │
│     - localStorage (optional)                    │
│                                                   │
│  ⭐ External Libraries                          │
│     - Google Fonts (Orbitron, Rajdhani)          │
│                                                   │
└──────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────┐
│             BACKEND TECHNOLOGIES                  │
├──────────────────────────────────────────────────┤
│                                                   │
│  ⭐ Node.js                                      │
│     - JavaScript runtime                         │
│     - Event-driven architecture                  │
│     - Fast I/O operations                        │
│                                                   │
│  ⭐ Express.js                                   │
│     - Web server framework                       │
│     - Middleware support                         │
│     - Routing system                             │
│     - Easy REST API development                  │
│                                                   │
│  ⭐ npm Packages                                 │
│     - cors: Cross-origin requests                │
│     - dotenv: Environment variables              │
│     - axios: HTTP client                         │
│     - openai: OpenAI API client                  │
│                                                   │
│  ⭐ External APIs                                │
│     - OpenAI GPT-4o (AI responses)               │
│     - ElevenLabs TTS (voice output)              │
│                                                   │
│  ⭐ Architecture                                 │
│     - RESTful API design                         │
│     - In-memory session storage                  │
│     - Stateless operations                       │
│                                                   │
└──────────────────────────────────────────────────┘
```

---

## Request/Response Cycle

```
┌─────────────────────────────────────────────────────────────────┐
│                     COMPLETE REQUEST CYCLE                      │
└─────────────────────────────────────────────────────────────────┘

1. USER INTERACTION (Browser)
   ├─ Types message or speaks
   └─ Clicks Send or speaks complete

2. FRONTEND PROCESSING (app.js)
   ├─ Validate input
   ├─ Display in chat as user message
   └─ Prepare API request

3. HTTP REQUEST (Fetch API)
   ├─ Method: POST
   ├─ URL: http://localhost:5000/api/chat
   ├─ Headers: { 'Content-Type': 'application/json' }
   ├─ Body: { message, sessionId, history }
   └─ Send to Backend

4. BACKEND PROCESSING (server.js)
   ├─ Receive request
   ├─ Validate input
   ├─ Check session exists
   ├─ Build conversation array
   ├─ Add OpenAI system prompt
   └─ Call OpenAI GPT-4o API

5. OPENAI PROCESSING (External)
   ├─ Receive prompt + conversation
   ├─ Process with GPT-4o model
   ├─ Generate response
   ├─ Return response text
   └─ Send to backend

6. BACKEND POST-PROCESSING (server.js)
   ├─ Receive response from OpenAI
   ├─ Detect language from user message
   ├─ Update session history
   ├─ Prepare response object
   └─ Send to frontend

7. HTTP RESPONSE (JSON)
   ├─ Status: 200 OK
   ├─ Headers: { 'Content-Type': 'application/json' }
   ├─ Body: { reply, detectedLanguage, sessionId, timestamp }
   └─ Receive in frontend

8. FRONTEND DISPLAY (app.js)
   ├─ Parse JSON response
   ├─ Display bot message in chat
   ├─ Update language badge
   ├─ Update message counter
   ├─ Add to conversation history
   └─ Auto-scroll to bottom

9. TEXT-TO-SPEECH (Optional)
   ├─ Check speaker enabled
   ├─ If yes, call POST /api/tts
   ├─ Send: { text: reply, language: detectedLanguage }
   ├─ Backend calls ElevenLabs API
   ├─ ElevenLabs returns audio
   ├─ Backend converts to base64
   ├─ Frontend receives audio URL
   ├─ Load into Audio element
   └─ Play audio through speaker

10. USER HEARS & SEES
    ├─ Message displayed in chat
    ├─ Language badge updated
    ├─ Message counter incremented
    └─ J.A.R.V.I.S. voice speaking (if TTS enabled)

11. READY FOR NEXT MESSAGE
    ├─ Input box cleared
    ├─ Input box focused
    ├─ Ready for next user input
    └─ Cycle repeats
```

---

## System State Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                     SYSTEM STATES                               │
└─────────────────────────────────────────────────────────────────┘

                    ┌──────────────────┐
                    │  BOOT ANIMATION  │
                    │ (2.5 seconds)    │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │  READY / IDLE    │ ◄──────┐
                    │ Waiting for user │       │
                    └────────┬─────────┘       │
                             │                │
                     ┌───────┴─────────┐       │
                     │                 │       │
                     ▼                 ▼       │
            ┌──────────────┐   ┌──────────────┐│
            │  LISTENING   │   │   SENDING    ││
            │ (Mic active) │   │   MESSAGE    ││
            └──────┬───────┘   └──────┬───────┘│
                   │                  │      │
                   │                  ▼      │
                   │          ┌──────────────┐│
                   │          │ PROCESSING   ││
                   │          │ (API calls)  ││
                   │          └──────┬───────┘│
                   │                 │      │
                   └────────┬────────┘      │
                            │              │
                            ▼              │
                   ┌──────────────────┐   │
                   │ DISPLAYING       │   │
                   │ RESPONSE         │   │
                   └────────┬─────────┘   │
                            │             │
                    ┌───────┴────────┐   │
                    │                │   │
                    ▼                ▼   │
            ┌──────────────┐   ┌──────────────┐
            │ READING      │   │ CLEARED      │
            │ (TTS)        │   │ (Chat reset) │
            └──────┬───────┘   └──────────────┘
                   │                 ▲
                   └────────────────┬─┘
                                    │
                            (return to IDLE)
                                    │
                            (cycle repeats)
```

---

## File Dependency Graph

```
┌──────────────────────────────────────────────────────────────────┐
│ browser                                                            │
│                                                                    │
│  index.html ─────> styles.css                                    │
│       │                                                            │
│       ├────────> app.js ────────┬────> config.js                 │
│       │             │            │                                │
│       │             │            └──> API (server.js)            │
│       │             │                                             │
│       │             ├────> Web Speech API                         │
│       │             │                                             │
│       │             ├────> Fetch API                              │
│       │             │                                             │
│       │             └────> Web Audio API                          │
│       │                                                            │
│       └────────> diagnostics.html (optional)                     │
│            └────> Standalone test page                            │
│                                                                    │
│                         HTTP PORT 3000                            │
│                              ▲                                    │
│                              │ Fetch Requests                     │
│                              ▼                                    │
│ ┌────────────────────────────────────────────────────────────┐  │
│ │ server.js                                                   │  │
│ │                                                              │  │
│ │ Express.js Server  HTTP PORT 5000                           │  │
│ │                                                              │  │
│ │ ├─ Middleware (cors, json)                                  │  │
│ │ ├─ Session Management                                       │  │
│ │ ├─ Language Detection                                       │  │
│ │ └─ External API Integration                                 │  │
│ │                                                              │  │
│ │  Depends on:                                                │  │
│ │  ├─ express ^4.18.2                                         │  │
│ │  ├─ cors ^2.8.5                                             │  │
│ │  ├─ dotenv ^16.3.1                                          │  │
│ │  ├─ axios ^1.6.2                                            │  │
│ │  └─ openai ^4.20.0                                          │  │
│ │                                                              │  │
│ │  Uses:                                                      │  │
│ │  ├─ .env (configuration)                                    │  │
│ │  ├─ OpenAI API (external)                                   │  │
│ │  └─ ElevenLabs API (external)                               │  │
│ │                                                              │  │
│ └────────────────────────────────────────────────────────────┘  │
│                                                                    │
│     ▲                                           ▲                 │
│     │ (Network)                                 │ (Network)      │
└─────┼───────────────────────────────────────────┼────────────────┘
      │                                           │
      ▼                                           ▼
  OpenAI API                              ElevenLabs API
  (GPT-4o Model)                         (TTS Synthesis)
```

---

## Error Handling Flow

```
┌──────────────────────────────────────────────────────────┐
│              ERROR HANDLING ARCHITECTURE                  │
└──────────────────────────────────────────────────────────┘

Error Occurs
    │
    ▼
┌──────────────────────┐
│ Try/Catch Block     │
│ Catches Error       │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│ Categorize Error     │
└──────┬───────────────┘
       │
       ├─── Network Error
       │    └─► Show: "Backend connection failed"
       │
       ├─── API Error
       │    ├─► 400: Invalid input
       │    ├─► 401: Unauthorized
       │    ├─► 500: Server error
       │    └─► 503: Service unavailable
       │
       ├─── Speech Error
       │    ├─► Not supported
       │    ├─► Permission denied
       │    ├─► No speech detected
       │    └─► Audio capture error
       │
       └─── Other Error
            └─► Log to console
                Show generic message

       │
       ▼
┌──────────────────────┐
│ Create Toast Message │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│ Display to User      │
│ (Bottom Right)       │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│ Auto-hide after 4s   │
│ (User can click X)   │
└──────────────────────┘
```

---

## Performance Characteristics

```
┌─────────────────────────────────────────────────────────────┐
│              PERFORMANCE PROFILE                            │
└─────────────────────────────────────────────────────────────┘

Page Load:
  Initial Load: ~1 second
  Scripts: ~500ms
  Styles: ~200ms
  Boot Animation: 2.5 seconds

API Calls:
  Health Check: <100ms
  Chat Message: 2-5 seconds (OpenAI)
  TTS Request: 1-3 seconds (ElevenLabs)
  Clear Session: <100ms

Browser Operations:
  Microphone Start: <100ms
  Audio Playback Start: ~100ms
  Message Display: <50ms
  Language Update: <10ms

Memory Usage:
  Frontend: ~5-10 MB
  Backend: ~20-30 MB
  Session Data: ~1 KB per conversation

Scalability Limits (Current):
  Concurrent Sessions: Unlimited (in-memory)
  History per Session: 20 messages max
  Message Size: 10 MB max
  TPS (Requests/sec): Limited by OpenAI/ElevenLabs
```

---

**Complete system architecture documented! ✅**

This shows how every component works together to create a seamless AI chatbot experience.
