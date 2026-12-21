
import { useState } from 'react'
import { useAuthStore } from '../store/authStore.js'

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
      <h2>Вход в StudyTrack</h2>

      <input
        type="text"
        placeholder="Логин"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Пароль"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Войти</button>

      {error && <p>{error}</p>}
    </form>
  )
}

export default LoginForm
