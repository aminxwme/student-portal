
import { useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { TextField } from '@consta/uikit/TextField'
import { Button } from '@consta/uikit/Button'

function LoginForm() {
  const login = useAuthStore((state) => state.login)
  const loading = useAuthStore((state) => state.loading)
  const error = useAuthStore((state) => state.error)
  const clearError = useAuthStore((state) => state.clearError)

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()

    if (!username.trim() || !password.trim()) return

    await login(username.trim(), password)
  }

  return (
    <div className="login-screen">
      <form className="login-card" onSubmit={handleLogin}>

        <div className="login-heading">
          <div className="login-icon">
            <svg
              viewBox="0 0 30 30"
              width="30"
              height="30"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 23V16M12 23V10M19 23V14M26 23V5"
                stroke="#285642"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="login-title-group">
            <h1>Трекер успеваемости</h1>
            <p>Вход в личный кабинет</p>
          </div>
        </div>

        <div className="login-fields">
          <TextField
            className="login-field"
            type="text"
            placeholder="Логин или email"
            value={username}
            width="full"
            onChange={(value) => {
              setUsername(value)
              clearError()
            }}
          />

          <TextField
            className="login-field"
            type="password"
            placeholder="Пароль"
            value={password}
            width="full"
            onChange={(value) => {
              setPassword(value)
              clearError()
            }}
          />
        </div>

        <div className="login-forgot">
          Забыли пароль?
        </div>

        {error && (
          <p className="error-text">{error}</p>
        )}

        <Button
          className="login-submit"
          type="submit"
          label={loading ? 'Вход...' : 'Войти'}
          width="full"
          disabled={
            loading ||
            !username.trim() ||
            !password.trim()
          }
        />

      </form>
    </div>
  )
}

export default LoginForm
