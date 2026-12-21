
import { Routes, Route } from 'react-router-dom'
import { Theme, presetGpnDefault } from '@consta/uikit/Theme'
import LoginPage from './pages/LoginPage.jsx'
import HomePage from './pages/HomePage.jsx'
import Header from './components/Header.jsx'

function NotFoundPage() {
  return (
    <main>
      <h1>404 — Страница не найдена</h1>
      <a href="/">Вернуться на главную</a>
    </main>
  )
}

function App() {
  return (
    <Theme preset={presetGpnDefault}>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Theme>
  )
}

export default App
