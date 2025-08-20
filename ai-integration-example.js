// AI Integration for Mood Board Generator
// Uses Hugging Face's free inference API

class AIIntegration {
    constructor() {
        // Hugging Face endpoint and optional token from config
        const hfConfig = (window.CONFIG && window.CONFIG.api && window.CONFIG.api.huggingface) ? window.CONFIG.api.huggingface : {};
        this.huggingFaceEndpoint = hfConfig.endpoint || 'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium';
        this.huggingFaceToken = hfConfig.token || '';
    }

    // Main AI call method - tries real AI first, falls back to predefined responses
    async callAIApi(prompt) {
        try {
            // Try Hugging Face API first
            const aiResponse = await this.callHuggingFace(prompt);
            if (aiResponse && this.validateAIResponse(aiResponse)) {
                return aiResponse;
            }
        } catch (error) {
            console.warn('Hugging Face API failed, using fallback...', error);
        }

        // Fallback to predefined responses
        return this.callFallback(prompt);
    }

    // Hugging Face Inference API
    async callHuggingFace(prompt) {
        try {
            const headers = { 'Content-Type': 'application/json' };
            if (this.huggingFaceToken) {
                headers['Authorization'] = `Bearer ${this.huggingFaceToken}`;
            }

            const response = await fetch(this.huggingFaceEndpoint, {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    inputs: `Generate a mood board for: ${prompt}. \nColors: 4 hex codes. Font: Google Font name. \nKeywords: 3 design terms. Quote: inspirational.`,
                    parameters: {
                        max_length: 150,
                        temperature: 0.8,
                        return_full_text: false
                    }
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            
            // Parse the AI response and convert to our format
            return this.parseHuggingFaceResponse(data, prompt);

        } catch (error) {
            console.error('Hugging Face API Error:', error);
            throw error;
        }
    }

    // Parse Hugging Face response and convert to mood board format
    parseHuggingFaceResponse(data, originalPrompt) {
        try {
            const responseText = data[0]?.generated_text || '';
            
            // Extract colors from the response (look for hex patterns)
            const colorMatches = responseText.match(/#[0-9A-Fa-f]{6}/g) || [];
            const colors = colorMatches.slice(0, 4);
            
            // If we don't have enough colors, generate some based on the prompt
            while (colors.length < 4) {
                colors.push(this.generateColorFromPrompt(originalPrompt, colors.length));
            }

            // Extract or generate font based on prompt mood
            const font = this.selectFontFromPrompt(originalPrompt);
            
            // Extract or generate keywords
            const keywords = this.extractKeywordsFromPrompt(originalPrompt);
            
            // Extract or generate quote
            const quote = this.extractQuoteFromResponse(responseText, originalPrompt);

            return {
                colors: colors,
                font: font,
                keywords: keywords,
                quote: quote,
                prompt: originalPrompt,
                source: this.huggingFaceToken ? 'hugging-face-ai' : 'hugging-face-free+heuristics'
            };

        } catch (error) {
            console.error('Failed to parse Hugging Face response:', error);
            throw error;
        }
    }

    // Generate colors based on prompt keywords
    generateColorFromPrompt(prompt, index) {
        const promptLower = prompt.toLowerCase();
        
        // Color palettes based on common themes
        const colorThemes = {
            'tranquil': ['#2d5a27', '#7fb069', '#a7c957', '#f2e8cf'],
            'vibrant': ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4'],
            'cozy': ['#8b4513', '#d2691e', '#f4a460', '#deb887'],
            'modern': ['#2c3e50', '#34495e', '#3498db', '#ecf0f1'],
            'retro': ['#e74c3c', '#f39c12', '#f1c40f', '#27ae60'],
            'ocean': ['#1e3a8a', '#3b82f6', '#06b6d4', '#67e8f9'],
            'sunset': ['#f97316', '#fb923c', '#fbbf24', '#fef3c7'],
            'forest': ['#14532d', '#16a34a', '#22c55e', '#bbf7d0'],
            'urban': ['#374151', '#6b7280', '#9ca3af', '#d1d5db'],
            'futuristic': ['#0ea5e9', '#06b6d4', '#8b5cf6', '#a855f7'],
            'romantic': ['#ec4899', '#f472b6', '#f9a8d4', '#fce7f3'],
            'adventure': ['#dc2626', '#ea580c', '#d97706', '#fbbf24'],
            'mystical': ['#7c3aed', '#8b5cf6', '#a855f7', '#c084fc'],
            'minimalist': ['#f8fafc', '#e2e8f0', '#cbd5e1', '#64748b'],
            'tropical': ['#059669', '#10b981', '#34d399', '#6ee7b7'],
            'cosmic': ['#0f172a', '#1e293b', '#334155', '#475569']
        };

        // Find matching theme
        for (const [theme, colors] of Object.entries(colorThemes)) {
            if (promptLower.includes(theme)) {
                return colors[index] || colors[0];
            }
        }

        // Default modern palette
        return ['#6366f1', '#8b5cf6', '#06b6d4', '#ecf0f1'][index] || '#6366f1';
    }

    // Select appropriate font based on prompt
    selectFontFromPrompt(prompt) {
        const promptLower = prompt.toLowerCase();
        
        const fontMappings = {
            'tranquil': 'Playfair Display',
            'vibrant': 'Poppins',
            'cozy': 'Merriweather',
            'modern': 'Roboto',
            'retro': 'Bebas Neue',
            'ocean': 'Open Sans',
            'sunset': 'Lora',
            'forest': 'Crimson Text',
            'urban': 'Inter',
            'futuristic': 'Orbitron',
            'romantic': 'Dancing Script',
            'adventure': 'Montserrat',
            'mystical': 'Cinzel',
            'minimalist': 'Source Sans Pro',
            'tropical': 'Quicksand',
            'cosmic': 'Space Grotesk'
        };

        for (const [theme, font] of Object.entries(fontMappings)) {
            if (promptLower.includes(theme)) {
                return font;
            }
        }

        return 'Inter'; // Default font
    }

    // Extract keywords from prompt
    extractKeywordsFromPrompt(prompt) {
        const promptLower = prompt.toLowerCase();
        
        const keywordMappings = {
            'tranquil': ['Serene', 'Natural', 'Peaceful'],
            'vibrant': ['Energetic', 'Bold', 'Dynamic'],
            'cozy': ['Warm', 'Comfortable', 'Inviting'],
            'modern': ['Clean', 'Minimal', 'Contemporary'],
            'retro': ['Vintage', 'Nostalgic', 'Classic'],
            'ocean': ['Calm', 'Deep', 'Flowing'],
            'sunset': ['Warm', 'Golden', 'Romantic'],
            'forest': ['Natural', 'Fresh', 'Organic'],
            'urban': ['Urban', 'Industrial', 'Gritty'],
            'futuristic': ['Futuristic', 'Tech', 'Innovative'],
            'romantic': ['Romantic', 'Dreamy', 'Elegant'],
            'adventure': ['Adventure', 'Exploration', 'Bold'],
            'mystical': ['Mystical', 'Magical', 'Enchanting'],
            'minimalist': ['Minimalist', 'Simple', 'Clean'],
            'tropical': ['Tropical', 'Fresh', 'Vibrant'],
            'cosmic': ['Cosmic', 'Space', 'Infinite']
        };

        for (const [theme, keywords] of Object.entries(keywordMappings)) {
            if (promptLower.includes(theme)) {
                return keywords;
            }
        }

        return ['Creative', 'Inspiring', 'Beautiful'];
    }

    // Extract quote from AI response or use default
    extractQuoteFromResponse(responseText, prompt) {
        // Try to extract a quote from the AI response
        const quoteMatch = responseText.match(/"([^"]+)"/);
        if (quoteMatch) {
            return quoteMatch[1];
        }

        // Default quotes based on theme
        const quoteMappings = {
            'tranquil': 'In nature, nothing is perfect and everything is perfect.',
            'vibrant': 'Color is a power which directly influences the soul.',
            'cozy': 'Home is where the heart is.',
            'modern': 'Less is more.',
            'retro': 'Everything old is new again.',
            'ocean': 'The ocean is a mighty harmonist.',
            'sunset': 'Sunsets are proof that endings can often be beautiful too.',
            'forest': 'The clearest way into the Universe is through a forest wilderness.',
            'urban': 'The city is not a concrete jungle, it is a human zoo.',
            'futuristic': 'The future belongs to those who believe in the beauty of their dreams.',
            'romantic': 'Love is composed of a single soul inhabiting two bodies.',
            'adventure': 'Adventure is worthwhile in itself.',
            'mystical': 'Magic is believing in yourself, if you can do that, you can make anything happen.',
            'minimalist': 'Simplicity is the ultimate sophistication.',
            'tropical': 'Life is better in flip flops.',
            'cosmic': 'The cosmos is within us. We are made of star-stuff.'
        };

        const promptLower = prompt.toLowerCase();
        for (const [theme, quote] of Object.entries(quoteMappings)) {
            if (promptLower.includes(theme)) {
                return quote;
            }
        }

        return 'Design is the silent ambassador of your brand.';
    }

    // Fallback to predefined responses
    callFallback(prompt) {
        const promptLower = prompt.toLowerCase();
        
        // Use the existing config-based approach
        for (const [responseType, keywords] of Object.entries(CONFIG.keywordMappings)) {
            if (keywords.some(keyword => promptLower.includes(keyword))) {
                const selectedResponse = CONFIG.aiResponses[responseType];
                return {
                    colors: selectedResponse.colors,
                    font: selectedResponse.font,
                    keywords: selectedResponse.keywords,
                    quote: selectedResponse.quote,
                    prompt: prompt,
                    source: 'fallback'
                };
            }
        }

        // Default response
        return {
            colors: ['#6366f1', '#8b5cf6', '#06b6d4', '#ecf0f1'],
            font: 'Inter',
            keywords: ['Modern', 'Clean', 'Professional'],
            quote: 'Design is the silent ambassador of your brand.',
            prompt: prompt,
            source: 'default'
        };
    }

    // Validate AI response structure
    validateAIResponse(response) {
        const required = ['colors', 'font', 'keywords', 'quote'];
        return required.every(key => 
            response[key] && 
            (Array.isArray(response[key]) || typeof response[key] === 'string')
        );
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AIIntegration };
} else {
    // Make available globally for browser use
    window.AIIntegration = AIIntegration;
} 