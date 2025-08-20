# AI Mood Board Generator

A web application that generates beautiful mood boards based on your creative concepts using real AI integration.

## Features

- **Real AI Integration**: Uses Hugging Face's free inference API (token optional)
- **Dynamic Color Palettes**: AI-generated 4-color combinations
- **Typography**: Curated Google Fonts that match your concept
- **Design Keywords**: Relevant terms to guide your creative process
- **Interactive Experience**: Smooth animations
- **Responsive Design**: Works on desktop, tablet, and mobile

## Quick Start

1. Open `index.html` in your web browser
2. Enter a concept (e.g., "A tranquil forest in the fog")
3. Click "Generate Mood Board"
4. Explore your personalized mood board

If the free AI call is unavailable, the app automatically uses a reliable fallback.

## Optional: Enable Real AI (Free)

- Get a free Hugging Face token (Account → Settings → Access Tokens)
- Paste it into `config.js` at `CONFIG.api.huggingface.token`

## Example Prompts

- "A tranquil forest in the fog"
- "Vibrant retro-future city"
- "Cozy evening at home"
- "Modern minimalist workspace"
- "Urban street art scene"
- "Futuristic space station"
- "Romantic garden wedding"
- "Adventure mountain climbing"

## Technology

- **Frontend**: Vanilla JavaScript, CSS, HTML
- **AI**: Hugging Face Inference API (free)
- **Fonts**: Google Fonts API
- **Fallback**: Smart keyword-based responses

## Files

- `index.html` - Main application
- `script.js` - Core functionality
- `config.js` - Configuration and responses
- `ai-integration-example.js` - AI integration
- `ai-integration-reference.txt` - Advanced AI examples

## Customization

Edit `config.js` to add new concept types, colors, and fonts.

