# 📡 J.A.R.V.I.S. API Documentation

Complete reference for all backend API endpoints.

## Base URL

```
http://localhost:5000/api
```

## Authentication

All endpoints are available without authentication. For production deployment, consider adding:
- API key validation
- JWT tokens
- Rate limiting

## Endpoints

### 1️⃣ Health Check

**Check if the server is running.**

```
GET /api/health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-02-28T10:00:00.000Z",
  "service": "J.A.R.V.I.S. Backend"
}
```

**HTTP Status:** 200

**Example:**
```bash
curl http://localhost:5000/api/health
```

---

### 2️⃣ Chat Message

**Send a message to J.A.R.V.I.S. and receive a response.**

```
POST /api/chat
Content-Type: application/json
```

**Request Body:**
```json
{
  "message": "Hello, how are you?",
  "sessionId": "optional_session_id_here",
  "history": []
}
```

**Request Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `message` | string | Yes | The user's message |
| `sessionId` | string | No | Session ID for conversation continuity. If not provided, a new one is created. |
| `history` | array | No | Previous messages for context (auto-managed, you don't need to send this) |

**Response:**
```json
{
  "reply": "Greetings. I am J.A.R.V.I.S. How may I assist you?",
  "detectedLanguage": "en",
  "sessionId": "session_1234567890_abc123xyz",
  "timestamp": "2024-02-28T10:00:00.000Z"
}
```

**Response Fields:**

| Field | Type | Description |
|-------|------|-------------|
| `reply` | string | J.A.R.V.I.S.'s response |
| `detectedLanguage` | string | ISO 639-1 language code (e.g., "en", "es", "fr") |
| `sessionId` | string | Session ID for maintaining conversation state |
| `timestamp` | string | ISO 8601 timestamp |

**HTTP Status:** 
- 200: Success
- 400: Invalid message format
- 500: Server error (check API keys)

**Example:**
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What is your purpose?"}'
```

**Example with Session:**
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "My name is Tony", "sessionId": "session_abc123"}'
```

---

### 3️⃣ Text-to-Speech

**Convert text to speech audio.**

```
POST /api/tts
Content-Type: application/json
```

**Request Body:**
```json
{
  "text": "I am J.A.R.V.I.S.",
  "language": "en"
}
```

**Request Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `text` | string | Yes | Text to convert to speech |
| `language` | string | No | ISO 639-1 language code. Default: "en" |

**Supported Languages:**
```
en, es, fr, de, it, pt, ja, ko, zh, hi, ar, ru, pl, tr, nl, sv
```

**Response:**
```json
{
  "audioBase64": "SUQzBAAAAAAAI1RTU0UAAAAPAAADTLB3YXZmNTguMjkuMTAwAE...",
  "audioUrl": "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTLB3YXZmNTguMjkuMTAwAE...",
  "language": "en",
  "timestamp": "2024-02-28T10:00:00.000Z"
}
```

**Response Fields:**

| Field | Type | Description |
|-------|------|-------------|
| `audioBase64` | string | Audio data encoded in base64 |
| `audioUrl` | string | Data URI for direct audio playback (base64) |
| `language` | string | Language code used |
| `timestamp` | string | ISO 8601 timestamp |

**HTTP Status:**
- 200: Success
- 400: Invalid text format
- 500: TTS API error (check API key)

**Example:**
```bash
curl -X POST http://localhost:5000/api/tts \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello world", "language": "en"}'
```

**Example with Spanish:**
```bash
curl -X POST http://localhost:5000/api/tts \
  -H "Content-Type: application/json" \
  -d '{"text": "Hola, ¿cómo estás?", "language": "es"}'
```

---

### 4️⃣ Clear Session

**Clear conversation history for a session.**

```
POST /api/clear-session
Content-Type: application/json
```

**Request Body:**
```json
{
  "sessionId": "session_1234567890_abc123xyz"
}
```

**Request Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `sessionId` | string | Yes | Session ID to clear |

**Response:**
```json
{
  "message": "Session cleared successfully",
  "timestamp": "2024-02-28T10:00:00.000Z"
}
```

**HTTP Status:** 200

**Example:**
```bash
curl -X POST http://localhost:5000/api/clear-session \
  -H "Content-Type: application/json" \
  -d '{"sessionId": "session_abc123xyz"}'
```

---

### 5️⃣ Languages

**Get list of supported languages.**

```
GET /api/languages
```

**Response:**
```json
{
  "languages": [
    { "code": "en", "name": "English" },
    { "code": "es", "name": "Spanish" },
    { "code": "fr", "name": "French" },
    { "code": "de", "name": "German" },
    { "code": "it", "name": "Italian" },
    { "code": "pt", "name": "Portuguese" },
    { "code": "ja", "name": "Japanese" },
    { "code": "ko", "name": "Korean" },
    { "code": "zh", "name": "Chinese" },
    { "code": "hi", "name": "Hindi" },
    { "code": "ar", "name": "Arabic" },
    { "code": "ru", "name": "Russian" },
    { "code": "pl", "name": "Polish" },
    { "code": "tr", "name": "Turkish" },
    { "code": "nl", "name": "Dutch" },
    { "code": "sv", "name": "Swedish" }
  ],
  "total": 16
}
```

**HTTP Status:** 200

**Example:**
```bash
curl http://localhost:5000/api/languages
```

---

## Error Handling

### Error Response Format

All error responses follow this format:

```json
{
  "error": "Error message describing what went wrong",
  "details": "Additional error details if available"
}
```

### Common Error Codes

| Status | Error | Solution |
|--------|-------|----------|
| 400 | "Invalid message" | Message must be a non-empty string |
| 400 | "Invalid text" | Text must be a non-empty string |
| 500 | "OpenAI API key not configured" | Set OPENAI_API_KEY in .env |
| 500 | "ElevenLabs API key not configured" | Set ELEVENLABS_API_KEY in .env |
| 500 | "Failed to process chat message" | Check API keys and credits |
| 500 | "Failed to generate speech" | Check ElevenLabs API key validity |

---

## Rate Limiting (Future)

Recommended rate limits for production:
- **Chat endpoint**: 10 requests per minute per IP
- **TTS endpoint**: 5 requests per minute per IP
- **Other endpoints**: 30 requests per minute per IP

---

## JavaScript/Fetch Examples

### Send a Chat Message

```javascript
const response = await fetch('http://localhost:5000/api/chat', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    message: 'Hello, JARVIS',
    sessionId: 'session_abc123'
  })
});

const data = await response.json();
console.log(data.reply);
console.log(data.detectedLanguage);
```

### Generate Speech

```javascript
const response = await fetch('http://localhost:5000/api/tts', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    text: 'I am J.A.R.V.I.S.',
    language: 'en'
  })
});

const data = await response.json();
const audio = new Audio(data.audioUrl);
audio.play();
```

---

## WebSocket Support (Future Enhancement)

For real-time applications, consider adding WebSocket support for:
- Live streaming
- Real-time collaboration
- Better performance

---

## Testing with Postman

1. **Import collection**: Use the endpoints above in Postman
2. **Set base URL**: `http://localhost:5000/api`
3. **Test health**: GET /health
4. **Test chat**: POST /chat with sample JSON
5. **Test TTS**: POST /tts with sample text

Raw JSON for Postman:

**Chat:**
```json
{
  "message": "What is your name?",
  "sessionId": "test_session_123"
}
```

**TTS:**
```json
{
  "text": "Greetings, I am J.A.R.V.I.S.",
  "language": "en"
}
```

---

## Changelog

### Version 1.0.0 (Current)
- ✅ Chat endpoint with GPT-4o
- ✅ TTS endpoint with ElevenLabs
- ✅ Multi-language support (16 languages)
- ✅ Session management
- ✅ Health check endpoint
- ✅ Language detection
- ✅ Conversation history (last 20 messages)

### Future Features
- 🔄 WebSocket support
- 📊 Analytics and logging
- 🔐 Authentication & authorization
- 📈 Rate limiting
- 🌐 Database persistence
- 🎯 Intent recognition
- 📱 Mobile app integration

---

## Support

For API issues:
1. Check `.env` file has valid API keys
2. Verify backend is running: `npm start`
3. Test health endpoint first
4. Check console for error messages
5. Review API key quotas on OpenAI/ElevenLabs dashboards

