
import { Routes, Route, Link } from 'react-router-dom'
import { Theme, presetGpnDefault } from '@consta/uikit/Theme'

import LoginPage from './pages/LoginPage.jsx'
import HomePage from './pages/HomePage.jsx'
import SubjectsPage from './pages/SubjectsPage.jsx'
import SubjectDetailPage from './pages/SubjectDetailPage.jsx'

import Header from './components/Header.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

function NotFoundPage() {
  return (
    <main>
      <h1>404 — Страница не найдена</h1>
      <Link to="/">Вернуться на главную</Link>
    </main>
  )
}

function App() {
  return (
    <Theme preset={presetGpnDefault}>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/subjects"
          element={
            <ProtectedRoute>
              <SubjectsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/subjects/:id"
          element={
            <ProtectedRoute>
              <SubjectDetailPage />
            </ProtectedRoute>
          }
        />

        <Route path="/login" element={<LoginPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Theme>
  )
}

export default App
