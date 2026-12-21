
import { useState } from 'react'
import useSubjectsStore from '../store/subjectsStore'

function WorksManager() {
  const subjects = useSubjectsStore((state) => state.subjects)
  const addWork = useSubjectsStore((state) => state.addWork)
  const updateWork = useSubjectsStore((state) => state.updateWork)
  const deleteWork = useSubjectsStore((state) => state.deleteWork)

  const [title, setTitle] = useState('')
  const [subjectId, setSubjectId] = useState(1)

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
    <div>
      <h1>Управление учебными работами</h1>

      <select
        value={subjectId}
        onChange={(e) => setSubjectId(Number(e.target.value))}
      >
        {subjects.map((subject) => (
          <option key={subject.id} value={subject.id}>
            {subject.name}
          </option>
        ))}
      </select>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Название работы"
      />

      <button onClick={handleAdd}>Добавить работу</button>

      {subjects.map((subject) => (
        <section key={subject.id}>
          <h2>{subject.name}</h2>

          {subject.works.map((work) => (
            <div key={work.id}>
              <span>
               {work.title} — {work.earnedPoints}/{work.maxPoints} баллов
  {' | Статус: '}
  {work.status === 'planned' ? 'Запланирована' : 'Выполнена'}
              </span>

              <button
                onClick={() =>
                  updateWork(subject.id, work.id, {
                    status: work.status === 'planned' ? 'completed' : 'planned',
                  })
                }
              >
                Изменить статус
              </button>

              <button
                onClick={() => deleteWork(subject.id, work.id)}
              >
                Удалить
              </button>
            </div>
          ))}
        </section>
      ))}
    </div>
  )
}

export default WorksManager
