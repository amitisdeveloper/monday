import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, '../../../db/projects.json')

export class JsonProjectRepository {
  constructor() {
    try {
      const data = fs.readFileSync(DB_PATH, 'utf-8')
      this.data = JSON.parse(data)
    } catch (error) {
      console.error('Error reading projects:', error.message)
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
    return this.data.find(p => p.id === id) || null
  }

  async getById(id) {
    return this.findById(id)
  }

  async findByStatus(status) {
    return this.data.filter(p => p.status === status)
  }

  async findByRegion(region) {
    return this.data.filter(p => p.region === region)
  }

  async findByManager(manager) {
    return this.data.filter(p => p.manager === manager)
  }

  async findOperational() {
    return this.data.filter(p => p.status === 'operational')
  }

  async updateStatus(id, newStatus) {
    const project = this.data.find(p => p.id === id)
    if (!project) return null

    project.status = newStatus
    return project
  }

  async getCount() {
    return this.data.length
  }

  async getStatusSummary() {
    const summary = {
      operational: 0,
      partial: 0,
      non_operational: 0
    }

    this.data.forEach(p => {
      const status = p.status.replace('-', '_')
      if (summary.hasOwnProperty(status)) {
        summary[status]++
      }
    })

    return summary
  }
}
