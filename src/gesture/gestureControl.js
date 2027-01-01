/**
 * Apple/Huawei-Style Gesture Control for auvrune AI
 * Features: Swipe typing, gesture navigation, touch controls,
 *           voice gestures, and 3D gesture interaction with neural orb
 */
export class GestureControl {
  constructor(options = {}) {
    this.options = {
      swipeThreshold: 50,
      gestureTimeout: 300,
      enableSwipeTyping: true,
      enableVoiceGestures: true,
      enableOrbGestures: true,
      enableNavigationGestures: true,
      ...options
    }
    
    this.touchStart = null
    this.touchEnd = null
    this.gestureState = 'idle'
    this.swipePath = []
    this.gestureHistory = []
    this.isRecording = false
    
    this.callbacks = {
      onSwipeLeft: () => {},
      onSwipeRight: () => {},
      onSwipeUp: () => {},
      onSwipeDown: () => {},
      onSwipeTyping: () => {},
      onVoiceGesture: () => {},
      onOrbRotate: () => {},
      onOrbZoom: () => {},
      onGestureComplete: () => {}
    }
    
    this.init()
  }
  
  init() {
    this.setupTouchEvents()
    this.setupSwipeTyping()
    this.setupVoiceGestures()
    this.setupOrbGestures()
    this.setupNavigationGestures()
    this.setupGestureRecognition()
  }
  
  setupTouchEvents() {
    // Apple-style touch event handling
    document.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: true })
    document.addEventListener('touchmove', (e) => this.handleTouchMove(e), { passive: true })
    document.addEventListener('touchend', (e) => this.handleTouchEnd(e), { passive: true })
    
    // Mouse events for desktop
    document.addEventListener('mousedown', (e) => this.handleMouseDown(e))
    document.addEventListener('mousemove', (e) => this.handleMouseMove(e))
    document.addEventListener('mouseup', (e) => this.handleMouseUp(e))
  }
  
  handleTouchStart(e) {
    this.touchStart = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      time: Date.now()
    }
    this.swipePath = [{ x: this.touchStart.x, y: this.touchStart.y }]
    this.gestureState = 'touching'
  }
  
  handleTouchMove(e) {
    if (this.gestureState !== 'touching') return
    
    const touch = e.touches[0]
    this.swipePath.push({ x: touch.clientX, y: touch.clientY })
    
    // Apple-style real-time gesture feedback
    this.updateGestureFeedback(touch)
  }
  
  handleTouchEnd(e) {
    if (!this.touchStart) return
    
    this.touchEnd = {
      x: e.changedTouches[0].clientX,
      y: e.changedTouches[0].clientY,
      time: Date.now()
    }
    
    const dx = this.touchEnd.x - this.touchStart.x
    const dy = this.touchEnd.y - this.touchStart.y
    const duration = this.touchEnd.time - this.touchStart.time
    
    // Determine gesture type based on Huawei/Apple patterns
    this.detectGesture(dx, dy, duration)
    this.gestureState = 'idle'
    this.touchStart = null
  }
  
  detectGesture(dx, dy, duration) {
    const absDx = Math.abs(dx)
    const absDy = Math.abs(dy)
    
    // Apple-style swipe detection
    if (absDx > this.options.swipeThreshold && absDx > absDy) {
      if (dx > 0) {
        this.onSwipeRight()
      } else {
        this.onSwipeLeft()
      }
    } else if (absDy > this.options.swipeThreshold && absDy > absDx) {
      if (dy > 0) {
        this.onSwipeDown()
      } else {
        this.onSwipeUp()
      }
    } else if (absDx < 10 && absDy < 10 && duration < this.options.gestureTimeout) {
      // Tap gesture
      this.onTap(this.touchStart)
    }
    
    this.gestureHistory.push({
      dx, dy, duration,
      type: this.getGestureType(dx, dy, duration),
      timestamp: Date.now()
    })
  }
  
  getGestureType(dx, dy, duration) {
    const absDx = Math.abs(dx)
    const absDy = Math.abs(dy)
    
    if (absDx > absDy && absDx > this.options.swipeThreshold) {
      return dx > 0 ? 'swipe_right' : 'swipe_left'
    } else if (absDy > absDx && absDy > this.options.swipeThreshold) {
      return dy > 0 ? 'swipe_down' : 'swipe_up'
    } else if (absDx < 10 && absDy < 10 && duration < this.options.gestureTimeout) {
      return 'tap'
    }
    return 'unknown'
  }
  
  setupSwipeTyping() {
    // Huawei/Apple-style swipe typing for auvrune AI
    this.swipeTypingState = {
      isSwiping: false,
      currentWord: '',
      swipePath: [],
      lastKey: null
    }
    
    // Create virtual keyboard overlay
    this.createVirtualKeyboard()
  }
  
  createVirtualKeyboard() {
    // Apple-style virtual keyboard for gesture typing
    const keyboard = document.createElement('div')
    keyboard.id = 'auvrune-gesture-keyboard'
    keyboard.style.cssText = `
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      height: 200px;
      background: rgba(0, 0, 0, 0.9);
      backdrop-filter: blur(20px);
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      display: none;
      z-index: 9999;
      padding: 10px;
    `
    
    const keys = 'qwertyuiopasdfghjklzxcvbnm'
    const keyRows = [
      'qwertyuiop',
      'asdfghjkl',
      'zxcvbnm'
    ]
    
    keyRows.forEach((row, rowIndex) => {
      const rowDiv = document.createElement('div')
      rowDiv.style.cssText = 'display: flex; justify-content: center; margin: 5px 0;'
      
      row.split('').forEach(key => {
        const keyBtn = document.createElement('div')
        keyBtn.className = 'gesture-key'
        keyBtn.textContent = key.toUpperCase()
        keyBtn.style.cssText = `
          width: 35px;
          height: 40px;
          margin: 2px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.1s;
        `
        
        keyBtn.addEventListener('touchstart', (e) => {
          e.preventDefault()
          this.handleKeyPress(key, keyBtn)
        })
        
        keyBtn.addEventListener('mousedown', (e) => {
          e.preventDefault()
          this.handleKeyPress(key, keyBtn)
        })
        
        rowDiv.appendChild(keyBtn)
      })
      
      keyboard.appendChild(rowDiv)
    })
    
    document.body.appendChild(keyboard)
    this.keyboard = keyboard
  }
  
  handleKeyPress(key, keyBtn) {
    // Apple-style key press animation
    keyBtn.style.transform = 'scale(0.9)'
    keyBtn.style.background = 'rgba(0, 255, 170, 0.5)'
    
    setTimeout(() => {
      keyBtn.style.transform = 'scale(1)'
      keyBtn.style.background = 'rgba(255, 255, 255, 0.1)'
    }, 100)
    
    // Build word as user swipes
    if (this.swipeTypingState.isSwiping) {
      this.swipeTypingState.currentWord += key
      this.swipeTypingState.swipePath.push({ key, element: keyBtn })
    } else {
      this.swipeTypingState.isSwiping = true
      this.swipeTypingState.currentWord = key
      this.swipeTypingState.swipePath = [{ key, element: keyBtn }]
    }
    
    this.callbacks.onSwipeTyping(this.swipeTypingState.currentWord)
  }
  
  setupVoiceGestures() {
    // Huawei-style voice gesture combinations
    // Double-tap to start voice, swipe to cancel
    this.voiceGestureState = {
      doubleTapCount: 0,
      doubleTapTimer: null,
      swipeToCancel: false
    }
    
    // Double-tap gesture for voice activation
    let lastTap = 0
    document.addEventListener('touchend', (e) => {
      const now = Date.now()
      if (now - lastTap < 300) {
        this.voiceGestureState.doubleTapCount++
        if (this.voiceGestureState.doubleTapCount >= 2) {
          this.triggerVoiceActivation()
        }
      } else {
        this.voiceGestureState.doubleTapCount = 1
      }
      lastTap = now
    })
  }
  
  triggerVoiceActivation() {
    // Apple-style "Hey Siri" gesture
    console.log('Gesture: Double-tap detected - activating voice')
    this.callbacks.onVoiceGesture('activate')
    this.showVoiceOverlay()
  }
  
  showVoiceOverlay() {
    const overlay = document.createElement('div')
    overlay.id = 'voice-gesture-overlay'
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.7);
      backdrop-filter: blur(10px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
    `
    
    const indicator = document.createElement('div')
    indicator.style.cssText = `
      width: 100px;
      height: 100px;
      border-radius: 50%;
      background: linear-gradient(135deg, #00ffaa, #00ddff);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      color: #0a0a2e;
      animation: pulse 1.5s infinite;
    `
    indicator.textContent = '🎤'
    
    const style = document.createElement('style')
    style.textContent = `
      @keyframes pulse {
        0%, 100% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.2); opacity: 0.8; }
      }
    `
    document.head.appendChild(style)
    
    overlay.appendChild(indicator)
    document.body.appendChild(overlay)
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
      overlay.remove()
      style.remove()
    }, 3000)
  }
  
  setupOrbGestures() {
    // 3D gesture control for neural orb
    this.orbGestureState = {
      isRotating: false,
      isZooming: false,
      lastX: 0,
      lastY: 0,
      rotation: { x: 0, y: 0 },
      zoom: 1
    }
    
    const container = document.getElementById('neural-orb-container')
    if (!container) return
    
    // Two-finger rotate gesture
    container.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) {
        this.orbGestureState.isRotating = true
        this.orbGestureState.lastX = (e.touches[0].clientX + e.touches[1].clientX) / 2
        this.orbGestureState.lastY = (e.touches[0].clientY + e.touches[1].clientY) / 2
      }
    })
    
    container.addEventListener('touchmove', (e) => {
      if (e.touches.length === 2 && this.orbGestureState.isRotating) {
        const currentX = (e.touches[0].clientX + e.touches[1].clientX) / 2
        const currentY = (e.touches[0].clientY + e.touches[1].clientY) / 2
        
        const dx = currentX - this.orbGestureState.lastX
        const dy = currentY - this.orbGestureState.lastY
        
        this.orbGestureState.rotation.y += dx * 0.01
        this.orbGestureState.rotation.x += dy * 0.01
        
        this.callbacks.onOrbRotate(this.orbGestureState.rotation)
        
        this.orbGestureState.lastX = currentX
        this.orbGestureState.lastY = currentY
      }
    })
    
    container.addEventListener('touchend', (e) => {
      if (e.touches.length < 2) {
        this.orbGestureState.isRotating = false
      }
    })
  }
  
  setupNavigationGestures() {
    // Huawei-style edge swipe navigation
    this.navigationGestures = {
      edgeSwipeThreshold: 30,
      isEdgeSwipe: false,
      edge: null
    }
    
    // Left edge swipe - open menu
    // Right edge swipe - close menu
    // Bottom edge swipe - home
    document.addEventListener('touchstart', (e) => {
      const touch = e.touches[0]
      if (touch.clientX < this.navigationGestures.edgeSwipeThreshold) {
        this.navigationGestures.isEdgeSwipe = true
        this.navigationGestures.edge = 'left'
      } else if (touch.clientX > window.innerWidth - this.navigationGestures.edgeSwipeThreshold) {
        this.navigationGestures.isEdgeSwipe = true
        this.navigationGestures.edge = 'right'
      } else if (touch.clientY > window.innerHeight - this.navigationGestures.edgeSwipeThreshold) {
        this.navigationGestures.isEdgeSwipe = true
        this.navigationGestures.edge = 'bottom'
      }
    })
    
    document.addEventListener('touchend', (e) => {
      if (this.navigationGestures.isEdgeSwipe) {
        const touch = e.changedTouches[0]
        const dx = touch.clientX - this.touchStart?.x || 0
        
        if (this.navigationGestures.edge === 'left' && dx > 50) {
          this.onEdgeSwipeLeft()
        } else if (this.navigationGestures.edge === 'right' && dx < -50) {
          this.onEdgeSwipeRight()
        } else if (this.navigationGestures.edge === 'bottom' && touch.clientY < window.innerHeight - 100) {
          this.onEdgeSwipeBottom()
        }
        
        this.navigationGestures.isEdgeSwipe = false
        this.navigationGestures.edge = null
      }
    })
  }
  
  onEdgeSwipeLeft() {
    console.log('Gesture: Left edge swipe - opening menu')
    this.callbacks.onSwipeRight()
  }
  
  onEdgeSwipeRight() {
    console.log('Gesture: Right edge swipe - closing menu')
    this.callbacks.onSwipeLeft()
  }
  
  onEdgeSwipeBottom() {
    console.log('Gesture: Bottom edge swipe - going home')
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  
  setupGestureRecognition() {
    // Advanced gesture recognition
    this.gestureRecognition = {
      currentGesture: null,
      gestureConfidence: 0,
      gestureHistory: []
    }
  }
  
  onSwipeLeft() {
    console.log('Gesture: Swipe left')
    this.callbacks.onSwipeLeft()
    this.showGestureFeedback('←')
  }
  
  onSwipeRight() {
    console.log('Gesture: Swipe right')
    this.callbacks.onSwipeRight()
    this.showGestureFeedback('→')
  }
  
  onSwipeUp() {
    console.log('Gesture: Swipe up')
    this.callbacks.onSwipeUp()
    this.showGestureFeedback('↑')
  }
  
  onSwipeDown() {
    console.log('Gesture: Swipe down')
    this.callbacks.onSwipeDown()
    this.showGestureFeedback('↓')
  }
  
  onTap(pos) {
    console.log('Gesture: Tap at', pos)
    this.showGestureFeedback('•')
  }
  
  showGestureFeedback(symbol) {
    const feedback = document.createElement('div')
    feedback.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 48px;
      color: #00ffaa;
      pointer-events: none;
      z-index: 10001;
      opacity: 0;
    `
    feedback.textContent = symbol
    document.body.appendChild(feedback)
    
    // Apple-style gesture feedback animation
    gsap.fromTo(feedback, 
      { opacity: 0, scale: 0.5 },
      { opacity: 1, scale: 1.2, duration: 0.2, ease: 'power2.out' }
    )
    gsap.to(feedback, {
      opacity: 0,
      scale: 1.5,
      duration: 0.3,
      delay: 0.2,
      onComplete: () => feedback.remove()
    })
  }
  
  updateGestureFeedback(touch) {
    // Real-time gesture feedback during swipe
    if (this.swipePath.length > 2) {
      const lastPoint = this.swipePath[this.swipePath.length - 1]
      const prevPoint = this.swipePath[this.swipePath.length - 2]
      
      // Calculate direction
      const dx = lastPoint.x - prevPoint.x
      const dy = lastPoint.y - prevPoint.y
      
      if (Math.abs(dx) > Math.abs(dy)) {
        this.showGestureFeedback(dx > 0 ? '→' : '←')
      } else {
        this.showGestureFeedback(dy > 0 ? '↓' : '↑')
      }
    }
  }
  
  handleMouseDown(e) {
    this.touchStart = {
      x: e.clientX,
      y: e.clientY,
      time: Date.now()
    }
    this.swipePath = [{ x: e.clientX, y: e.clientY }]
    this.gestureState = 'dragging'
  }
  
  handleMouseMove(e) {
    if (this.gestureState !== 'dragging') return
    
    this.swipePath.push({ x: e.clientX, y: e.clientY })
  }
  
  handleMouseUp(e) {
    if (!this.touchStart) return
    
    this.touchEnd = {
      x: e.clientX,
      y: e.clientY,
      time: Date.now()
    }
    
    const dx = this.touchEnd.x - this.touchStart.x
    const dy = this.touchEnd.y - this.touchStart.y
    const duration = this.touchEnd.time - this.touchStart.time
    
    this.detectGesture(dx, dy, duration)
    this.gestureState = 'idle'
    this.touchStart = null
  }
  
  // Public API
  showKeyboard() {
    if (this.keyboard) {
      this.keyboard.style.display = 'block'
    }
  }
  
  hideKeyboard() {
    if (this.keyboard) {
      this.keyboard.style.display = 'none'
    }
  }
  
  getGestureStats() {
    return {
      totalGestures: this.gestureHistory.length,
      swipeLeft: this.gestureHistory.filter(g => g.type === 'swipe_left').length,
      swipeRight: this.gestureHistory.filter(g => g.type === 'swipe_right').length,
      swipeUp: this.gestureHistory.filter(g => g.type === 'swipe_up').length,
      swipeDown: this.gestureHistory.filter(g => g.type === 'swipe_down').length,
      taps: this.gestureHistory.filter(g => g.type === 'tap').length
    }
  }
  
  stop() {
    this.gestureState = 'idle'
    this.swipePath = []
    this.gestureHistory = []
    this.hideKeyboard()
    console.log('Gesture control stopped')
  }
}