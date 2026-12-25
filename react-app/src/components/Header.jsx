
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore.js'

function Header() {
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  if (!user) return null

  return (
    <header className="topbar">
      <div className="topbar-left">
        <strong>StudyTrack</strong>

        <nav className="top-tabs">
          <Link className="top-tab" to="/">
            Главная
          </Link>

          <Link className="top-tab" to="/subjects">
            Предметы
          </Link>
        </nav>
      </div>

      <div className="topbar-right">
        <span>Здравствуйте, {user.name}!</span>

        <button
          className="btn btn-ghost"
          onClick={handleLogout}
        >
          Выйти
        </button>
      </div>
    </header>
  )
}

export default Header
