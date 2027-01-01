/**
 * Advanced Analytics Dashboard Component
 * Features: Real-time metrics, performance charts, cost tracking,
 * model comparison, and usage analytics.
 */
import { gsap } from 'gsap'

export class AnalyticsDashboard {
  constructor(options = {}) {
    this.options = {
      updateInterval: 1000,
      showCostTracking: true,
      showPerformance: true,
      showModelComparison: true,
      maxDataPoints: 100,
      ...options
    }

    this.data = {
      requests: [],
      metrics: {},
      costs: [],
      performance: [],
      errors: []
    }

    this.charts = {}
    this.isVisible = false
    this.lastUpdate = Date.now()
    this.cleanupInterval = null
  }

  init(container, data) {
    this.container = container
    this.data = data

    this.renderDashboard()
    this.startAutoUpdate()
    return this
  }

  renderDashboard() {
    const html = `
      <div class="analytics-dashboard">
        <div class="dashboard-header">
          <h2>AI Performance Analytics</h2>
          <div class="dashboard-controls">
            <button onclick="analytics.toggleAutoUpdate()">${this.options.autoUpdate ? 'Pause' : 'Resume'}</button>
            <button onclick="analytics.exportData()">Export</button>
          </div>
        </div>

        <div class="dashboard-grid">
          <div class="metric-card">
            <h3>Total Requests</h3>
            <div class="metric-value" id="total-requests">0</div>
            <div class="metric-change" id="requests-change">+0%</div>
          </div>

          <div class="metric-card">
            <h3>Success Rate</h3>
            <div class="metric-value" id="success-rate">0%</div>
            <div class="metric-change" id="rate-change">+0%</div>
          </div>

          <div class="metric-card">
            <h3>Avg Response Time</h3>
            <div class="metric-value" id="avg-time">0ms</div>
            <div class="metric-change" id="time-change">-0%</div>
          </div>

          <div class="metric-card">
            <h3>Total Cost</h3>
            <div class="metric-value" id="total-cost">$0.00</div>
            <div class="metric-change" id="cost-change">+$0.00</div>
          </div>
        </div>

        <div class="chart-section">
          <h3>Response Time Trend</h3>
          <canvas id="response-time-chart" width="600" height="200"></canvas>
        </div>

        <div class="chart-section">
          <h3>Model Usage Distribution</h3>
          <canvas id="model-usage-chart" width="600" height="200"></canvas>
        </div>

        <div class="chart-section">
          <h3>Cost Breakdown</h3>
          <canvas id="cost-chart" width="600" height="200"></canvas>
        </div>

        <div class="metrics-table">
          <h3>Detailed Model Metrics</h3>
          <table id="metrics-table">
            <thead>
              <tr>
                <th>Model</th>
                <th>Requests</th>
                <th>Success Rate</th>
                <th>Avg Time (ms)</th>
                <th>Cost</th>
              </tr>
            </thead>
            <tbody></tbody>
          </table>
        </div>
      </div>
    `

    this.container.innerHTML = html
    this.setupCharts()
  }

  setupCharts() {
    this.charts.responseTime = this.initCanvasChart('response-time-chart')
    this.charts.modelUsage = this.initCanvasChart('model-usage-chart')
    this.charts.cost = this.initCanvasChart('cost-chart')
  }

  initCanvasChart(canvasId) {
    const canvas = document.getElementById(canvasId)
    if (!canvas) return null
    const ctx = canvas.getContext('2d')
    return { canvas, ctx }
  }

  startAutoUpdate() {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval)
    }
    this.cleanupInterval = setInterval(() => {
      this.updateMetrics()
    }, this.options.updateInterval)
  }

  stopAutoUpdate() {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval)
      this.cleanupInterval = null
    }
  }

  toggleAutoUpdate() {
    if (this.cleanupInterval) {
      this.stopAutoUpdate()
    } else {
      this.startAutoUpdate()
    }
  }

  updateMetrics() {
    const now = Date.now()
    const dataPoints = this.data.metrics

    // Update metric cards
    const totalRequests = dataPoints.requests || 0
    const successes = dataPoints.successes || 0
    const avgTime = dataPoints.avgDuration || 0
    const totalCost = dataPoints.totalCost || 0

    this.updateMetric('total-requests', totalRequests)
    this.updateMetric('success-rate', `${successes > 0 ? (successes / totalRequests * 100).toFixed(1) : 0}%`)
    this.updateMetric('avg-time', `${Math.round(avgTime)}ms`)
    this.updateMetric('total-cost', `$${totalCost.toFixed(4)}`)

    // Update charts
    this.drawCharts(dataPoints)

    // Update table
    this.updateMetricsTable(dataPoints)
  }

  updateMetric(id, value) {
    const element = document.getElementById(id)
    if (element) {
      element.textContent = value
    }
  }

  drawCharts(data) {
    this.drawResponseTimeChart(data.responseTimes || [])
    this.drawModelUsageChart(data.modelUsage || [])
    this.drawCostChart(data.costs || [])
  }

  drawResponseTimeChart(responseTimes) {
    const chart = this.charts.responseTime
    if (!chart) return

    const { canvas, ctx } = chart
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw axes
    ctx.strokeStyle = '#333'
    ctx.lineWidth = 1
    ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20)

    if (responseTimes.length === 0) {
      ctx.fillStyle = '#666'
      ctx.font = '12px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('No data', canvas.width / 2, canvas.height / 2)
      return
    }

    // Draw line
    ctx.strokeStyle = '#4f46e5'
    ctx.lineWidth = 2
    ctx.beginPath()

    const maxTime = Math.max(...responseTimes)
    const minTime = Math.min(...responseTimes)
    const range = maxTime - minTime || 1

    responseTimes.forEach((time, i) => {
      const x = 20 + (i / (responseTimes.length - 1 || 1)) * (canvas.width - 40)
      const y = canvas.height - 30 - ((time - minTime) / range) * (canvas.height - 60)

      if (i === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    })

    ctx.stroke()

    // Draw points
    ctx.fillStyle = '#4f46e5'
    responseTimes.forEach((time, i) => {
      const x = 20 + (i / (responseTimes.length - 1 || 1)) * (canvas.width - 40)
      const y = canvas.height - 30 - ((time - minTime) / range) * (canvas.height - 60)
      ctx.beginPath()
      ctx.arc(x, y, 3, 0, Math.PI * 2)
      ctx.fill()
    })
  }

  drawModelUsageChart(modelUsage) {
    const chart = this.charts.modelUsage
    if (!chart) return

    const { canvas, ctx } = chart
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw title
    ctx.fillStyle = '#333'
    ctx.font = '12px Arial'
    ctx.textAlign = 'left'
    ctx.fillText('Model Usage Distribution', 20, 20)

    if (modelUsage.length === 0) {
      ctx.fillStyle = '#666'
      ctx.textAlign = 'center'
      ctx.fillText('No data', canvas.width / 2, canvas.height / 2)
      return
    }

    const colors = ['#4f46e5', '#06b6d4', '#f59e0b', '#ef4444', '#8b5cf6']
    const total = modelUsage.reduce((sum, item) => sum + item.count, 0)

    let startAngle = 0
    modelUsage.forEach((item, i) => {
      const angle = (item.count / total) * Math.PI * 2
      ctx.beginPath()
      ctx.moveTo(canvas.width / 2, canvas.height / 2)
      ctx.arc(canvas.width / 2, canvas.height / 2, canvas.width / 3, startAngle, startAngle + angle)
      ctx.fillStyle = colors[i % colors.length]
      ctx.fill()

      startAngle += angle
    })

    // Draw legend
    ctx.font = '11px Arial'
    ctx.textAlign = 'left'
    let y = 20
    modelUsage.forEach((item, i) => {
      ctx.fillStyle = colors[i % colors.length]
      ctx.fillRect(canvas.width - 150, y, 10, 10)
      ctx.fillStyle = '#333'
      ctx.fillText(`${item.model}: ${item.count}`, canvas.width - 130, y + 10)
      y += 15
    })
  }

  drawCostChart(costs) {
    const chart = this.charts.cost
    if (!chart) return

    const { canvas, ctx } = chart
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw axes
    ctx.strokeStyle = '#333'
    ctx.lineWidth = 1
    ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20)

    if (costs.length === 0) {
      ctx.fillStyle = '#666'
      ctx.font = '12px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('No data', canvas.width / 2, canvas.height / 2)
      return
    }

    // Draw bars
    const barWidth = (canvas.width - 40) / costs.length - 10
    const maxCost = Math.max(...costs.map(c => c.cost))

    costs.forEach((cost, i) => {
      const x = 20 + i * ((canvas.width - 40) / costs.length)
      const barHeight = (cost.cost / maxCost) * (canvas.height - 60)
      const y = canvas.height - 30 - barHeight

      ctx.fillStyle = '#10b981'
      ctx.fillRect(x, y, barWidth, barHeight)

      // Label
      ctx.fillStyle = '#333'
      ctx.font = '10px Arial'
      ctx.textAlign = 'center'
      ctx.fillText(cost.model.substring(0, 10), x + barWidth / 2, canvas.height - 10)
    })
  }

  updateMetricsTable(data) {
    const table = document.getElementById('metrics-table')
    if (!table) return

    const tbody = table.querySelector('tbody')
    tbody.innerHTML = ''

    if (!data.modelDetails || data.modelDetails.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5">No data</td></tr>'
      return
    }

    data.modelDetails.forEach(model => {
      const row = document.createElement('tr')
      row.innerHTML = `
        <td>${model.model}</td>
        <td>${model.requests}</td>
        <td>${(model.successRate * 100).toFixed(1)}%</td>
        <td>${Math.round(model.avgDuration)}ms</td>
        <td>$${model.cost.toFixed(4)}</td>
      `
      tbody.appendChild(row)
    })
  }

  exportData() {
    const dataStr = JSON.stringify(this.data, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr)
    const exportFileDefaultName = 'analytics-data.json'
    const link = document.createElement('a')
    link.href = dataUri
    link.download = exportFileDefaultName
    link.click()
  }
}