import { 
  LayoutDashboard, 
  Columns3, 
  Table2, 
  Trello, 
  Calendar, 
  GanttChart,
  Users,
  Settings,
  FileText
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { PageType } from '../App'

interface SidebarProps {
  isOpen: boolean
  currentPage: PageType
}

interface MenuItem {
  id: PageType
  label: string
  icon: React.ReactNode
  category: string
  path: string
}

const menuItems: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />,
    category: 'Main',
    path: '/dashboard',
  },
  {
    id: 'board',
    label: 'Board View',
    icon: <Columns3 className="w-5 h-5" />,
    category: 'Views',
    path: '/board',
  },
  {
    id: 'table',
    label: 'Table View',
    icon: <Table2 className="w-5 h-5" />,
    category: 'Views',
    path: '/table',
  },
  {
    id: 'kanban',
    label: 'Kanban',
    icon: <Trello className="w-5 h-5" />,
    category: 'Views',
    path: '/kanban',
  },
  {
    id: 'calendar',
    label: 'Calendar',
    icon: <Calendar className="w-5 h-5" />,
    category: 'Views',
    path: '/calendar',
  },
  {
    id: 'timeline',
    label: 'Timeline',
    icon: <GanttChart className="w-5 h-5" />,
    category: 'Views',
    path: '/timeline',
  },
  {
    id: 'users',
    label: 'Users',
    icon: <Users className="w-5 h-5" />,
    category: 'Management',
    path: '/users',
  },
  {
    id: 'activity',
    label: 'Activity Log',
    icon: <FileText className="w-5 h-5" />,
    category: 'Management',
    path: '/activity',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: <Settings className="w-5 h-5" />,
    category: 'Configuration',
    path: '/settings',
  },
]

export default function OldSidebar({ isOpen, currentPage }: SidebarProps) {
  const navigate = useNavigate()
  const categories = Array.from(new Set(menuItems.map(item => item.category)))

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-neutral-900 bg-opacity-50 lg:hidden"
          onClick={() => {}}
        />
      )}

      <aside
        className={`h-screen w-64 bg-white border-r border-neutral-200 transition-transform duration-300 flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-lg border-b border-neutral-200">
          <div className="flex items-center gap-md">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center text-white font-bold">
              M
            </div>
            <span className="text-lg font-bold text-neutral-900">Hela Request Management</span>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-md space-y-lg">
          {categories.map((category) => (
            <div key={category}>
              <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider px-md mb-sm">
                {category}
              </p>
              <div className="space-y-xs">
                {menuItems
                  .filter(item => item.category === category)
                  .map((item) => (
                    <button
                      key={item.id}
                      onClick={() => navigate(item.path)}
                      className={`w-full flex items-center gap-md px-md py-sm rounded-lg transition-colors ${
                        currentPage === item.id
                          ? 'bg-primary-50 text-primary-600'
                          : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                      }`}
                    >
                      {item.icon}
                      <span className="text-sm font-medium">{item.label}</span>
                    </button>
                  ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-md border-t border-neutral-200">
          <div className="bg-info-50 rounded-lg p-md text-center">
            <p className="text-xs font-semibold text-info-700 mb-sm">
              Workspace Info
            </p>
            <p className="text-xs text-info-600">
              You have <span className="font-bold">3 active projects</span>
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}