import { useState } from 'react'
import { Plus, MoreVertical, Mail, Trash2 } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Avatar from '../components/Avatar'
import Badge from '../components/Badge'
import Dropdown from '../components/Dropdown'
import PageContainer from '../components/PageContainer'
import Modal from '../components/Modal'

interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'manager' | 'user'
  status: 'active' | 'inactive'
  joinDate: string
  projects: number
}

export default function UserManagement() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const users: User[] = [
    { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'admin', status: 'active', joinDate: 'Jan 15, 2024', projects: 5 },
    { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'manager', status: 'active', joinDate: 'Feb 20, 2024', projects: 3 },
    { id: '3', name: 'Carol Davis', email: 'carol@example.com', role: 'user', status: 'active', joinDate: 'Mar 10, 2024', projects: 2 },
    { id: '4', name: 'David Wilson', email: 'david@example.com', role: 'user', status: 'inactive', joinDate: 'Apr 05, 2024', projects: 1 },
    { id: '5', name: 'Eve Martinez', email: 'eve@example.com', role: 'user', status: 'active', joinDate: 'May 12, 2024', projects: 4 },
    { id: '6', name: 'Frank Brown', email: 'frank@example.com', role: 'user', status: 'active', joinDate: 'Jun 18, 2024', projects: 2 },
  ]

  const roleColors = {
    admin: 'primary',
    manager: 'info',
    user: 'neutral',
  }

  return (
    <PageContainer
      title="User Management"
      description="Manage team members and their roles"
      action={<Button icon={<Plus className="w-4 h-4" />} onClick={() => setIsModalOpen(true)}>Add User</Button>}
    >
      <Card noPadding>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50">
                <th className="px-lg py-md text-left text-xs font-semibold text-neutral-700 uppercase tracking-wider">
                  User
                </th>
                <th className="px-lg py-md text-left text-xs font-semibold text-neutral-700 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-lg py-md text-left text-xs font-semibold text-neutral-700 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-lg py-md text-left text-xs font-semibold text-neutral-700 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-lg py-md text-left text-xs font-semibold text-neutral-700 uppercase tracking-wider">
                  Joined
                </th>
                <th className="px-lg py-md text-left text-xs font-semibold text-neutral-700 uppercase tracking-wider">
                  Projects
                </th>
                <th className="px-lg py-md text-left text-xs font-semibold text-neutral-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, idx) => (
                <tr
                  key={user.id}
                  className={`border-b border-neutral-200 transition-colors ${
                    idx % 2 === 0 ? 'bg-neutral-50' : 'bg-white'
                  } hover:bg-neutral-100`}
                >
                  <td className="px-lg py-md">
                    <div className="flex items-center gap-md">
                      <Avatar name={user.name} size="md" />
                      <span className="font-medium text-neutral-900">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-lg py-md">
                    <span className="text-neutral-600">{user.email}</span>
                  </td>
                  <td className="px-lg py-md">
                    <Badge variant={roleColors[user.role] as any} size="sm">
                      {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                    </Badge>
                  </td>
                  <td className="px-lg py-md">
                    <Badge
                      variant={user.status === 'active' ? 'success' : 'warning'}
                      size="sm"
                    >
                      {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                    </Badge>
                  </td>
                  <td className="px-lg py-md text-neutral-600 text-sm">{user.joinDate}</td>
                  <td className="px-lg py-md">
                    <span className="font-medium text-neutral-900">{user.projects}</span>
                  </td>
                  <td className="px-lg py-md">
                    <Dropdown
                      trigger={<MoreVertical className="w-4 h-4 text-neutral-500 cursor-pointer" />}
                      items={[
                        {
                          id: 'edit',
                          label: 'Edit',
                          onClick: () => console.log('Edit user', user.id),
                        },
                        {
                          id: 'email',
                          label: 'Send Email',
                          icon: <Mail className="w-4 h-4" />,
                          onClick: () => console.log('Email user', user.id),
                        },
                        {
                          id: 'delete',
                          label: 'Delete',
                          icon: <Trash2 className="w-4 h-4" />,
                          onClick: () => console.log('Delete user', user.id),
                          danger: true,
                          divider: true,
                        },
                      ]}
                      align="right"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New User"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button>Add User</Button>
          </>
        }
      >
        <div className="space-y-md">
          <div>
            <label className="block text-sm font-medium text-neutral-900 mb-sm">
              Full Name
            </label>
            <input className="input-base" placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-900 mb-sm">
              Email
            </label>
            <input className="input-base" type="email" placeholder="john@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-900 mb-sm">
              Role
            </label>
            <select className="input-base">
              <option>Admin</option>
              <option>Manager</option>
              <option>User</option>
            </select>
          </div>
        </div>
      </Modal>
    </PageContainer>
  )
}
