import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, '../../../db/tasks.json')

export class JsonTaskRepository {
  constructor() {
    try {
      const data = fs.readFileSync(DB_PATH, 'utf-8')
      this.data = JSON.parse(data)
    } catch (error) {
      console.error('Error reading tasks:', error.message)
      this.data = []
    }
  }

  async getAll() {
    return this.data
  }

  async getById(id) {
    return this.data.find(t => t.id === id) || null
  }

  async updateStatus(id, status) {
    const task = this.data.find(t => t.id === id)
    if (!task) {
      throw new Error(`Task with id ${id} not found`)
    }

    task.status = status
    return task
  }
}
