
import { create } from 'zustand'

const useUserStore = create((set) => ({
  user: {
    id: 1,
    fullName: 'Мария',
    group: 'ИСТ-252',
    course: 2,
    email: 'student@example.com',
  },

  updateUser: (updatedData) =>
    set((state) => ({
      user: {
        ...state.user,
        ...updatedData,
      },
    })),

  resetUser: () =>
    set({
      user: {
        id: 1,
        fullName: 'Мария',
        group: 'ИСТ-252',
        course: 2,
        email: 'student@example.com',
      },
    }),
}))

export default useUserStore

