
import { useAuthStore } from '../store/authStore.js'

function Header() {
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)

  return (
    <header>
      <h1>StudyTrack</h1>

      {user ? (
        <div>
          <span>Здравствуйте, {user.name}!</span>
          <button onClick={logout}>Выйти</button>
        </div>
      ) : (
        <span>Вы не авторизованы</span>
      )}
    </header>
  )
}

export default Header
