import { useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import OldSidebar from './components/OldSidebar'
import Header from './components/Header'
import ProjectBar from './components/ProjectBar'
import ProtectedRoute from './components/ProtectedRoute'
import Dashboard from './pages/Dashboard'
import OldDashboard from './pages/OldDashboard'
import NewDashboard from './pages/NewDashboard'
import LocationOverview from "./pages/locationOverview";
import ServiceRequests from './pages/ServiceRequests'
import BranchMaster from './pages/BranchMaster'
import RoleMaster from './pages/RoleMaster'
import DepartmentMaster from './pages/DepartmentMaster'
import UserMaster from './pages/UserMaster'
import OEMMaster from './pages/OEMMaster'
import CategoryMaster from './pages/CategoryMaster'
import PrimarySystemMaster from './pages/PrimarySystemMaster'
import SubSystemMaster from './pages/SubSystemMaster'
import ProjectMaster from './pages/ProjectMaster'
import SiteMaster from './pages/SiteMaster'
import FaultMaster from './pages/FaultMaster'
import BoardView from './pages/BoardView'
import TableView from './pages/TableView'
import TaskDashboard from './pages/TaskDashboard'
import CalendarView from './pages/CalendarView'
import TimelineView from './pages/TimelineView'
import UserManagement from './pages/UserManagement'
import Settings from './pages/Settings'
import ActivityLog from './pages/ActivityLog'
import ProjectOverview from './pages/ProjectOverview'
import Login from './pages/Login'

export type PageType =
  | 'login'
  | 'dashboard'
  | 'board'
  | 'table'
  | 'kanban'
  | 'calendar'
  | 'timeline'
  | 'users'
  | 'settings'
  | 'activity'
  | 'project'

function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const location = useLocation()

  const isOldDashboard = location.pathname === '/old-dashboard'

  const getPageType = (): PageType => {
    const path = location.pathname
    if (path === '/newdashboard' || path === '/old-dashboard') return 'dashboard'
    if (path === '/board') return 'board'
    if (path === '/table') return 'table'
    if (path === '/kanban') return 'kanban'
    if (path === '/calendar') return 'calendar'
    if (path === '/timeline') return 'timeline'
    if (path === '/users') return 'users'
    if (path === '/settings') return 'settings'
    if (path === '/activity') return 'activity'
    if (path.startsWith('/projects/')) return 'project'
    return 'dashboard'
  }

  const currentPage = getPageType()

  return (
    <div className="flex h-screen bg-neutral-50">
      {isOldDashboard ? (
        <OldSidebar
          isOpen={sidebarOpen}
          currentPage={currentPage}
        />
      ) : (
        <Sidebar />
      )}

      <div className="flex-1 flex flex-col overflow-hidden" >
        <Header
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          currentPage={currentPage}
        />

        <main className="flex-1 overflow-auto">
          <div
            className="px-lg pb-lg md:px-2xl md:pb-2xl"
            style={{
              paddingTop: (location.pathname === '/dashboard' || location.pathname === '/old-dashboard' || location.pathname === '/newdashboard') ? '0px' : '20px'
            }}
          >
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/old-dashboard" element={<OldDashboard />} />

              <Route path="/newdashboard" element={<NewDashboard />} />
               <Route path="/location/:city" element={<LocationOverview />} />
              <Route path="/service-requests" element={<ServiceRequests />} />
              <Route path="/master/branch" element={<BranchMaster />} />
              <Route path="/master/role" element={<RoleMaster />} />
              <Route path="/master/department" element={<DepartmentMaster />} />
              <Route path="/master/user" element={<UserMaster />} />
              <Route path="/master/oem" element={<OEMMaster />} />
              <Route path="/master/category" element={<CategoryMaster />} />
              <Route path="/master/primary-system" element={<PrimarySystemMaster />} />
              <Route path="/master/sub-system" element={<SubSystemMaster />} />
              <Route path="/master/project" element={<ProjectMaster />} />
              <Route path="/master/site" element={<SiteMaster />} />
              <Route path="/master/fault" element={<FaultMaster />} />
              <Route path="/board" element={<BoardView />} />
              <Route path="/table" element={<TableView />} />
              <Route path="/kanban" element={<TaskDashboard />} />
              <Route path="/calendar" element={<CalendarView />} />
              <Route path="/timeline" element={<TimelineView />} />
              <Route path="/users" element={<UserManagement />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/activity" element={<ActivityLog />} />
              <Route path="/projects/:projectId" element={<ProjectOverview />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </div>
        </main>
      </div>

      {/* <ProjectBar /> */}
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/*" element={<AppLayout />} />
      </Route>
    </Routes>
  )
}

export default App
