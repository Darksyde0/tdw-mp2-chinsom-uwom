import { Navigate, useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import { useRegister, useSession } from '../hooks/useAuth'

export default function Register() {
  const { data: session } = useSession()
  const register = useRegister()
  const navigate = useNavigate()

  if (session) return <Navigate to="/account" replace />

  return (
    <AuthForm
      title="Create account"
      subtitle="Save the movies you love and find them on any device."
      submitLabel="Create account"
      mutation={register}
      onSuccess={() => navigate('/account', { replace: true })}
      switchText="Already have an account?"
      switchLabel="Log in"
      switchTo="/login"
    />
  )
}
