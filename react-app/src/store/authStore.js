
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { loginRequest } from '../services/api'

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      loading: false,
      error: null,

      login: async (login, password) => {
        set({ loading: true, error: null })

        try {
          const data = await loginRequest(login, password)

          set({
            user: data.user,
            loading: false,
            error: null,
          })

          return true
        } catch (error) {
          set({
            loading: false,
            error: error.message,
          })

          return false
        }
      },

      logout: () => set({
        user: null,
        error: null,
      }),

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth',
      partialize: (state) => ({
        user: state.user,
      }),
    }
  )
)
