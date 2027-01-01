# OpenUltron-Skydiver-Fighter Project

## Overview
An open-source AI assistant similar to OpenUltron, designed to compete with OpenAI's Skydiver computer-use feature. This project provides a local-first, privacy-focused AI assistant with computer use capabilities.

## Project Structure

```
OpenUltron-Skydiver-Fighter/
├── .gitignore           # Git ignore rules
├── config.json          # Assistant configuration
├── core_assistant.py    # Main AI assistant logic
├── package.json         # Node.js dependencies
├── README.md            # Project documentation
├── src/
│   ├── App.vue          # Main Vue.js UI component
│   ├── voice/           # Voice control module
│   ├── computer/        # Computer use/pilot mode
│   └── hud/             # Neural orb HUD visualization
└── core/
    └── assistant.py     # Python backend for AI operations
```

## Key Features

### 1. Dual Operation Modes
- **Local Mode**: Runs entirely offline using Ollama models (e.g., qwen3.5:2b)
- **Cloud Mode**: Uses free API tiers like NVIDIA's Nemotron via OmniRoute

### 2. Pilot/Computer Use Mode
- AI can interact with your PC desktop environment
- Open applications (Calculator, Notepad, Browser)
- Execute local tasks and scripts
- Built-in safety prompts before risky actions
- Escape key to immediately stop

### 3. Voice Control
- Offline wake word detection ("Ultron")
- Speaker verification for authorized users
- Natural language command processing
- Fallback to cloud API if local processing fails

### 4. Neural Orb HUD
- WebGL2-based visualization
- Real-time state indicators (listening/thinking/acting)
- Color-coded visual feedback
- Responsive design for various screens

### 5. Privacy-Focused
- Data stays local-first
- User chooses device vs. cloud processing
- No mandatory cloud connectivity
- All configurations are user-controlled

## Quick Start

### Prerequisites
```bash
# Install Node.js dependencies
npm install

# Install Python dependencies
pip install ollama vosk

# Pull a local model
ollama pull qwen3.5:2b

# Configure the assistant
cp config.example.json config.json
# Edit config.json with your preferences
```

### Run the Assistant
```bash
# Start the Python assistant
python core_assistant.py

# Or use the Node.js frontend
npm run dev
```

## Competing with OpenAI Skydiver

While OpenAI Skydiver offers live computer control with video feed processing, this project differentiates by:

✅ **Local-first**: No mandatory cloud connection  
✅ **Offline capable**: Works without internet  
✅ **Privacy-focused**: Your data stays on your device  
✅ **Customizable**: Full control over allowed actions  
✅ **Open source**: Transparent and modifiable  
✅ **Free**: No subscription required for basic functionality  

## Safety Features

- Escape key to immediately stop any action
- Confirmation prompts before system interactions
- Configurable allowed applications list
- Interruptible at any time
- User remains in control at all times

## License
MIT License - Free to use, modify, and distribute.