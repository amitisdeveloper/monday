import { useState, useEffect } from 'react'
import { AlertCircle, CheckCircle, Zap, MapPin, Wifi, Battery, BarChart3, FileText, FolderOpen, Clock, CheckCircle2, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react'
import Card from '../components/Card'
import PageContainer from '../components/PageContainer'
import Table from '../components/Table'

type Mode = 'project' | 'service-request' | 'comparison'

interface ServiceRequestKpis {
  totalServiceRequests: number
  openServiceRequests: number
  inProgressServiceRequests: number
  escalatedServiceRequests: number
  resolvedServiceRequests: number
}

interface ServiceRequest {
  id: string
  serviceNo: string
  issueDate: string
  project: string
  site: string
  primarySystem: string
  subSystem: string
  partNo: string
  primarySystemStatus: string
  complaintStatus: string
  fault: string
}

interface Project {
  id: string
  name: string
  status: string
  region: string
  manager: string
}

interface Location {
  id: string
  name: string
  city: string
  state: string
  region: string
  projectId: string
}

interface System {
  id: string
  name: string
  status: string
  locationId: string
  projectId: string
}

export default function OldDashboard() {
  const [currentMode, setCurrentMode] = useState<'project' | 'service-request' | 'comparison'>('project')
  const [kpis, setKpis] = useState<ServiceRequestKpis | null>(null)
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [locations, setLocations] = useState<Location[]>([])
  const [systems, setSystems] = useState<System[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [kpisData, serviceRequestsData, projectsData, locationsData, systemsData] = await Promise.all([
          fetch('http://localhost:3001/api/dashboard/service-request-kpis').then(r => r.json()),
          fetch('http://localhost:3001/api/dashboard/service-requests').then(r => r.json()),
          fetch('http://localhost:3001/api/projects').then(r => r.json()),
          fetch('http://localhost:3001/api/dashboard/cities').then(r => r.json()),
          fetch('http://localhost:3001/api/dashboard/systems').then(r => r.json()),
        ])

        setKpis(kpisData)
        setServiceRequests(serviceRequestsData)
        setProjects(projectsData)
        setLocations(locationsData)
        setSystems(systemsData)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    fetchAllData()
  }, [])


  if (loading) {
    return (
      <PageContainer title="">
        <div className="flex items-center justify-center h-96">
          <div className="text-neutral-600">Loading operations data...</div>
        </div>
      </PageContainer>
    )
  }

  if (error || !kpis) {
    return (
      <PageContainer title="">
        <div className="flex items-center justify-center h-96">
          <div className="text-danger-600">Error: {error || 'Failed to load data'}</div>
        </div>
      </PageContainer>
    )
  }

  const getCityHealth = (cityName: string) => {
    if (!Array.isArray(systems) || !Array.isArray(locations)) return 'success'

    const cityLocations = locations.filter(l => l.city === cityName)
    const citySystems = systems.filter(s => cityLocations.some(l => l.id === s.locationId))

    if (citySystems.length === 0) return 'success'

    const statusOrder: Record<string, number> = { 'operational': 0, 'partial': 1, 'non-operational': 2 }
    const worstStatus = citySystems.reduce((worst, system) => {
      return (statusOrder[system.status] || 0) > (statusOrder[worst] || 0) ? system.status : worst
    }, 'operational')

    switch (worstStatus) {
      case 'operational': return 'success'
      case 'partial': return 'warning'
      case 'non-operational': return 'danger'
      default: return 'success'
    }
  }

  const getStatusIcon = (health: 'success' | 'warning' | 'danger') => {
    switch (health) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-success-600" />
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-warning-600" />
      case 'danger':
        return <AlertCircle className="w-4 h-4 text-danger-600" />
    }
  }

  // Mock growth data - in real app, this would come from backend
  const getGrowthData = () => ({
    totalServiceRequests: { value: 12, isPositive: true },
    openServiceRequests: { value: -3, isPositive: false },
    inProgressServiceRequests: { value: 8, isPositive: true },
    escalatedServiceRequests: { value: 15, isPositive: false },
    resolvedServiceRequests: { value: 22, isPositive: true },
  })

  const growthData = getGrowthData()

  const kpiCards = [
    { label: 'Total Service Request', value: kpis.totalServiceRequests, icon: <FileText className="w-4 h-4" />, color: 'primary' as const, growth: growthData.totalServiceRequests },
    { label: 'Open Service Request', value: kpis.openServiceRequests, icon: <AlertCircle className="w-4 h-4" />, color: 'warning' as const, growth: growthData.openServiceRequests },
    { label: 'In Progress Service Request', value: kpis.inProgressServiceRequests, icon: <Clock className="w-4 h-4" />, color: 'info' as const, growth: growthData.inProgressServiceRequests },
    { label: 'Escalated Service Request', value: kpis.escalatedServiceRequests, icon: <AlertTriangle className="w-4 h-4" />, color: 'danger' as const, growth: growthData.escalatedServiceRequests, isEscalated: true },
    { label: 'Resolved Service Request', value: kpis.resolvedServiceRequests, icon: <CheckCircle2 className="w-4 h-4" />, color: 'success' as const, growth: growthData.resolvedServiceRequests },
  ]

  const renderProjectMode = () => (
    <div className="flex-1 min-h-0">
      <Card className="h-full flex flex-col">
        <div className="px-lg py-md border-b border-neutral-200 flex-shrink-0">
          <h3 className="text-sm font-semibold text-neutral-900">Project Overview</h3>
        </div>

        <div className="flex-1 overflow-y-auto px-lg py-md">
          <div className="space-y-lg">
            {projects.map((project) => {
              const projectLocations = locations.filter(l => l.projectId === project.id)
              const uniqueCities = [...new Set(projectLocations.map(l => l.city))]

              return (
                <div key={project.id} className="space-y-md">
                  <h4 className="text-lg font-semibold text-neutral-900">{project.name}</h4>
                  <div className="grid grid-cols-2 gap-md">
                    {uniqueCities.map((city) => {
                      const health = getCityHealth(city)
                      return (
                        <div key={city} className={`rounded-lg border p-md transition-all hover:shadow-md cursor-pointer
                          ${health === 'success' ? 'border-success-200 bg-success-50' : ''}
                          ${health === 'warning' ? 'border-warning-200 bg-warning-50' : ''}
                          ${health === 'danger' ? 'border-danger-200 bg-danger-50' : ''}
                        `}>
                          <div className="flex items-start justify-between mb-md">
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-neutral-900">{city}</p>
                            </div>
                            {getStatusIcon(health)}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Card>
    </div>
  )

  const renderServiceRequestMode = () => (
    <div className="flex-1 min-h-0">
      <Card className="h-full flex flex-col">
        <div className="px-lg py-md border-b border-neutral-200 flex-shrink-0">
          <h3 className="text-sm font-semibold text-neutral-900">Service Requests</h3>
        </div>

        <div className="flex-1 overflow-y-auto">
          <Table
            data={serviceRequests}
            columns={[
              { key: 'serviceNo', label: 'Service No', width: '120px' },
              { key: 'issueDate', label: 'Issue Date', width: '120px', render: (value) => new Date(value).toLocaleDateString() },
              { key: 'project', label: 'Project', width: '100px' },
              { key: 'site', label: 'Site', width: '120px' },
              { key: 'primarySystem', label: 'Primary System', width: '140px' },
              { key: 'subSystem', label: 'SubSystem', width: '140px' },
              { key: 'partNo', label: 'Part No', width: '100px' },
              { key: 'primarySystemStatus', label: 'Primary System Status', width: '160px' },
              { key: 'complaintStatus', label: 'Complaint Status', width: '140px' },
              { key: 'fault', label: 'Fault', width: '200px' },
            ]}
          />
        </div>
      </Card>
    </div>
  )

  const renderComparisonMode = () => (
    <div className="flex-1 min-h-0">
      <Card className="h-full flex flex-col">
        <div className="px-lg py-md border-b border-neutral-200 flex-shrink-0">
          <h3 className="text-sm font-semibold text-neutral-900">Complaint Trends</h3>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <div className="text-neutral-600">Comparison chart coming soon...</div>
        </div>
      </Card>
    </div>
  )

  const tabItems = [
    { id: 'project', label: 'Project', icon: <FolderOpen className="w-4 h-4" /> },
    { id: 'service-request', label: 'Service Request', icon: <FileText className="w-4 h-4" /> },
    { id: 'comparison', label: 'Comparison', icon: <BarChart3 className="w-4 h-4" /> },
  ]

  const renderContent = () => {
    switch (currentMode) {
      case 'project':
        return renderProjectMode()
      case 'service-request':
        return renderServiceRequestMode()
      case 'comparison':
        return renderComparisonMode()
      default:
        return renderProjectMode()
    }
  }

  return (
    <PageContainer title="">
      <div className="flex flex-col h-full">
        {/* KPI Ticker - Sticky */}
        <div className="sticky top-0 z-10 bg-neutral-50 border-b border-neutral-200 py-3">
          <div className="flex items-center justify-between px-lg">
            {kpiCards.map((card, index) => {
              const progressPercent = kpis.totalServiceRequests > 0 ? (card.value / kpis.totalServiceRequests) * 100 : 0
              const isEscalated = card.isEscalated
              return (
                <div key={card.label} className={`flex flex-col items-center px-4 py-2 rounded-lg transition-all hover:bg-white hover:shadow-sm ${isEscalated ? 'bg-danger-50 border border-danger-200' : 'bg-white'}`}>
                  {/* Top Row: Icon + Label + Value */}
                  <div className="flex items-center gap-2 mb-1">
                    <div className={`flex-shrink-0 ${isEscalated ? 'text-danger-600' : `text-${card.color}-600`}`}>
                      {card.icon}
                    </div>
                    <div className="text-xs text-neutral-600 font-medium">{card.label}</div>
                    <div className={`text-lg font-bold ${isEscalated ? 'text-danger-900' : 'text-neutral-900'}`}>{card.value}</div>
                  </div>

                  {/* Growth Indicator */}
                  <div className="flex items-center gap-1 text-xs mb-2">
                    {card.growth.isPositive ? (
                      <TrendingUp className="w-3 h-3 text-success-600" />
                    ) : (
                      <TrendingDown className="w-3 h-3 text-danger-600" />
                    )}
                    <span className={card.growth.isPositive ? 'text-success-600' : 'text-danger-600'}>
                      {card.growth.value}%
                    </span>
                    <span className="text-neutral-500">vs last month</span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-neutral-200 rounded-full h-1">
                    <div
                      className={`h-1 rounded-full transition-all duration-1000 ${isEscalated ? 'bg-danger-500' : `bg-${card.color}-500`}`}
                      style={{ width: `${progressPercent}%` }}
                    ></div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Mode Tabs - Below ticker */}
        <div className="flex justify-end py-4 border-b border-neutral-200">
          <div className="flex space-x-lg">
            <button
              onClick={() => setCurrentMode('project')}
              className={`px-sm py-xs text-sm font-medium transition-all border-b-2 ${
                currentMode === 'project'
                  ? 'border-primary-500 text-primary-700'
                  : 'border-transparent text-neutral-500 hover:text-neutral-700'
              }`}
            >
              Project
            </button>

            <button
              onClick={() => setCurrentMode('service-request')}
              className={`px-sm py-xs text-sm font-medium transition-all border-b-2 ${
                currentMode === 'service-request'
                  ? 'border-primary-500 text-primary-700'
                  : 'border-transparent text-neutral-500 hover:text-neutral-700'
              }`}
            >
              Service Request
            </button>

            <button
              onClick={() => setCurrentMode('comparison')}
              className={`px-sm py-xs text-sm font-medium transition-all border-b-2 ${
                currentMode === 'comparison'
                  ? 'border-primary-500 text-primary-700'
                  : 'border-transparent text-neutral-500 hover:text-neutral-700'
              }`}
            >
              Comparison
            </button>
          </div>
        </div>

        {/* Content Area - Full Width */}
        <div className="flex-1">
          {renderContent()}
        </div>
      </div>
    </PageContainer>
  )
}