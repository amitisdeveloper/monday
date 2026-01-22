import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, '../../../db/shipments.json')

export class JsonShipmentRepository {
  constructor() {
    try {
      const data = fs.readFileSync(DB_PATH, 'utf-8')
      this.data = JSON.parse(data)
    } catch (error) {
      console.error('Error reading shipments:', error.message)
      this.data = []
    }
  }

  async findAll() {
    return this.data
  }

  async findById(id) {
    return this.data.find(s => s.id === id) || null
  }

  async findByProjectId(projectId) {
    return this.data.filter(s => s.projectId === projectId)
  }

  async findByStatus(status) {
    return this.data.filter(s => s.status === status)
  }

  async findByDestination(destination) {
    return this.data.filter(s => s.destination === destination)
  }

  async findByAssignee(assignedTo) {
    return this.data.filter(s => s.assignedTo === assignedTo)
  }

  async findByPriority(priority) {
    return this.data.filter(s => s.priority === priority)
  }

  async findPending() {
    return this.data.filter(s => s.status === 'pending' || s.status === 'in_transit')
  }

  async findCritical() {
    return this.data.filter(s => s.priority === 'critical' || s.priority === 'high')
  }

  async findOverdue() {
    const now = new Date()
    return this.data.filter(s => {
      const expectedDelivery = new Date(s.expectedDelivery)
      return expectedDelivery < now && (s.status === 'pending' || s.status === 'in_transit')
    })
  }

  async updateStatus(id, newStatus) {
    const shipment = this.data.find(s => s.id === id)
    if (!shipment) return null

    shipment.status = newStatus
    return shipment
  }

  async updateAssignee(id, assignedTo) {
    const shipment = this.data.find(s => s.id === id)
    if (!shipment) return null

    shipment.assignedTo = assignedTo
    return shipment
  }

  async countByStatus() {
    const counts = {
      pending: 0,
      in_transit: 0,
      delivered: 0
    }

    this.data.forEach(s => {
      if (counts.hasOwnProperty(s.status)) {
        counts[s.status]++
      }
    })

    return counts
  }
}
