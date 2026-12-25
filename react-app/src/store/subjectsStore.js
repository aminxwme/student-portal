
import { create } from 'zustand'
import * as api from '../services/api'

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
  {
    id: 3,
    name: 'Математика',
    type: 'pass',
    semesterId: 1,
    threshold: 60,
    works: [],
  },
  {
    id: 4,
    name: 'Базы данных',
    type: 'graded',
    semesterId: 1,
    threshold: 60,
    works: [],
  },
  {
    id: 5,
    name: 'Английский',
    type: 'pass',
    semesterId: 1,
    threshold: 60,
    works: [],
  },
  {
    id: 6,
    name: 'Программирование',
    type: 'graded',
    semesterId: 1,
    threshold: 60,
    works: [],
  },
  {
    id: 7,
    name: 'История',
    type: 'graded',
    semesterId: 1,
    threshold: 60,
    works: [],
  },
  {
    id: 8,
    name: 'Физика',
    type: 'graded',
    semesterId: 1,
    threshold: 60,
    works: [],
  },
]

const useSubjectsStore = create((set) => ({
  subjects: initialSubjects,
  loading: false,
  error: null,

  // Загрузка учебных работ
  fetchWorks: async () => {
    set({ loading: true, error: null })

    try {
      const works = await api.getWorks()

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
        error: error.message,
      })
    }
  },

  // Добавление работы
  addWork: async (subjectId, work) => {
    try {
      set({ error: null })

      const newWork = await api.createWork({
        ...work,
        subjectId,
      })

      set((state) => ({
        subjects: state.subjects.map((subject) =>
          subject.id === subjectId
            ? {
                ...subject,
                works: [...subject.works, newWork],
              }
            : subject
        ),
      }))
    } catch (error) {
      set({ error: error.message })
    }
  },

  // Полное редактирование работы
  updateWork: async (subjectId, workId, updatedData) => {
    try {
      set({ error: null })

      const updatedWork = await api.updateWork(workId, updatedData)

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
      set({ error: error.message })
    }
  },

  // Изменение только статуса через PATCH
  setWorkStatus: async (subjectId, workId, status) => {
    try {
      set({ error: null })

      const updatedWork = await api.updateWorkStatus(workId, status)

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
      set({ error: error.message })
    }
  },

  // Удаление работы
  deleteWork: async (subjectId, workId) => {
    try {
      set({ error: null })

      await api.deleteWork(workId)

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
      }))
    } catch (error) {
      set({ error: error.message })
    }
  },
}))

export default useSubjectsStore
