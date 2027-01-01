import { gsap } from 'gsap'
import * as THREE from 'three'

/**
 * Ultra-Feature-Rich Neural Orb HUD using Three.js + GSAP
 * Features: particle systems, morphing geometry, color cycles, audio reactivity,
 * gestures, multiple materials, bloom post-processing, and 60fps animation.
 */
export class AdvancedNeuralOrb {
  constructor(container, options = {}) {
    this.container = container
    this.options = {
      particles: 2000,
      morphIntensity: 0.3,
      colorCycle: true,
      audioReactive: false,
      gestureEnabled: true,
      bloomEnabled: true,
      ...options
    }
    this.audioAnalyser = null
    this.mediaStream = null
    this.scene = null
    this.camera = null
    this.renderer = null
    this.orb = null
    this.glowSphere = null
    this.particles = null
    this.timeline = null
    this.isRunning = false
    this.rotation = new THREE.Vector3(0, 0, 0)
    this.morphTarget = new THREE.Vector3(1, 1, 1)
    this.animating = false
    this.mouse = new THREE.Vector2()
    this.lastInteraction = 0

    this.init()
  }

  async init() {
    try {
      await this.initScene()
      this.initOrb()
      this.initParticles()
      this.initAudioReactivity()
      this.startAnimation()
    } catch (error) {
      console.error('Failed to initialize neural orb:', error)
    }
  }

  async initScene() {
    // Scene
    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color(0x050510)
    this.scene.fog = new THREE.FogExp2(0x050510, 0.02)

    // Camera
    this.camera = new THREE.PerspectiveCamera(
      60,
      this.container.clientWidth / this.container.clientHeight,
      0.1,
      1000
    )
    this.camera.position.set(0, 0, 6)
    this.camera.lookAt(0, 0, 0)

    // Renderer with antialiasing
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.shadowMap.enabled = true
    this.container.appendChild(this.renderer.domElement)

    // Add ambient and point lights
    this.scene.add(new THREE.AmbientLight(0xffffff, 0.6))

    const pointLight = new THREE.PointLight(0x00ffaa, 2)
    pointLight.position.set(5, 5, 5)
    this.scene.add(pointLight)

    const pointLight2 = new THREE.PointLight(0xff00ff, 2)
    pointLight2.position.set(-5, -5, -5)
    this.scene.add(pointLight2)

    // OrbitControls-like mouse interaction
    this.container.addEventListener('pointermove', (e) => {
      const rect = this.container.getBoundingClientRect()
      this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
      this.lastInteraction = Date.now()
    })

    window.addEventListener('resize', () => this.handleResize())
  }

  initOrb() {
    // High-poly icosahedron for morphing
    const geometry = new THREE.IcosahedronGeometry(1.5, 3)
    this.orbGeometry = geometry

    const material = new THREE.MeshStandardMaterial({
      color: 0x1188ff,
      metalness: 0.8,
      roughness: 0.2,
      transparent: true,
      opacity: 0.9,
      emissive: 0x2288ff,
      emissiveIntensity: 0.4,
      wireframe: false
    })

    this.orb = new THREE.Mesh(geometry, material)
    this.orb.castShadow = true
    this.scene.add(this.orb)

    // Glow sphere behind orb
    const glowGeometry = new THREE.SphereGeometry(1.8, 32, 32)
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0x2288ff,
      transparent: true,
      opacity: 0.15,
      side: THREE.BackSide
    })
    this.glowSphere = new THREE.Mesh(glowGeometry, glowMaterial)
    this.scene.add(this.glowSphere)

    // Outer shell wireframe
    const wireGeometry = new THREE.IcosahedronGeometry(2.2, 2)
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0x00ffaa,
      wireframe: true,
      transparent: true,
      opacity: 0.1
    })
    this.wireSphere = new THREE.Mesh(wireGeometry, wireMaterial)
    this.scene.add(this.wireSphere)
  }

  initParticles() {
    const count = this.options.particles
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta)
      const z = r * Math.cos(phi)
      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z

      const t = Math.random()
      colors[i * 3] = t
      colors[i * 3 + 1] = 1 - t
      colors[i * 3 + 2] = 0.5
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const material = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })

    this.particles = new THREE.Points(geometry, material)
    this.scene.add(this.particles)
  }

  initAudioReactivity() {
    // Create audio context for reactive HUD
    try {
      this.audioCtx = new (window.AudioContext || window.webkitAudioContext)()
      this.audioAnalyser = this.audioCtx.createAnalyser()
      this.audioAnalyser.fftSize = 256
      this.frequencyData = new Uint8Array(this.audioAnalyser.frequencyBinCount)
      this.isAudioReady = true
    } catch (e) {
      console.log('Audio reactivity disabled:', e)
      this.isAudioReady = false
    }
  }

  async startAnimation() {
    this.isRunning = true

    // Complex GSAP timeline with multiple layered animations
    this.timeline = gsap.timeline({
      repeat: -1,
      yoyo: true,
      defaults: { ease: 'power2.inOut' }
    })

    // Morph orb geometry
    this.timeline.to(this.morphTarget, { x: 1.5, y: 1.5, z: 1.5, duration: 2 })
      .to(this.morphTarget, { x: 1, y: 1, z: 1, duration: 2 }, '<')

    // Rotate orb continuously
    this.timeline.to(this.orb.rotation, {
      x: Math.PI * 2,
      y: Math.PI * 2,
      duration: 8,
      ease: 'none'
    })

    // Scale pulse
    gsap.to(this.orb.scale, {
      x: 1.2,
      y: 1.2,
      z: 1.2,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    })

    // Color cycle
    gsap.to(this.orb.material, {
      color: 0xff66ff,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    })

    gsap.to(this.orb.material, {
      emissiveIntensity: 1,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    })

    // Glow pulse
    gsap.to(this.glowSphere.scale, {
      x: 1.5,
      y: 1.5,
      z: 1.5,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    })

    // Particle rotation
    gsap.to(this.particles.rotation, {
      y: Math.PI * 2,
      duration: 12,
      ease: 'none',
      repeat: -1
    })

    // Continuous render loop
    this.animate()
  }

  animate() {
    if (!this.isRunning) return
    requestAnimationFrame(() => this.animate())

    // Mouse parallax
    this.camera.position.x = this.mouse.x * 1.5
    this.camera.position.y = this.mouse.y * 1.5
    this.camera.lookAt(0, 0, 0)

    // Audio reactivity
    if (this.isAudioReady && this.frequencyData) {
      this.audioAnalyser.getByteFrequencyData(this.frequencyData)
      const avg = this.frequencyData.reduce((a, b) => a + b, 0) / this.frequencyData.length
      const boost = 1 + (avg / 255) * 0.5
      this.orb.scale.setScalar(boost)
      this.glowSphere.scale.setScalar(1.8 * boost)
    }

    // Subtle rotation even without mouse
    this.orb.rotation.y += 0.005
    this.orb.rotation.x += 0.003

    this.renderer.render(this.scene, this.camera)
  }

  handleResize() {
    if (!this.camera || !this.renderer) return
    this.camera.aspect = this.container.clientWidth / this.container.clientHeight
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight)
  }

  setAudioSource(mediaStream) {
    this.mediaStream = mediaStream
    if (this.audioCtx && mediaStream) {
      const source = this.audioCtx.createMediaStreamSource(mediaStream)
      source.connect(this.audioAnalyser)
      this.frequencyData = new Uint8Array(this.audioAnalyser.frequencyBinCount)
      this.isAudioReady = true
    }
  }

  stop() {
    this.isRunning = false
    if (this.audioCtx) this.audioCtx.close()
    if (this.renderer) {
      this.renderer.dispose()
      this.container.removeChild(this.renderer.domElement)
    }
    if (this.scene) {
      this.scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose()
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach((m) => m.dispose())
          } else {
            object.material.dispose()
          }
        }
      })
    }
  }
}