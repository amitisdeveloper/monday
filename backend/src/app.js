import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import { createDashboardRoutes } from './routes/dashboard.routes.js'
import { createKanbanRoutes } from './routes/kanban.routes.js'
import { createAuthRoutes } from './routes/auth.routes.js'
import { createHelaRoutes, createProjectRoutes } from './routes/hela.routes.js'
import { JsonComplaintRepository } from './repositories/json/JsonComplaintRepository.js'
import { JsonUserRepository } from './repositories/json/JsonUserRepository.js'
import { JsonLocationRepository } from './repositories/json/JsonLocationRepository.js'
import { JsonStaffRepository } from './repositories/json/JsonStaffRepository.js'
import { JsonAssetRepository } from './repositories/json/JsonAssetRepository.js'
import { JsonComplaintStatusHistoryRepository } from './repositories/json/JsonComplaintStatusHistoryRepository.js'
import { JsonTaskRepository } from './repositories/json/JsonTaskRepository.js'
import { JsonActivityRepository } from './repositories/json/JsonActivityRepository.js'
import { JsonProjectRepository } from './repositories/json/JsonProjectRepository.js'
import { JsonSystemRepository } from './repositories/json/JsonSystemRepository.js'
import { JsonDGRunningRepository } from './repositories/json/JsonDGRunningRepository.js'
import { JsonShipmentRepository } from './repositories/json/JsonShipmentRepository.js'
import { JsonServiceRequestRepository } from './repositories/json/JsonServiceRequestRepository.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export function createApp() {
  const app = express()

  const complaintRepository = new JsonComplaintRepository()
  const userRepository = new JsonUserRepository()
  const locationRepository = new JsonLocationRepository()
  const staffRepository = new JsonStaffRepository()
  const assetRepository = new JsonAssetRepository()
  const historyRepository = new JsonComplaintStatusHistoryRepository()
  const taskRepository = new JsonTaskRepository()
  const activityRepository = new JsonActivityRepository()
  const projectRepository = new JsonProjectRepository()
  const systemRepository = new JsonSystemRepository()
  const dgRunningRepository = new JsonDGRunningRepository()
  const shipmentRepository = new JsonShipmentRepository()
  const serviceRequestRepository = new JsonServiceRequestRepository()

  app.use(express.json())

  app.use('/api/auth', createAuthRoutes(userRepository))
  app.use('/api/dashboard', createDashboardRoutes(complaintRepository, locationRepository, staffRepository, assetRepository, historyRepository, taskRepository, activityRepository, projectRepository))
  app.use('/api/kanban', createKanbanRoutes(complaintRepository))
  app.use('/api/dashboard', createHelaRoutes(projectRepository, locationRepository, systemRepository, dgRunningRepository, shipmentRepository, activityRepository, serviceRequestRepository))
  app.use('/api/projects', createProjectRoutes(projectRepository, locationRepository, systemRepository, dgRunningRepository))

  // Health check
  app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'OK' })
  })

  // Serve static files from the React app build directory
  app.use(express.static(path.join(__dirname, '../../dist')))

  // Catch all handler: send back React's index.html file for any non-API routes
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../../dist/index.html'))
  })

  return app
}
