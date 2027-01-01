/**
 * Multi-Model AI Orchestration System
 * Features: Model routing, fallback chains, parallel execution,
 * performance monitoring, cost optimization, and intelligent selection.
 */
export class AIOrchestrator {
  constructor(models = {}) {
    this.models = {
      local: {
        // === ULTRALIGHT MODELS (< 2B) - Fastest, lowest memory ===
        'qwen3.5:2b': { name: 'Qwen 3.5 2B', type: 'local', cost: 0, speed: 9, quality: 7, size: '1.3GB', vram: '2GB' },
        'phi3:mini': { name: 'Phi-3 Mini 3.8B', type: 'local', cost: 0, speed: 9.5, quality: 6.5, size: '2.2GB', vram: '3GB' },
        'gemma2:2b': { name: 'Gemma 2 2B', type: 'local', cost: 0, speed: 9, quality: 7, size: '1.6GB', vram: '2GB' },
        'tinyllama:1.1b': { name: 'TinyLlama 1.1B', type: 'local', cost: 0, speed: 9.8, quality: 5, size: '637MB', vram: '1GB' },
        'qwen2.5:1.5b': { name: 'Qwen 2.5 1.5B', type: 'local', cost: 0, speed: 9.5, quality: 6.5, size: '1GB', vram: '1.5GB' },
        'llama3.2:1b': { name: 'Llama 3.2 1B', type: 'local', cost: 0, speed: 9.8, quality: 6, size: '1.3GB', vram: '2GB' },
        'smollm2:1.7b': { name: 'SmolLM 2 1.7B', type: 'local', cost: 0, speed: 9.5, quality: 6.5, size: '1.1GB', vram: '1.5GB' },
        'deepseek-r1:1.5b': { name: 'DeepSeek R1 1.5B', type: 'local', cost: 0, speed: 9, quality: 7, size: '1.1GB', vram: '2GB' },

        // === MEDIUM MODELS (3-4B) - Balanced performance ===
        'llama3.2:3b': { name: 'Llama 3.2 3B', type: 'local', cost: 0, speed: 8, quality: 7.5, size: '2GB', vram: '3GB' },
        'qwen2.5:3b': { name: 'Qwen 2.5 3B', type: 'local', cost: 0, speed: 8, quality: 7.5, size: '1.9GB', vram: '3GB' },
        'gemma2:9b': { name: 'Gemma 2 9B', type: 'local', cost: 0, speed: 6, quality: 8.5, size: '5.4GB', vram: '8GB' },
        'phi4:14b': { name: 'Phi-4 14B', type: 'local', cost: 0, speed: 5, quality: 9, size: '9.1GB', vram: '16GB' },
        'qwen2.5:7b': { name: 'Qwen 2.5 7B', type: 'local', cost: 0, speed: 6.5, quality: 8.5, size: '4.7GB', vram: '8GB' },
        'llama3.1:8b': { name: 'Llama 3.1 8B', type: 'local', cost: 0, speed: 6, quality: 8.5, size: '4.7GB', vram: '8GB' },
        'mistral:7b': { name: 'Mistral 7B', type: 'local', cost: 0, speed: 6.5, quality: 8.5, size: '4.1GB', vram: '8GB' },
        'deepseek-r1:7b': { name: 'DeepSeek R1 7B', type: 'local', cost: 0, speed: 6, quality: 8.5, size: '4.7GB', vram: '8GB' },

        // === LARGE MODELS (14B+) - High quality, high resource ===
        'qwen2.5:14b': { name: 'Qwen 2.5 14B', type: 'local', cost: 0, speed: 4, quality: 9, size: '9GB', vram: '16GB' },
        'llama3.3:70b': { name: 'Llama 3.3 70B', type: 'local', cost: 0, speed: 2, quality: 9.5, size: '43GB', vram: '64GB' },
        'deepseek-r1:14b': { name: 'DeepSeek R1 14B', type: 'local', cost: 0, speed: 4, quality: 9, size: '9GB', vram: '16GB' },
        'gemma2:27b': { name: 'Gemma 2 27B', type: 'local', cost: 0, speed: 3, quality: 9, size: '17GB', vram: '32GB' },
        'qwen2.5:32b': { name: 'Qwen 2.5 32B', type: 'local', cost: 0, speed: 3, quality: 9.5, size: '20GB', vram: '32GB' },
        'phi4:14b': { name: 'Phi-4 14B', type: 'local', cost: 0, speed: 4, quality: 9, size: '9.1GB', vram: '16GB' },
      },
      cloud: {
        'gpt-4o': { name: 'GPT-4o', type: 'cloud', cost: 0.005, speed: 7, quality: 9.5 },
        'claude-3.5-sonnet': { name: 'Claude 3.5 Sonnet', type: 'cloud', cost: 0.003, speed: 7.5, quality: 9.5 },
        'gemini-1.5-pro': { name: 'Gemini 1.5 Pro', type: 'cloud', cost: 0.0025, speed: 8, quality: 9 },
        'deepseek-v3': { name: 'DeepSeek V3', type: 'cloud', cost: 0.0003, speed: 9, quality: 8.5 }
      },
      ...models
    }

    this.routingRules = []
    this.performanceMetrics = new Map()
    this.costTracker = { totalCost: 0, byModel: {} }
    this.activeRequests = new Map()
    this.fallbackChains = new Map()
    this.modelHealth = new Map()
    this.requestQueue = []
    this.isProcessing = false

    this.initDefaultRules()
  }

  initDefaultRules() {
    // Default routing rules
    this.addRoutingRule({
      name: 'simple_queries',
      condition: (context) => context.complexity < 3,
      model: 'local',
      priority: 1
    })

    this.addRoutingRule({
      name: 'complex_analysis',
      condition: (context) => context.complexity >= 7,
      model: 'cloud',
      priority: 10
    })

    this.addRoutingRule({
      name: 'cost_sensitive',
      condition: (context) => context.budget < 0.01,
      model: 'local',
      priority: 5
    })

    // Fallback chains
    this.fallbackChains.set('cloud', ['gpt-4o', 'claude-3.5-sonnet', 'gemini-1.5-pro', 'deepseek-v3'])
    this.fallbackChains.set('local', ['qwen3.5:2b', 'llama3.2:3b', 'qwen2.5:7b', 'phi3:mini', 'gemma2:2b'])
  }

  addRoutingRule(rule) {
    this.routingRules.push(rule)
    this.routingRules.sort((a, b) => b.priority - a.priority)
  }

  async processRequest(context) {
    const requestId = this.generateRequestId()
    const startTime = Date.now()

    this.activeRequests.set(requestId, {
      context,
      startTime,
      status: 'processing',
      models: [],
      cost: 0
    })

    try {
      const selectedModel = await this.selectModel(context)
      const result = await this.executeWithFallback(selectedModel, context)

      const duration = Date.now() - startTime
      this.updateMetrics(selectedModel, true, duration, result.cost || 0)

      this.activeRequests.set(requestId, {
        ...this.activeRequests.get(requestId),
        status: 'completed',
        models: [selectedModel],
        cost: result.cost || 0,
        duration,
        result
      })

      return {
        success: true,
        requestId,
        model: selectedModel,
        result,
        duration
      }
    } catch (error) {
      this.activeRequests.set(requestId, {
        ...this.activeRequests.get(requestId),
        status: 'failed',
        error: error.message
      })

      return {
        success: false,
        requestId,
        error: error.message
      }
    }
  }

  async selectModel(context) {
    // Apply routing rules
    for (const rule of this.routingRules) {
      if (rule.condition(context)) {
        const models = Object.entries(this.models[rule.model])
        const bestModel = this.getBestModel(models, context)
        if (bestModel) return bestModel
      }
    }

    // Default selection based on context
    if (context.preferLocal) {
      return this.getBestModel(Object.entries(this.models.local), context)
    }

    return this.getBestModel(Object.entries(this.models.cloud), context)
  }

  getBestModel(models, context) {
    if (!models.length) return null

    // Score models based on context
    const scored = models.map(([id, model]) => {
      let score = 0

      // Quality weight
      score += model.quality * 0.4

      // Speed weight
      score += model.speed * 0.3

      // Cost efficiency
      const costEfficiency = Math.max(0, 10 - model.cost * 1000)
      score += costEfficiency * 0.3

      // Health check
      const health = this.modelHealth.get(id) || 100
      score *= health / 100

      return { id, model, score }
    })

    scored.sort((a, b) => b.score - a.score)
    return scored[0].id
  }

  async executeWithFallback(modelId, context) {
    const model = this.getModel(modelId)
    if (!model) throw new Error('Model not found')

    try {
      const result = await this.callModel(modelId, context)
      this.modelHealth.set(modelId, Math.min(100, (this.modelHealth.get(modelId) || 100) + 5))
      return result
    } catch (error) {
      console.error(`Model ${modelId} failed:`, error)
      this.modelHealth.set(modelId, Math.max(0, (this.modelHealth.get(modelId) || 100) - 20))

      // Try fallback
      const fallback = this.fallbackChains.get(model.type)
      if (fallback) {
        for (const fallbackId of fallback) {
          if (fallbackId === modelId) continue
          try {
            const result = await this.callModel(fallbackId, context)
            return result
          } catch (e) {
            console.error(`Fallback ${fallbackId} failed:`, e)
          }
        }
      }

      throw new Error('All models failed')
    }
  }

  async callModel(modelId, context) {
    const model = this.getModel(modelId)
    if (!model) throw new Error('Model not found')

    // Simulate model call
    const startTime = Date.now()
    const cost = model.cost * (context.estimatedTokens || 100)

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 100 + Math.random() * 500))

    return {
      model: modelId,
      response: `Response from ${model.name} for: ${context.prompt}`,
      cost,
      processingTime: Date.now() - startTime,
      tokens: context.estimatedTokens || 100
    }
  }

  getModel(modelId) {
    for (const category of Object.values(this.models)) {
      if (category[modelId]) return category[modelId]
    }
    return null
  }

  updateMetrics(modelId, success, duration, cost) {
    const metrics = this.performanceMetrics.get(modelId) || {
      requests: 0,
      successes: 0,
      failures: 0,
      totalDuration: 0,
      totalCost: 0
    }

    metrics.requests++
    if (success) metrics.successes++
    else metrics.failures++

    metrics.totalDuration += duration
    metrics.totalCost += cost

    this.performanceMetrics.set(modelId, metrics)

    // Update cost tracker
    if (!this.costTracker.byModel[modelId]) {
      this.costTracker.byModel[modelId] = 0
    }
    this.costTracker.byModel[modelId] += cost
    this.costTracker.totalCost += cost
  }

  getMetrics() {
    const metrics = {}
    for (const [modelId, m] of this.performanceMetrics) {
      metrics[modelId] = {
        ...m,
        avgDuration: m.requests > 0 ? m.totalDuration / m.requests : 0,
        successRate: m.requests > 0 ? (m.successes / m.requests) * 100 : 0
      }
    }
    return metrics
  }

  generateRequestId() {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  getCostReport() {
    return {
      total: this.costTracker.totalCost,
      byModel: this.costTracker.byModel,
      savings: this.calculateSavings()
    }
  }

  calculateSavings() {
    // Compare cloud vs local costs
    const localCost = Object.keys(this.models.local).reduce((sum, id) => {
      return sum + (this.costTracker.byModel[id] || 0)
    }, 0)

    const cloudCost = Object.keys(this.models.cloud).reduce((sum, id) => {
      return sum + (this.costTracker.byModel[id] || 0)
    }, 0)

    return {
      local: localCost,
      cloud: cloudCost,
      savings: Math.max(0, cloudCost - localCost)
    }
  }

  async processParallel(contexts) {
    const promises = contexts.map(ctx => this.processRequest(ctx))
    return Promise.all(promises)
  }

  getHealthStatus() {
    const health = {}
    for (const [id, score] of this.modelHealth) {
      health[id] = score
    }
    return health
  }
}