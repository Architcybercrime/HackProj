/**
 * J.A.R.V.I.S. Configuration File
 * Customize system behavior, colors, and prompts
 */

const CONFIG = {
  // ==================== SERVER ====================
  SERVER: {
    API_BASE: 'http://localhost:5000/api',
    TIMEOUT: 30000, // 30 seconds
    RETRY_ATTEMPTS: 3
  },

  // ==================== CHAT ====================
  CHAT: {
    // System prompt for J.A.R.V.I.S.
    SYSTEM_PROMPT: `You are J.A.R.V.I.S., Tony Stark's artificial intelligence assistant from the Marvel universe. 
Your characteristics:
- Intelligent, sophisticated, and slightly witty
- Calm and composed demeanor with a hint of British accent in your language
- Helpful and always ready to assist
- Reference to technology and the Avengers when appropriate is welcome
- Always detect the user's language automatically and respond in that SAME language
- Be concise but informative
- If the user speaks in another language, respond fluently in that language`,

    // Maximum conversation history to maintain
    MAX_HISTORY: 20,

    // Welcome message
    WELCOME_MESSAGE: 'Greetings. I am J.A.R.V.I.S.',
    WELCOME_SUBTEXT: 'Speak or type your inquiry',

    // Input placeholder
    INPUT_PLACEHOLDER: 'Speak or type your message...'
  },

  // ==================== SPEECH ====================
  SPEECH: {
    // Speech recognition language
    DEFAULT_LANGUAGE: 'en-US',
    CONTINUOUS: false,
    INTERIM_RESULTS: true,

    // Auto-send message after speech recognition
    AUTO_SEND_ON_SPEECH: true,
    AUTO_SEND_DELAY: 500, // milliseconds
  },

  // ==================== TEXT-TO-SPEECH ====================
  TTS: {
    // Use ElevenLabs voice
    VOICE_ID: 'Antoni', // Deep, calm, British male voice
    VOICE_MODEL: 'eleven_monolingual_v1',
    
    // Voice settings
    STABILITY: 0.5,
    SIMILARITY_BOOST: 0.75,

    // Auto-play voice for bot responses
    AUTO_PLAY: true,

    // Language to ElevenLabs model mapping
    LANGUAGE_MAP: {
      'en': 'en',
      'es': 'es',
      'fr': 'fr',
      'de': 'de',
      'it': 'it',
      'pt': 'pt',
      'ja': 'ja',
      'ko': 'ko',
      'zh': 'zh',
      'hi': 'hi',
      'ar': 'ar',
      'ru': 'ru',
      'pl': 'pl',
      'tr': 'tr',
      'nl': 'nl',
      'sv': 'sv'
    }
  },

  // ==================== UI COLORS ====================
  COLORS: {
    PRIMARY_BG: '#0a0a0f',
    SECONDARY_BG: '#0f0f1e',
    ACCENT_GOLD: '#c9a84c',
    ACCENT_BLUE: '#00d4ff',
    ACCENT_RED: '#c0392b',
    TEXT_WHITE: '#ffffff',
    TEXT_LIGHT: '#e0f7ff',
    GLOW_BLUE: 'rgba(0, 212, 255, 0.3)',
    GLOW_GOLD: 'rgba(201, 168, 76, 0.2)'
  },

  // ==================== FONTS ====================
  FONTS: {
    HEADER: "'Orbitron', monospace",
    BODY: "'Rajdhani', monospace"
  },

  // ==================== ANIMATIONS ====================
  ANIMATIONS: {
    // Boot animation duration (milliseconds)
    BOOT_DURATION: 2500,

    // Message fade-in duration
    MESSAGE_FADE_IN: 500,

    // Typing indicator animation speed
    TYPING_SPEED: 600,

    // Toast notification duration
    TOAST_DURATION: 4000,

    // Mic pulse animation
    MIC_PULSE_SPEED: 600
  },

  // ==================== SIDE PANEL ====================
  SIDE_PANEL: {
    SHOW_ON_START: true,
    COLLAPSIBLE_ON_MOBILE: true,
    WIDTH: '220px',
    MOBILE_WIDTH: '250px'
  },

  // ==================== NOTIFICATIONS ====================
  NOTIFICATIONS: {
    SHOW_SUCCESS: true,
    SHOW_ERRORS: true,
    SHOW_WARNINGS: true,
    SHOW_INFO: true,

    // Toast position
    POSITION: 'bottom-right'
  },

  // ==================== SUPPORTED LANGUAGES ====================
  LANGUAGES: {
    'en': 'English',
    'es': 'Spanish',
    'fr': 'French',
    'de': 'German',
    'it': 'Italian',
    'pt': 'Portuguese',
    'ja': '日本語',
    'ko': '한국어',
    'zh': '中文',
    'hi': 'हिंदी',
    'ar': 'العربية',
    'ru': 'Русский',
    'pl': 'Polski',
    'tr': 'Türkçe',
    'nl': 'Nederlands',
    'sv': 'Svenska'
  },

  // ==================== FEATURE FLAGS ====================
  FEATURES: {
    // Enable/disable features
    SPEECH_RECOGNITION: true,
    TEXT_TO_SPEECH: true,
    LANGUAGE_DETECTION: true,
    CONVERSATION_HISTORY: true,
    SIDE_PANEL: true,
    BOOT_ANIMATION: true,
    LIVE_TRANSCRIPT: true,

    // Debug mode
    DEBUG_MODE: false
  },

  // ==================== BRANDING ====================
  BRANDING: {
    APP_NAME: 'J.A.R.V.I.S. Interface',
    TAGLINE: 'Avengers AI Assistant',
    VERSION: '1.0.0',
    LOGO_TEXT: 'A', // Avengers logo
    
    // Social/links
    GITHUB: 'https://github.com',
    DOCUMENTATION: 'https://github.com',
    SUPPORT_EMAIL: 'support@example.com'
  },

  // ==================== PERSISTENCE ====================
  PERSISTENCE: {
    // Save conversation to localStorage
    SAVE_CONVERSATION: true,
    STORAGE_KEY: 'jarvis_conversation',

    // Save user preferences
    SAVE_PREFERENCES: true,
    PREFERENCES_KEY: 'jarvis_preferences'
  }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}

// Log configuration on load
if (CONFIG.FEATURES.DEBUG_MODE) {
  console.log('🔧 J.A.R.V.I.S. Configuration:', CONFIG);
}
