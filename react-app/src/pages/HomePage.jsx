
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
    <main>
      <h1>Личный кабинет студента</h1>

      <section>
        <h2>Профиль</h2>

        {editing ? (
          <>
            <input value={name} onChange={(e) => setName(e.target.value)} />
            <input value={email} onChange={(e) => setEmail(e.target.value)} />

            <button onClick={saveProfile}>Сохранить</button>
          </>
        ) : (
          <>
            <p>ФИО: {user.fullName}</p>
            <p>Группа: {user.group}</p>
            <p>Курс: {user.course}</p>
            <p>Email: {user.email}</p>

            <button onClick={() => setEditing(true)}>
              Редактировать профиль
            </button>
          </>
        )}
      </section>

      <WorksManager />
    </main>
  )
}

export default HomePage
