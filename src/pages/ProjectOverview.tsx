import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Zap, AlertCircle, CheckCircle } from 'lucide-react'
import PageContainer from '../components/PageContainer'
import Card from '../components/Card'
import { useProjectOverviewData } from '../hooks/useProjectOverviewData'

interface Project {
  id: string
  name: string
  description: string
  status: 'operational' | 'partial' | 'non-operational'
  region: string
  manager: string
  locations?: {
    total: number
    list: Array<{
      id: string
      name: string
      city: string
    }>
  }
  systems?: {
    total: number
    operational: number
  }
  dgSets?: {
    total: number
    running: number
  }
}

interface CityHealth {
  id: string
  name: string
  city: string
  state: string
  region: string
  projectId: string
  systems: {
    total: number
    operational: number
    avgUptime: number
  }
  dgSets: {
    total: number
    running: number
  }
  shipments: {
    pending: number
    inTransit: number
    delivered: number
  }
}

export default function ProjectOverview() {
  const { projectId } = useParams()
  const navigate = useNavigate()
  const { projectsData, citiesData, loading, error } = useProjectOverviewData()
  const [project, setProject] = useState<Project | null>(null)
  const [cities, setCities] = useState<CityHealth[]>([])

  useEffect(() => {
    if (projectsData && citiesData && projectId) {
      const found = projectsData.find((p: Project) => p.id === projectId)
      if (found) {
        setProject(found)
      } else {
        // setError('Project not found') // but error is from hook
      }

      const filteredCities = citiesData.filter((city: CityHealth) => city.projectId === projectId)
      setCities(filteredCities)
    }
  }, [projectsData, citiesData, projectId])

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'operational':
        return 'Operational'
      case 'partial':
        return 'Partial'
      case 'non-operational':
        return 'Non-Operational'
      default:
        return status
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'operational':
        return <Zap className="w-5 h-5" />
      case 'partial':
        return <AlertCircle className="w-5 h-5" />
      case 'non-operational':
        return <AlertCircle className="w-5 h-5" />
      default:
        return null
    }
  }

  const getCityHealth = (city: CityHealth): 'success' | 'warning' | 'danger' => {
    const systemHealth = city.systems.total > 0 
      ? (city.systems.operational / city.systems.total) * 100 
      : 0
    
    if (systemHealth === 100) return 'success'
    if (systemHealth >= 75) return 'warning'
    return 'danger'
  }

  const getCityStatusLabel = (health: 'success' | 'warning' | 'danger'): string => {
    switch (health) {
      case 'success':
        return 'Operational'
      case 'warning':
        return 'Partial'
      case 'danger':
        return 'Non-Operational'
    }
  }

  const getCityStatusIcon = (health: 'success' | 'warning' | 'danger') => {
    switch (health) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-success-600" />
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-warning-600" />
      case 'danger':
        return <AlertCircle className="w-4 h-4 text-danger-600" />
    }
  }

  if (loading) {
    return (
      <PageContainer title="Project Overview" description="Loading project details...">
        <div className="flex items-center justify-center h-96">
          <div className="text-neutral-600">Loading project...</div>
        </div>
      </PageContainer>
    )
  }

  if (error || !project) {
    return (
      <PageContainer title="Project Overview" description="Project not found">
        <div className="space-y-lg">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-md text-primary-600 hover:text-primary-700 font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          <Card className="p-lg">
            <div className="text-danger-600">Error: {error || 'Project not found'}</div>
          </Card>
        </div>
      </PageContainer>
    )
  }

  return (
    <PageContainer
      title={project.name}
      description={project.description}
    >
      <div className="space-y-lg">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-md text-primary-600 hover:text-primary-700 font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
          <Card className="p-lg lg:col-span-1">
            <h3 className="text-heading-4 mb-lg">Project Status</h3>
            <div className="space-y-md">
              <div className="flex items-center gap-md">
                {getStatusIcon(project.status)}
                <div>
                  <p className="text-xs text-neutral-500">Status</p>
                  <p className="text-sm font-semibold text-neutral-900">
                    {getStatusLabel(project.status)}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs text-neutral-500">Region</p>
                <p className="text-sm font-semibold text-neutral-900">
                  {project.region}
                </p>
              </div>
              <div>
                <p className="text-xs text-neutral-500">Project Manager</p>
                <p className="text-sm font-semibold text-neutral-900">
                  {project.manager}
                </p>
              </div>
            </div>
          </Card>

          {project.locations && (
            <Card className="p-lg">
              <h3 className="text-heading-4 mb-lg">Locations</h3>
              <p className="text-3xl font-bold text-primary-600 mb-md">
                {project.locations.total}
              </p>
              {project.locations.list && project.locations.list.length > 0 && (
                <div className="space-y-sm">
                  <p className="text-xs font-semibold text-neutral-500 uppercase">
                    Sites
                  </p>
                  {project.locations.list.map((location) => (
                    <div key={location.id} className="text-xs text-neutral-600">
                      <p className="font-medium">{location.name}</p>
                      <p className="text-neutral-500">{location.city}</p>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          )}

          {project.systems && (
            <Card className="p-lg">
              <h3 className="text-heading-4 mb-lg">Infrastructure</h3>
              <div className="space-y-md">
                <div>
                  <p className="text-xs text-neutral-500 mb-md">Systems</p>
                  <div className="flex items-baseline gap-md">
                    <p className="text-2xl font-bold text-primary-600">
                      {project.systems.operational}
                    </p>
                    <p className="text-sm text-neutral-600">
                      of {project.systems.total}
                    </p>
                  </div>
                  <p className="text-xs text-neutral-500 mt-sm">
                    {Math.round(
                      (project.systems.operational / project.systems.total) * 100
                    )}% operational
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>

        {project.dgSets && (
          <Card className="p-lg">
            <h3 className="text-heading-4 mb-md">Diesel Generators</h3>
            <div className="grid grid-cols-2 gap-lg">
              <div>
                <p className="text-xs text-neutral-500 mb-sm">Total DG Sets</p>
                <p className="text-2xl font-bold text-neutral-900">
                  {project.dgSets.total}
                </p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-sm">Running</p>
                <p className="text-2xl font-bold text-success-600">
                  {project.dgSets.running}
                </p>
              </div>
            </div>
          </Card>
        )}

        {cities.length > 0 && (
          <Card className="p-lg">
            <h3 className="text-heading-4 mb-lg">Project Cities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
              {cities.map((city) => {
                const health = getCityHealth(city)
                const systemPercent = city.systems.total > 0 
                  ? Math.round((city.systems.operational / city.systems.total) * 100)
                  : 0
                
                return (
                  <div
                    key={city.id}
                    className={`rounded-lg border p-md transition-all hover:shadow-md cursor-pointer
                      ${health === 'success' ? 'border-success-200 bg-success-50' : ''}
                      ${health === 'warning' ? 'border-warning-200 bg-warning-50' : ''}
                      ${health === 'danger' ? 'border-danger-200 bg-danger-50' : ''}
                    `}
                  >
                    <div className="flex items-start justify-between mb-md">
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-neutral-900">{city.name}</p>
                        <p className="text-xs text-neutral-600">{city.city}, {city.region}</p>
                      </div>
                      {getCityStatusIcon(health)}
                    </div>
                    
                    <div className="space-y-sm text-xs mb-md">
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-600">Systems</span>
                        <span className="font-semibold text-neutral-900">{city.systems.operational}/{city.systems.total} ({systemPercent}%)</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-600">DG Sets</span>
                        <span className="font-semibold text-neutral-900">{city.dgSets.running}/{city.dgSets.total} running</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-600">Uptime</span>
                        <span className="font-semibold text-neutral-900">{city.systems.avgUptime.toFixed(1)}%</span>
                      </div>
                    </div>
                    
                    <div className="pt-md border-t border-current border-opacity-10 text-xs">
                      <p className="text-neutral-600">Status: <span className="font-semibold">{getCityStatusLabel(health)}</span></p>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        )}
      </div>
    </PageContainer>
  )
}
