
import { useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { Text } from '@consta/uikit/Text'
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

    if (!username.trim() || !password.trim()) {
      return
    }

    const success = await login(username, password)

    if (!success) {
      return
    }
  }

  return (
    <form onSubmit={handleLogin}>
      <Text size="2xl" weight="bold">
        Вход в StudyTrack
      </Text>

      <TextField
        type="text"
        placeholder="Логин"
        value={username}
        onChange={(value) => {
          setUsername(value)
          clearError()
        }}
      />

      <TextField
        type="password"
        placeholder="Пароль"
        value={password}
        onChange={(value) => {
          setPassword(value)
          clearError()
        }}
      />

      <Button
        type="submit"
        label={loading ? 'Вход...' : 'Войти'}
        width="full"
        disabled={loading || !username.trim() || !password.trim()}
      />

      {error && (
        <Text view="alert" size="s">
          {error}
        </Text>
      )}
    </form>
  )
}

export default LoginForm
