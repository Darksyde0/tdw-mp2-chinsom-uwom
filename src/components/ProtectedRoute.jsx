import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useSession } from '../hooks/useAuth'

// Wraps routes that need a logged-in user. Anyone else is sent to Login,
// and Login sends them back here afterwards.
export default function ProtectedRoute() {
  const { data: session, isPending } = useSession()
  const location = useLocation()

  if (isPending) return null

  if (!session) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}
