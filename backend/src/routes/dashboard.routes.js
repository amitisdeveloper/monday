import express from 'express'
import { DashboardController } from '../controllers/dashboardController.js'

export function createDashboardRoutes(complaintRepository, locationRepository, staffRepository, assetRepository, historyRepository, taskRepository, activityRepository, projectRepository) {
  const router = express.Router()
  const controller = new DashboardController(complaintRepository, locationRepository, staffRepository, assetRepository, historyRepository, taskRepository, activityRepository, projectRepository)

  router.get('/summary', (req, res) => controller.getKpiSummary(req, res))
  router.get('/projects', (req, res) => controller.getProjects(req, res))
  router.get('/status-snapshot', (req, res) => controller.getStatusSnapshot(req, res))
  router.get('/priority-snapshot', (req, res) => controller.getPrioritySnapshot(req, res))
  router.get('/team-load', (req, res) => controller.getTeamLoad(req, res))
  router.get('/recent-activity', (req, res) => controller.getRecentActivity(req, res))
  router.get('/overview', (req, res) => controller.getOverview(req, res))
  router.get('/kpi-summary', (req, res) => controller.getKpiSummary(req, res))
  router.get('/status-breakdown', (req, res) => controller.getStatusBreakdown(req, res))
  router.get('/priority-breakdown', (req, res) => controller.getPriorityBreakdown(req, res))
  router.get('/location-stats', (req, res) => controller.getLocationStats(req, res))
  router.get('/asset-impact', (req, res) => controller.getAssetImpact(req, res))
  router.get('/team-workload', (req, res) => controller.getTeamWorkload(req, res))

  return router
}
