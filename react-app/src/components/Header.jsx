
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore.js'
import { Button } from '@consta/uikit/Button'
import { Text } from '@consta/uikit/Text'

function Header() {
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header>
      <Text size="2xl" weight="bold">
        StudyTrack
      </Text>

      {user ? (
        <>
          <nav>
            <Link to="/">Главная</Link>
            {' | '}
            <Link to="/subjects">Мои предметы</Link>
          </nav>

          <Text>Здравствуйте, {user.name}!</Text>

          <Button
            label="Выйти"
            view="secondary"
            onClick={handleLogout}
          />
        </>
      ) : (
        <Text>Вы не авторизованы</Text>
      )}
    </header>
  )
}

export default Header
