
import { useState } from 'react'
import { useAuthStore } from '../store/authStore.js'
import { Text } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import { Button } from '@consta/uikit/Button'

function LoginForm() {
  const login = useAuthStore((state) => state.login)

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch('http://localhost:3001/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          login: username,
          password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Ошибка авторизации')
      }

      login(data.user)
    } catch (error) {
      setError(error.message || 'Не удалось подключиться к серверу')
    } finally {
      setLoading(false)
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
        onChange={setUsername}
      />

      <TextField
        type="password"
        placeholder="Пароль"
        value={password}
        onChange={setPassword}
      />

      <Button
        type="submit"
        label={loading ? 'Вход...' : 'Войти'}
        width="full"
        disabled={loading}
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
