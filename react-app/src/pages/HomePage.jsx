
import { useState } from 'react'
import { Text } from '@consta/uikit/Text'
import { Card } from '@consta/uikit/Card'
import { Button } from '@consta/uikit/Button'
import { TextField } from '@consta/uikit/TextField'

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
      <Text size="2xl" weight="bold">
        Личный кабинет студента
      </Text>

      <Card verticalSpace="m" horizontalSpace="m">
        <Text size="xl" weight="semibold">
          Профиль студента
        </Text>

        {editing ? (
          <>
            <TextField
              label="ФИО"
              value={name}
              onChange={setName}
            />

            <TextField
              label="Email"
              value={email}
              onChange={setEmail}
            />

            <Button
              label="Сохранить"
              onClick={saveProfile}
            />
          </>
        ) : (
          <>
            <Text>ФИО: {user.fullName}</Text>
            <Text>Группа: {user.group}</Text>
            <Text>Курс: {user.course}</Text>
            <Text>Email: {user.email}</Text>

            <Button
              label="Редактировать профиль"
              onClick={() => setEditing(true)}
            />
          </>
        )}
      </Card>

      <WorksManager />
    </main>
  )
}

export default HomePage
