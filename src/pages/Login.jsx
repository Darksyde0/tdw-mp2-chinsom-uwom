import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import { useLogin, useSession } from '../hooks/useAuth'

export default function Login() {
  const { data: session } = useSession()
  const login = useLogin()
  const navigate = useNavigate()
  const location = useLocation()

  // Send the user back to the page that asked them to log in
  const goTo = location.state?.from ?? '/'

  if (session) return <Navigate to={goTo} replace />

  return (
    <AuthForm
      title="Log in"
      subtitle="Welcome back. Your favourites are waiting."
      submitLabel="Log in"
      mutation={login}
      onSuccess={() => navigate(goTo, { replace: true })}
      switchText="New to WatchMan?"
      switchLabel="Create an account"
      switchTo="/register"
    />
  )
}
