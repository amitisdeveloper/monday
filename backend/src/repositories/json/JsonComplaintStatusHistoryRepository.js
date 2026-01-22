import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, '../../../db/complaint_status_history.json')

export class JsonComplaintStatusHistoryRepository {
  constructor() {
    try {
      const data = fs.readFileSync(DB_PATH, 'utf-8')
      this.data = JSON.parse(data)
    } catch (error) {
      console.error('Error reading complaint status history:', error.message)
      this.data = []
    }
  }

  async getAll() {
    return this.data
  }

  async getByComplaintId(complaintId) {
    return this.data.filter(h => h.complaint_id === Number(complaintId))
  }
}
