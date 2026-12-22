import { useEffect, useState } from 'react'
import { Text } from '@consta/uikit/Text'
import { Card } from '@consta/uikit/Card'
import { Button } from '@consta/uikit/Button'
import { TextField } from '@consta/uikit/TextField'
import { Select } from '@consta/uikit/Select'

import useSubjectsStore from '../store/subjectsStore'

function WorksManager() {
  const subjects = useSubjectsStore((state) => state.subjects)
  const addWork = useSubjectsStore((state) => state.addWork)
  const updateWork = useSubjectsStore((state) => state.updateWork)
  const deleteWork = useSubjectsStore((state) => state.deleteWork)
const fetchWorks = useSubjectsStore((state) => state.fetchWorks)
const loading = useSubjectsStore((state) => state.loading)
const error = useSubjectsStore((state) => state.error)

useEffect(() => {
  fetchWorks()
}, [fetchWorks])
  const [title, setTitle] = useState('')
  const [subjectId, setSubjectId] = useState(1)

  const subjectOptions = subjects.map((subject) => ({
    label: subject.name,
    id: subject.id,
  }))

  const selectedSubject =
    subjectOptions.find((subject) => subject.id === subjectId) || null

  const handleAdd = () => {
    if (!title.trim()) return

    addWork(subjectId, {
      title,
      maxPoints: 20,
      earnedPoints: 0,
      status: 'planned',
    })

    setTitle('')
  }

  return (
    <main>
            {loading && (
        <Text>Загрузка учебных работ...</Text>
      )}

      {error && (
        <Text view="alert">{error}</Text>
      )}
      <Text size="2xl" weight="bold">
        Управление учебными работами
      </Text>

      <Card verticalSpace="m" horizontalSpace="m">
        <Text size="l" weight="semibold">
          Добавить новую работу
        </Text>

        <Select
          items={subjectOptions}
          value={selectedSubject}
          onChange={(value) => setSubjectId(value.id)}
          label="Учебный предмет"
          getItemLabel={(item) => item.label}
          getItemKey={(item) => item.id}
        />

        <TextField
          value={title}
          onChange={setTitle}
          placeholder="Название работы"
          label="Название работы"
        />

        <Button
          label="Добавить работу"
          onClick={handleAdd}
          disabled={!title.trim() || !selectedSubject}
        />
      </Card>

      {subjects.map((subject) => (
        <Card
          key={subject.id}
          verticalSpace="m"
          horizontalSpace="m"
        >
          <Text size="xl" weight="semibold">
            {subject.name}
          </Text>

          {subject.works.map((work) => (
            <Card
              key={work.id}
              verticalSpace="s"
              horizontalSpace="s"
            >
              <Text weight="semibold">
                {work.title}
              </Text>

              <Text>
                Баллы: {work.earnedPoints}/{work.maxPoints}
              </Text>

              <Text>
                Статус: {work.status === 'planned' ? 'Запланирована' : 'Выполнена'}
              </Text>

              <Button
                label="Изменить статус"
                view="secondary"
                onClick={() =>
                  updateWork(subject.id, work.id, {
                    status: work.status === 'planned' ? 'completed' : 'planned',
                  })
                }
              />

              <Button
                label="Удалить"
                view="alert"
                onClick={() => deleteWork(subject.id, work.id)}
              />
            </Card>
          ))}
        </Card>
      ))}
    </main>
  )
}

export default WorksManager
