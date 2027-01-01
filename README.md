# OpenUltron-Skydiver-Fighter

AI assistant similar to OpenUltron with capabilities to compete with OpenAI Skydiver.

## Features

- **Dual Operation Modes**: Run entirely offline using local models or use cloud-connected free API tiers
- **Pilot Mode ("Computer Use")**: AI can interact with your PC desktop environment
- **Speaker-Locked Voice ID & Wake Word**: Offline wake-word detection and speaker verification
- **Visual HUD**: WebGL2 / React-based neural orb heads-up display visualization
- **Privacy-Focused**: Data stays local-first, user chooses device vs. cloud processing

## Quick Setup

### Prerequisites
- Node.js (v18+)
- Python with Ollama (for local models)
- Optional: API keys for cloud models (Nemotron via OmniRoute)

### Installation

```bash
# Clone and install
git clone https://github.com/your-username/openultron-skydiver-fighter.git
cd openultron-skydiver-fighter

# Install dependencies
npm install

# Set up Python dependencies
uv sync --extra desktop --extra voice --extra ultron-desktop --extra browser

# Configure API keys or local models
# - For local: ollama pull qwen3.5:2b
# - For cloud: Set NVIDIA API key

# Start the assistant
npm run dev
# or launch: Start Ultron.cmd
```

## Architecture

```
src/
├── main.ts          # Application entry point
├── App.vue          # Main UI component
├── voice/           # Voice wake word and recognition
├── computer/        # Computer use / pilot mode
├── hud/             # Neural orb HUD visualization
└── models/          # AI model configuration
```

## Development

This project uses:
- **Vue 3** for the frontend UI
- **Vite** for fast development
- **Ollama** for local model inference
- **WebGL2** for HUD visualization
- **Custom safety prompts** for computer use actions