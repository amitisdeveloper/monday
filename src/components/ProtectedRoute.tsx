import { Navigate, Outlet } from 'react-router-dom'

export default function ProtectedRoute() {
  const auth = localStorage.getItem('auth')
  
  return auth ? <Outlet /> : <Navigate to="/login" replace />
}
