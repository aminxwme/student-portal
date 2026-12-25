
import { useEffect, useState } from 'react'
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
  const [earnedPoints, setEarnedPoints] = useState('0')
  const [subjectId, setSubjectId] = useState(1)

  const subjectOptions = subjects.map((subject) => ({
    label: subject.name,
    id: subject.id,
  }))

  const selectedSubject =
    subjectOptions.find((subject) => subject.id === subjectId) || null

  // Максимум баллов по предмету
  const getSubjectMax = (subject) =>
    subject.type === 'pass' ? 60 : 100

  // Сумма баллов за все работы
  const getTotalPoints = (subject) =>
    subject.works.reduce(
      (total, work) => total + Number(work.earnedPoints || 0),
      0
    )

  // Информация о зачёте или экзамене
  const getAssessmentInfo = (subject, total) => {
    if (subject.type === 'pass') {
      const remaining = Math.max(0, 60 - total)

      return {
        label: remaining === 0
          ? 'Зачёт набран'
          : `Осталось ${remaining} баллов до зачёта`,
        grade: remaining === 0 ? 'Зачёт' : 'Не набран',
        completed: remaining === 0,
      }
    }

    let grade = 2
    let next = 60

    if (total >= 90) {
      grade = 5
      next = null
    } else if (total >= 75) {
      grade = 4
      next = 90
    } else if (total >= 60) {
      grade = 3
      next = 75
    }

    return {
      grade,
      completed: total >= 60,
      label: next === null
        ? 'Максимальная оценка получена'
        : total < 60
          ? `До оценки 3 осталось ${60 - total} баллов`
          : `До оценки ${grade + 1} осталось ${next - total} баллов`,
    }
  }

  // Добавление работы
  const handleAdd = async () => {
    const earned = Number(earnedPoints)

    if (!title.trim()) {
      alert('Введите название работы')
      return
    }

    if (
      earnedPoints.trim() === '' ||
      !Number.isFinite(earned) ||
      earned < 0
    ) {
      alert('Проверь количество полученных баллов')
      return
    }

    const subject = subjects.find((item) => item.id === subjectId)
    const max = getSubjectMax(subject)
    const total = getTotalPoints(subject)

    if (total + earned > max) {
      alert(`Нельзя набрать больше ${max} баллов по предмету`)
      return
    }

    await addWork(subjectId, {
      title: title.trim(),
      earnedPoints: earned,
    })

    setTitle('')
    setEarnedPoints('0')
  }

  // Редактирование баллов
  const handleEditPoints = (subject, work) => {
    const earned = prompt(
      'Введите полученные баллы:',
      work.earnedPoints
    )

    if (earned === null) return

    const earnedNumber = Number(earned)

    if (
      earned.trim() === '' ||
      !Number.isFinite(earnedNumber) ||
      earnedNumber < 0
    ) {
      alert('Проверь введённые баллы')
      return
    }

    const max = getSubjectMax(subject)
    const totalWithoutCurrent =
      getTotalPoints(subject) - Number(work.earnedPoints || 0)

    if (totalWithoutCurrent + earnedNumber > max) {
      alert(`Нельзя набрать больше ${max} баллов по предмету`)
      return
    }

    updateWork(subject.id, work.id, {
      earnedPoints: earnedNumber,
    })
  }

  return (
    <section className="side-stack">
      <div className="page-head">
        <h2>Учебные работы</h2>
      </div>

      {loading && (
        <p className="muted">Загрузка учебных работ...</p>
      )}

      {error && <p className="error-text">{error}</p>}

      {/* Добавление работы */}
      <div className="panel">
        <h3>Добавить новую работу</h3>

        <div className="side-stack">
          <label>
            Учебный предмет
            <select
              value={subjectId}
              onChange={(e) => setSubjectId(Number(e.target.value))}
            >
              {subjectOptions.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.label}
                </option>
              ))}
            </select>
          </label>

          <label>
            Название работы
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Например, лабораторная работа №1"
            />
          </label>

          <label>
            Полученные баллы
            <input
              type="number"
              min="0"
              value={earnedPoints}
              onChange={(e) => setEarnedPoints(e.target.value)}
            />
          </label>

          <button
            className="btn btn-primary"
            onClick={handleAdd}
            disabled={!title.trim() || !selectedSubject}
          >
            Добавить работу
          </button>
        </div>
      </div>

      {/* Предметы и учебные работы */}
      {subjects.map((subject) => {
        const total = getTotalPoints(subject)
        const max = getSubjectMax(subject)
        const progress = Math.min(100, (total / max) * 100)
        const assessment = getAssessmentInfo(subject, total)

        return (
          <div className="panel" key={subject.id}>

            {/* Название, тип предмета и статус */}
            <div className="section-row">
              <div>
                <h3>{subject.name}</h3>
                <p className="muted">
                  {subject.type === 'pass' ? 'Зачёт' : 'Экзамен'}
                </p>
              </div>

              <span
                className={`badge ${
                  assessment.completed
                    ? 'badge-closed'
                    : 'badge-progress'
                }`}
              >
                {assessment.completed ? 'Завершено' : 'В процессе'}
              </span>
            </div>

            {/* Баллы и прогресс */}
            <h2>
              {total} из {max} баллов
            </h2>

            <div className="progress-bar">
              <span style={{ width: `${progress}%` }} />
            </div>

            <p>
              <strong>{assessment.label}</strong>
            </p>

            {subject.type === 'graded' && (
              <p>
                Текущая оценка: <strong>{assessment.grade}</strong>
              </p>
            )}

            <p className="muted">
              Всего работ: {subject.works.length}
            </p>

            {subject.works.length === 0 && (
              <p className="muted">
                Учебных работ пока нет.
              </p>
            )}

            {/* Список работ без статусов */}
            <div className="side-stack">
              {subject.works.map((work) => (
                <div className="subject-card" key={work.id}>
                  <div className="section-row">
                    <strong>{work.title}</strong>
                    <strong>
                      {Number(work.earnedPoints || 0)} баллов
                    </strong>
                  </div>

                  <div className="section-row">
                    <button
                      className="btn"
                      onClick={() =>
                        handleEditPoints(subject, work)
                      }
                    >
                      Изменить баллы
                    </button>

                    <button
                      className="btn"
                      onClick={() => {
                        if (window.confirm('Удалить эту работу?')) {
                          deleteWork(subject.id, work.id)
                        }
                      }}
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </section>
  )
}

export default WorksManager
