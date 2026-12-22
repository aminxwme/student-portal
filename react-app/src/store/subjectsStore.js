
import { create } from 'zustand'

const initialSubjects = [
  {
    id: 1,
    name: 'Физическая культура',
    type: 'pass',
    semesterId: 1,
    threshold: 60,
    works: [],
  },
  {
    id: 2,
    name: 'Операционные системы',
    type: 'graded',
    semesterId: 1,
    threshold: 60,
    works: [],
  },
]

const API_URL = 'http://localhost:3001/api/works'

const useSubjectsStore = create((set, get) => ({
  subjects: initialSubjects,
  loading: false,
  error: null,

  // Загрузка работ с сервера
  fetchWorks: async () => {
    set({ loading: true, error: null })

    try {
      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error('Не удалось загрузить работы')
      }

      const works = await response.json()

      set((state) => ({
  subjects: state.subjects.map((subject) => ({
    ...subject,
    works: works.filter(
      (work) => Number(work.subjectId) === subject.id
    ),
  })),
  loading: false,
  error: null,
}))
    } catch (error) {
      set({
        loading: false,
        error: 'Не удалось подключиться к серверу. Проверьте, запущен ли сервер.',
      })
    }
  },

  // Добавление работы
  addWork: async (subjectId, work) => {
    try {
      set({ error: null })

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...work, subjectId }),
      })

      if (!response.ok) {
        throw new Error('Не удалось добавить работу')
      }

      const newWork = await response.json()

      set((state) => ({
        subjects: state.subjects.map((subject) =>
          subject.id === subjectId
            ? { ...subject, works: [...subject.works, newWork] }
            : subject
        ),
      }))
    } catch (error) {
      set({ error: 'Не удалось добавить работу. Проверьте соединение с сервером.' })
    }
  },

  // Изменение работы
  updateWork: async (subjectId, workId, updatedData) => {
    try {
      set({ error: null })

      const response = await fetch(`${API_URL}/${workId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData),
      })

      if (!response.ok) {
        throw new Error('Не удалось изменить работу')
      }

      const updatedWork = await response.json()

      set((state) => ({
        subjects: state.subjects.map((subject) =>
          subject.id === subjectId
            ? {
                ...subject,
                works: subject.works.map((work) =>
                  work.id === workId ? updatedWork : work
                ),
              }
            : subject
        ),
      }))
    } catch (error) {
      set({ error: 'Не удалось изменить работу. Проверьте соединение с сервером.' })
    }
  },

  // Удаление работы
  deleteWork: async (subjectId, workId) => {
    try {
      set({ error: null })

      const response = await fetch(`${API_URL}/${workId}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Не удалось удалить работу')
      }

      set((state) => ({
        subjects: state.subjects.map((subject) =>
          subject.id === subjectId
            ? {
                ...subject,
                works: subject.works.filter((work) => work.id !== workId),
              }
            : subject
        ),
      }))
    } catch (error) {
      set({ error: 'Не удалось удалить работу. Проверьте соединение с сервером.' })
    }
  },
}))

export default useSubjectsStore
