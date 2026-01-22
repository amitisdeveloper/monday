import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, '../../../db/locations.json')

export class JsonLocationRepository {
  constructor() {
    try {
      const data = fs.readFileSync(DB_PATH, 'utf-8')
      this.data = JSON.parse(data)
    } catch (error) {
      console.error('Error reading locations:', error.message)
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
    return this.data.find(l => l.id === id) || null
  }

  async getById(id) {
    return this.findById(id)
  }

  async findByProjectId(projectId) {
    return this.data.filter(l => l.projectId === projectId)
  }

  async findByRegion(region) {
    return this.data.filter(l => l.region === region)
  }

  async findByCity(city) {
    return this.data.filter(l => l.city === city)
  }

  async findByState(state) {
    return this.data.filter(l => l.state === state)
  }

  async getCount() {
    return this.data.length
  }

  async getRegionSummary() {
    const summary = {}

    this.data.forEach(l => {
      if (!summary[l.region]) {
        summary[l.region] = 0
      }
      summary[l.region]++
    })

    return summary
  }
}
