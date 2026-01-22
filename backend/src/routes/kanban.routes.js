import express from 'express'
import { KanbanController } from '../controllers/kanbanController.js'

export function createKanbanRoutes(complaintRepository) {
  const router = express.Router()
  const controller = new KanbanController(complaintRepository)

  router.get('/complaints', (req, res) => controller.getComplaints(req, res))
  router.patch('/complaint/:id/status', (req, res) => controller.updateComplaintStatus(req, res))

  return router
}
