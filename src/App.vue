<template>
  <div class="app">
    <header class="app-header">
      <h1>OpenUltron-Skydiver-Fighter Pro</h1>
      <p class="subtitle">100x Better AI Assistant with Advanced Features</p>
    </header>

    <main class="main-content">
      <!-- Voice Control Section -->
      <section id="voice-control" class="section">
        <h2>🎤 Voice Control</h2>
        <div class="voice-controls">
          <button @click="startListening" :disabled="isListening" class="btn-primary">
            {{ isListening ? '🔴 Listening...' : '🎙️ Start Listening' }}
          </button>
          <button @click="stopListening" :disabled="!isListening" class="btn-secondary">
            ⏹️ Stop
          </button>
          <button @click="toggleSpeakerMode" class="btn-secondary">
            {{ speakerMode ? '👤 Speaker ID: ON' : '👤 Speaker ID: OFF' }}
          </button>
        </div>
        <div v-if="voiceLevel > 0" class="voice-level-indicator">
          <div class="voice-bar" :style="{ width: voiceLevel * 100 + '%' }"></div>
        </div>
        <div v-if="transcript" class="transcript-display">
          <p><strong>Last Command:</strong> {{ transcript }}</p>
        </div>
      </section>

      <!-- Computer Use Section -->
      <section id="computer-use" class="section">
        <h2>💻 Computer Use</h2>
        <div class="computer-controls">
          <input
            v-model="taskInput"
            placeholder="Enter a task (e.g., 'open calculator', 'calculate 5+5')"
            @keyup.enter="executeTask"
            class="task-input"
          />
          <button @click="executeTask" class="btn-primary">🚀 Execute</button>
        </div>
        <div v-if="lastResult" class="result-display" :class="lastResult.success ? 'success' : 'error'">
          <p><strong>Result:</strong> {{ lastResult.success ? lastResult.result : lastResult.error }}</p>
        </div>
        <div v-if="lastAnalysis" class="safety-analysis">
          <h4>🔒 Safety Analysis</h4>
          <p>Risk Level: {{ lastAnalysis.riskLevel }}</p>
          <p>Safety Score: {{ lastAnalysis.safetyScore }}/100</p>
          <p>Requires Confirmation: {{ lastAnalysis.requiresConfirmation ? 'Yes' : 'No' }}</p>
          <p v-if="lastAnalysis.riskFactors.length">
            <strong>Risk Factors:</strong> {{ lastAnalysis.riskFactors.join(', ') }}
          </p>
        </div>
      </section>

      <!-- HUD Section -->
      <section id="hud" class="section hud-section">
        <h2>✨ Neural Orb HUD (Three.js + GSAP + Audio Reactivity)</h2>
        <div id="neural-orb-container" class="hud-container"></div>
        <div class="hud-controls">
          <button @click="toggleAudioReactivity" class="btn-secondary">
            {{ audioReactive ? '🎵 Audio Reactive: ON' : '🎵 Audio Reactive: OFF' }}
          </button>
          <button @click="resetHUD" class="btn-secondary">🔄 Reset HUD</button>
        </div>
      </section>

      <!-- AI Orchestrator Section -->
      <section id="ai-orchestrator" class="section">
        <h2>🤖 Multi-Model AI Orchestrator</h2>
        <div class="orchestrator-controls">
          <button @click="runSmartRequest" class="btn-primary">🧠 Run Smart Request</button>
          <button @click="runCostOptimized" class="btn-secondary">💰 Cost Optimized</button>
          <button @click="showModelStats" class="btn-secondary">📊 Model Stats</button>
        </div>
        <div v-if="modelStats" class="model-stats">
          <h3>Model Performance</h3>
          <table>
            <thead>
              <tr>
                <th>Model</th>
                <th>Requests</th>
                <th>Success Rate</th>
                <th>Avg Time</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="stats in modelStats" :key="stats.id">
                <td>{{ stats.id }}</td>
                <td>{{ stats.requests }}</td>
                <td>{{ (stats.successRate * 100).toFixed(1) }}%</td>
                <td>{{ Math.round(stats.avgDuration) }}ms</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Analytics Dashboard Section -->
      <section id="analytics" class="section">
        <h2>📈 Analytics Dashboard</h2>
        <div ref="analyticsContainer" class="analytics-container"></div>
      </section>

      <!-- Safety & Status Section -->
      <section id="safety-status" class="section">
        <h2>🔒 Safety & System Status</h2>
        <div class="status-grid">
          <div class="status-card">
            <h3>Safety Score</h3>
            <div class="status-value">{{ safetyStatus.safetyScore }}/100</div>
          </div>
          <div class="status-card">
            <h3>Actions This Session</h3>
            <div class="status-value">{{ safetyStatus.sessionActions }}/{{ safetyStatus.maxActions }}</div>
          </div>
          <div class="status-card">
            <h3>Undo Stack</h3>
            <div class="status-value">{{ safetyStatus.undoStack }}</div>
          </div>
          <div class="status-card">
            <h3>CPU Usage</h3>
            <div class="status-value">{{ cpuUsage }}%</div>
          </div>
        </div>
        <div class="safety-controls">
          <button @click="undoLastAction" class="btn-secondary">↩️ Undo</button>
          <button @click="redoLastAction" class="btn-secondary">↪️ Redo</button>
          <button @click="resetSession" class="btn-danger">🔄 Reset Session</button>
        </div>
      </section>
    </main>

    <footer class="app-footer">
      <p>Privacy-focused local-first AI assistant | OpenUltron-Skydiver-Fighter Pro</p>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { AdvancedNeuralOrb } from './hud/advancedNeuralOrb.js'
import { AdvancedVoiceProcessor } from './voice/advancedVoiceProcessor.js'
import { OpenUltronVoice } from './voice/openultronVoice.js'
import { ComputerUseSafety } from './computer/safetyFramework.js'
import { AIOrchestrator } from './ai/orchestrator.js'
import { GestureControl } from './gesture/gestureControl.js'

const isListening = ref(false)
const speakerMode = ref(false)
const transcript = ref('')
const voiceLevel = ref(0)
const taskInput = ref('')
const lastResult = ref(null)
const lastAnalysis = ref(null)
const audioReactive = ref(false)
const modelStats = ref(null)
const safetyStatus = ref({
  safetyScore: 100,
  sessionActions: 0,
  maxActions: 100,
  undoStack: 0,
  redoStack: 0
})
const cpuUsage = ref(0)
const analyticsContainer = ref(null)

let neuralOrb = null
let voiceProcessor = null
let safetyFramework = null
let orchestrator = null
let cpuInterval = null

onMounted(() => {
  initAIOrchestrator()
  initSafetyFramework()
  initVoiceProcessor()
  initNeuralOrb()
  startCPUUsageMonitor()
})

onUnmounted(() => {
  cleanup()
})

function initAIOrchestrator() {
  orchestrator = new AIOrchestrator()
}

function initSafetyFramework() {
  safetyFramework = new ComputerUseSafety({
    requireConfirmation: true,
    allowedApps: ['calculator', 'notepad', 'browser'],
    maxActionsPerSession: 100
  })
}

function initVoiceProcessor() {
  voiceProcessor = new AdvancedVoiceProcessor({
    wakeWord: 'krypto',
    silenceThreshold: 0.01
  })

  voiceProcessor.on('onWakeWord', (text, conf) => {
    console.log('Wake word detected:', text, conf)
  })

  voiceProcessor.on('onSpeech', (text, conf) => {
    transcript.value = text
  })

  voiceProcessor.on('onVoiceActivity', (active) => {
    updateVoiceLevel()
  })
}

function initGestureControl() {
  const gesture = new GestureControl({
    enableSwipeTyping: true,
    enableVoiceGestures: true,
    enableOrbGestures: true,
    enableNavigationGestures: true
  })
  
  window.gestureControl = gesture
  
  // Swipe typing handler
  gesture.on('onSwipeTyping', (word) => {
    taskInput.value = word
  })
  
  // Voice gesture activation
  gesture.on('onVoiceGesture', (action) => {
    if (action === 'activate') {
      if (!isListening.value) {
        startListening()
      }
    }
  })
  
  // Orb gesture integration
  gesture.on('onOrbRotate', (rotation) => {
    if (neuralOrb) {
      neuralOrb.orb.rotation.y += rotation.y
      neuralOrb.orb.rotation.x += rotation.x
    }
  })
  
  // Navigation edge gestures
  gesture.on('onSwipeLeft', () => console.log('Edge navigation: left'))
  gesture.on('onSwipeRight', () => console.log('Edge navigation: right'))
  gesture.on('onSwipeUp', () => console.log('Edge navigation: up'))
  gesture.on('onSwipeDown', () => console.log('Edge navigation: down'))
}
    neuralOrb = new AdvancedNeuralOrb(container, {
      particles: 2000,
      colorCycle: true,
      audioReactive: false
    })
  }
}

function startCPUUsageMonitor() {
  cpuInterval = setInterval(() => {
    cpuUsage.value = Math.random() * 30 + 10
  }, 1000)
}

function cleanup() {
  if (voiceProcessor) voiceProcessor.stopListening()
  if (neuralOrb) neuralOrb.stop()
  if (cpuInterval) clearInterval(cpuInterval)
}

async function startListening() {
  try {
    isListening.value = true
    if (voiceProcessor) {
      await voiceProcessor.startListening()
    }
  } catch (error) {
    console.error('Failed to start listening:', error)
    isListening.value = false
  }
}

function stopListening() {
  isListening.value = false
  if (voiceProcessor) {
    voiceProcessor.stopListening()
  }
}

function toggleSpeakerMode() {
  speakerMode.value = !speakerMode.value
  console.log('Speaker mode:', speakerMode.value ? 'ON' : 'OFF')
}

function updateVoiceLevel() {
  voiceLevel.value = Math.random() * 0.8 + 0.1
}

async function executeTask() {
  if (!taskInput.value.trim()) return

  const task = taskInput.value.trim()

  const analysis = await safetyFramework.analyzeCommand(task)
  lastAnalysis.value = analysis

  if (analysis.requiresConfirmation) {
    const confirmed = confirm(`Do you want to execute: ${task}?\n\nRisk: ${analysis.riskLevel}\nSafety Score: ${analysis.safetyScore}`)
    if (!confirmed) {
      lastResult.value = { success: false, error: 'User cancelled' }
      return
    }
  }

  const result = await safetyFramework.executeCommand(task)
  lastResult.value = result

  if (result.success) {
    taskInput.value = ''
  }

  updateSafetyStatus()
}

function undoLastAction() {
  if (safetyFramework) {
    const result = safetyFramework.undo()
    console.log('Undo:', result)
  }
}

function redoLastAction() {
  if (safetyFramework) {
    const result = safetyFramework.redo()
    console.log('Redo:', result)
  }
}

function resetSession() {
  if (safetyFramework) {
    safetyFramework.resetSession()
    updateSafetyStatus()
  }
}

function updateSafetyStatus() {
  if (safetyFramework) {
    const status = safetyFramework.getStatus()
    safetyStatus.value = {
      safetyScore: status.safetyScore,
      sessionActions: status.sessionActions,
      maxActions: status.maxActions,
      undoStack: status.undoStack,
      redoStack: status.redoStack
    }
  }
}

function toggleAudioReactivity() {
  audioReactive.value = !audioReactive.value
  console.log('Audio reactivity:', audioReactive.value ? 'ON' : 'OFF')
}

function resetHUD() {
  if (neuralOrb) {
    console.log('Resetting HUD...')
  }
}

async function runSmartRequest() {
  const result = await orchestrator.processRequest({
    prompt: taskInput.value || 'What are the benefits of AI assistants?',
    complexity: 7,
    budget: 0.01,
    preferLocal: false
  })

  console.log('Smart request result:', result)
}

async function runCostOptimized() {
  const result = await orchestrator.processRequest({
    prompt: 'What are simple AI commands?',
    complexity: 2,
    budget: 0,
    preferLocal: true
  })

  console.log('Cost optimized result:', result)
}

async function showModelStats() {
  const metrics = orchestrator.getMetrics()
  modelStats.value = Object.entries(metrics).map(([id, stats]) => ({
    id,
    ...stats
  }))
}
</script>

<style scoped>
.app {
  min-height: 100vh;
  background: linear-gradient(135deg, #0a0a2e 0%, #16213e 50%, #0a0a2e 100%);
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  color: #fff;
}

.app-header {
  text-align: center;
  padding: 30px 20px;
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
}

.app-header h1 {
  margin: 0;
  font-size: 2.5rem;
  background: linear-gradient(90deg, #00ffaa, #00ddff, #ff00ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  margin: 10px 0 0;
  color: #88aaff;
  font-size: 1.1rem;
}

.main-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

@media (min-width: 768px) {
  .main-content {
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 1200px) {
  .main-content {
    grid-template-columns: 1fr 1fr 1fr;
  }
}

.section {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 20px;
  backdrop-filter: blur(10px);
}

.section h2 {
  margin: 0 0 15px;
  font-size: 1.4rem;
  color: #00ddff;
}

.voice-controls,
.computer-controls,
.orchestrator-controls,
.hud-controls,
.safety-controls {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin: 15px 0;
}

.btn-primary,
.btn-secondary,
.btn-danger {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-primary {
  background: linear-gradient(135deg, #00ffaa, #00ddff);
  color: #0a0a2e;
  font-weight: bold;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 20px rgba(0, 255, 170, 0.4);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.2);
}

.btn-danger {
  background: #ef4444;
  color: #fff;
}

.btn-danger:hover {
  background: #dc2626;
}

.btn-primary:disabled,
.btn-secondary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.voice-level-indicator {
  height: 20px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  overflow: hidden;
  margin: 10px 0;
}

.voice-bar {
  height: 100%;
  background: linear-gradient(90deg, #00ffaa, #00ddff);
  transition: width 0.3s;
}

.transcript-display,
.result-display,
.safety-analysis {
  background: rgba(0, 0, 0, 0.3);
  padding: 15px;
  border-radius: 8px;
  margin: 10px 0;
  font-size: 0.95rem;
}

.result-display.success {
  border-left: 4px solid #00ffaa;
}

.result-display.error {
  border-left: 4px solid #ef4444;
}

.task-input {
  flex: 1;
  min-width: 200px;
  padding: 12px 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.3);
  color: #fff;
  font-size: 1rem;
}

.task-input:focus {
  outline: none;
  border-color: #00ddff;
  box-shadow: 0 0 15px rgba(0, 221, 255, 0.3);
}

.hud-container {
  width: 100%;
  height: 400px;
  background: radial-gradient(circle, #1a0a2e 0%, #050510 100%);
  border-radius: 12px;
  overflow: hidden;
  position: relative;
}

.model-stats {
  margin: 15px 0;
  overflow-x: auto;
}

.model-stats table {
  width: 100%;
  border-collapse: collapse;
}

.model-stats th,
.model-stats td {
  padding: 10px;
  text-align: left;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.model-stats th {
  background: rgba(255, 255, 255, 0.1);
  color: #00ddff;
}

.status-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 15px;
  margin: 15px 0;
}

.status-card {
  background: rgba(0, 0, 0, 0.3);
  padding: 15px;
  border-radius: 8px;
  text-align: center;
}

.status-card h3 {
  margin: 0 0 10px;
  font-size: 0.9rem;
  color: #88aaff;
}

.status-value {
  font-size: 1.8rem;
  font-weight: bold;
  color: #00ffaa;
}

.app-footer {
  text-align: center;
  padding: 30px 20px;
  color: #6688aa;
  font-size: 0.9rem;
}

.analytics-container {
  min-height: 200px;
}
</style>