import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, '../../../db/assets.json')

export class JsonAssetRepository {
  constructor() {
    try {
      const data = fs.readFileSync(DB_PATH, 'utf-8')
      this.data = JSON.parse(data)
    } catch (error) {
      console.error('Error reading assets:', error.message)
      this.data = []
    }
  }

  async getAll() {
    return this.data
  }

  async getById(id) {
    return this.data.find(a => a.id === Number(id)) || null
  }
}
