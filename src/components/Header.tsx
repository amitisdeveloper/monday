import { Menu, Search, Bell, LogOut, Settings } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Avatar from './Avatar'
import Dropdown from './Dropdown'
import Tooltip from './Tooltip'
import { PageType } from '../App'

interface HeaderProps {
  onToggleSidebar: () => void
  currentPage: PageType
}

const pageNames: Record<PageType, string> = {
  login: 'Login',
  dashboard: 'Dashboard',
  board: 'Board View',
  table: 'Table View',
  kanban: 'Kanban',
  calendar: 'Calendar',
  timeline: 'Timeline',
  users: 'Users',
  settings: 'Settings',
  activity: 'Activity Log',
  project: 'Project Overview',
}

export default function Header({ onToggleSidebar, currentPage }: HeaderProps) {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('auth')
    navigate('/login', { replace: true })
  }
  return (
    <header className="h-16 bg-white border-b border-neutral-200 px-lg flex items-center justify-between gap-lg">
      <div className="flex items-center gap-lg flex-1">
        <button
          onClick={onToggleSidebar}
          className="p-sm hover:bg-neutral-100 rounded-lg transition-colors lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>

        <h1 className="text-heading-4 text-neutral-900 hidden md:block">
          {pageNames[currentPage]}
        </h1>
      </div>

      <div className="flex items-center gap-lg">
        <div className="hidden sm:flex items-center bg-neutral-100 rounded-lg px-md py-sm gap-md">
          <Search className="w-4 h-4 text-neutral-400" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent text-sm focus:outline-none w-40"
          />
        </div>

        <Tooltip content="Notifications">
          <button className="relative p-sm hover:bg-neutral-100 rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-neutral-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-danger-500 rounded-full" />
          </button>
        </Tooltip>

        <Dropdown
          trigger={
            <div className="flex items-center gap-md cursor-pointer hover:bg-neutral-100 px-md py-sm rounded-lg transition-colors">
              <Avatar name="John Doe" size="sm" />
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-neutral-900">John Doe</p>
                <p className="text-xs text-neutral-500">Admin</p>
              </div>
            </div>
          }
          items={[
            {
              id: 'profile',
              label: 'Profile',
              icon: <Avatar name="John Doe" size="sm" />,
              onClick: () => console.log('Profile clicked'),
            },
            {
              id: 'settings',
              label: 'Settings',
              icon: <Settings className="w-4 h-4" />,
              onClick: () => console.log('Settings clicked'),
            },
            {
              id: 'logout',
              label: 'Logout',
              icon: <LogOut className="w-4 h-4" />,
              onClick: handleLogout,
              divider: true,
              danger: true,
            },
          ]}
          align="right"
        />
      </div>
    </header>
  )
}
