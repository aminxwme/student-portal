
import LoginForm from '../components/LoginForm.jsx'
import { useAuthStore } from '../store/authStore.js'
import { Navigate } from 'react-router-dom'

function LoginPage() {
  const user = useAuthStore((state) => state.user)

  if (user) {
    return <Navigate to="/" replace />
  }

  return (
    <main>
      <LoginForm />
    </main>
  )
}

export default LoginPage
