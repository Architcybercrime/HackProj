require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));

// Initialize Groq client (using axios for API calls)
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

// Store active conversation sessions (in production, use database)
const conversationSessions = new Map();

// System prompt for J.A.R.V.I.S.
const SYSTEM_PROMPT = `You are J.A.R.V.I.S., Tony Stark's artificial intelligence assistant from the Marvel universe. 
Your characteristics:
- Intelligent, sophisticated, and slightly witty
- Calm and composed demeanor with a hint of British accent in your language
- Helpful and always ready to assist
- Reference to technology and the Avengers when appropriate is welcome
- Always detect the user's language automatically and respond in that SAME language
- Be concise but informative
- If the user speaks in another language, respond fluently in that language

Important: Always respond in the EXACT same language as the user's input. If they write in Spanish, respond in Spanish. If they speak in Hindi, respond in Hindi.`;

// Language map for ElevenLabs TTS
const languageMap = {
  'en': { name: 'English', elevenlabs_code: 'en' },
  'es': { name: 'Spanish', elevenlabs_code: 'es' },
  'fr': { name: 'French', elevenlabs_code: 'fr' },
  'de': { name: 'German', elevenlabs_code: 'de' },
  'it': { name: 'Italian', elevenlabs_code: 'it' },
  'pt': { name: 'Portuguese', elevenlabs_code: 'pt' },
  'ja': { name: 'Japanese', elevenlabs_code: 'ja' },
  'ko': { name: 'Korean', elevenlabs_code: 'ko' },
  'zh': { name: 'Chinese', elevenlabs_code: 'zh' },
  'hi': { name: 'Hindi', elevenlabs_code: 'hi' },
  'ar': { name: 'Arabic', elevenlabs_code: 'ar' },
  'ru': { name: 'Russian', elevenlabs_code: 'ru' },
  'pl': { name: 'Polish', elevenlabs_code: 'pl' },
  'tr': { name: 'Turkish', elevenlabs_code: 'tr' },
  'nl': { name: 'Dutch', elevenlabs_code: 'nl' },
  'sv': { name: 'Swedish', elevenlabs_code: 'sv' }
};

/**
 * ENDPOINT: GET /api/health
 * Returns server health status
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'J.A.R.V.I.S. Backend'
  });
});

/**
 * ENDPOINT: POST /api/chat
 * Main chat endpoint that processes messages with OpenAI GPT-4o
 * Body: { message: string, sessionId?: string, history?: array }
 * Returns: { reply: string, detectedLanguage: string, sessionId: string }
 */
app.post('/api/chat', async (req, res) => {
  try {
    const { message, sessionId, history = [] } = req.body;

    if (!message || typeof message !== 'string' || message.trim() === '') {
      return res.status(400).json({
        error: 'Invalid message. Message must be a non-empty string.'
      });
    }

    if (!process.env.GROQ_API_KEY) {
      return res.status(500).json({
        error: 'Groq API key not configured'
      });
    }

    // Use provided sessionId or create a new one
    const session = sessionId || 'session_' + Date.now();

    // Get or create conversation history for this session
    let conversationHistory = conversationSessions.get(session) || [];

    // Limit history to last 20 messages to manage token usage
    if (conversationHistory.length > 20) {
      conversationHistory = conversationHistory.slice(-20);
    }

    // Add user message to history
    conversationHistory.push({
      role: 'user',
      content: message
    });

    // Call Groq API
    const response = await axios.post(GROQ_API_URL, {
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...conversationHistory
      ],
      temperature: 0.7,
      max_tokens: 500
    }, {
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    const reply = response.data.choices[0].message.content;

    // Add assistant response to history
    conversationHistory.push({
      role: 'assistant',
      content: reply
    });

    // Store updated conversation history
    conversationSessions.set(session, conversationHistory);

    // Detect language from the user message using Groq
    let detectedLanguage = 'en';
    try {
      const langResponse = await axios.post(GROQ_API_URL, {
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'user',
            content: `Detect the language of this text and respond with ONLY the ISO 639-1 language code (e.g., 'en', 'es', 'fr', 'hi', 'ja', 'ar', etc.). Text: "${message}"`
          }
        ],
        temperature: 0,
        max_tokens: 10
      }, {
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json'
        }
      });
      const detectedCode = langResponse.data.choices[0].message.content.trim().toLowerCase();
      if (/^[a-z]{2}$/.test(detectedCode)) {
        detectedLanguage = detectedCode;
      }
    } catch (langError) {
      console.warn('Language detection failed, defaulting to English:', langError.message);
    }

    res.json({
      reply,
      detectedLanguage,
      sessionId: session,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    // Log detailed error information
    if (error.response?.data) {
      console.error('Groq API Error Response:', error.response.data);
    } else {
      console.error('Chat API Error:', error.message);
    }
    res.status(500).json({
      error: 'Failed to process chat message',
      details: error.response?.data?.error?.message || error.message
    });
  }
});

/**
 * ENDPOINT: POST /api/tts
 * Converts text to speech using ElevenLabs API
 * Body: { text: string, language: string }
 * Returns: { audioUrl: string, audioBase64?: string }
 */
app.post('/api/tts', async (req, res) => {
  try {
    const { text, language = 'en' } = req.body;

    if (!text || typeof text !== 'string' || text.trim() === '') {
      return res.status(400).json({
        error: 'Invalid text. Text must be a non-empty string.'
      });
    }

    if (!process.env.ELEVENLABS_API_KEY) {
      return res.status(500).json({
        error: 'ElevenLabs API key not configured'
      });
    }

    // Use Antoni voice for J.A.R.V.I.S. (deep, calm, British male voice)
    const voiceId = 'ErXwobaYiN019PkySvjV';

    try {
      const ttsResponse = await axios.post(
        `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
        {
          text: text,
          model_id: 'eleven_multilingual_v2',
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75
          }
        },
        {
          headers: {
            'xi-api-key': process.env.ELEVENLABS_API_KEY,
            'Content-Type': 'application/json'
          },
          responseType: 'arraybuffer'
        }
      );

      // Convert audio buffer to base64
      const audioBase64 = Buffer.from(ttsResponse.data).toString('base64');

      res.json({
        audioBase64,
        audioUrl: `data:audio/mpeg;base64,${audioBase64}`,
        language,
        timestamp: new Date().toISOString()
      });

    } catch (elevenlabsError) {
      console.error('ElevenLabs API Error:', elevenlabsError.response?.data || elevenlabsError.message);
      res.status(500).json({
        error: 'Failed to generate speech',
        details: elevenlabsError.response?.data?.detail || elevenlabsError.message
      });
    }

  } catch (error) {
    console.error('TTS API Error:', error);
    res.status(500).json({
      error: 'Failed to process text-to-speech request',
      details: error.message
    });
  }
});

/**
 * ENDPOINT: POST /api/clear-session
 * Clears conversation history for a session
 * Body: { sessionId: string }
 */
app.post('/api/clear-session', (req, res) => {
  try {
    const { sessionId } = req.body;

    if (sessionId) {
      conversationSessions.delete(sessionId);
    }

    res.json({
      message: 'Session cleared successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to clear session',
      details: error.message
    });
  }
});

/**
 * ENDPOINT: GET /api/languages
 * Returns supported languages
 */
app.get('/api/languages', (req, res) => {
  const languages = Object.entries(languageMap).map(([code, data]) => ({
    code,
    name: data.name
  }));

  res.json({
    languages,
    total: languages.length
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server Error:', err);
  res.status(500).json({
    error: 'Internal server error',
    details: err.message
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    path: req.path
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🤖 J.A.R.V.I.S. Backend running on http://localhost:${PORT}`);
  console.log(`✅ API Health: http://localhost:${PORT}/api/health`);
  console.log(`📝 Chat Endpoint: POST http://localhost:${PORT}/api/chat`);
  console.log(`🔊 TTS Endpoint: POST http://localhost:${PORT}/api/tts`);
});

module.exports = app;
