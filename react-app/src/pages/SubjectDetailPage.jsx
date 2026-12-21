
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
      <main>
        <Text size="xl" weight="bold">
          Предмет не найден
        </Text>
        <Link to="/subjects">Вернуться к предметам</Link>
      </main>
    )
  }

  return (
    <main>
      <Text size="2xl" weight="bold">
        {subject.name}
      </Text>

      <Card verticalSpace="m" horizontalSpace="m">
        <Text weight="semibold">
          Учебные работы
        </Text>

        {subject.works.map((work) => (
          <Text key={work.id}>
            {work.title} — {work.earnedPoints}/{work.maxPoints} баллов
          </Text>
        ))}
      </Card>

      <Link to="/subjects">Назад к предметам</Link>
    </main>
  )
}

export default SubjectDetailPage
