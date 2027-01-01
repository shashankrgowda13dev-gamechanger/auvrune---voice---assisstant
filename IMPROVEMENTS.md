# OpenUltron-Skydiver-Fighter Pro — 100x Feature Upgrade

A massive upgrade over the initial implementation. The project now includes **advanced modular JavaScript systems** for the frontend, replacing the minimal demo with production-style modules, and the Python backend remains for local AI orchestration.

## What was added (this upgrade)

### 1. Advanced Three.js + GSAP Neural Orb HUD (`src/hud/advancedNeuralOrb.js`)
- High-poly Icosahedron with morphable geometry
- Wireframe outer shell + glow sphere for depth
- 2000-particle particle system with additive blending and vertex colors
- Mouse-parallax camera interaction
- Audio reactivity via WebAudio `AnalyserNode` (frequency data drives scale/boost)
- Full resource cleanup on `stop()`
- Responsive resize handling and pixel-ratio capping

### 2. Advanced Voice Processing (`src/voice/advancedVoiceProcessor.js`)
- WebAudio graph: microphone → gain → analyser → ScriptProcessor
- ScriptProcessor-based audio frame processing with RMS energy VAD
- Wake word detection via Web Speech API (with interim results)
- Simple speaker identification using feature vectors + cosine similarity
- Volume control, audio data retrieval, voice level helper
- Register/unregister speaker profiles
- Audio context, microphone, analyser, and processor lifecycle management

### 3. Computer Use Safety Framework (`src/computer/safetyFramework.js`)
- Command analysis with intent detection (open/close/click/type/calculate/read/scroll/keypress/drag/clipboard)
- Risk levels (low/medium/critical), safety scoring, risk factors, confirmation requirements
- Allowed/denied app lists, dangerous command regex patterns
- Cooldown enforcement and per-session action limits
- Undo/redo stacks, session history, status reporting
- `resetSession()` and full status API

### 4. Multi-Model AI Orchestrator (`src/ai/orchestrator.js`)
- Model registry: local (qwen3.5:2b, llama3.2:3b, phi3:mini) and cloud (gpt-4o, claude-3.5-sonnet, gemini-1.5-pro, deepseek-v3) with cost/speed/quality metadata
- Routing rules with priority and condition callbacks (complexity, budget, preferLocal)
- Automatic model selection scoring (quality/speed/cost/health)
- Fallback chains per category (local/cloud) with health penalties on failure
- Performance metrics per model: requests, successes, failures, avg duration, success rate
- Cost tracking: total, per-model, and local-vs-cloud savings
- Parallel processing (`processParallel`) and health status reporting

### 5. Analytics Dashboard (`src/analytics/AnalyticsDashboard.js`)
- Metric cards (requests, success rate, avg time, total cost)
- Canvas charts: response-time trend, model usage distribution (pie), cost breakdown (bar)
- Detailed model metrics table
- Auto-update loop (configurable interval) and JSON export
- Toggle auto-update

### 6. App.vue integration
- All modules wired into the UI:
  - Voice controls with speaker ID toggle, live transcript, voice level bar
  - Computer use input with safety analysis display and confirmation prompt
  - HUD container with audio reactivity toggle and reset
  - AI orchestrator: smart request, cost-optimized request, model stats table
  - Analytics dashboard container
  - Safety/system status cards (safety score, actions, undo stack, CPU usage)
  - Undo/redo/reset session controls

## How to run

From the project directory:

```bash
npm install
npm run dev
```

The HUD uses WebGL (Three.js) and GSAP. Voice requires HTTPS or localhost for microphone access.

## Notes

- The AI orchestrator and voice/safety modules are designed as drop-in frontends; actual model calls and microphone capture require the appropriate runtime environment and permissions.
- The root `core_assistant.py` remains the Python assistant entry point.
- All new JS modules are ES modules compatible with Vite.