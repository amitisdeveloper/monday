import { useState, useEffect } from 'react'
import { ChevronRight, Zap, AlertCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useProjects } from '../hooks/useProjects'

interface Project {
  id: string
  name: string
  status: 'operational' | 'partial' | 'non-operational'
  region: string
  manager: string
}

export default function ProjectBar() {
  const [isExpanded, setIsExpanded] = useState(false)
  const { projects, loading } = useProjects()
  const navigate = useNavigate()

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'operational':
        return <Zap className="w-4 h-4 text-success-600" />
      case 'partial':
        return <AlertCircle className="w-4 h-4 text-warning-600" />
      case 'non-operational':
        return <AlertCircle className="w-4 h-4 text-danger-600" />
      default:
        return null
    }
  }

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

  return (
    <div
      className="fixed right-0 top-0 h-screen z-30 bg-white border-l border-neutral-200 shadow-lg transition-all duration-300 overflow-hidden flex flex-col"
      style={{
        width: isExpanded ? '280px' : '60px',
      }}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      <div className="flex items-center justify-between px-md py-lg border-b border-neutral-200 h-16 flex-shrink-0">
        {isExpanded && (
          <span className="text-sm font-semibold text-neutral-900">Projects</span>
        )}
        <button
          className="p-xs rounded-lg hover:bg-neutral-100 transition-colors"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <ChevronRight
            className={`w-5 h-5 text-neutral-600 transition-transform duration-300 ${
              isExpanded ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center flex-1">
          {isExpanded && (
            <div className="text-xs text-neutral-500">Loading...</div>
          )}
        </div>
      ) : (
        <nav className="flex-1 overflow-y-auto py-md px-md space-y-xs">
          {projects.map((project) => (
            <button
              key={project.id}
              onClick={() => navigate(`/projects/${project.id}`)}
              className={`w-full flex items-center gap-md px-md py-sm rounded-lg transition-colors group ${
                isExpanded
                  ? 'hover:bg-neutral-100 cursor-pointer'
                  : 'justify-center hover:bg-neutral-100'
              }`}
              title={isExpanded ? '' : project.name}
            >
              <div className="flex-shrink-0">
                {getStatusIcon(project.status)}
              </div>
              {isExpanded && (
                <div className="flex-1 min-w-0 text-left">
                  <p className="text-xs font-medium text-neutral-900 truncate">
                    {project.name}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {getStatusLabel(project.status)}
                  </p>
                </div>
              )}
            </button>
          ))}
        </nav>
      )}

      <div className="px-md py-md border-t border-neutral-200 flex-shrink-0">
        {isExpanded && (
          <p className="text-xs text-neutral-500 text-center">
            {projects.length} projects
          </p>
        )}
      </div>
    </div>
  )
}
