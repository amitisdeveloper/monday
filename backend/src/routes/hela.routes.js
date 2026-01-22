import express from 'express'
import { HelaController } from '../controllers/helaController.js'

export function createHelaRoutes(projectRepository, locationRepository, systemRepository, dgRunningRepository, shipmentRepository, activityRepository, serviceRequestRepository) {
  const router = express.Router()
  const controller = new HelaController(projectRepository, locationRepository, systemRepository, dgRunningRepository, shipmentRepository, activityRepository, serviceRequestRepository)

  router.get('/kpis', (req, res) => controller.getKpis(req, res))
  router.get('/cities', (req, res) => controller.getCities(req, res))
  router.get('/recent-activity', (req, res) => controller.getRecentActivity(req, res))
  router.get('/systems', (req, res) => controller.getSystemsOverview(req, res))
  router.get('/dg-status', (req, res) => controller.getDGStatus(req, res))
  router.get('/shipments', (req, res) => controller.getShipmentsSummary(req, res))
  router.get('/service-requests', (req, res) => controller.getServiceRequests(req, res))
  router.get('/service-request-kpis', (req, res) => controller.getServiceRequestKpis(req, res))

  return router
}

export function createProjectRoutes(projectRepository, locationRepository, systemRepository, dgRunningRepository) {
  const router = express.Router()

  router.get('/', async (req, res) => {
    try {
      const projectRepository_ = projectRepository
      const locationRepository_ = locationRepository
      const systemRepository_ = systemRepository
      const dgRunningRepository_ = dgRunningRepository

      const projects = await projectRepository_.findAll()
      const locations = await locationRepository_.findAll()
      const systems = await systemRepository_.findAll()
      const dgSets = await dgRunningRepository_.findAll()

      const projectsWithDetails = projects.map(project => {
        const projectLocations = locations.filter(l => l.projectId === project.id)
        const projectSystems = systems.filter(s => s.projectId === project.id)
        const projectDGs = dgSets.filter(dg => dg.projectId === project.id)

        const operationalSystems = projectSystems.filter(s => s.status === 'operational').length
        const runningDGs = projectDGs.filter(dg => dg.status === 'running').length

        return {
          id: project.id,
          name: project.name,
          description: project.description,
          status: project.status,
          region: project.region,
          manager: project.manager,
          locations: {
            total: projectLocations.length,
            list: projectLocations.map(l => ({ id: l.id, name: l.name, city: l.city })),
          },
          systems: {
            total: projectSystems.length,
            operational: operationalSystems,
          },
          dgSets: {
            total: projectDGs.length,
            running: runningDGs,
          },
        }
      })

      res.json(projectsWithDetails)
    } catch (error) {
      console.error('Error fetching projects:', error)
      res.status(500).json({ error: 'Failed to fetch projects' })
    }
  })

  return router
}
