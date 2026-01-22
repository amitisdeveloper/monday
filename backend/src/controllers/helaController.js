export class HelaController {
  constructor(projectRepository, locationRepository, systemRepository, dgRunningRepository, shipmentRepository, activityRepository, serviceRequestRepository) {
    this.projectRepository = projectRepository
    this.locationRepository = locationRepository
    this.systemRepository = systemRepository
    this.dgRunningRepository = dgRunningRepository
    this.shipmentRepository = shipmentRepository
    this.activityRepository = activityRepository
    this.serviceRequestRepository = serviceRequestRepository
  }

  async getKpis(req, res) {
    try {
      const projects = await this.projectRepository.findAll()
      const locations = await this.locationRepository.findAll()
      const systems = await this.systemRepository.findAll()
      const dgSets = await this.dgRunningRepository.findAll()
      const shipments = await this.shipmentRepository.findAll()
      const activities = await this.activityRepository.findAll()

      const operationalProjects = projects.filter(p => p.status === 'operational').length
      const partialProjects = projects.filter(p => p.status === 'partial').length
      const runningDGSets = dgSets.filter(dg => dg.status === 'running').length
      const operationalSystems = systems.filter(s => s.status === 'operational').length
      const pendingShipments = shipments.filter(s => s.status === 'pending' || s.status === 'in_transit').length
      const criticalShipments = shipments.filter(s => s.priority === 'critical').length

      const kpis = {
        totalProjects: projects.length,
        operationalProjects,
        partialProjects,
        nonOperationalProjects: projects.filter(p => p.status === 'non-operational').length,
        totalLocations: locations.length,
        totalSystems: systems.length,
        operationalSystems,
        totalDGSets: dgSets.length,
        runningDGSets,
        idleDGSets: dgSets.filter(dg => dg.status === 'idle').length,
        maintenanceDGSets: dgSets.filter(dg => dg.status === 'maintenance').length,
        totalShipments: shipments.length,
        pendingShipments,
        deliveredShipments: shipments.filter(s => s.status === 'delivered').length,
        criticalShipments,
        totalActivities: activities.length,
      }

      res.json(kpis)
    } catch (error) {
      console.error('Error fetching KPIs:', error)
      res.status(500).json({ error: 'Failed to fetch KPIs' })
    }
  }

  async getCities(req, res) {
    try {
      const locations = await this.locationRepository.findAll()
      const systems = await this.systemRepository.findAll()
      const dgSets = await this.dgRunningRepository.findAll()
      const shipments = await this.shipmentRepository.findAll()

      const cities = locations.map(location => {
        const locationSystems = systems.filter(s => s.locationId === location.id)
        const locationDGs = dgSets.filter(dg => dg.locationId === location.id)
        const locationShipments = shipments.filter(s => s.destination === location.id)

        const operationalSystems = locationSystems.filter(s => s.status === 'operational').length
        const runningDGs = locationDGs.filter(dg => dg.status === 'running').length
        const uptime = locationSystems.length > 0
          ? (locationSystems.reduce((sum, s) => sum + (s.uptime || 0), 0) / locationSystems.length).toFixed(1)
          : 0

        return {
          id: location.id,
          name: location.name,
          city: location.city,
          state: location.state,
          region: location.region,
          latitude: location.latitude,
          longitude: location.longitude,
          projectId: location.projectId,
          systems: {
            total: locationSystems.length,
            operational: operationalSystems,
            avgUptime: parseFloat(uptime),
          },
          dgSets: {
            total: locationDGs.length,
            running: runningDGs,
          },
          shipments: {
            pending: locationShipments.filter(s => s.status === 'pending').length,
            inTransit: locationShipments.filter(s => s.status === 'in_transit').length,
            delivered: locationShipments.filter(s => s.status === 'delivered').length,
          },
        }
      })

      res.json(cities)
    } catch (error) {
      console.error('Error fetching cities:', error)
      res.status(500).json({ error: 'Failed to fetch cities' })
    }
  }

  async getRecentActivity(req, res) {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit) : 10
      const activities = await this.activityRepository.findRecent(limit)

      const transformedActivities = activities.map(activity => ({
        id: activity.id,
        taskId: activity.taskId,
        taskTitle: activity.taskTitle,
        fromStatus: activity.fromStatus,
        toStatus: activity.toStatus,
        timestamp: activity.timestamp,
        performedBy: activity.performedBy,
      }))

      res.json(transformedActivities)
    } catch (error) {
      console.error('Error fetching recent activity:', error)
      res.status(500).json({ error: 'Failed to fetch recent activity' })
    }
  }

  async getProjects(req, res) {
    try {
      const projects = await this.projectRepository.findAll()
      const locations = await this.locationRepository.findAll()
      const systems = await this.systemRepository.findAll()
      const dgSets = await this.dgRunningRepository.findAll()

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
  }

  async getSystemsOverview(req, res) {
    try {
      const systems = await this.systemRepository.findAll()

      const overview = {
        total: systems.length,
        byStatus: {
          operational: systems.filter(s => s.status === 'operational').length,
          partial: systems.filter(s => s.status === 'partial').length,
          maintenance: systems.filter(s => s.status === 'maintenance').length,
        },
        byType: {},
        avgUptime: systems.length > 0
          ? (systems.reduce((sum, s) => sum + (s.uptime || 0), 0) / systems.length).toFixed(1)
          : 0,
        systems: systems.map(s => ({
          id: s.id,
          name: s.name,
          type: s.type,
          status: s.status,
          uptime: s.uptime,
          locationId: s.locationId,
          projectId: s.projectId,
        })),
      }

      systems.forEach(s => {
        if (!overview.byType[s.type]) {
          overview.byType[s.type] = 0
        }
        overview.byType[s.type]++
      })

      res.json(overview)
    } catch (error) {
      console.error('Error fetching systems overview:', error)
      res.status(500).json({ error: 'Failed to fetch systems overview' })
    }
  }

  async getDGStatus(req, res) {
    try {
      const dgSets = await this.dgRunningRepository.findAll()
      const totalCapacity = await this.dgRunningRepository.getTotalCapacity()
      const totalOutput = await this.dgRunningRepository.getTotalCurrentOutput()

      const criticalFuel = await this.dgRunningRepository.findCriticalFuel(30)
      const highLoad = await this.dgRunningRepository.findHighLoad(80)

      const status = {
        total: dgSets.length,
        byStatus: {
          running: dgSets.filter(dg => dg.status === 'running').length,
          idle: dgSets.filter(dg => dg.status === 'idle').length,
          maintenance: dgSets.filter(dg => dg.status === 'maintenance').length,
        },
        power: {
          totalCapacity: `${totalCapacity}kW`,
          currentOutput: `${totalOutput.toFixed(1)}kW`,
          utilizationPercent: totalCapacity > 0
            ? ((totalOutput / totalCapacity) * 100).toFixed(1)
            : 0,
        },
        alerts: {
          criticalFuel: criticalFuel.length,
          highLoad: highLoad.length,
        },
        dgSets: dgSets.map(dg => ({
          id: dg.id,
          name: dg.name,
          model: dg.model,
          status: dg.status,
          fuelLevel: dg.fuelLevel,
          rpm: dg.rpm,
          powerOutput: dg.powerOutput,
          temperature: dg.temperature,
          loadPercentage: dg.loadPercentage,
          hoursRun: dg.hoursRun,
          locationId: dg.locationId,
        })),
      }

      res.json(status)
    } catch (error) {
      console.error('Error fetching DG status:', error)
      res.status(500).json({ error: 'Failed to fetch DG status' })
    }
  }

  async getShipmentsSummary(req, res) {
    try {
      const shipments = await this.shipmentRepository.findAll()
      const pending = await this.shipmentRepository.findPending()
      const critical = await this.shipmentRepository.findCritical()
      const overdue = await this.shipmentRepository.findOverdue()

      const summary = {
        total: shipments.length,
        byStatus: {
          pending: shipments.filter(s => s.status === 'pending').length,
          in_transit: shipments.filter(s => s.status === 'in_transit').length,
          delivered: shipments.filter(s => s.status === 'delivered').length,
        },
        byPriority: {
          critical: shipments.filter(s => s.priority === 'critical').length,
          high: shipments.filter(s => s.priority === 'high').length,
          medium: shipments.filter(s => s.priority === 'medium').length,
          low: shipments.filter(s => s.priority === 'low').length,
        },
        alerts: {
          pendingShipments: pending.length,
          criticalShipments: critical.length,
          overdueShipments: overdue.length,
        },
        shipments: shipments.map(s => ({
          id: s.id,
          description: s.description,
          status: s.status,
          priority: s.priority,
          destination: s.destination,
          expectedDelivery: s.expectedDelivery,
          assignedTo: s.assignedTo,
          itemCount: s.itemCount,
          projectId: s.projectId,
        })),
      }

      res.json(summary)
    } catch (error) {
      console.error('Error fetching shipments summary:', error)
      res.status(500).json({ error: 'Failed to fetch shipments summary' })
    }
  }

  async getServiceRequests(req, res) {
    try {
      const serviceRequests = await this.serviceRequestRepository.findAll()
      res.json(serviceRequests)
    } catch (error) {
      console.error('Error fetching service requests:', error)
      res.status(500).json({ error: 'Failed to fetch service requests' })
    }
  }

  async getServiceRequestKpis(req, res) {
    try {
      const serviceRequests = await this.serviceRequestRepository.findAll()

      const totalServiceRequests = serviceRequests.length
      const openServiceRequests = serviceRequests.filter(sr => sr.complaintStatus === 'Open').length
      const inProgressServiceRequests = serviceRequests.filter(sr => sr.complaintStatus === 'In Progress').length
      const escalatedServiceRequests = serviceRequests.filter(sr => sr.complaintStatus === 'Escalated').length
      const resolvedServiceRequests = serviceRequests.filter(sr => sr.complaintStatus === 'Resolved').length

      const kpis = {
        totalServiceRequests,
        openServiceRequests,
        inProgressServiceRequests,
        escalatedServiceRequests,
        resolvedServiceRequests
      }

      res.json(kpis)
    } catch (error) {
      console.error('Error fetching service request KPIs:', error)
      res.status(500).json({ error: 'Failed to fetch service request KPIs' })
    }
  }
}
