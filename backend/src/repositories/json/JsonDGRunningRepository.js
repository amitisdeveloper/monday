import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, '../../../db/dg_running.json')

export class JsonDGRunningRepository {
  constructor() {
    try {
      const data = fs.readFileSync(DB_PATH, 'utf-8')
      this.data = JSON.parse(data)
    } catch (error) {
      console.error('Error reading DG running data:', error.message)
      this.data = []
    }
  }

  async findAll() {
    return this.data
  }

  async findById(id) {
    return this.data.find(dg => dg.id === id) || null
  }

  async findByLocationId(locationId) {
    return this.data.filter(dg => dg.locationId === locationId)
  }

  async findByProjectId(projectId) {
    return this.data.filter(dg => dg.projectId === projectId)
  }

  async findByStatus(status) {
    return this.data.filter(dg => dg.status === status)
  }

  async findRunning() {
    return this.data.filter(dg => dg.status === 'running')
  }

  async findCriticalFuel(threshold = 30) {
    return this.data.filter(dg => dg.fuelLevel <= threshold)
  }

  async findHighLoad(threshold = 80) {
    return this.data.filter(dg => dg.loadPercentage >= threshold)
  }

  async updateStatus(id, newStatus) {
    const dg = this.data.find(dg => dg.id === id)
    if (!dg) return null

    dg.status = newStatus
    if (newStatus === 'running') {
      dg.lastStartup = new Date().toISOString()
    }

    return dg
  }

  async updateMetrics(id, metrics) {
    const dg = this.data.find(dg => dg.id === id)
    if (!dg) return null

    Object.assign(dg, metrics)
    return dg
  }

  async updateFuelLevel(id, fuelLevel) {
    const dg = this.data.find(dg => dg.id === id)
    if (!dg) return null

    dg.fuelLevel = fuelLevel
    return dg
  }

  async getTotalCapacity() {
    const totalCapacity = this.data.reduce((sum, dg) => {
      const capacity = parseInt(dg.powerOutput) || 0
      return sum + capacity
    }, 0)
    return totalCapacity
  }

  async getTotalCurrentOutput() {
    const totalOutput = this.data.reduce((sum, dg) => {
      const capacity = parseInt(dg.powerOutput) || 0
      const load = (dg.loadPercentage / 100) * capacity
      return sum + load
    }, 0)
    return totalOutput
  }
}
