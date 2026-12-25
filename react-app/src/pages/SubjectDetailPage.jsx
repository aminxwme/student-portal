
import { useParams, Link } from 'react-router-dom'
import { Text } from '@consta/uikit/Text'
import { Card } from '@consta/uikit/Card'
import useSubjectsStore from '../store/subjectsStore'

function SubjectDetailPage() {
  const { id } = useParams()

  const subjects = useSubjectsStore((state) => state.subjects)

  const subject = subjects.find(
    (item) => item.id === Number(id)
  )

  if (!subject) {
    return (
      <main className="main-container">
        <Text size="xl" weight="bold">
          Предмет не найден
        </Text>
        <Link to="/subjects">Вернуться к предметам</Link>
      </main>
    )
  }

  const works = subject.works || []

  const maxPoints = subject.type === 'pass' ? 60 : 100

  const totalPoints = works.reduce(
    (sum, work) => sum + Number(work.earnedPoints || 0),
    0
  )

  const progress = Math.min(
    100,
    (totalPoints / maxPoints) * 100
  )

  const status =
    totalPoints >= 60
      ? 'Завершено'
      : totalPoints > 0
        ? 'В процессе'
        : 'В риске'

  return (
    <div className="content-area">
      <main className="main-container">

        <section className="page-head">
          <div>
            <h1>{subject.name}</h1>
            <p className="muted">
              {subject.type === 'pass' ? 'Зачёт' : 'Экзамен'}
            </p>
          </div>

          <span className={`badge ${
            status === 'Завершено'
              ? 'badge-closed'
              : status === 'В риске'
                ? 'badge-risk'
                : 'badge-progress'
          }`}>
            {status}
          </span>
        </section>

        <Card verticalSpace="m" horizontalSpace="m">
          <Text weight="semibold">
            Набранные баллы
          </Text>

          <div className="kpi-value">
            {totalPoints} из {maxPoints}
          </div>

          <div className="progress-bar">
            <span style={{ width: `${progress}%` }} />
          </div>

          <p className="muted">
            {Math.round(progress)}% набрано
          </p>
        </Card>

        <section className="panel">
          <h2>Учебные работы</h2>

          {works.length === 0 && (
            <p className="muted">
              Работы пока не добавлены.
            </p>
          )}

          {works.map((work) => (
            <div className="section-row" key={work.id}>
              <strong>{work.title}</strong>

              <span>
                {Number(work.earnedPoints || 0)} баллов
              </span>
            </div>
          ))}
        </section>

        <Link className="btn btn-primary" to="/subjects">
          Назад к предметам
        </Link>

      </main>
    </div>
  )
}

export default SubjectDetailPage
