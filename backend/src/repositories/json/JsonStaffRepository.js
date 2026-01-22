import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, '../../../db/staff.json')

export class JsonStaffRepository {
  constructor() {
    try {
      const data = fs.readFileSync(DB_PATH, 'utf-8')
      this.data = JSON.parse(data)
    } catch (error) {
      console.error('Error reading staff:', error.message)
      this.data = []
    }
  }

  async getAll() {
    return this.data
  }

  async getById(id) {
    return this.data.find(s => s.id === Number(id)) || null
  }
}
