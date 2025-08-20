// AI Mood Board Generator - Configuration
// This file contains all the customizable settings for the application

const CONFIG = {
    // AI Response Templates
    // Add or modify these to customize the AI responses
    aiResponses: {
        'tranquil': {
            colors: ['#2d5a27', '#7fb069', '#a7c957', '#f2e8cf'],
            font: 'Playfair Display',
            keywords: ['Serene', 'Natural', 'Peaceful'],
            quote: 'In nature, nothing is perfect and everything is perfect.',
            description: 'Earthy greens and natural tones for a peaceful, organic feel'
        },
        'vibrant': {
            colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4'],
            font: 'Poppins',
            keywords: ['Energetic', 'Bold', 'Dynamic'],
            quote: 'Color is a power which directly influences the soul.',
            description: 'Bold, energetic colors for high-impact designs'
        },
        'cozy': {
            colors: ['#8b4513', '#d2691e', '#f4a460', '#deb887'],
            font: 'Merriweather',
            keywords: ['Warm', 'Comfortable', 'Inviting'],
            quote: 'Home is where the heart is.',
            description: 'Warm, inviting tones for comfortable, homey designs'
        },
        'modern': {
            colors: ['#2c3e50', '#34495e', '#3498db', '#ecf0f1'],
            font: 'Roboto',
            keywords: ['Clean', 'Minimal', 'Contemporary'],
            quote: 'Less is more.',
            description: 'Clean, sophisticated colors for modern, minimal designs'
        },
        'retro': {
            colors: ['#e74c3c', '#f39c12', '#f1c40f', '#27ae60'],
            font: 'Bebas Neue',
            keywords: ['Vintage', 'Nostalgic', 'Classic'],
            quote: 'Everything old is new again.',
            description: 'Bold retro colors for vintage, nostalgic designs'
        },
        'ocean': {
            colors: ['#1e3a8a', '#3b82f6', '#06b6d4', '#67e8f9'],
            font: 'Open Sans',
            keywords: ['Calm', 'Deep', 'Flowing'],
            quote: 'The ocean is a mighty harmonist.',
            description: 'Deep blues and teals for calm, oceanic themes'
        },
        'sunset': {
            colors: ['#f97316', '#fb923c', '#fbbf24', '#fef3c7'],
            font: 'Lora',
            keywords: ['Warm', 'Golden', 'Romantic'],
            quote: 'Sunsets are proof that endings can often be beautiful too.',
            description: 'Warm sunset colors for romantic, golden hour vibes'
        },
        'forest': {
            colors: ['#14532d', '#16a34a', '#22c55e', '#bbf7d0'],
            font: 'Crimson Text',
            keywords: ['Natural', 'Fresh', 'Organic'],
            quote: 'The clearest way into the Universe is through a forest wilderness.',
            description: 'Rich forest greens for natural, organic designs'
        },
        'urban': {
            colors: ['#374151', '#6b7280', '#9ca3af', '#d1d5db'],
            font: 'Inter',
            keywords: ['Urban', 'Industrial', 'Gritty'],
            quote: 'The city is not a concrete jungle, it is a human zoo.',
            description: 'Urban grays and industrial tones for city-inspired designs'
        },
        'futuristic': {
            colors: ['#0ea5e9', '#06b6d4', '#8b5cf6', '#a855f7'],
            font: 'Orbitron',
            keywords: ['Futuristic', 'Tech', 'Innovative'],
            quote: 'The future belongs to those who believe in the beauty of their dreams.',
            description: 'Electric blues and purples for futuristic, tech-inspired designs'
        },
        'romantic': {
            colors: ['#ec4899', '#f472b6', '#f9a8d4', '#fce7f3'],
            font: 'Dancing Script',
            keywords: ['Romantic', 'Dreamy', 'Elegant'],
            quote: 'Love is composed of a single soul inhabiting two bodies.',
            description: 'Soft pinks and roses for romantic, dreamy designs'
        },
        'adventure': {
            colors: ['#dc2626', '#ea580c', '#d97706', '#fbbf24'],
            font: 'Montserrat',
            keywords: ['Adventure', 'Exploration', 'Bold'],
            quote: 'Adventure is worthwhile in itself.',
            description: 'Bold oranges and reds for adventurous, exploratory themes'
        },
        'mystical': {
            colors: ['#7c3aed', '#8b5cf6', '#a855f7', '#c084fc'],
            font: 'Cinzel',
            keywords: ['Mystical', 'Magical', 'Enchanting'],
            quote: 'Magic is believing in yourself, if you can do that, you can make anything happen.',
            description: 'Deep purples and magentas for mystical, magical themes'
        },
        'minimalist': {
            colors: ['#f8fafc', '#e2e8f0', '#cbd5e1', '#64748b'],
            font: 'Source Sans Pro',
            keywords: ['Minimalist', 'Simple', 'Clean'],
            quote: 'Simplicity is the ultimate sophistication.',
            description: 'Neutral grays and whites for minimalist, simple designs'
        },
        'tropical': {
            colors: ['#059669', '#10b981', '#34d399', '#6ee7b7'],
            font: 'Quicksand',
            keywords: ['Tropical', 'Fresh', 'Vibrant'],
            quote: 'Life is better in flip flops.',
            description: 'Fresh greens and teals for tropical, vibrant themes'
        },
        'cosmic': {
            colors: ['#0f172a', '#1e293b', '#334155', '#475569'],
            font: 'Space Grotesk',
            keywords: ['Cosmic', 'Space', 'Infinite'],
            quote: 'The cosmos is within us. We are made of star-stuff.',
            description: 'Deep space blues and blacks for cosmic, infinite themes'
        }
    },

    // Keyword mappings for concept recognition
    // Add keywords that should trigger each response type
    keywordMappings: {
        'tranquil': ['tranquil', 'peaceful', 'serene', 'calm', 'quiet', 'gentle', 'soft', 'meditation', 'zen', 'relaxing'],
        'vibrant': ['vibrant', 'energetic', 'bold', 'dynamic', 'lively', 'bright', 'colorful', 'energetic', 'exciting', 'powerful'],
        'cozy': ['cozy', 'warm', 'comfortable', 'inviting', 'homey', 'snug', 'welcoming', 'comfort', 'homely', 'intimate'],
        'modern': ['modern', 'contemporary', 'minimal', 'clean', 'sleek', 'sophisticated', 'current', 'trendy', 'progressive'],
        'retro': ['retro', 'vintage', 'classic', 'nostalgic', 'old-school', 'throwback', 'antique', 'traditional', 'heritage'],
        'ocean': ['ocean', 'sea', 'marine', 'aquatic', 'blue', 'water', 'waves', 'underwater', 'coastal', 'sailing'],
        'sunset': ['sunset', 'golden', 'warm', 'romantic', 'evening', 'twilight', 'dusk', 'dawn', 'golden hour', 'magic hour'],
        'forest': ['forest', 'nature', 'green', 'organic', 'natural', 'woodland', 'trees', 'wilderness', 'outdoors', 'eco'],
        'urban': ['urban', 'city', 'industrial', 'gritty', 'street', 'metropolitan', 'downtown', 'concrete', 'asphalt', 'skyscraper'],
        'futuristic': ['futuristic', 'tech', 'innovative', 'sci-fi', 'cyber', 'digital', 'advanced', 'cutting-edge', 'next-gen', 'space-age'],
        'romantic': ['romantic', 'dreamy', 'elegant', 'love', 'passion', 'intimate', 'sweet', 'tender', 'affectionate', 'charming'],
        'adventure': ['adventure', 'exploration', 'bold', 'journey', 'expedition', 'discovery', 'thrill', 'excitement', 'challenge', 'quest'],
        'mystical': ['mystical', 'magical', 'enchanting', 'mystery', 'spiritual', 'ethereal', 'otherworldly', 'supernatural', 'enchanted', 'wonder'],
        'minimalist': ['minimalist', 'simple', 'clean', 'minimal', 'essential', 'basic', 'uncluttered', 'streamlined', 'sparse', 'bare'],
        'tropical': ['tropical', 'fresh', 'vibrant', 'island', 'beach', 'palm', 'paradise', 'exotic', 'lush', 'tropical'],
        'cosmic': ['cosmic', 'space', 'infinite', 'galaxy', 'universe', 'stellar', 'astronomical', 'celestial', 'nebula', 'cosmos']
    },

    // Google Fonts to preload
    // Add fonts that might be used by the AI responses
    preloadFonts: [
        'Playfair Display',
        'Poppins',
        'Merriweather',
        'Roboto',
        'Bebas Neue',
        'Open Sans',
        'Lora',
        'Crimson Text',
        'Inter',
        'Orbitron',
        'Dancing Script',
        'Montserrat',
        'Cinzel',
        'Source Sans Pro',
        'Quicksand',
        'Space Grotesk'
    ],

    // UI Configuration
    ui: {
        // Animation durations (in milliseconds)
        animationDuration: 500,
        colorSwatchDelay: 100,
        keywordDelay: 200,
        
        // Loading simulation duration (for demo purposes)
        loadingDuration: 2000,
        
        // Default theme colors
        defaultTheme: {
            primary: '#6366f1',
            secondary: '#8b5cf6',
            accent: '#06b6d4',
            background: '#ffffff',
            surface: '#f8fafc',
            textPrimary: '#1e293b',
            textSecondary: '#64748b'
        }
    },

    // API Configuration (for real AI integration)
    api: {
        // Optional Hugging Face configuration (free tier requires token)
        huggingface: {
            endpoint: 'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium',
            token: '' // Paste your Hugging Face token here (optional)
        },

        // Example OpenAI configuration
        openai: {
            endpoint: 'https://api.openai.com/v1/chat/completions',
            model: 'gpt-4',
            maxTokens: 500,
            temperature: 0.7
        },
        
        // Example Google Gemini configuration
        gemini: {
            endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',
            model: 'gemini-pro',
            maxTokens: 500,
            temperature: 0.7
        }
    },

    // Example prompts for different AI services
    aiPrompts: {
        openai: `Based on the concept "{prompt}", provide a JSON object with:
        - A color palette (4 hex codes that work well together)
        - A suitable Google Font name
        - Three design keywords
        - An inspirational quote
        
        Return only valid JSON.`,
        
        gemini: `Generate a mood board for the concept "{prompt}". 
        Provide a JSON response with:
        - colors: array of 4 hex color codes
        - font: a Google Font name
        - keywords: array of 3 design terms
        - quote: an inspirational quote
        
        Format as valid JSON only.`
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
} else {
    // Make available globally for browser use
    window.CONFIG = CONFIG;
} 