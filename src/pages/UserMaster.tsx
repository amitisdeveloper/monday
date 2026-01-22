import { useState, useEffect } from 'react'
import Button from '../components/Button'
import PageContainer from '../components/PageContainer'
import { getAllUsers, createUser, updateUser, deleteUser } from '../repositories/userRepository'
import { getAllBranches } from '../repositories/branchRepository'
import { getAllRoles } from '../repositories/roleRepository'
import { getAllDepartments } from '../repositories/departmentRepository'

interface User {
  id: string
  name: string
  userName: string
  email: string
  password: string
  phoneNo: string
  address: string
  dob: string
  branchId: string
  roleId: string
  departmentId: string
  designation: string
  createdAt: string
  updatedAt: string
}

interface Branch {
  id: string
  name: string
}

interface Role {
  id: string
  name: string
}

interface Department {
  id: string
  name: string
}

export default function UserMaster() {
  const [users, setUsers] = useState<User[]>([])
  const [branches, setBranches] = useState<Branch[]>([])
  const [roles, setRoles] = useState<Role[]>([])
  const [departments, setDepartments] = useState<Department[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    userName: '',
    email: '',
    password: '',
    phoneNo: '',
    address: '',
    dob: '',
    branchId: '',
    roleId: '',
    departmentId: '',
    designation: ''
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    setUsers(getAllUsers())
    setBranches(getAllBranches())
    setRoles(getAllRoles())
    setDepartments(getAllDepartments())
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.userName.trim() || !formData.email.trim()) return

    if (editingId) {
      updateUser(editingId, formData)
    } else {
      createUser(formData)
    }
    setFormData({
      name: '',
      userName: '',
      email: '',
      password: '',
      phoneNo: '',
      address: '',
      dob: '',
      branchId: '',
      roleId: '',
      departmentId: '',
      designation: ''
    })
    setShowForm(false)
    setEditingId(null)
    loadData()
  }

  const handleEdit = (user: User) => {
    setFormData({
      name: user.name,
      userName: user.userName,
      email: user.email,
      password: '', // Don't prefill password
      phoneNo: user.phoneNo,
      address: user.address,
      dob: user.dob,
      branchId: user.branchId,
      roleId: user.roleId,
      departmentId: user.departmentId,
      designation: user.designation
    })
    setEditingId(user.id)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      deleteUser(id)
      loadData()
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData({
      name: '',
      userName: '',
      email: '',
      password: '',
      phoneNo: '',
      address: '',
      dob: '',
      branchId: '',
      roleId: '',
      departmentId: '',
      designation: ''
    })
  }

  const getBranchName = (id: string) => branches.find(b => b.id === id)?.name || 'Unknown'
  const getRoleName = (id: string) => roles.find(r => r.id === id)?.name || 'Unknown'
  const getDepartmentName = (id: string) => departments.find(d => d.id === id)?.name || 'Unknown'

  return (
    <PageContainer title="User Master">
      <div className="space-y-lg">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-neutral-900">Manage Users</h2>
          <div className="space-x-md">
            <Button variant="secondary" onClick={() => editingId ? handleCancel() : setShowForm(!showForm)}>
              {showForm ? 'Cancel' : 'Add User'}
            </Button>
            <Button onClick={loadData}>Refresh</Button>
          </div>
        </div>

        {showForm && (
          <div className="bg-white rounded-lg border border-neutral-200 p-lg">
            <h3 className="text-lg font-medium text-neutral-900 mb-md">
              {editingId ? 'Edit User' : 'Add New User'}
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
                    placeholder="Enter full name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    User Name *
                  </label>
                  <input
                    type="text"
                    value={formData.userName}
                    onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter username"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter email"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Password
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter password"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Phone No
                  </label>
                  <input
                    type="tel"
                    value={formData.phoneNo}
                    onChange={(e) => setFormData({ ...formData, phoneNo: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    DOB
                  </label>
                  <input
                    type="date"
                    value={formData.dob}
                    onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Branch
                  </label>
                  <select
                    value={formData.branchId}
                    onChange={(e) => setFormData({ ...formData, branchId: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Select Branch</option>
                    {branches.map(branch => (
                      <option key={branch.id} value={branch.id}>{branch.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Role
                  </label>
                  <select
                    value={formData.roleId}
                    onChange={(e) => setFormData({ ...formData, roleId: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Select Role</option>
                    {roles.map(role => (
                      <option key={role.id} value={role.id}>{role.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Department
                  </label>
                  <select
                    value={formData.departmentId}
                    onChange={(e) => setFormData({ ...formData, departmentId: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Select Department</option>
                    {departments.map(dept => (
                      <option key={dept.id} value={dept.id}>{dept.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-xs">
                    Designation
                  </label>
                  <input
                    type="text"
                    value={formData.designation}
                    onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                    className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter designation"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-xs">
                  Address
                </label>
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-md py-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Enter address"
                  rows={3}
                />
              </div>
              <div className="flex justify-end space-x-md">
                <Button type="button" variant="secondary" onClick={handleCancel}>
                  Cancel
                </Button>
                <Button type="submit">{editingId ? 'Update User' : 'Create User'}</Button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
          <div className="px-lg py-md border-b border-neutral-200">
            <h3 className="text-lg font-medium text-neutral-900">Existing Users</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50">
                <tr>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Name</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Username</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Email</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Branch</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Role</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Department</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Created</th>
                  <th className="px-lg py-md text-left text-sm font-medium text-neutral-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-neutral-50">
                    <td className="px-lg py-md text-sm text-neutral-900">{user.name}</td>
                    <td className="px-lg py-md text-sm text-neutral-900">{user.userName}</td>
                    <td className="px-lg py-md text-sm text-neutral-900">{user.email}</td>
                    <td className="px-lg py-md text-sm text-neutral-900">{getBranchName(user.branchId)}</td>
                    <td className="px-lg py-md text-sm text-neutral-900">{getRoleName(user.roleId)}</td>
                    <td className="px-lg py-md text-sm text-neutral-900">{getDepartmentName(user.departmentId)}</td>
                    <td className="px-lg py-md text-sm text-neutral-500">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-lg py-md text-sm text-neutral-900">
                      <div className="flex space-x-sm">
                        <button
                          onClick={() => handleEdit(user)}
                          className="px-sm py-xs text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="px-sm py-xs text-xs bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-lg py-lg text-center text-neutral-500">
                      No users found. Add your first user above.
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