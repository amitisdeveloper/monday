import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, '../../../db/activity.json')

export class JsonActivityRepository {
  constructor() {
    try {
      const data = fs.readFileSync(DB_PATH, 'utf-8')
      this.data = JSON.parse(data)
    } catch (error) {
      console.error('Error reading activity:', error.message)
      this.data = []
    }
  }

  async findAll() {
    return this.data
  }

  async getAll() {
    return this.data
  }

  async findById(id) {
    return this.data.find(a => a.id === id) || null
  }

  async findByTaskId(taskId) {
    return this.data.filter(a => a.taskId === taskId)
  }

  async getByTaskId(taskId) {
    return this.findByTaskId(taskId)
  }

  async findByPerformedBy(performedBy) {
    return this.data.filter(a => a.performedBy === performedBy)
  }

  async findByStatus(status) {
    return this.data.filter(a => a.toStatus === status)
  }

  async findByStatusTransition(fromStatus, toStatus) {
    return this.data.filter(a => a.fromStatus === fromStatus && a.toStatus === toStatus)
  }

  async findRecent(limit = 10) {
    return this.data
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, limit)
  }

  async getRecent(limit = 10) {
    return this.findRecent(limit)
  }

  async findBetweenDates(startDate, endDate) {
    const start = new Date(startDate)
    const end = new Date(endDate)

    return this.data.filter(a => {
      const timestamp = new Date(a.timestamp)
      return timestamp >= start && timestamp <= end
    })
  }

  async findByDateRange(days = 7) {
    const now = new Date()
    const pastDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000)

    return this.data.filter(a => {
      const timestamp = new Date(a.timestamp)
      return timestamp >= pastDate && timestamp <= now
    }).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
  }

  async addActivity(taskId, fromStatus, toStatus, taskTitle = '', performedBy = '') {
    const maxId = Math.max(...this.data.map(a => {
      const match = a.id?.match(/\d+/)
      return match ? parseInt(match[0]) : 0
    }), 0)

    const newActivity = {
      id: `ACT-${String(maxId + 1).padStart(3, '0')}`,
      taskId,
      taskTitle,
      fromStatus,
      toStatus,
      timestamp: new Date().toISOString(),
      performedBy
    }

    this.data.push(newActivity)
    return newActivity
  }

  async getActivityCount() {
    return this.data.length
  }

  async getActivitySummaryByStatus() {
    const summary = {}

    this.data.forEach(a => {
      if (!summary[a.toStatus]) {
        summary[a.toStatus] = 0
      }
      summary[a.toStatus]++
    })

    return summary
  }

  async getActivitySummaryByPerformer() {
    const summary = {}

    this.data.forEach(a => {
      if (a.performedBy) {
        if (!summary[a.performedBy]) {
          summary[a.performedBy] = 0
        }
        summary[a.performedBy]++
      }
    })

    return summary
  }
}
