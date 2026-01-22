import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export class JsonServiceRequestRepository {
  constructor() {
    this.filePath = path.join(__dirname, '../../../db/service_requests.json')
    try {
      const data = fs.readFileSync(this.filePath, 'utf8')
      this.data = JSON.parse(data)
    } catch (error) {
      console.error('Error reading service requests:', error)
      this.data = []
    }
  }

  async findAll() {
    return this.data
  }
}