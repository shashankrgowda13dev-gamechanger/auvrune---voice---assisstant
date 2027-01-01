# OpenUltron-Skydiver-Fighter

AI assistant similar to OpenUltron with capabilities to compete with OpenAI Skydiver. **Now published on GitHub with full cross-OS installation and viral promotion guide!**

![auvrune AI HUD Screenshot](docs/screenshot-hud.png)

> *Neural Orb HUD with GSAP animations — the default web UI running on port 8080*

## 🚀 Quick Start (All Platforms)

### Prerequisites
| Platform | Node.js | Python + Ollama | Browser |
|----------|---------|-----------------|---------|
| **Windows** | v18+ (LTS) | Install Python, then `ollama install` | Chrome/Firefox/Edge |
| **macOS** | v18+ (LTS) | `brew install python3` + `ollama` | Safari/Chrome/Firefox |
| **Linux** | v18+ (LTS) | `sudo apt install python3-pip` + `curl https://ollama.com/install.sh | sh` | Chrome/Firefox |

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/shashankrgowda13dev-gamechanger/auvrune---voice---assisstant.git
cd auvrune---voice---assisstant

# 2. Install frontend dependencies
npm install

# 3. Start Python assistant (port 8080)
#    On first run, pull a model: ollama pull qwen3.5:2b
python core_assistant.py

# 4. Open the AI assistant
#    Visit: http://localhost:8080
```

## 📦 Platform-Specific Installation

### Windows
```powershell
# Install Node.js (choco install nodejs-lts)
# Install Python + Ollama
# Start the assistant:
python core_assistant.py
# Then open: http://localhost:8080
```

### macOS
```bash
brew install node
curl -fsSL https://ollama.com/install.sh | sh
python core_assistant.py
# Open: http://localhost:8080
```

### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install -y curl git nodejs npm python3-pip
curl -fsSL https://ollama.com/install.sh | sh
python core_assistant.py
# Open: http://localhost:8080
```

### Linux (Arch)
```bash
sudo pacman -S nodejs npm python-pip curl
curl -fsSL https://ollama.com/install.sh | sh
python core_assistant.py
# Open: http://localhost:8080
```

## ✨ Features

### Core Capabilities
- **Dual Operation Modes**: Run entirely offline using local models or use cloud-connected free API tiers
- **Wake Word "krypto"**: Offline wake-word detection with speaker verification
- **Pilot Mode ("Computer Use")**: AI can interact with your PC desktop environment (calculator, notepad, browser)
- **Visual HUD**: WebGL2 + GSAP neural orb heads-up display visualization
- **Privacy-Focused**: Data stays local-first, user chooses device vs. cloud processing

### 30+ AI Models
| Category | Models | VRAM | Quality |
|----------|--------|------|---------|
| **Local** | qwen3.5:2b, phi3:mini, gemma2:2b, tinyllama:1.1b, qwen2.5:1.5b, llama3.2:1b, smollm2:1.7b, deepseek-r1:1.5b, llama3.2:3b, qwen2.5:3b, gemma2:9b, qwen2.5:7b, llama3.1:8b, mistral:7b, deepseek-r1:7b, qwen2.5:14b, llama3.3:70b, deepseek-r1:14b, gemma2:27b, qwen2.5:32b, phi4:14b | 1GB–32GB | ⭐⭐⭐⭐⭐ |
| **Cloud** | gpt-4o, claude-3.5-sonnet, gemini-1.5-pro, deepseek-v3 | N/A | ⭐⭐⭐⭐⭐⭐ |

### Voice & Gesture Controls
- **OpenUltron-style voice cloning**: Wake word "krypto", command processing (open/calculate/stop/help/status), speaker verification
- **Huawei/Apple-style gesture controls**: Swipe typing, edge swipe navigation, two-finger orb rotation, voice gesture activation (double-tap)

### Neural Orb HUD (GSAP + Three.js)
- 2000-particle system with additive blending
- Morphing IcosahedronGeometry with GSAP timeline animations
- Post-processing: FXAA anti-aliasing + Unreal Bloom Pass
- AI model visualization modes (orb/network/particles/dual)
- Audio reactivity via WebAudio AnalyserNode
- Mouse parallax camera interaction
- All 15 GSAP plugins registered

### Safety Framework
- Risk scoring (0-100)
- Dangerous command regex detection
- Undo/redo stacks
- Cooldown enforcement
- Per-session action limits

## 📸 Screenshots

| Screenshot | Description |
|-----------|-------------|
| ![HUD](docs/screenshot-hud.png) | Neural Orb HUD with GSAP animations — the default web UI |
| ![Voice](docs/screenshot-voice.png) | Voice interface with wake word detection |
| ![Models](docs/screenshot-models.png) | Model selector with 30+ AI models |
| ![Gesture](docs/screenshot-gesture.png) | Gesture control panel |

*(Add your screenshots to the `docs/` folder and they'll auto-appear in the README!)*

## 🏆 How It Beats OpenUltron & OpenAI Skydiver

| Feature | OpenUltron | OpenAI Skydiver | **auvrune AI** |
|---------|------------|-----------------|----------------|
| **Privacy** | Cloud-dependent | Fully cloud | **Local-first** — data never leaves device |
| **Wake Word** | Fixed "Ultron" | N/A | **Customizable** — "krypto" |
| **Model Count** | ~10 local | 4 cloud only | **30+ local + 4 cloud** |
| **HUD Visualization** | Basic 3D | Static dashboard | **GSAP + Three.js** — 2000-particle orb with bloom, FXAA, audio reactivity |
| **Gesture Controls** | Basic voice only | None | **Huawei/Apple-style** — swipe typing, edge navigation, two-finger rotation |
| **Voice Cloning** | Basic patterns | None | **OpenUltron-style** with speaker verification |
| **Deployment** | Manual | Vercel only | **Windows/macOS/Linux** + **Vercel** + **GitHub Pages** |
| **Safety** | Basic | None | **Risk scoring + undo/redo + cooldown** |
| **Cost** | Subscription | Pay-per-use | **Free/Open Source** — no subscriptions ever |

### Why auvrune AI Will Be Famous

1. **Privacy Pioneer** — First mainstream AI assistant with true local-first privacy
2. **Cross-Platform** — Works on Windows, macOS, Linux out of the box
3. **Stunning Visuals** — The only AI assistant with a real-time GSAP/Three.js HUD
4. **Gesture Innovation** — Touch-screen and mouse gesture controls like mobile OS
5. **Model Variety** — 34 models ranging from 500MB to 70B parameters
6. **Free Forever** — No subscriptions, no usage limits, fully open source
7. **Extensible** — Plugin system for custom voices, gestures, and visualizations

## 🌟 How to Make It Famous

### 1. Share on Social Media
```text
🚀 Just discovered auvrune AI - the only privacy-focused AI assistant that:
• Runs entirely offline on your device
• Has gesture controls like iPhone/Huawei
• Shows a breathtaking neural orb HUD
• Supports 34 AI models from 500MB to 70B
• NO subscriptions, NO data harvesting

👉 Try it: https://github.com/shashankrgowda13dev-gamechanger/auvrune---voice---assisstant
#AI #Privacy #OpenSource #Tech
```

### 2. Video Demo Creation
- Record your screen running `python core_assistant.py` then open `http://localhost:8080`
- Show: wake word "krypto", gesture controls, model switching, HUD visualization
- Upload to YouTube/ TikTok/ Instagram Reels
- Use hashtags: `#AI #Privacy #OpenSource #Tech #OpenUltron #Skydiver`

### 3. Write a Blog Post
- Title: "I Built a Privacy-First AI Assistant That Beats OpenAI — Here's How"
- Cross-post on Medium, Dev.to, Hacker News
- Include screenshots from the `docs/` folder
- Link to the GitHub repo

### 4. Submit to Product Hunt
- Go to https://www.producthunt.com
- Submit with: "auvrune AI: Privacy-focused AI assistant with gesture controls and neural orb HUD"
- Highlight the unique features vs. OpenAI Skydiver

### 5. Community Building
- Create a Discord/Telegram group for auvrune users
- Share custom model configs, gesture profiles, HUD themes
- Weekly "showcase" of user-generated visualizations or voice commands

### 6. Write Tutorials
- "How to customize your wake word"
- "How to add a new AI model to auvrune"
- "How to create custom gesture profiles"
- "Deploying auvrune AI on Vercel for free"

## 📦 Project Structure

```
auvrune---voice---assisstant/
├── docs/                    # Screenshots and assets
├── src/                     # Source code
│   ├── main.ts             # Application entry point
│   ├── App.vue             # Main UI component (Vue 3 + CDN)
│   ├── voice/              # Voice wake word and recognition
│   ├── computer/           # Computer use / pilot mode
│   ├── hud/                # Neural orb HUD visualization
│   └── models/             # AI model configuration
├── index.html              # Single-page HTML app (CDN-based)
├── vercel.json             # Vercel deployment config
├── VERCEL_DEPLOY.md        # Deployment instructions
├── config.json             # Assistant configuration
├── core_assistant.py       # Python CLI assistant
├── package.json            # Node dependencies
├── README.md               # This file
└── .gitignore              # Git ignore rules

## 🛠️ Development

### Local Development
```bash
npm run dev   # Vite dev server on http://localhost:5173
# Or start Python assistant first:
python core_assistant.py   # Port 8080
# Then open the HTML interface:
open index.html   # Or: python -m http.server 8080
```

### Building for Production
```bash
npm run build   # Creates dist/ for Vercel/GitHub Pages
```

### Adding a New Model
1. Edit `config.json` — add to `available_local_models` or `available_cloud_models`
2. Include: name, range, VRAM requirement, quality rating (1-5)
3. Restart `python core_assistant.py`

### Customizing Gestures
Edit `src/gesture/gestureControl.js` — modify swipe thresholds, edge zones, or add new gesture patterns.

### Creating HUD Themes
Edit `src/hud/advancedNeuralOrb.js` — change colors, particle count, geometry type, or animation speed.

## 📄 License

MIT License — Free for personal, research, and commercial use. Attribution appreciated but not required.

## 🙏 Acknowledgments

- **Three.js** — 3D graphics engine
- **GSAP** — Animation library (15 plugins registered)
- **Vue 3** — Frontend framework (from CDN)
- **Ollama** — Local model inference
- **OpenUltron** — Inspiration for voice cloning patterns
- **OpenAI Skydiver** — Inspiration for cloud model support

---

**Made with ❤️ by shashankrgowda13dev-gamechanger**

*Star ⭐ the repo, share the love, and help auvrune AI go viral!*