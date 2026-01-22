import { useState, useEffect } from 'react'
import Button from '../components/Button'
import PageContainer from '../components/PageContainer'
import { getAllOEMs, createOEM, updateOEM, deleteOEM } from '../repositories/oemRepo'

interface OEM {
  id: string
  name: string
  aliasName: string
  createdAt: string
  updatedAt: string
}

export default function OEMMaster() {
  const [oems, setOEMs] = useState<OEM[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    aliasName: ''
  })

  useEffect(() => {
    loadOEMs()
  }, [])

  const loadOEMs = () => {
    const data = getAllOEMs()
    setOEMs(data)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.aliasName.trim()) return

    if (editingId) {
      updateOEM(editingId, formData)
    } else {
      createOEM(formData)
    }
    setFormData({ name: '', aliasName: '' })
    setShowForm(false)
    setEditingId(null)
    loadOEMs()
  }

  const handleEdit = (oem: OEM) => {
    setFormData({ name: oem.name, aliasName: oem.aliasName })
    setEditingId(oem.id)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this OEM?')) {
      deleteOEM(id)
      loadOEMs()
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData({ name: '', aliasName: '' })
  }

  return (
    <PageContainer title="OEM Master">
      <div className="space-y-lg">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-neutral-900">Manage OEMs</h2>
          <div className="space-x-md">
            <Button variant="secondary" onClick={() => editingId ? handleCancel() : setShowForm(!showForm)}>
              {showForm ? 'Cancel' : 'Add OEM'}
            </Button>
            <Button onClick={loadOEMs}>Refresh</Button>
          </div>
        </div>

        {showForm && (
          <div className="bg-white rounded-lg border border-neutral-200 p-lg">
            <h3 className="text-lg font-medium text-neutral-900 mb-md">
              {editingId ? 'Edit OEM' : 'Add New OEM'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-md">
              <div className="grid grid-cols-2 gap-md">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    OEM Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter OEM name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Alias Name *
                  </label>
                  <input
                    type="text"
                    value={formData.aliasName}
                    onChange={(e) => setFormData({ ...formData, aliasName: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter alias name"
                    required
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-md">
                <Button type="button" variant="secondary" onClick={handleCancel}>
                  Cancel
                </Button>
                <Button type="submit">{editingId ? 'Update OEM' : 'Create OEM'}</Button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
          <div className="px-lg py-md border-b border-neutral-200">
            <h3 className="text-lg font-medium text-neutral-900">Existing OEMs</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50">
                <tr>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Name</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Alias</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Created</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {oems.map((oem) => (
                  <tr key={oem.id} className="hover:bg-neutral-50">
                    <td className="px-lg py-md text-sm text-neutral-900">{oem.name}</td>
                    <td className="px-lg py-md text-sm text-neutral-900">{oem.aliasName}</td>
                    <td className="px-lg py-md text-sm text-neutral-500">
                      {new Date(oem.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-lg py-md text-sm text-neutral-900">
                      <div className="flex space-x-sm">
                        <button
                          onClick={() => handleEdit(oem)}
                          className="px-sm py-xs text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(oem.id)}
                          className="px-sm py-xs text-xs bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {oems.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-lg py-lg text-center text-neutral-500">
                      No OEMs found. Add your first OEM above.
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