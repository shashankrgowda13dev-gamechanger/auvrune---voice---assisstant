# auvrune AI - Vercel Deployment

## Quick Deploy to Vercel

### Option 1: One-Click Deploy (Recommended)
1. Go to: https://vercel.com/new
2. Import Git Repository: `https://github.com/shashankrgowda13dev-gamechanger/auvrune-ai`
3. Framework Preset: **Other**
4. Build Command: (leave empty)
5. Output Directory: `.`
6. Click **Deploy**

### Option 2: Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
cd "c:\Users\SHASHANK R GOWDA\Downloads\New folder (3)\OpenUltron-Skydiver-Fighter"
vercel --prod
```

### Option 3: Deploy from GitHub
1. Connect your GitHub repo to Vercel
2. Automatic deployments on every push
3. Preview deployments for PRs

## Project Structure for Vercel
```
OpenUltron-Skydiver-Fighter/
├── index.html          # Main frontend (Vue 3 + Three.js + GSAP)
├── vercel.json         # Vercel configuration
├── src/                # JavaScript modules
├── config.json         # Configuration
├── core_assistant.py   # Python backend (optional)
└── README.md           # Documentation
```

## Features
- ✅ Static site deployment (no build required)
- ✅ CDN-based dependencies (Vue 3, Three.js, GSAP)
- ✅ Responsive design (mobile/tablet/desktop)
- ✅ Wake word "krypto" voice control
- ✅ Neural orb HUD with Three.js + GSAP
- ✅ 30+ AI models (local + cloud)
- ✅ Safety framework with undo/redo

## Live Demo URL
After deployment, your auvrune AI will be available at:
`https://auvrune-ai.vercel.app`

## Environment Variables (Optional)
For cloud AI models, set these in Vercel dashboard:
- `OPENAI_API_KEY` - For GPT-4o
- `ANTHROPIC_API_KEY` - For Claude 3.5 Sonnet
- `GOOGLE_API_KEY` - For Gemini 1.5 Pro
- `DEEPSEEK_API_KEY` - For DeepSeek V3

## Local Development
```bash
# Start local server
cd "c:\Users\SHASHANK R GOWDA\Downloads\New folder (3)\OpenUltron-Skydiver-Fighter"
python -m http.server 8080
# Open http://localhost:8080
```

## GitHub Repository
https://github.com/shashankrgowda13dev-gamechanger/auvrune-ai

## Build Status
- [x] All changes committed to git
- [x] Vercel configuration added
- [x] Static site ready for deployment
- [x] GitHub remote configured

## Next Steps
1. Complete Vercel deployment
2. Share live URL on social media
3. Submit to Product Hunt
4. Write blog post about auvrune AI