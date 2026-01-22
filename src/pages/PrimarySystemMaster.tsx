import { useState, useEffect } from 'react'
import Button from '../components/Button'
import PageContainer from '../components/PageContainer'
import { getAllPrimarySystems, createPrimarySystem, updatePrimarySystem, deletePrimarySystem } from '../repositories/primarySystemRepo'
import { getAllOEMs } from '../repositories/oemRepo'

interface PrimarySystem {
  id: string
  name: string
  oemId: string
  createdAt: string
  updatedAt: string
}

interface OEM {
  id: string
  name: string
  aliasName: string
}

export default function PrimarySystemMaster() {
  const [systems, setSystems] = useState<PrimarySystem[]>([])
  const [oems, setOEMs] = useState<OEM[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    oemId: ''
  })

  useEffect(() => {
    loadSystems()
    loadOEMs()
  }, [])

  const loadSystems = () => {
    const data = getAllPrimarySystems()
    setSystems(data)
  }

  const loadOEMs = () => {
    const data = getAllOEMs()
    setOEMs(data)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.oemId) return

    if (editingId) {
      updatePrimarySystem(editingId, formData)
    } else {
      createPrimarySystem(formData)
    }
    setFormData({ name: '', oemId: '' })
    setShowForm(false)
    setEditingId(null)
    loadSystems()
  }

  const handleEdit = (system: PrimarySystem) => {
    setFormData({ name: system.name, oemId: system.oemId })
    setEditingId(system.id)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this primary system?')) {
      deletePrimarySystem(id)
      loadSystems()
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData({ name: '', oemId: '' })
  }

  const getOEMName = (oemId: string) => {
    const oem = oems.find(o => o.id === oemId)
    return oem ? oem.name : 'Unknown OEM'
  }

  return (
    <PageContainer title="Primary System Master">
      <div className="space-y-lg">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-neutral-900">Manage Primary Systems</h2>
          <div className="space-x-md">
            <Button variant="secondary" onClick={() => editingId ? handleCancel() : setShowForm(!showForm)}>
              {showForm ? 'Cancel' : 'Add Primary System'}
            </Button>
            <Button onClick={loadSystems}>Refresh</Button>
          </div>
        </div>

        {showForm && (
          <div className="bg-white rounded-lg border border-neutral-200 p-lg">
            <h3 className="text-lg font-medium text-neutral-900 mb-md">
              {editingId ? 'Edit Primary System' : 'Add New Primary System'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-md">
              <div className="grid grid-cols-2 gap-md">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter system name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    OEM *
                  </label>
                  <select
                    value={formData.oemId}
                    onChange={(e) => setFormData({ ...formData, oemId: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  >
                    <option value="">Select OEM</option>
                    {oems.map((oem) => (
                      <option key={oem.id} value={oem.id}>
                        {oem.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex justify-end space-x-md">
                <Button type="button" variant="secondary" onClick={handleCancel}>
                  Cancel
                </Button>
                <Button type="submit">{editingId ? 'Update Primary System' : 'Create Primary System'}</Button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
          <div className="px-lg py-md border-b border-neutral-200">
            <h3 className="text-lg font-medium text-neutral-900">Existing Primary Systems</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50">
                <tr>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Name</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">OEM</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Created</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {systems.map((system) => (
                  <tr key={system.id} className="hover:bg-neutral-50">
                    <td className="px-lg py-md text-sm text-neutral-900">{system.name}</td>
                    <td className="px-lg py-md text-sm text-neutral-900">{getOEMName(system.oemId)}</td>
                    <td className="px-lg py-md text-sm text-neutral-500">
                      {new Date(system.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-lg py-md text-sm text-neutral-900">
                      <div className="flex space-x-sm">
                        <button
                          onClick={() => handleEdit(system)}
                          className="px-sm py-xs text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(system.id)}
                          className="px-sm py-xs text-xs bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {systems.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-lg py-lg text-center text-neutral-500">
                      No primary systems found. Add your first primary system above.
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