import { useState, useEffect } from 'react'
import Button from '../components/Button'
import PageContainer from '../components/PageContainer'
import { getAllSubSystems, createSubSystem, updateSubSystem, deleteSubSystem } from '../repositories/subSystemRepo'
import { getAllPrimarySystems } from '../repositories/primarySystemRepo'
import { getAllCategories } from '../repositories/categoryRepo'

interface SubSystem {
  id: string
  primarySystemId: string
  categoryId: string
  name: string
  itemType: string
  image: string
  specification: string
  createdAt: string
  updatedAt: string
}

interface PrimarySystem {
  id: string
  name: string
  oemId: string
}

interface Category {
  id: string
  name: string
}

const ITEM_TYPES = ['Finished', 'Raw', 'Consumable']

export default function SubSystemMaster() {
  const [systems, setSystems] = useState<SubSystem[]>([])
  const [primarySystems, setPrimarySystems] = useState<PrimarySystem[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    primarySystemId: '',
    categoryId: '',
    name: '',
    itemType: '',
    image: '',
    specification: ''
  })

  useEffect(() => {
    loadSystems()
    loadPrimarySystems()
    loadCategories()
  }, [])

  const loadSystems = () => {
    const data = getAllSubSystems()
    setSystems(data)
  }

  const loadPrimarySystems = () => {
    const data = getAllPrimarySystems()
    setPrimarySystems(data)
  }

  const loadCategories = () => {
    const data = getAllCategories()
    setCategories(data)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.primarySystemId || !formData.categoryId || !formData.name.trim() || !formData.itemType) return

    if (editingId) {
      updateSubSystem(editingId, formData)
    } else {
      createSubSystem(formData)
    }
    setFormData({ primarySystemId: '', categoryId: '', name: '', itemType: '', image: '', specification: '' })
    setShowForm(false)
    setEditingId(null)
    loadSystems()
  }

  const handleEdit = (system: SubSystem) => {
    setFormData({
      primarySystemId: system.primarySystemId,
      categoryId: system.categoryId,
      name: system.name,
      itemType: system.itemType,
      image: system.image,
      specification: system.specification
    })
    setEditingId(system.id)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this sub system?')) {
      deleteSubSystem(id)
      loadSystems()
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData({ primarySystemId: '', categoryId: '', name: '', itemType: '', image: '', specification: '' })
  }

  const getPrimarySystemName = (id: string) => {
    const sys = primarySystems.find(s => s.id === id)
    return sys ? sys.name : 'Unknown System'
  }

  const getCategoryName = (id: string) => {
    const cat = categories.find(c => c.id === id)
    return cat ? cat.name : 'Unknown Category'
  }

  return (
    <PageContainer title="Sub System Master">
      <div className="space-y-lg">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-neutral-900">Manage Sub Systems</h2>
          <div className="space-x-md">
            <Button variant="secondary" onClick={() => editingId ? handleCancel() : setShowForm(!showForm)}>
              {showForm ? 'Cancel' : 'Add Sub System'}
            </Button>
            <Button onClick={loadSystems}>Refresh</Button>
          </div>
        </div>

        {showForm && (
          <div className="bg-white rounded-lg border border-neutral-200 p-lg">
            <h3 className="text-lg font-medium text-neutral-900 mb-md">
              {editingId ? 'Edit Sub System' : 'Add New Sub System'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-md">
              <div className="grid grid-cols-2 gap-md">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Primary System *
                  </label>
                  <select
                    value={formData.primarySystemId}
                    onChange={(e) => setFormData({ ...formData, primarySystemId: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  >
                    <option value="">Select Primary System</option>
                    {primarySystems.map((sys) => (
                      <option key={sys.id} value={sys.id}>
                        {sys.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Category *
                  </label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Sub System Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter sub system name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Item Type *
                  </label>
                  <select
                    value={formData.itemType}
                    onChange={(e) => setFormData({ ...formData, itemType: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  >
                    <option value="">Select Item Type</option>
                    {ITEM_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Image (URL)
                  </label>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter image URL"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Specification
                  </label>
                  <textarea
                    value={formData.specification}
                    onChange={(e) => setFormData({ ...formData, specification: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter specification"
                    rows={3}
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-md">
                <Button type="button" variant="secondary" onClick={handleCancel}>
                  Cancel
                </Button>
                <Button type="submit">{editingId ? 'Update Sub System' : 'Create Sub System'}</Button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
          <div className="px-lg py-md border-b border-neutral-200">
            <h3 className="text-lg font-medium text-neutral-900">Existing Sub Systems</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50">
                <tr>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Name</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Primary System</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Category</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Item Type</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Created</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {systems.map((system) => (
                  <tr key={system.id} className="hover:bg-neutral-50">
                    <td className="px-lg py-md text-sm text-neutral-900">{system.name}</td>
                    <td className="px-lg py-md text-sm text-neutral-900">{getPrimarySystemName(system.primarySystemId)}</td>
                    <td className="px-lg py-md text-sm text-neutral-900">{getCategoryName(system.categoryId)}</td>
                    <td className="px-lg py-md text-sm text-neutral-900">{system.itemType}</td>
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
                    <td colSpan={6} className="px-lg py-lg text-center text-neutral-500">
                      No sub systems found. Add your first sub system above.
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