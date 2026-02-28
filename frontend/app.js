// ==================== CONFIGURATION & INITIALIZATION ====================

const API_BASE = 'http://localhost:5000/api';
let sessionId = null;
let conversationHistory = [];
let isListening = false;
let isSpeakerEnabled = true;
let currentLanguage = 'en';
let currentLanguageName = 'English';

// Speech Recognition Setup
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const speechRecognition = new SpeechRecognition();

// Initialize speech recognition settings
speechRecognition.continuous = false;
speechRecognition.interimResults = true;
speechRecognition.lang = 'en-US'; // Default language

// DOM Elements
const bootOverlay = document.getElementById('bootOverlay');
const appContainer = document.getElementById('appContainer');
const chatWindow = document.getElementById('chatWindow');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const micBtn = document.getElementById('micBtn');
const speakerBtn = document.getElementById('speakerBtn');
const clearBtn = document.getElementById('clearBtn');
const languageBadge = document.getElementById('languageBadge');
const langCode = document.getElementById('langCode');
const langName = document.getElementById('langName');
const messageCount = document.getElementById('messageCount');
const typingIndicator = document.getElementById('typingIndicator');
const liveTranscript = document.getElementById('liveTranscript');
const transcriptText = document.getElementById('transcriptText');
const audioPlayer = document.getElementById('audioPlayer');
const voiceStatusText = document.getElementById('voiceStatusText');
const voiceDot = document.getElementById('voiceDot');
const voiceWave = document.getElementById('voiceWave');

// Language mapping
const languageCodes = {
    'en': 'English',
    'es': 'Spanish',
    'fr': 'French',
    'de': 'German',
    'it': 'Italian',
    'pt': 'Portuguese',
    'ja': 'Japanese',
    'ko': 'Korean',
    'zh': 'Chinese',
    'hi': 'Hindi',
    'ar': 'Arabic',
    'ru': 'Russian',
    'pl': 'Polish',
    'tr': 'Turkish',
    'nl': 'Dutch',
    'sv': 'Swedish'
};

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', async () => {
    console.log('🚀 J.A.R.V.I.S. Interface Initializing...');
    
    // Boot sequence timing
    setTimeout(() => {
        bootOverlay.classList.add('hidden');
        appContainer.classList.remove('hidden');
        console.log('✅ System Online');
    }, 2500);

    // Verify backend connection
    try {
        const healthCheck = await fetch(`${API_BASE}/health`);
        if (healthCheck.ok) {
            console.log('✅ Backend connected');
        }
    } catch (error) {
        console.error('❌ Backend connection failed:', error);
        showToast('Backend connection failed. Make sure the server is running on port 5000.', 'error');
    }

    // Setup event listeners
    setupEventListeners();
    
    // Generate session ID
    generateSessionId();
});

// ==================== EVENT LISTENERS ====================

function setupEventListeners() {
    sendBtn.addEventListener('click', handleSendMessage);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSendMessage();
    });
    
    micBtn.addEventListener('click', toggleMicrophone);
    speakerBtn.addEventListener('click', toggleSpeaker);
    clearBtn.addEventListener('click', clearConversation);

    // Speech Recognition Event Handlers
    speechRecognition.onstart = handleSpeechStart;
    speechRecognition.onresult = handleSpeechResult;
    speechRecognition.onerror = handleSpeechError;
    speechRecognition.onend = handleSpeechEnd;
}

// ==================== MESSAGE HANDLING ====================

async function handleSendMessage() {
    const message = messageInput.value.trim();
    
    if (!message) {
        showToast('Please enter a message', 'warning');
        return;
    }

    // Clear input
    messageInput.value = '';
    
    // Add user message to chat
    addMessageToChat(message, 'user');
    
    // Show typing indicator
    typingIndicator.classList.remove('hidden');
    
    try {
        // Send message to backend
        const response = await fetch(`${API_BASE}/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message,
                sessionId,
                history: conversationHistory
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.error) {
            throw new Error(data.error);
        }

        // Update session and language
        sessionId = data.sessionId;
        if (data.detectedLanguage) {
            updateLanguage(data.detectedLanguage);
        }

        // Add bot response to chat
        addMessageToChat(data.reply, 'bot');
        
        // Update conversation history
        conversationHistory.push({ role: 'user', content: message });
        conversationHistory.push({ role: 'assistant', content: data.reply });

        // Play text-to-speech if enabled
        if (isSpeakerEnabled) {
            await playTextToSpeech(data.reply, data.detectedLanguage);
        }

    } catch (error) {
        console.error('Chat error:', error);
        showToast(`Error: ${error.message}`, 'error');
        addMessageToChat('I encountered an error processing your request. Please try again.', 'bot');
    } finally {
        typingIndicator.classList.add('hidden');
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }
}

// ==================== CHAT UI ====================

function addMessageToChat(message, sender) {
    const messageContainer = document.createElement('div');
    messageContainer.className = `chat-message ${sender}`;
    
    const messageBubble = document.createElement('div');
    messageBubble.className = `message-bubble ${sender}`;
    messageBubble.textContent = message;
    
    messageContainer.appendChild(messageBubble);
    chatWindow.appendChild(messageContainer);
    
    // Update message count
    const messageElements = chatWindow.querySelectorAll('.chat-message').length - 1; // Exclude welcome
    messageCount.textContent = Math.max(0, messageElements);
    
    // Auto scroll to bottom
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function clearConversation() {
    chatWindow.innerHTML = `
        <div class="welcome-message">
            <p class="welcome-text">Greetings. I am J.A.R.V.I.S.</p>
            <p class="welcome-subtext">Speak or type your inquiry</p>
        </div>
    `;
    conversationHistory = [];
    messageCount.textContent = '0';
    
    fetch(`${API_BASE}/clear-session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId })
    }).catch(err => console.warn('Session clear error:', err));
    
    generateSessionId();
    showToast('Conversation cleared', 'success');
}

// ==================== SPEECH RECOGNITION ====================

function toggleMicrophone() {
    if (isListening) {
        speechRecognition.stop();
    } else {
        isListening = true;
        liveTranscript.classList.remove('hidden');
        transcriptText.textContent = '';
        speechRecognition.start();
    }
}

function handleSpeechStart() {
    console.log('🎤 Listening...');
    micBtn.classList.add('active');
}

function handleSpeechResult(event) {
    let interimTranscript = '';
    
    for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        
        if (event.results[i].isFinal) {
            messageInput.value = transcript;
        } else {
            interimTranscript += transcript;
        }
    }
    
    // Show live transcript
    if (interimTranscript) {
        transcriptText.textContent = `Listening: "${interimTranscript}..."`;
    } else if (messageInput.value) {
        transcriptText.textContent = `Recognized: "${messageInput.value}"`;
    }
}

function handleSpeechError(event) {
    console.error('Speech recognition error:', event.error);
    let errorMessage = 'Speech recognition error';
    
    switch (event.error) {
        case 'network':
            errorMessage = 'Network error. Check your connection.';
            break;
        case 'no-speech':
            errorMessage = 'No speech detected. Please try again.';
            break;
        case 'audio-capture':
            errorMessage = 'Microphone not available.';
            break;
        case 'permission-denied':
            errorMessage = 'Microphone permission denied.';
            break;
    }
    
    showToast(errorMessage, 'error');
}

function handleSpeechEnd() {
    console.log('🎤 Stopped listening');
    isListening = false;
    micBtn.classList.remove('active');
    
    // Auto-send message if there's text
    if (messageInput.value.trim()) {
        setTimeout(() => {
            handleSendMessage();
        }, 500);
    }
    
    // Hide live transcript
    setTimeout(() => {
        liveTranscript.classList.add('hidden');
    }, 1000);
}

// ==================== TEXT-TO-SPEECH ====================

async function playTextToSpeech(text, language = 'en') {
    setVoiceStatus('Speaking');

    try {
        const response = await fetch(`${API_BASE}/tts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                text,
                language
            })
        });

        if (!response.ok) {
            throw new Error(`TTS error: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.audioUrl) {
            audioPlayer.src = data.audioUrl;
            try {
                await audioPlayer.play();
            } catch (err) {
                console.warn('Audio playback error, falling back to browser TTS:', err);
                speakWithBrowserTTS(text, language);
            }
        } else {
            speakWithBrowserTTS(text, language);
        }
    } catch (error) {
        console.error('Text-to-speech error:', error);
        speakWithBrowserTTS(text, language);
    } finally {
        if (audioPlayer.paused) {
            setVoiceStatus('Ready');
        }
    }
}

function speakWithBrowserTTS(text, language = 'en') {
    if (!('speechSynthesis' in window)) {
        setVoiceStatus('Ready');
        return;
    }

    try {
        const utterance = new SpeechSynthesisUtterance(text);
        const langMap = {
            'en': 'en-US',
            'es': 'es-ES',
            'fr': 'fr-FR',
            'de': 'de-DE',
            'it': 'it-IT',
            'pt': 'pt-PT',
            'ja': 'ja-JP',
            'ko': 'ko-KR',
            'zh': 'zh-CN',
            'hi': 'hi-IN',
            'ar': 'ar-SA',
            'ru': 'ru-RU',
            'pl': 'pl-PL',
            'tr': 'tr-TR',
            'nl': 'nl-NL',
            'sv': 'sv-SE'
        };

        utterance.lang = langMap[(language || 'en').toLowerCase().substring(0, 2)] || 'en-US';
        utterance.rate = 1;
        utterance.pitch = 0.9;

        utterance.onend = () => setVoiceStatus('Ready');
        utterance.onerror = () => setVoiceStatus('Ready');

        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
    } catch (error) {
        console.warn('Browser TTS fallback failed:', error);
        setVoiceStatus('Ready');
    }
}

function setVoiceStatus(status) {
    if (!voiceStatusText || !voiceDot || !voiceWave) return;

    voiceStatusText.textContent = status;

    if (status === 'Speaking') {
        voiceDot.classList.add('active');
        voiceWave.classList.remove('hidden');
    } else {
        voiceDot.classList.remove('active');
        voiceWave.classList.add('hidden');
    }
}

function toggleSpeaker() {
    isSpeakerEnabled = !isSpeakerEnabled;
    
    if (isSpeakerEnabled) {
        speakerBtn.classList.add('active');
        setVoiceStatus('Ready');
        showToast('Voice enabled', 'success');
    } else {
        speakerBtn.classList.remove('active');
        audioPlayer.pause();
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
        setVoiceStatus('Muted');
        showToast('Voice disabled', 'success');
    }
}

// ==================== LANGUAGE MANAGEMENT ====================

function updateLanguage(languageCode) {
    currentLanguage = languageCode.toLowerCase().substring(0, 2);
    currentLanguageName = languageCodes[currentLanguage] || 'Unknown';
    
    langCode.textContent = currentLanguage.toUpperCase();
    langName.textContent = currentLanguageName;
    
    // Try to update speech recognition language
    try {
        const langMap = {
            'en': 'en-US',
            'es': 'es-ES',
            'fr': 'fr-FR',
            'de': 'de-DE',
            'it': 'it-IT',
            'pt': 'pt-PT',
            'ja': 'ja-JP',
            'ko': 'ko-KR',
            'zh': 'zh-CN',
            'hi': 'hi-IN',
            'ar': 'ar-SA',
            'ru': 'ru-RU',
            'pl': 'pl-PL',
            'tr': 'tr-TR',
            'nl': 'nl-NL',
            'sv': 'sv-SE'
        };
        
        speechRecognition.lang = langMap[currentLanguage] || 'en-US';
    } catch (error) {
        console.warn('Could not update speech recognition language:', error);
    }
}

// ==================== UTILITY FUNCTIONS ====================

function generateSessionId() {
    sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    toastContainer.appendChild(toast);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        toast.classList.add('hide');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 4000);
}

// ==================== ERROR HANDLING ====================

window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    showToast('An unexpected error occurred', 'error');
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled rejection:', event.reason);
    showToast('An error occurred: ' + event.reason, 'error');
});

// ==================== STARTUP MESSAGE ====================

setTimeout(() => {
    console.log('✅ J.A.R.V.I.S. Ready');
    console.log(`📝 Speak or type in the input box`);
    console.log(`🎤 Use microphone button for voice input`);
    console.log(`🔊 Speaker button toggles voice output`);
}, 3000);

audioPlayer.addEventListener('play', () => setVoiceStatus('Speaking'));
audioPlayer.addEventListener('ended', () => setVoiceStatus('Ready'));
audioPlayer.addEventListener('pause', () => {
    if (isSpeakerEnabled) {
        setVoiceStatus('Ready');
    }
});
