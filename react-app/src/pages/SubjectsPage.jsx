
import { Link } from 'react-router-dom'
import { Text } from '@consta/uikit/Text'
import { Card } from '@consta/uikit/Card'
import { Button } from '@consta/uikit/Button'

import useSubjectsStore from '../store/subjectsStore'

function SubjectsPage() {
  const subjects = useSubjectsStore((state) => state.subjects)

  return (
    <main>
      <Text size="2xl" weight="bold">
        Мои предметы
      </Text>

      {subjects.map((subject) => (
        <Card
          key={subject.id}
          verticalSpace="m"
          horizontalSpace="m"
        >
          <Text size="xl" weight="semibold">
            {subject.name}
          </Text>

          <Text>
            Количество работ: {subject.works.length}
          </Text>

          <Link to={`/subjects/${subject.id}`}>
            <Button
              label="Подробнее"
              view="secondary"
            />
          </Link>
        </Card>
      ))}
    </main>
  )
}

export default SubjectsPage
