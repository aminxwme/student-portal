
import { useState } from 'react'

import WorksManager from '../components/WorksManager.jsx'
import useUserStore from '../store/userStore.js'

function HomePage() {
  const user = useUserStore((state) => state.user)
  const updateUser = useUserStore((state) => state.updateUser)

  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(user.fullName)
  const [email, setEmail] = useState(user.email)

  const saveProfile = () => {
    updateUser({
      fullName: name,
      email: email,
    })
    setEditing(false)
  }

  return (
    <div className="content-area">
      <main className="main-container">

        <section className="page-head">
          <div>
            <h1>Моя успеваемость</h1>
            <p className="muted">
              Добро пожаловать в StudyTrack!
              Здесь вы можете следить за своими учебными результатами.
            </p>
          </div>
        </section>

        <section className="panel">
          <div className="section-row">
            <h2>Профиль студента</h2>

            {!editing && (
              <button
                className="btn"
                onClick={() => setEditing(true)}
              >
                Редактировать
              </button>
            )}
          </div>

          {editing ? (
            <div className="side-stack">
              <label>
                ФИО
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>

              <label>
                Email
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>

              <div className="section-row">
                <button
                  className="btn btn-primary"
                  onClick={saveProfile}
                >
                  Сохранить
                </button>

                <button
                  className="btn"
                  onClick={() => {
                    setName(user.fullName)
                    setEmail(user.email)
                    setEditing(false)
                  }}
                >
                  Отмена
                </button>
              </div>
            </div>
          ) : (
            <div className="side-stack">
              <p><strong>ФИО:</strong> {user.fullName}</p>
              <p><strong>Группа:</strong> {user.group}</p>
              <p><strong>Курс:</strong> {user.course}</p>
              <p><strong>Email:</strong> {user.email}</p>
            </div>
          )}
        </section>

        <WorksManager />

      </main>
    </div>
  )
}

export default HomePage
