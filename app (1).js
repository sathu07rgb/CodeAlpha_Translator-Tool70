// Language data
const languages = [
    {"name": "Auto-detect", "code": "auto"},
    {"name": "English", "code": "en"},
    {"name": "Chinese (Simplified)", "code": "zh-CN"},
    {"name": "Chinese (Traditional)", "code": "zh-TW"},
    {"name": "Spanish", "code": "es"},
    {"name": "Hindi", "code": "hi"},
    {"name": "Arabic", "code": "ar"},
    {"name": "Bengali", "code": "bn"},
    {"name": "Portuguese", "code": "pt"},
    {"name": "Russian", "code": "ru"},
    {"name": "Urdu", "code": "ur"},
    {"name": "Indonesian", "code": "id"},
    {"name": "German", "code": "de"},
    {"name": "Japanese", "code": "ja"},
    {"name": "French", "code": "fr"},
    {"name": "Turkish", "code": "tr"},
    {"name": "Korean", "code": "ko"},
    {"name": "Vietnamese", "code": "vi"},
    {"name": "Italian", "code": "it"},
    {"name": "Tamil", "code": "ta"},
    {"name": "Thai", "code": "th"},
    {"name": "Gujarati", "code": "gu"},
    {"name": "Polish", "code": "pl"},
    {"name": "Ukrainian", "code": "uk"},
    {"name": "Persian", "code": "fa"},
    {"name": "Malay", "code": "ms"},
    {"name": "Telugu", "code": "te"},
    {"name": "Marathi", "code": "mr"},
    {"name": "Swahili", "code": "sw"},
    {"name": "Amharic", "code": "am"},
    {"name": "Nepali", "code": "ne"},
    {"name": "Sinhala", "code": "si"},
    {"name": "Khmer", "code": "km"},
    {"name": "Lao", "code": "lo"},
    {"name": "Myanmar", "code": "my"},
    {"name": "Georgian", "code": "ka"},
    {"name": "Armenian", "code": "hy"},
    {"name": "Hebrew", "code": "he"},
    {"name": "Yiddish", "code": "yi"},
    {"name": "Afrikaans", "code": "af"},
    {"name": "Dutch", "code": "nl"},
    {"name": "Swedish", "code": "sv"},
    {"name": "Norwegian", "code": "no"},
    {"name": "Danish", "code": "da"},
    {"name": "Finnish", "code": "fi"},
    {"name": "Greek", "code": "el"},
    {"name": "Czech", "code": "cs"},
    {"name": "Hungarian", "code": "hu"},
    {"name": "Romanian", "code": "ro"},
    {"name": "Bulgarian", "code": "bg"},
    {"name": "Croatian", "code": "hr"},
    {"name": "Serbian", "code": "sr"},
    {"name": "Slovak", "code": "sk"},
    {"name": "Slovenian", "code": "sl"},
    {"name": "Lithuanian", "code": "lt"},
    {"name": "Latvian", "code": "lv"},
    {"name": "Estonian", "code": "et"}
];

// Sample phrases for demo
const samplePhrases = [
    {"en": "Hello, how are you?", "es": "Hola, ¿cómo estás?", "fr": "Bonjour, comment allez-vous?", "de": "Hallo, wie geht es dir?"},
    {"en": "Thank you", "es": "Gracias", "fr": "Merci", "de": "Danke"},
    {"en": "Good morning", "es": "Buenos días", "fr": "Bonjour", "de": "Guten Morgen"},
    {"en": "Welcome", "es": "Bienvenido", "fr": "Bienvenue", "de": "Willkommen"},
    {"en": "Goodbye", "es": "Adiós", "fr": "Au revoir", "de": "Auf Wiedersehen"}
];

// Common translations for demo purposes
const commonTranslations = {
    "hello": {
        "es": "hola",
        "fr": "bonjour", 
        "de": "hallo",
        "zh-CN": "你好",
        "ja": "こんにちは",
        "ar": "مرحبا",
        "hi": "नमस्ते",
        "ru": "привет",
        "pt": "olá",
        "it": "ciao"
    },
    "thank you": {
        "es": "gracias",
        "fr": "merci",
        "de": "danke",
        "zh-CN": "谢谢",
        "ja": "ありがとう",
        "ar": "شكرا",
        "hi": "धन्यवाद",
        "ru": "спасибо",
        "pt": "obrigado",
        "it": "grazie"
    },
    "good morning": {
        "es": "buenos días",
        "fr": "bonjour",
        "de": "guten morgen",
        "zh-CN": "早上好",
        "ja": "おはよう",
        "ar": "صباح الخير",
        "hi": "सुप्रभात",
        "ru": "доброе утро",
        "pt": "bom dia",
        "it": "buongiorno"
    },
    "hello, how are you?": {
        "es": "Hola, ¿cómo estás?",
        "fr": "Bonjour, comment allez-vous?",
        "de": "Hallo, wie geht es dir?",
        "zh-CN": "你好，你好吗？",
        "ja": "こんにちは、元気ですか？",
        "ar": "مرحبا، كيف حالك؟",
        "hi": "नमस्ते, आप कैसे हैं?",
        "ru": "Привет, как дела?",
        "pt": "Olá, como vai?",
        "it": "Ciao, come stai?"
    },
    "welcome": {
        "es": "bienvenido",
        "fr": "bienvenue",
        "de": "willkommen",
        "zh-CN": "欢迎",
        "ja": "いらっしゃいませ",
        "ar": "أهلا وسهلا",
        "hi": "स्वागत है",
        "ru": "добро пожаловать",
        "pt": "bem-vindo",
        "it": "benvenuto"
    },
    "goodbye": {
        "es": "adiós",
        "fr": "au revoir",
        "de": "auf wiedersehen",
        "zh-CN": "再见",
        "ja": "さようなら",
        "ar": "مع السلامة",
        "hi": "अलविदा",
        "ru": "до свидания",
        "pt": "tchau",
        "it": "ciao"
    }
};

class LanguageTranslator {
    constructor() {
        this.initializeElements();
        this.populateLanguageSelects();
        this.populateSamplePhrases();
        this.bindEvents();
        this.updateCharacterCount();
    }

    initializeElements() {
        this.sourceLangSelect = document.getElementById('source-lang');
        this.targetLangSelect = document.getElementById('target-lang');
        this.sourceTextarea = document.getElementById('source-text');
        this.targetTextarea = document.getElementById('target-text');
        this.translateBtn = document.getElementById('translate-btn');
        this.swapBtn = document.getElementById('swap-btn');
        this.clearBtn = document.getElementById('clear-btn');
        this.copyBtn = document.getElementById('copy-btn');
        this.charCounter = document.getElementById('char-counter');
        this.detectedLang = document.getElementById('detected-lang');
        this.phrasesGrid = document.getElementById('phrases-grid');
    }

    populateLanguageSelects() {
        // Clear existing options
        this.sourceLangSelect.innerHTML = '';
        this.targetLangSelect.innerHTML = '';

        // Populate source language (with auto-detect)
        languages.forEach(lang => {
            const option = document.createElement('option');
            option.value = lang.code;
            option.textContent = lang.name;
            this.sourceLangSelect.appendChild(option);
        });

        // Populate target language (without auto-detect)
        languages.slice(1).forEach(lang => {
            const option = document.createElement('option');
            option.value = lang.code;
            option.textContent = lang.name;
            this.targetLangSelect.appendChild(option);
        });

        // Set default values
        this.sourceLangSelect.value = 'auto';
        this.targetLangSelect.value = 'es'; // Spanish as default target
    }

    populateSamplePhrases() {
        this.phrasesGrid.innerHTML = ''; // Clear existing phrases

        samplePhrases.forEach((phrase, index) => {
            const phraseCard = document.createElement('div');
            phraseCard.className = 'phrase-card';
            phraseCard.setAttribute('data-phrase-index', index);
            
            const original = document.createElement('div');
            original.className = 'phrase-original';
            original.textContent = phrase.en;
            
            const translations = document.createElement('div');
            translations.className = 'phrase-translations';
            
            Object.keys(phrase).filter(lang => lang !== 'en').forEach(lang => {
                const translation = document.createElement('div');
                translation.className = 'phrase-translation';
                const langName = this.getLanguageName(lang);
                translation.innerHTML = `<strong>${langName}:</strong> ${phrase[lang]}`;
                translations.appendChild(translation);
            });
            
            phraseCard.appendChild(original);
            phraseCard.appendChild(translations);
            
            // Add click event listener
            phraseCard.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.sourceTextarea.value = phrase.en;
                this.updateCharacterCount();
                this.sourceLangSelect.value = 'en';
                this.clearTranslation();
                this.sourceTextarea.focus();
            });
            
            this.phrasesGrid.appendChild(phraseCard);
        });
    }

    getLanguageName(code) {
        const lang = languages.find(l => l.code === code);
        return lang ? lang.name : code;
    }

    bindEvents() {
        // Input events
        this.sourceTextarea.addEventListener('input', () => {
            this.updateCharacterCount();
            this.clearTranslation();
        });

        // Language change events
        this.sourceLangSelect.addEventListener('change', () => {
            this.clearTranslation();
        });

        this.targetLangSelect.addEventListener('change', () => {
            this.clearTranslation();
        });

        // Button events
        this.translateBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.handleTranslation();
        });

        this.swapBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.swapLanguages();
        });

        this.clearBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.clearAll();
        });

        this.copyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.copyTranslation();
        });

        // Keyboard shortcuts
        this.sourceTextarea.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') {
                e.preventDefault();
                this.handleTranslation();
            }
        });
    }

    updateCharacterCount() {
        const count = this.sourceTextarea.value.length;
        this.charCounter.textContent = `${count} character${count !== 1 ? 's' : ''}`;
    }

    clearTranslation() {
        this.targetTextarea.value = '';
        this.detectedLang.textContent = '';
        this.copyBtn.disabled = true;
    }

    clearAll() {
        this.sourceTextarea.value = '';
        this.clearTranslation();
        this.updateCharacterCount();
        this.sourceTextarea.focus();
    }

    async handleTranslation() {
        const sourceText = this.sourceTextarea.value.trim();
        const sourceLang = this.sourceLangSelect.value;
        const targetLang = this.targetLangSelect.value;

        if (!sourceText) {
            this.showMessage('Please enter text to translate.', 'error');
            return;
        }

        if (sourceLang !== 'auto' && sourceLang === targetLang) {
            this.showMessage('Source and target languages cannot be the same.', 'error');
            return;
        }

        this.setLoadingState(true);

        try {
            // Simulate API delay
            await this.delay(800 + Math.random() * 400);
            
            const result = this.mockTranslation(sourceText, sourceLang, targetLang);
            this.displayTranslationResult(result);
        } catch (error) {
            this.showMessage('Translation failed. Please try again.', 'error');
        } finally {
            this.setLoadingState(false);
        }
    }

    mockTranslation(text, sourceLang, targetLang) {
        const lowerText = text.toLowerCase().trim();
        
        // Simulate language detection
        let detectedLang = sourceLang;
        if (sourceLang === 'auto') {
            detectedLang = this.detectLanguage(text);
        }

        // Check for common translations
        let translation = '';
        if (commonTranslations[lowerText] && commonTranslations[lowerText][targetLang]) {
            translation = commonTranslations[lowerText][targetLang];
            // Capitalize first letter to match input
            if (text.charAt(0) === text.charAt(0).toUpperCase()) {
                translation = translation.charAt(0).toUpperCase() + translation.slice(1);
            }
        } else {
            // Generate demo translation
            const targetLangName = this.getLanguageName(targetLang);
            if (text.length > 100) {
                translation = `This would be the ${targetLangName} translation of your longer text. In a real implementation, this would connect to translation APIs like Google Translate, Microsoft Translator, or DeepL to provide accurate translations.`;
            } else {
                translation = `[${targetLangName} translation]: "${text}"`;
            }
        }

        return {
            translatedText: translation,
            detectedLanguage: detectedLang,
            confidence: Math.random() * 0.3 + 0.7 // Random confidence between 70-100%
        };
    }

    detectLanguage(text) {
        // Simple language detection based on Unicode ranges and patterns
        const patterns = {
            'zh-CN': /[\u4e00-\u9fff]/,
            'ar': /[\u0600-\u06ff]/,
            'ja': /[\u3040-\u309f\u30a0-\u30ff]/,
            'ko': /[\uac00-\ud7af]/,
            'hi': /[\u0900-\u097f]/,
            'th': /[\u0e00-\u0e7f]/,
            'he': /[\u0590-\u05ff]/,
            'ru': /[\u0400-\u04ff]/,
            'el': /[\u0370-\u03ff]/
        };

        for (const [lang, pattern] of Object.entries(patterns)) {
            if (pattern.test(text)) {
                return lang;
            }
        }

        // Check for common English words
        const englishWords = ['the', 'and', 'you', 'that', 'was', 'for', 'are', 'with', 'his', 'they'];
        const words = text.toLowerCase().split(/\s+/);
        const englishMatches = words.filter(word => englishWords.includes(word)).length;
        
        if (englishMatches > 0) {
            return 'en';
        }

        return 'en'; // Default to English
    }

    displayTranslationResult(result) {
        this.targetTextarea.value = result.translatedText;
        this.copyBtn.disabled = false;

        if (this.sourceLangSelect.value === 'auto') {
            const detectedLangName = this.getLanguageName(result.detectedLanguage);
            const confidence = Math.round(result.confidence * 100);
            this.detectedLang.textContent = `Detected: ${detectedLangName} (${confidence}%)`;
        }

        this.showMessage('Translation completed!', 'success');
    }

    swapLanguages() {
        const sourceLang = this.sourceLangSelect.value;
        const targetLang = this.targetLangSelect.value;
        const sourceText = this.sourceTextarea.value;
        const targetText = this.targetTextarea.value;

        if (sourceLang === 'auto') {
            this.showMessage('Cannot swap when auto-detect is selected.', 'error');
            return;
        }

        // Swap languages
        this.sourceLangSelect.value = targetLang;
        this.targetLangSelect.value = sourceLang;

        // Swap texts if target has content and it's not a demo message
        if (targetText && !targetText.startsWith('[') && !targetText.includes('would be the')) {
            this.sourceTextarea.value = targetText;
            this.targetTextarea.value = sourceText;
        }

        this.updateCharacterCount();
        this.detectedLang.textContent = '';
        this.copyBtn.disabled = !this.targetTextarea.value;
        
        this.showMessage('Languages swapped!', 'success');
    }

    async copyTranslation() {
        const textToCopy = this.targetTextarea.value;
        if (!textToCopy) {
            this.showMessage('No translation to copy.', 'error');
            return;
        }

        try {
            await navigator.clipboard.writeText(textToCopy);
            this.showMessage('Translation copied to clipboard!', 'success');
        } catch (error) {
            // Fallback for older browsers
            this.targetTextarea.select();
            document.execCommand('copy');
            this.showMessage('Translation copied to clipboard!', 'success');
        }
    }

    setLoadingState(loading) {
        if (loading) {
            this.translateBtn.textContent = 'Translating...';
            this.translateBtn.disabled = true;
            document.querySelector('.translator-main').classList.add('loading');
        } else {
            this.translateBtn.textContent = 'Translate';
            this.translateBtn.disabled = false;
            document.querySelector('.translator-main').classList.remove('loading');
        }
    }

    showMessage(text, type) {
        // Remove existing messages
        const existingMessages = document.querySelectorAll('.error-message, .success-message');
        existingMessages.forEach(msg => msg.remove());

        // Create new message
        const message = document.createElement('div');
        message.className = `${type}-message`;
        message.textContent = text;

        // Insert after translate button
        const translateSection = document.querySelector('.translate-section');
        translateSection.appendChild(message);

        // Remove message after 4 seconds
        setTimeout(() => {
            if (message.parentNode) {
                message.remove();
            }
        }, 4000);
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize the translator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new LanguageTranslator();
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
            case 'k':
                e.preventDefault();
                document.getElementById('source-text').focus();
                break;
        }
    }
});