import { create } from 'zustand'
import { usersApi } from '../lib/api'
import { getErrorMessage } from '../lib/utils'
import { type User, type UserCreateInput, type UserUpdateInput } from '../models/user'

type UsersState = {
    items: User[]
    loading: boolean
    error: string | null
    load: () => Promise<void>
    createUser: (payload: UserCreateInput) => Promise<void>
    updateUser: (id: string, payload: UserUpdateInput) => Promise<void>
    removeUser: (id: string) => Promise<void>
}

export const useUsersStore = create<UsersState>((set) => ({
    items: [],
    loading: false,
    error: null,
    load: async () => {
        set({ loading: true, error: null })
        try {
            const items = await usersApi.list()
            set({ items, loading: false })
        } catch (error) {
            set({ loading: false, error: getErrorMessage(error) })
        }
    },
    createUser: async (payload) => {
        set({ loading: true, error: null })
        try {
            const created = await usersApi.create(payload)
            set((state) => ({ items: [created, ...state.items], loading: false }))
        } catch (error) {
            set({ loading: false, error: getErrorMessage(error) })
        }
    },
    updateUser: async (id, payload) => {
        set({ loading: true, error: null })
        try {
            const updated = await usersApi.update(id, payload)
            set((state) => ({
                items: state.items.map((item) => (item.id === id ? updated : item)),
                loading: false,
            }))
        } catch (error) {
            set({ loading: false, error: getErrorMessage(error) })
        }
    },
    removeUser: async (id) => {
        set({ loading: true, error: null })
        try {
            await usersApi.remove(id)
            set((state) => ({
                items: state.items.filter((item) => item.id !== id),
                loading: false,
            }))
        } catch (error) {
            set({ loading: false, error: getErrorMessage(error) })
        }
    },
}))
