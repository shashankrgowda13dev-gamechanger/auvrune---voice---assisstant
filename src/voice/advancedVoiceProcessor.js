/**
 * Advanced Voice Processing with WebAudio API
 * Features: Real-time audio visualization, voice activity detection,
 * wake word detection, speaker identification, and audio effects.
 */
export class AdvancedVoiceProcessor {
  constructor(options = {}) {
    this.options = {
      sampleRate: 16000,
      frameSize: 4096,
      silenceThreshold: 0.01,
      wakeWord: 'ultron',
      speakerProfiles: new Map(),
      ...options
    }

    this.audioContext = null
    this.analyser = null
    this.microphone = null
    this.gainNode = null
    this.processor = null
    this.recognition = null
    this.isListening = false
    this.voiceActivity = false
    this.audioBuffer = []
    this.wakeWordDetected = false
    this.speakerId = null
    this.confidence = 0

    this.callbacks = {
      onWakeWord: () => {},
      onSpeech: () => {},
      onSilence: () => {},
      onVoiceActivity: () => {},
      onSpeakerIdentified: () => {}
    }
  }

  async initialize() {
    try {
      // Initialize Audio Context
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)({
        sampleRate: this.options.sampleRate
      })

      // Create analyser node
      this.analyser = this.audioContext.createAnalyser()
      this.analyser.fftSize = 2048
      this.analyser.smoothingTimeConstant = 0.8

      // Create gain node for volume control
      this.gainNode = this.audioContext.createGain()
      this.gainNode.gain.value = 1.0

      // Create script processor for audio processing
      this.processor = this.audioContext.createScriptProcessor(
        this.options.frameSize,
        1,
        1
      )

      // Get user media
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          sampleRate: this.options.sampleRate
        }
      })

      this.microphone = this.audioContext.createMediaStreamSource(stream)
      this.setupAudioGraph()

      // Initialize Web Speech API if available
      if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
        this.recognition = new SpeechRecognition()
        this.recognition.continuous = true
        this.recognition.interimResults = true
        this.recognition.lang = 'en-US'
        this.setupSpeechRecognition()
      }

      return true
    } catch (error) {
      console.error('Voice processor initialization failed:', error)
      return false
    }
  }

  setupAudioGraph() {
    // Connect audio nodes
    this.microphone.connect(this.gainNode)
    this.gainNode.connect(this.analyser)
    this.analyser.connect(this.processor)
    this.processor.connect(this.audioContext.destination)

    // Process audio frames
    this.processor.onaudioprocess = (event) => {
      const inputData = event.inputBuffer.getChannelData(0)
      this.processAudioFrame(inputData)
    }
  }

  setupSpeechRecognition() {
    this.recognition.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript.toLowerCase()
        const confidence = event.results[i][0].confidence

        if (transcript.includes(this.options.wakeWord)) {
          this.wakeWordDetected = true
          this.callbacks.onWakeWord(transcript, confidence)
        }

        if (event.results[i].isFinal) {
          this.callbacks.onSpeech(transcript, confidence)
        }
      }
    }

    this.recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error)
    }

    this.recognition.onend = () => {
      if (this.isListening) {
        this.recognition.start()
      }
    }
  }

  processAudioFrame(data) {
    // Calculate RMS energy
    let sum = 0
    for (let i = 0; i < data.length; i++) {
      sum += data[i] * data[i]
    }
    const rms = Math.sqrt(sum / data.length)

    // Voice activity detection
    const wasActive = this.voiceActivity
    this.voiceActivity = rms > this.options.silenceThreshold

    if (this.voiceActivity && !wasActive) {
      this.callbacks.onVoiceActivity(true)
    } else if (!this.voiceActivity && wasActive) {
      this.callbacks.onVoiceActivity(false)
    }

    // Get frequency data for visualization
    const frequencyData = new Uint8Array(this.analyser.frequencyBinCount)
    this.analyser.getByteFrequencyData(frequencyData)

    // Simple speaker identification (placeholder for advanced ML)
    this.identifySpeaker(data)

    // Store audio buffer for processing
    this.audioBuffer.push(...data)
    if (this.audioBuffer.length > this.options.sampleRate * 2) {
      this.audioBuffer = this.audioBuffer.slice(-this.options.sampleRate * 2)
    }
  }

  identifySpeaker(audioData) {
    // Simple speaker identification based on audio features
    // In production, use a proper ML model for speaker diarization
    const features = this.extractFeatures(audioData)
    const match = this.findBestMatch(features)

    if (match && match.confidence > 0.7) {
      this.speakerId = match.id
      this.confidence = match.confidence
      this.callbacks.onSpeakerIdentified(match.id, match.confidence)
    }
  }

  extractFeatures(audioData) {
    // Extract MFCC-like features (simplified)
    const fft = new FFT(audioData.length, this.options.sampleRate)
    const spectrum = fft.forward(audioData)

    const features = []
    const numBins = 13
    const binWidth = spectrum.length / numBins

    for (let i = 0; i < numBins; i++) {
      let sum = 0
      for (let j = 0; j < binWidth; j++) {
        sum += Math.abs(spectrum[i * binWidth + j])
      }
      features.push(sum / binWidth)
    }

    return features
  }

  findBestMatch(features) {
    let bestMatch = null
    let bestScore = 0

    for (const [id, profile] of this.options.speakerProfiles) {
      const score = this.cosineSimilarity(features, profile)
      if (score > bestScore) {
        bestScore = score
        bestMatch = { id, confidence: score }
      }
    }

    return bestMatch
  }

  cosineSimilarity(a, b) {
    let dotProduct = 0
    let normA = 0
    let normB = 0

    for (let i = 0; i < Math.min(a.length, b.length); i++) {
      dotProduct += a[i] * b[i]
      normA += a[i] * a[i]
      normB += b[i] * b[i]
    }

    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB))
  }

  async startListening() {
    if (!this.audioContext) {
      await this.initialize()
    }

    if (this.audioContext.state === 'suspended') {
      await this.audioContext.resume()
    }

    this.isListening = true

    if (this.recognition) {
      try {
        this.recognition.start()
      } catch (e) {
        console.log('Recognition already started')
      }
    }

    return true
  }

  stopListening() {
    this.isListening = false
    if (this.recognition) {
      this.recognition.stop()
    }
  }

  setVolume(volume) {
    if (this.gainNode) {
      this.gainNode.gain.value = Math.max(0, Math.min(1, volume))
    }
  }

  getAudioData() {
    const frequencyData = new Uint8Array(this.analyser.frequencyBinCount)
    const timeData = new Uint8Array(this.analyser.fftSize)

    this.analyser.getByteFrequencyData(frequencyData)
    this.analyser.getByteTimeDomainData(timeData)

    return { frequencyData, timeData }
  }

  getVoiceLevel() {
    const { frequencyData } = this.getAudioData()
    const sum = frequencyData.reduce((a, b) => a + b, 0)
    return sum / (frequencyData.length * 255)
  }

  registerSpeaker(id, profile) {
    this.options.speakerProfiles.set(id, profile)
  }

  unregisterSpeaker(id) {
    this.options.speakerProfiles.delete(id)
  }

  on(event, callback) {
    if (this.callbacks[event]) {
      this.callbacks[event] = callback
    }
  }
}

// Simple FFT implementation for feature extraction
class FFT {
  constructor(size, sampleRate) {
    this.size = size
    this.sampleRate = sampleRate
  }

  forward(data) {
    // Simplified FFT using DFT
    const spectrum = []
    const N = data.length

    for (let k = 0; k < N / 2; k++) {
      let real = 0
      let imag = 0

      for (let n = 0; n < N; n++) {
        const angle = -2 * Math.PI * k * n / N
        real += data[n] * Math.cos(angle)
        imag += data[n] * Math.sin(angle)
      }

      spectrum[k] = Math.sqrt(real * real + imag * imag)
    }

    return spectrum
  }
}