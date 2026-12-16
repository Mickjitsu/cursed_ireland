
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProtectedRoute() {
  const { user, loading, isAdmin, adminLoading } = useAuth()

  // Wait until authentication and admin checks finish
  if (loading || adminLoading) {
    return <p>Checking permissions...</p>
  }

  // Redirect users who aren't signed in
  if (!user) {
    return <Navigate to="/admin/login" replace />
  }

  // Redirect signed-in users who aren't administrators
  if (!isAdmin) {
    return <Navigate to="/" replace />
  }

  // Allow approved administrators to access the page
  return <Outlet />
}

export default ProtectedRoute
