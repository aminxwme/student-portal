
import { Link } from 'react-router-dom'
import useSubjectsStore from '../store/subjectsStore'

function SubjectsPage() {
  const subjects = useSubjectsStore((state) => state.subjects)

  const getSubjectMax = (subject) =>
    subject.type === 'pass' ? 60 : 100

  const getTotalPoints = (subject) =>
    (subject.works || []).reduce(
      (sum, work) => sum + Number(work.earnedPoints || 0),
      0
    )

  const getSubjectStatus = (total) => {
    if (total >= 60) return 'Завершено'
    if (total > 0) return 'В процессе'
    return 'В риске'
  }

  const completedSubjects = subjects.filter(
    (subject) => getSubjectStatus(getTotalPoints(subject)) === 'Завершено'
  ).length

  const inProgressSubjects = subjects.filter(
    (subject) => getSubjectStatus(getTotalPoints(subject)) === 'В процессе'
  ).length

  const riskSubjects = subjects.filter(
    (subject) => getSubjectStatus(getTotalPoints(subject)) === 'В риске'
  ).length

  return (
    <div className="content-area">
      <main className="main-container">

        <section className="page-head">
          <div>
            <h1>Мои предметы</h1>
            <p className="muted">
              Учебные дисциплины и результаты за текущий семестр
            </p>
          </div>

          <span className="semester-pill">
            2026/2027 · 3 семестр
          </span>
        </section>

        <section className="kpi-grid">
          <div className="kpi-card">
            <span className="muted">Всего предметов</span>
            <div className="kpi-value">{subjects.length}</div>
          </div>

          <div className="kpi-card">
            <span className="muted">Завершено</span>
            <div className="kpi-value">{completedSubjects}</div>
          </div>

          <div className="kpi-card">
            <span className="muted">В процессе</span>
            <div className="kpi-value">{inProgressSubjects}</div>
          </div>

          <div className="kpi-card">
            <span className="muted">В риске</span>
            <div className="kpi-value">{riskSubjects}</div>
          </div>
        </section>

        <section>
          <div className="section-row">
            <h2>Учебные дисциплины</h2>
            <span className="muted">{subjects.length} предметов</span>
          </div>

          <div className="cards-2col">
            {subjects.map((subject) => {
              const works = subject.works || []
              const total = getTotalPoints(subject)
              const max = getSubjectMax(subject)
              const progress = Math.min(100, (total / max) * 100)
              const status = getSubjectStatus(total)

              const statusClass =
                status === 'Завершено'
                  ? 'badge-closed'
                  : status === 'В риске'
                    ? 'badge-risk'
                    : 'badge-progress'

              return (
                <article className="subject-card" key={subject.id}>

                  <div className="section-row">
                    <div>
                      <h3>{subject.name}</h3>
                      <p className="muted">
                        {subject.type === 'pass' ? 'Зачёт' : 'Экзамен'}
                      </p>
                    </div>

                    <span className={`badge ${statusClass}`}>
                      {status}
                    </span>
                  </div>

                  <div>
                    <p className="muted">Набранные баллы</p>

                    <div className="kpi-value">
                      {total} из {max}
                    </div>

                    <div className="progress-bar">
                      <span style={{ width: `${progress}%` }} />
                    </div>

                    <p className="muted">
                      {Math.round(progress)}% набрано
                    </p>
                  </div>

                  <div className="side-stack">
                    <h4>Учебные работы</h4>

                    {works.length === 0 && (
                      <p className="muted">
                        Работы пока не добавлены.
                      </p>
                    )}

                    {works.map((work) => (
                      <div className="section-row" key={work.id}>
                        <div>
                          <strong>{work.title}</strong>
                          <p className="muted">
                            {Number(work.earnedPoints || 0)} баллов
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Link
                    className="btn btn-primary"
                    to={`/subjects/${subject.id}`}
                  >
                    Подробнее
                  </Link>

                </article>
              )
            })}
          </div>

          {subjects.length === 0 && (
            <div className="panel">
              <p>Учебные предметы пока не добавлены.</p>
            </div>
          )}
        </section>

      </main>
    </div>
  )
}

export default SubjectsPage
