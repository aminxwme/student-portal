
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

  const handleLogin = (e) => {
    e.preventDefault()

    if (username === 'demo' && password === 'demo123') {
      login({ name: 'Демо Пользователь' })
      setError('')
    } else {
      setError('Неверный логин или пароль')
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
        label="Войти"
        width="full"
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
