import { Navigate } from 'react-router-dom'
import { useAuth, DASHBOARD_ROUTES } from '../../context/AuthContext'

export default function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, user } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/sign-in" replace />
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={DASHBOARD_ROUTES[user.role] || '/'} replace />
  }

  return children
}
