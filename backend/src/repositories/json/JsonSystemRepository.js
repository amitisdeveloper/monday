import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, '../../../db/systems.json')

export class JsonSystemRepository {
  constructor() {
    try {
      const data = fs.readFileSync(DB_PATH, 'utf-8')
      this.data = JSON.parse(data)
    } catch (error) {
      console.error('Error reading systems:', error.message)
      this.data = []
    }
  }

  async findAll() {
    return this.data
  }

  async findById(id) {
    return this.data.find(s => s.id === id) || null
  }

  async findByLocationId(locationId) {
    return this.data.filter(s => s.locationId === locationId)
  }

  async findByProjectId(projectId) {
    return this.data.filter(s => s.projectId === projectId)
  }

  async findByStatus(status) {
    return this.data.filter(s => s.status === status)
  }

  async findByType(type) {
    return this.data.filter(s => s.type === type)
  }

  async findByUptimeRange(minUptime, maxUptime) {
    return this.data.filter(s => s.uptime >= minUptime && s.uptime <= maxUptime)
  }

  async updateStatus(id, newStatus) {
    const system = this.data.find(s => s.id === id)
    if (!system) return null

    system.status = newStatus
    return system
  }

  async updateLastMaintenance(id, timestamp) {
    const system = this.data.find(s => s.id === id)
    if (!system) return null

    system.lastMaintenance = timestamp
    return system
  }
}
