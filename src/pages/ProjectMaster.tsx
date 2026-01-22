import { useState, useEffect } from 'react'
import Button from '../components/Button'
import PageContainer from '../components/PageContainer'
import { getAllProjects, createProject, updateProject, deleteProject } from '../repositories/projectRepo'
import { getAllUsers } from '../repositories/userRepository'

interface Project {
  id: string
  name: string
  startDate: string
  endDate: string
  projectManagerId: string
  status: string
  description: string
  createdAt: string
  updatedAt: string
}

interface User {
  id: string
  name: string
}

const STATUS_OPTIONS = ['Active', 'Inactive', 'Completed']

export default function ProjectMaster() {
  const [projects, setProjects] = useState<Project[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    startDate: '',
    endDate: '',
    projectManagerId: '',
    status: '',
    description: ''
  })

  useEffect(() => {
    loadProjects()
    loadUsers()
  }, [])

  const loadProjects = () => {
    const data = getAllProjects()
    setProjects(data)
  }

  const loadUsers = () => {
    const data = getAllUsers()
    setUsers(data)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.startDate || !formData.endDate || !formData.projectManagerId || !formData.status) return

    if (editingId) {
      updateProject(editingId, formData)
    } else {
      createProject(formData)
    }
    setFormData({ name: '', startDate: '', endDate: '', projectManagerId: '', status: '', description: '' })
    setShowForm(false)
    setEditingId(null)
    loadProjects()
  }

  const handleEdit = (project: Project) => {
    setFormData({
      name: project.name,
      startDate: project.startDate,
      endDate: project.endDate,
      projectManagerId: project.projectManagerId,
      status: project.status,
      description: project.description
    })
    setEditingId(project.id)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      deleteProject(id)
      loadProjects()
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData({ name: '', startDate: '', endDate: '', projectManagerId: '', status: '', description: '' })
  }

  const getUserName = (userId: string) => {
    const user = users.find(u => u.id === userId)
    return user ? user.name : 'Unknown User'
  }

  return (
    <PageContainer title="Project Master">
      <div className="space-y-lg">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-neutral-900">Manage Projects</h2>
          <div className="space-x-md">
            <Button variant="secondary" onClick={() => editingId ? handleCancel() : setShowForm(!showForm)}>
              {showForm ? 'Cancel' : 'Add Project'}
            </Button>
            <Button onClick={loadProjects}>Refresh</Button>
          </div>
        </div>

        {showForm && (
          <div className="bg-white rounded-lg border border-neutral-200 p-lg">
            <h3 className="text-lg font-medium text-neutral-900 mb-md">
              {editingId ? 'Edit Project' : 'Add New Project'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-md">
              <div className="grid grid-cols-2 gap-md">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Project Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter project name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Project Manager *
                  </label>
                  <select
                    value={formData.projectManagerId}
                    onChange={(e) => setFormData({ ...formData, projectManagerId: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  >
                    <option value="">Select Project Manager</option>
                    {users.map((user) => (
                      <option key={user.id} value={user.id}>
                        {user.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    End Date *
                  </label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Status *
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  >
                    <option value="">Select Status</option>
                    {STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-xs">
                  Project Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Enter project description"
                  rows={3}
                />
              </div>
              <div className="flex justify-end space-x-md">
                <Button type="button" variant="secondary" onClick={handleCancel}>
                  Cancel
                </Button>
                <Button type="submit">{editingId ? 'Update Project' : 'Create Project'}</Button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
          <div className="px-lg py-md border-b border-neutral-200">
            <h3 className="text-lg font-medium text-neutral-900">Existing Projects</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50">
                <tr>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Name</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Start Date</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">End Date</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Project Manager</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Status</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Created</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {projects.map((project) => (
                  <tr key={project.id} className="hover:bg-neutral-50">
                    <td className="px-lg py-md text-sm text-neutral-900">{project.name}</td>
                    <td className="px-lg py-md text-sm text-neutral-900">{new Date(project.startDate).toLocaleDateString()}</td>
                    <td className="px-lg py-md text-sm text-neutral-900">{new Date(project.endDate).toLocaleDateString()}</td>
                    <td className="px-lg py-md text-sm text-neutral-900">{getUserName(project.projectManagerId)}</td>
                    <td className="px-lg py-md text-sm text-neutral-900">{project.status}</td>
                    <td className="px-lg py-md text-sm text-neutral-500">
                      {new Date(project.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-lg py-md text-sm text-neutral-900">
                      <div className="flex space-x-sm">
                        <button
                          onClick={() => handleEdit(project)}
                          className="px-sm py-xs text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(project.id)}
                          className="px-sm py-xs text-xs bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {projects.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-lg py-lg text-center text-neutral-500">
                      No projects found. Add your first project above.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PageContainer>
  )
}