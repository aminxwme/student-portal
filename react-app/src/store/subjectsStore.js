
import { create } from 'zustand'

const initialSubjects = [
  {
    id: 1,
    name: 'Физическая культура',
    type: 'pass',
    semesterId: 1,
    threshold: 60,
    works: [
      {
        id: 1,
        title: 'Посещение занятий',
        maxPoints: 30,
        earnedPoints: 15,
        status: 'completed',
      },
      {
        id: 2,
        title: 'Нормативы',
        maxPoints: 40,
        earnedPoints: 30,
        status: 'planned',
      },
    ],
  },
  {
    id: 2,
    name: 'Операционные системы',
    type: 'graded',
    semesterId: 1,
    threshold: 60,
    works: [
      {
        id: 3,
        title: 'Лабораторные работы',
        maxPoints: 40,
        earnedPoints: 20,
        status: 'completed',
      },
    ],
  },
]

const useSubjectsStore = create((set) => ({
  subjects: initialSubjects,

  addWork: (subjectId, work) =>
    set((state) => ({
      subjects: state.subjects.map((subject) =>
        subject.id === subjectId
          ? {
              ...subject,
              works: [
                ...subject.works,
                { ...work, id: Date.now() },
              ],
            }
          : subject
      ),
    })),

  updateWork: (subjectId, workId, updatedData) =>
    set((state) => ({
      subjects: state.subjects.map((subject) =>
        subject.id === subjectId
          ? {
              ...subject,
              works: subject.works.map((work) =>
                work.id === workId
                  ? { ...work, ...updatedData }
                  : work
              ),
            }
          : subject
      ),
    })),

  deleteWork: (subjectId, workId) =>
    set((state) => ({
      subjects: state.subjects.map((subject) =>
        subject.id === subjectId
          ? {
              ...subject,
              works: subject.works.filter(
                (work) => work.id !== workId
              ),
            }
          : subject
      ),
    })),
}))

export default useSubjectsStore
