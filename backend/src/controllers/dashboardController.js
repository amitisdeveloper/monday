export class DashboardController {
  constructor(complaintRepository, locationRepository, staffRepository, assetRepository, historyRepository, taskRepository, activityRepository, projectRepository) {
    this.complaintRepository = complaintRepository
    this.locationRepository = locationRepository
    this.staffRepository = staffRepository
    this.assetRepository = assetRepository
    this.historyRepository = historyRepository
    this.taskRepository = taskRepository
    this.activityRepository = activityRepository
    this.projectRepository = projectRepository
  }

  async getSummary(req, res) {
    try {
      const complaints = await this.complaintRepository.getAll()

      const summary = {
        total: complaints.length,
        todo: complaints.filter(c => c.status === 'todo').length,
        inProgress: complaints.filter(c => c.status === 'inProgress').length,
        review: complaints.filter(c => c.status === 'review').length,
        done: complaints.filter(c => c.status === 'done').length,
      }

      res.json(summary)
    } catch (error) {
      console.error('Error fetching dashboard summary:', error)
      res.status(500).json({ error: 'Failed to fetch dashboard summary' })
    }
  }

  async getKpiSummary(req, res) {
    try {
      const tasks = await this.taskRepository.getAll()
      const locations = await this.locationRepository.getAll()
      const staff = await this.staffRepository.getAll()
      const assets = await this.assetRepository.getAll()

      const summary = {
        totalServiceRequests: tasks.length,
        openRequests: tasks.filter(t => ['todo', 'in_progress'].includes(t.status)).length,
        inProgressRequests: tasks.filter(t => t.status === 'in_progress').length,
        escalatedRequests: tasks.filter(t => t.status === 'escalated').length,
        resolvedRequests: tasks.filter(t => t.status === 'done').length,
        totalLocations: locations.length,
        totalAssets: assets.length,
        totalStaff: staff.length,
      }

      res.json(summary)
    } catch (error) {
      console.error('Error fetching KPI summary:', error)
      res.status(500).json({ error: 'Failed to fetch KPI summary' })
    }
  }

  async getStatusBreakdown(req, res) {
    try {
      const tasks = await this.taskRepository.getAll()

      const breakdown = {
        todo: tasks.filter(t => t.status === 'todo').length,
        in_progress: tasks.filter(t => t.status === 'in_progress').length,
        review: tasks.filter(t => t.status === 'review').length,
        done: tasks.filter(t => t.status === 'done').length,
        escalated: tasks.filter(t => t.status === 'escalated').length,
      }

      res.json(breakdown)
    } catch (error) {
      console.error('Error fetching status breakdown:', error)
      res.status(500).json({ error: 'Failed to fetch status breakdown' })
    }
  }

  async getPriorityBreakdown(req, res) {
    try {
      const tasks = await this.taskRepository.getAll()

      const breakdown = {
        Critical: tasks.filter(t => t.priority === 'Critical').length,
        High: tasks.filter(t => t.priority === 'High').length,
        Medium: tasks.filter(t => t.priority === 'Medium').length,
        Low: tasks.filter(t => t.priority === 'Low').length,
      }

      res.json(breakdown)
    } catch (error) {
      console.error('Error fetching priority breakdown:', error)
      res.status(500).json({ error: 'Failed to fetch priority breakdown' })
    }
  }

  async getLocationStats(req, res) {
    try {
      const tasks = await this.taskRepository.getAll()
      const locations = await this.locationRepository.getAll()

      const locationCounts = {}
      tasks.forEach(t => {
        if (t.locationId) {
          locationCounts[t.locationId] = (locationCounts[t.locationId] || 0) + 1
        }
      })

      const stats = Object.entries(locationCounts)
        .map(([locationId, count]) => {
          const location = locations.find(l => l.id === Number(locationId))
          return {
            id: locationId,
            name: location?.name || `Location ${locationId}`,
            count,
            region: location?.region || 'Unknown'
          }
        })
        .sort((a, b) => b.count - a.count)

      res.json(stats)
    } catch (error) {
      console.error('Error fetching location stats:', error)
      res.status(500).json({ error: 'Failed to fetch location stats' })
    }
  }

  async getAssetImpact(req, res) {
    try {
      const tasks = await this.taskRepository.getAll()
      const assets = await this.assetRepository.getAll()

      const assetCounts = {}
      tasks.forEach(t => {
        if (t.assetId) {
          assetCounts[t.assetId] = (assetCounts[t.assetId] || 0) + 1
        }
      })

      const impact = Object.entries(assetCounts)
        .map(([assetId, count]) => {
          const asset = assets.find(a => a.id === Number(assetId))
          return {
            id: assetId,
            name: asset?.name || `Asset ${assetId}`,
            type: asset?.type || 'Unknown',
            count,
          }
        })
        .sort((a, b) => b.count - a.count)

      res.json(impact)
    } catch (error) {
      console.error('Error fetching asset impact:', error)
      res.status(500).json({ error: 'Failed to fetch asset impact' })
    }
  }

  async getTeamWorkload(req, res) {
    try {
      const tasks = await this.taskRepository.getAll()
      const staff = await this.staffRepository.getAll()

      const workload = staff.map(s => {
        const activeCount = tasks.filter(t => 
          t.assignedTo === s.id && ['todo', 'in_progress', 'review'].includes(t.status)
        ).length
        return {
          id: s.id,
          name: s.name,
          role: s.role,
          activeCount,
        }
      }).sort((a, b) => b.activeCount - a.activeCount)

      res.json(workload)
    } catch (error) {
      console.error('Error fetching team workload:', error)
      res.status(500).json({ error: 'Failed to fetch team workload' })
    }
  }

  async getRecentActivity(req, res) {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit) : 20
      const activities = await this.activityRepository.getRecent(limit)
      const tasks = await this.taskRepository.getAll()

      const recentActivities = activities.map(activity => {
        const task = tasks.find(t => t.id === activity.taskId)
        return {
          id: activity.id,
          taskId: activity.taskId,
          taskTitle: task?.title || activity.taskTitle || 'Unknown Task',
          fromStatus: activity.fromStatus,
          toStatus: activity.toStatus,
          timestamp: activity.timestamp,
          performedBy: activity.performedBy,
        }
      })

      res.json(recentActivities)
    } catch (error) {
      console.error('Error fetching recent activity:', error)
      res.status(500).json({ error: 'Failed to fetch recent activity' })
    }
  }

  async getProjects(req, res) {
    try {
      const projects = await this.projectRepository.getAll()
      const tasks = await this.taskRepository.getAll()

      const projectsWithCounts = projects.map(project => {
        const projectTasks = tasks.filter(t => t.projectId === project.id)
        const activeTasks = projectTasks.filter(t => ['todo', 'in_progress', 'review'].includes(t.status)).length
        const doneTasks = projectTasks.filter(t => t.status === 'done').length

        return {
          id: project.id,
          name: project.name,
          status: project.status,
          totalTasks: projectTasks.length,
          activeTasks,
          doneTasks,
        }
      })

      res.json(projectsWithCounts)
    } catch (error) {
      console.error('Error fetching projects:', error)
      res.status(500).json({ error: 'Failed to fetch projects' })
    }
  }

  async getStatusSnapshot(req, res) {
    try {
      const tasks = await this.taskRepository.getAll()

      const snapshot = {
        todo: tasks.filter(t => t.status === 'todo').length,
        in_progress: tasks.filter(t => t.status === 'in_progress').length,
        review: tasks.filter(t => t.status === 'review').length,
        done: tasks.filter(t => t.status === 'done').length,
      }

      res.json(snapshot)
    } catch (error) {
      console.error('Error fetching status snapshot:', error)
      res.status(500).json({ error: 'Failed to fetch status snapshot' })
    }
  }

  async getPrioritySnapshot(req, res) {
    try {
      const tasks = await this.taskRepository.getAll()

      const snapshot = {
        Critical: tasks.filter(t => t.priority === 'Critical').length,
        High: tasks.filter(t => t.priority === 'High').length,
        Medium: tasks.filter(t => t.priority === 'Medium').length,
        Low: tasks.filter(t => t.priority === 'Low').length,
      }

      res.json(snapshot)
    } catch (error) {
      console.error('Error fetching priority snapshot:', error)
      res.status(500).json({ error: 'Failed to fetch priority snapshot' })
    }
  }

  async getTeamLoad(req, res) {
    try {
      const tasks = await this.taskRepository.getAll()
      const staff = await this.staffRepository.getAll()

      const workload = staff.map(s => {
        const activeCount = tasks.filter(t => 
          t.assignedTo === s.id && ['todo', 'in_progress', 'review'].includes(t.status)
        ).length
        return {
          id: s.id,
          name: s.name,
          activeCount,
        }
      }).sort((a, b) => b.activeCount - a.activeCount)

      res.json(workload)
    } catch (error) {
      console.error('Error fetching team load:', error)
      res.status(500).json({ error: 'Failed to fetch team load' })
    }
  }

  async getOverview(req, res) {
    try {
      const complaints = await this.complaintRepository.getAll()
      const locations = await this.locationRepository.getAll()
      const staff = await this.staffRepository.getAll()
      const assets = await this.assetRepository.getAll()
      const history = await this.historyRepository.getAll()

      const activeComplaints = complaints.filter(c => 
        ['pending', 'assigned', 'inProgress', 'waiting'].includes(c.status)
      )

      const statusBreakdown = {
        pending: complaints.filter(c => c.status === 'pending').length,
        assigned: complaints.filter(c => c.status === 'assigned').length,
        inProgress: complaints.filter(c => c.status === 'inProgress').length,
        waiting: complaints.filter(c => c.status === 'waiting').length,
        resolved: complaints.filter(c => c.status === 'resolved').length,
        closed: complaints.filter(c => c.status === 'closed').length,
      }

      const priorityBreakdown = {
        critical: complaints.filter(c => c.priority === 'critical').length,
        high: complaints.filter(c => c.priority === 'high').length,
        medium: complaints.filter(c => c.priority === 'medium').length,
        low: complaints.filter(c => c.priority === 'low').length,
      }

      const locationCounts = {}
      complaints.forEach(c => {
        if (c.location_id) {
          locationCounts[c.location_id] = (locationCounts[c.location_id] || 0) + 1
        }
      })

      const topLocations = Object.entries(locationCounts)
        .map(([locationId, count]) => {
          const location = locations.find(l => l.id === Number(locationId))
          return { name: location?.name || `Location ${locationId}`, count }
        })
        .sort((a, b) => b.count - a.count)
        .slice(0, 5)

      const assetCounts = {}
      complaints.forEach(c => {
        if (c.asset_id) {
          assetCounts[c.asset_id] = (assetCounts[c.asset_id] || 0) + 1
        }
      })

      const assetTypeBreakdown = {}
      complaints.forEach(c => {
        if (c.asset_id) {
          const asset = assets.find(a => a.id === c.asset_id)
          if (asset) {
            assetTypeBreakdown[asset.type] = (assetTypeBreakdown[asset.type] || 0) + 1
          }
        }
      })

      const technicianLoad = staff.map(s => {
        const activeCount = complaints.filter(c => 
          c.assignee_id === s.id && 
          ['pending', 'assigned', 'inProgress', 'waiting'].includes(c.status)
        ).length
        return { name: s.name, active: activeCount }
      }).sort((a, b) => b.active - a.active)

      const recentActivities = history
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        .slice(0, 10)
        .map(h => {
          const complaint = complaints.find(c => c.id === h.complaint_id)
          return {
            type: 'STATUS_CHANGE',
            message: `CMP-${String(h.complaint_id).padStart(4, '0')} changed from ${h.old_status} to ${h.new_status}`,
            timestamp: h.timestamp
          }
        })

      const response = {
        totals: {
          locations: locations.length,
          assets: assets.length,
          complaints: complaints.length,
          activeComplaints: activeComplaints.length,
          slaAtRisk: priorityBreakdown.critical,
          techniciansAssigned: staff.filter(s => 
            complaints.some(c => c.assignee_id === s.id)
          ).length,
        },
        statusBreakdown,
        priorityBreakdown,
        topLocations,
        assetTypeBreakdown,
        technicianLoad,
        recentActivities,
      }

      res.json(response)
    } catch (error) {
      console.error('Error fetching dashboard overview:', error)
      res.status(500).json({ error: 'Failed to fetch dashboard overview' })
    }
  }
}
