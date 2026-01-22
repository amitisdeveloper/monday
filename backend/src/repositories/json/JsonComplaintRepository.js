import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { ComplaintRepository } from '../interfaces/ComplaintRepository.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, '../../../db/complaints.json')

export class JsonComplaintRepository extends ComplaintRepository {
  constructor() {
    super()
    try {
      const data = fs.readFileSync(DB_PATH, 'utf-8')
      this.data = JSON.parse(data)
    } catch (error) {
      console.error('Error reading complaints from', DB_PATH, ':', error.message)
      this.data = []
    }
  }

  async getAll() {
    return this.data
  }

  async updateStatus(id, status) {
    const complaint = this.data.find(c => c.id === Number(id))
    if (!complaint) {
      throw new Error(`Complaint with id ${id} not found`)
    }

    complaint.status = status

    return complaint
  }
}
