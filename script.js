// AI Mood Board Generator - Main JavaScript
class MoodBoardGenerator {
    constructor() {
        this.elements = {
            promptInput: document.getElementById('promptInput'),
            generateBtn: document.getElementById('generateBtn'),
            loadingSpinner: document.getElementById('loadingSpinner'),
            loadingOverlay: document.getElementById('loadingOverlay'),
            moodBoardSection: document.getElementById('moodBoardSection'),
            moodBoard: document.getElementById('moodBoard'),
            colorsGrid: document.getElementById('colorsGrid'),
            sampleText: document.getElementById('sampleText'),
            fontName: document.getElementById('fontName'),
            keywordsGrid: document.getElementById('keywordsGrid'),
            inspirationQuote: document.getElementById('inspirationQuote'),
            errorMessage: document.getElementById('errorMessage'),
            btnText: document.querySelector('.btn-text')
        };

        this.currentTheme = { ...CONFIG.ui.defaultTheme };
        
        // Initialize AI integration
        this.aiIntegration = new AIIntegration();
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.setupEnterKeyHandler();
        this.loadGoogleFonts();
    }

    bindEvents() {
        this.elements.generateBtn.addEventListener('click', () => this.generateMoodBoard());
        this.elements.promptInput.addEventListener('input', () => this.validateInput());
    }

    setupEnterKeyHandler() {
        this.elements.promptInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !this.elements.generateBtn.disabled) {
                this.generateMoodBoard();
            }
        });
    }

    validateInput() {
        const prompt = this.elements.promptInput.value.trim();
        const isValid = prompt.length >= 3;
        
        this.elements.generateBtn.disabled = !isValid;
        this.hideError();
        
        return isValid;
    }

    async generateMoodBoard() {
        const prompt = this.elements.promptInput.value.trim();
        
        if (!this.validateInput()) {
            this.showError('Please enter a valid prompt (at least 3 characters)');
            return;
        }

        this.showLoading();
        this.hideError();

        try {
            // Use the AI integration to get mood board data
            const moodBoardData = await this.aiIntegration.callAIApi(prompt);
            
            // Apply the generated theme
            this.applyMoodBoard(moodBoardData);
            
            // Show the mood board with animation
            this.showMoodBoard();
            
            // Log the source of the response for debugging
            console.log(`Mood board generated using: ${moodBoardData.source}`);
            
        } catch (error) {
            console.error('Error generating mood board:', error);
            this.showError('Failed to generate mood board. Please try again.');
        } finally {
            this.hideLoading();
        }
    }

    async loadGoogleFonts() {
        // Preload fonts from config
        CONFIG.preloadFonts.forEach(font => {
            const link = document.createElement('link');
            link.href = `https://fonts.googleapis.com/css2?family=${font.replace(' ', '+')}:wght@300;400;500;600;700&display=swap`;
            link.rel = 'stylesheet';
            document.head.appendChild(link);
        });
    }

    applyMoodBoard(data) {
        // Update color palette
        this.updateColorPalette(data.colors);
        
        // Update typography
        this.updateTypography(data.font);
        
        // Update keywords
        this.updateKeywords(data.keywords);
        
        // Update inspiration quote
        this.updateInspiration(data.quote);
        
        // Update theme colors
        this.updateThemeColors(data.colors);
    }

    updateColorPalette(colors) {
        this.elements.colorsGrid.innerHTML = '';
        
        colors.forEach((color, index) => {
            const colorSwatch = document.createElement('div');
            colorSwatch.className = 'color-swatch fade-in';
            colorSwatch.style.backgroundColor = color;
            colorSwatch.style.animationDelay = `${index * CONFIG.ui.colorSwatchDelay}ms`;
            
            const colorInfo = document.createElement('div');
            colorInfo.className = 'color-info';
            colorInfo.textContent = color.toUpperCase();
            
            colorSwatch.appendChild(colorInfo);
            
            // Add click to copy functionality
            colorSwatch.addEventListener('click', () => this.copyToClipboard(color));
            
            this.elements.colorsGrid.appendChild(colorSwatch);
        });
    }

    updateTypography(fontName) {
        // Load the font if not already loaded
        this.loadFont(fontName);
        
        // Update the sample text with the new font
        this.elements.sampleText.style.fontFamily = `'${fontName}', serif`;
        this.elements.fontName.textContent = fontName;
        
        // Add animation
        this.elements.sampleText.classList.add('slide-up');
        setTimeout(() => this.elements.sampleText.classList.remove('slide-up'), CONFIG.ui.animationDuration);
    }

    loadFont(fontName) {
        // Check if font is already loaded
        if (document.fonts.check(`12px "${fontName}"`)) {
            return;
        }

        // Load the font
        const link = document.createElement('link');
        link.href = `https://fonts.googleapis.com/css2?family=${fontName.replace(' ', '+')}:wght@300;400;500;600;700&display=swap`;
        link.rel = 'stylesheet';
        document.head.appendChild(link);
    }

    updateKeywords(keywords) {
        this.elements.keywordsGrid.innerHTML = '';
        
        keywords.forEach((keyword, index) => {
            const keywordTag = document.createElement('span');
            keywordTag.className = 'keyword-tag fade-in';
            keywordTag.textContent = keyword;
            keywordTag.style.animationDelay = `${index * CONFIG.ui.keywordDelay}ms`;
            
            this.elements.keywordsGrid.appendChild(keywordTag);
        });
    }

    updateInspiration(quote) {
        this.elements.inspirationQuote.textContent = `"${quote}"`;
        this.elements.inspirationQuote.classList.add('slide-up');
        setTimeout(() => this.elements.inspirationQuote.classList.remove('slide-up'), CONFIG.ui.animationDuration);
    }

    updateThemeColors(colors) {
        // Update CSS custom properties with new colors
        const root = document.documentElement;
        
        if (colors.length >= 4) {
            root.style.setProperty('--primary-color', colors[0]);
            root.style.setProperty('--secondary-color', colors[1]);
            root.style.setProperty('--accent-color', colors[2]);
            root.style.setProperty('--gradient-start', colors[0]);
            root.style.setProperty('--gradient-end', colors[1]);
        }
    }

    showMoodBoard() {
        this.elements.moodBoardSection.classList.add('visible');
        this.elements.moodBoard.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    }

    showLoading() {
        this.elements.loadingSpinner.classList.add('active');
        this.elements.generateBtn.disabled = true;
        if (this.elements.btnText) this.elements.btnText.textContent = 'Generating...';
        this.elements.loadingOverlay.classList.add('show');
    }

    hideLoading() {
        this.elements.loadingSpinner.classList.remove('active');
        this.elements.generateBtn.disabled = false;
        if (this.elements.btnText) this.elements.btnText.textContent = 'Generate Mood Board';
        this.elements.loadingOverlay.classList.remove('show');
    }

    showError(message) {
        this.elements.errorMessage.textContent = message;
        this.elements.errorMessage.classList.add('show');
    }

    hideError() {
        this.elements.errorMessage.classList.remove('show');
    }

    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            
            // Show visual feedback
            const event = new CustomEvent('colorCopied', { detail: text });
            document.dispatchEvent(event);
            
            // Add copied animation
            const colorSwatches = document.querySelectorAll('.color-swatch');
            colorSwatches.forEach(swatch => {
                if (swatch.style.backgroundColor === text) {
                    swatch.classList.add('copied');
                    setTimeout(() => swatch.classList.remove('copied'), 300);
                }
            });
            
        } catch (err) {
            console.error('Failed to copy color:', err);
            this.showError('Failed to copy color to clipboard');
        }
    }
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    const moodBoardGenerator = new MoodBoardGenerator();
    
    // Add some example prompts for inspiration
    const examplePrompts = [
        'A tranquil forest in the fog',
        'Vibrant retro-future city',
        'Cozy evening at home',
        'Modern minimalist workspace',
        'Retro diner aesthetic',
        'Ocean waves at sunset',
        'Golden hour photography',
        'Deep forest exploration',
        'Urban street art scene',
        'Futuristic space station',
        'Romantic garden wedding',
        'Adventure mountain climbing',
        'Mystical fairy tale forest',
        'Tropical island paradise',
        'Cosmic galaxy exploration'
    ];
    
    // Add example prompts to the input placeholder on focus
    const promptInput = document.getElementById('promptInput');
    let currentExampleIndex = 0;
    
    promptInput.addEventListener('focus', () => {
        if (!promptInput.value) {
            promptInput.placeholder = `Try: ${examplePrompts[currentExampleIndex]}`;
        }
    });
    
    promptInput.addEventListener('blur', () => {
        if (!promptInput.value) {
            promptInput.placeholder = "Describe your mood or concept (e.g., 'A tranquil forest in the fog', 'Vibrant retro-future city')";
        }
    });
    
    // Cycle through examples when clicking the input
    promptInput.addEventListener('click', () => {
        if (!promptInput.value) {
            currentExampleIndex = (currentExampleIndex + 1) % examplePrompts.length;
            promptInput.placeholder = `Try: ${examplePrompts[currentExampleIndex]}`;
        }
    });
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + Enter to generate
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            moodBoardGenerator.generateMoodBoard();
        }
        
        // Escape to clear input
        if (e.key === 'Escape') {
            promptInput.value = '';
            promptInput.focus();
        }
    });
    
    // Add color copied notification
    document.addEventListener('colorCopied', (e) => {
        // You could add a toast notification here
        console.log(`Color ${e.detail} copied to clipboard!`);
    });
});

// Add service worker for offline functionality (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
} 