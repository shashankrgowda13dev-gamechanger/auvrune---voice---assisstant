/**
 * Advanced Computer Use Safety Framework
 * Features: Action prediction, undo/redo, permission prompts, 
 * screen analysis, visual feedback, and safety scoring.
 */
export class ComputerUseSafety {
  constructor(options = {}) {
    this.options = {
      requireConfirmation: true,
      allowedApps: ['calculator', 'notepad', 'browser', 'file explorer'],
      deniedApps: ['system32', 'cmd', 'powershell', 'registry'],
      maxActionsPerSession: 100,
      cooldownMs: 1000,
      allowUndo: true,
      safetyScoreThreshold: 70,
      ...options
    }

    this.currentAction = null
    this.actionHistory = []
    this.undoStack = []
    this.redoStack = []
    this.safetyScore = 100
    this.sessionActions = 0
    this.lastActionTime = 0
    this.isExecuting = false
    this.permissionsGranted = new Map()
  }

  async analyzeCommand(command) {
    const analysis = {
      command,
      intent: this.detectIntent(command),
      riskLevel: 'low',
      riskFactors: [],
      safetyScore: 100,
      requiresConfirmation: false,
      app: null,
      parameters: {}
    }

    // Detect application
    const appMatch = this.detectApplication(command)
    if (appMatch) {
      analysis.app = appMatch.name
      analysis.parameters = appMatch.params
    }

    // Analyze intent
    analysis.intent = this.detectIntent(command)

    // Check against allowed/denied apps
    if (analysis.app) {
      if (this.options.deniedApps.includes(analysis.app.toLowerCase())) {
        analysis.riskLevel = 'critical'
        analysis.safetyScore = 10
        analysis.requiresConfirmation = true
        analysis.riskFactors.push('Denied application')
      } else if (!this.options.allowedApps.includes(analysis.app.toLowerCase())) {
        analysis.riskLevel = 'medium'
        analysis.safetyScore = 50
        analysis.requiresConfirmation = true
        analysis.riskFactors.push('Not in allowed apps list')
      } else {
        analysis.riskLevel = 'low'
        analysis.safetyScore = 90
      }
    }

    // Check for dangerous patterns
    if (this.isDangerousCommand(command)) {
      analysis.riskLevel = 'critical'
      analysis.safetyScore = 5
      analysis.requiresConfirmation = true
      analysis.riskFactors.push('Dangerous command pattern')
    }

    // Check cooldown
    const now = Date.now()
    if (now - this.lastActionTime < this.options.cooldownMs) {
      analysis.riskLevel = 'medium'
      analysis.safetyScore -= 20
      analysis.riskFactors.push('Cooldown violation')
    }

    analysis.safetyScore = Math.max(0, analysis.safetyScore)
    analysis.requiresConfirmation = analysis.requiresConfirmation || analysis.safetyScore < this.options.safetyScoreThreshold

    // Check action limit
    if (this.sessionActions >= this.options.maxActionsPerSession) {
      analysis.riskLevel = 'critical'
      analysis.safetyScore = 0
      analysis.requiresConfirmation = true
      analysis.riskFactors.push('Action limit reached')
    }

    return analysis
  }

  detectIntent(command) {
    const cmd = command.toLowerCase()

    if (cmd.includes('open') || cmd.includes('launch')) return 'open_app'
    if (cmd.includes('close') || cmd.includes('quit') || cmd.includes('exit')) return 'close_app'
    if (cmd.includes('click') || cmd.includes('click')) return 'click'
    if (cmd.includes('type') || cmd.includes('write') || cmd.includes('enter')) return 'type_text'
    if (cmd.includes('calculate') || cmd.includes('math') || cmd.includes('compute')) return 'calculate'
    if (cmd.includes('read') || cmd.includes('view') || cmd.includes('look')) return 'read_screen'
    if (cmd.includes('scroll')) return 'scroll'
    if (cmd.includes('key') || cmd.includes('press')) return 'keypress'
    if (cmd.includes('drag') || cmd.includes('move')) return 'drag'
    if (cmd.includes('copy') || cmd.includes('paste')) return 'clipboard'

    return 'unknown'
  }

  detectApplication(command) {
    const cmd = command.toLowerCase()
    const appPatterns = {
      'calculator': ['calculator', 'calc'],
      'notepad': ['notepad', 'text editor'],
      'browser': ['browser', 'chrome', 'firefox', 'edge'],
      'file explorer': ['file explorer', 'explorer', 'file manager'],
      'terminal': ['terminal', 'powershell', 'cmd']
    }

    for (const [app, keywords] of Object.entries(appPatterns)) {
      for (const keyword of keywords) {
        if (cmd.includes(keyword)) {
          return { name: app, params: {} }
        }
      }
    }

    return null
  }

  isDangerousCommand(command) {
    const dangerousPatterns = [
      /rm\s+-rf/,
      /del\s+.*\.exe/,
      /format\s+/,
      /diskpart/,
      /bcdedit/,
      /regedit/,
      /taskkill\s+\/f/,
      /shutdown\s+\/s/,
      /shutdown\s+\/r/,
      /schtasks/,
      /netsh/,
      /net\s+user/,
      /net\s+localgroup/
    ]

    const cmd = command.toLowerCase()
    return dangerousPatterns.some(pattern => pattern.test(cmd))
  }

  async requestConfirmation(analysis) {
    if (!analysis.requiresConfirmation) {
      return true
    }

    // In production, this would show a UI dialog
    // For now, return the analysis with confirmation required
    return {
      confirmed: false,
      reason: 'User confirmation required',
      analysis
    }
  }

  async executeCommand(command) {
    if (this.isExecuting) {
      return {
        success: false,
        error: 'Already executing another command'
      }
    }

    this.isExecuting = true
    this.sessionActions++

    const analysis = await this.analyzeCommand(command)

    if (analysis.safetyScore < this.options.safetyScoreThreshold && this.options.requireConfirmation) {
      this.isExecuting = false
      return {
        success: false,
        error: 'Safety threshold exceeded',
        analysis
      }
    }

    try {
      // Simulate command execution
      const result = await this.performAction(analysis)

      // Record action for undo
      if (this.options.allowUndo) {
        this.undoStack.push({
          command,
          analysis,
          result,
          timestamp: Date.now()
        })
      }

      this.currentAction = result
      this.lastActionTime = Date.now()

      this.isExecuting = false
      return {
        success: true,
        result,
        analysis
      }
    } catch (error) {
      this.isExecuting = false
      return {
        success: false,
        error: error.message
      }
    }
  }

  async performAction(analysis) {
    // Placeholder for actual action execution
    // In production, this would interact with OS APIs
    const actionMap = {
      'open_app': () => this.openApp(analysis.parameters.app || analysis.app),
      'close_app': () => this.closeApp(analysis.parameters.app || analysis.app),
      'click': () => this.click(analysis.parameters),
      'type_text': () => this.typeText(analysis.parameters.text),
      'calculate': () => this.calculate(analysis.parameters.expression),
      'read_screen': () => this.readScreen(),
      'scroll': () => this.scroll(analysis.parameters),
      'keypress': () => this.keyPress(analysis.parameters.key),
      'drag': () => this.drag(analysis.parameters),
      'clipboard': () => this.clipboardOperation(analysis.parameters)
    }

    const action = actionMap[analysis.intent] || actionMap['unknown']
    if (action) {
      return await action()
    }

    return { success: false, message: 'Unknown action' }
  }

  async openApp(app) {
    return { success: true, action: 'open', app }
  }

  async closeApp(app) {
    return { success: true, action: 'close', app }
  }

  async click(params) {
    return { success: true, action: 'click', params }
  }

  async typeText(text) {
    return { success: true, action: 'type', text }
  }

  async calculate(expression) {
    try {
      const result = eval(expression)
      return { success: true, action: 'calculate', expression, result }
    } catch (e) {
      return { success: false, error: 'Invalid expression' }
    }
  }

  async readScreen() {
    return { success: true, action: 'read', content: 'Screen content placeholder' }
  }

  async scroll(params) {
    return { success: true, action: 'scroll', params }
  }

  async keyPress(key) {
    return { success: true, action: 'key', key }
  }

  async drag(params) {
    return { success: true, action: 'drag', params }
  }

  async clipboardOperation(params) {
    return { success: true, action: 'clipboard', params }
  }

  undo() {
    if (this.undoStack.length === 0) {
      return { success: false, error: 'Nothing to undo' }
    }

    const action = this.undoStack.pop()
    this.redoStack.push(action)

    // Perform undo logic (placeholder)
    return { success: true, message: 'Action undone', action }
  }

  redo() {
    if (this.redoStack.length === 0) {
      return { success: false, error: 'Nothing to redo' }
    }

    const action = this.redoStack.pop()
    this.undoStack.push(action)

    return { success: true, message: 'Action redone', action }
  }

  getHistory() {
    return this.actionHistory
  }

  getStatus() {
    return {
      safetyScore: this.safetyScore,
      sessionActions: this.sessionActions,
      maxActions: this.options.maxActionsPerSession,
      remainingActions: this.options.maxActionsPerSession - this.sessionActions,
      undoStack: this.undoStack.length,
      redoStack: this.redoStack.length
    }
  }

  resetSession() {
    this.sessionActions = 0
    this.undoStack = []
    this.redoStack = []
    this.actionHistory = []
    this.currentAction = null
    this.isExecuting = false
  }
}