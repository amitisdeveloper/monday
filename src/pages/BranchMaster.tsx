import { useState, useEffect } from 'react'
import Button from '../components/Button'
import PageContainer from '../components/PageContainer'
import { getAllBranches, createBranch, updateBranch, deleteBranch } from '../repositories/branchRepository'

interface Branch {
  id: string
  name: string
  location: string
  createdAt: string
  updatedAt: string
}

export default function BranchMaster() {
  const [branches, setBranches] = useState<Branch[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    location: ''
  })

  useEffect(() => {
    loadBranches()
  }, [])

  const loadBranches = () => {
    const data = getAllBranches()
    setBranches(data)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.location.trim()) return

    if (editingId) {
      updateBranch(editingId, formData)
    } else {
      createBranch(formData)
    }
    setFormData({ name: '', location: '' })
    setShowForm(false)
    setEditingId(null)
    loadBranches()
  }

  const handleEdit = (branch: Branch) => {
    setFormData({ name: branch.name, location: branch.location })
    setEditingId(branch.id)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this branch?')) {
      deleteBranch(id)
      loadBranches()
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData({ name: '', location: '' })
  }

  return (
    <PageContainer title="Branch Master">
      <div className="space-y-lg">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-neutral-900">Manage Branches</h2>
          <div className="space-x-md">
            <Button variant="secondary" onClick={() => editingId ? handleCancel() : setShowForm(!showForm)}>
              {showForm ? 'Cancel' : 'Add Branch'}
            </Button>
            <Button onClick={loadBranches}>Refresh</Button>
          </div>
        </div>

        {showForm && (
          <div className="bg-white rounded-lg border border-neutral-200 p-lg">
            <h3 className="text-lg font-medium text-neutral-900 mb-md">
              {editingId ? 'Edit Branch' : 'Add New Branch'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-md">
              <div className="grid grid-cols-2 gap-md">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Branch Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter branch name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Location *
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter location"
                    required
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-md">
                <Button type="button" variant="secondary" onClick={handleCancel}>
                  Cancel
                </Button>
                <Button type="submit">{editingId ? 'Update Branch' : 'Create Branch'}</Button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
          <div className="px-lg py-md border-b border-neutral-200">
            <h3 className="text-lg font-medium text-neutral-900">Existing Branches</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50">
                <tr>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Name</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Location</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Created</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {branches.map((branch) => (
                  <tr key={branch.id} className="hover:bg-neutral-50">
                    <td className="px-lg py-md text-sm text-neutral-900">{branch.name}</td>
                    <td className="px-lg py-md text-sm text-neutral-900">{branch.location}</td>
                    <td className="px-lg py-md text-sm text-neutral-500">
                      {new Date(branch.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-lg py-md text-sm text-neutral-900">
                      <div className="flex space-x-sm">
                        <button
                          onClick={() => handleEdit(branch)}
                          className="px-sm py-xs text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(branch.id)}
                          className="px-sm py-xs text-xs bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {branches.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-lg py-lg text-center text-neutral-500">
                      No branches found. Add your first branch above.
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