import { create } from 'zustand'
import { categoriesApi } from '../lib/api'
import { getErrorMessage } from '../lib/utils'
import { type Category, type CategoryCreateInput, type CategoryUpdateInput } from '../models/category'

type CategoriesState = {
    items: Category[]
    loading: boolean
    error: string | null
    load: () => Promise<void>
    createCategory: (payload: CategoryCreateInput) => Promise<void>
    updateCategory: (id: string, payload: CategoryUpdateInput) => Promise<void>
    removeCategory: (id: string) => Promise<void>
}

export const useCategoriesStore = create<CategoriesState>((set) => ({
    items: [],
    loading: false,
    error: null,
    load: async () => {
        set({ loading: true, error: null })
        try {
            const items = await categoriesApi.list()
            set({ items, loading: false })
        } catch (error) {
            set({ loading: false, error: getErrorMessage(error) })
        }
    },
    createCategory: async (payload) => {
        set({ loading: true, error: null })
        try {
            const created = await categoriesApi.create(payload)
            set((state) => ({ items: [created, ...state.items], loading: false }))
        } catch (error) {
            set({ loading: false, error: getErrorMessage(error) })
        }
    },
    updateCategory: async (id, payload) => {
        set({ loading: true, error: null })
        try {
            const updated = await categoriesApi.update(id, payload)
            set((state) => ({
                items: state.items.map((item) => (item.id === id ? updated : item)),
                loading: false,
            }))
        } catch (error) {
            set({ loading: false, error: getErrorMessage(error) })
        }
    },
    removeCategory: async (id) => {
        set({ loading: true, error: null })
        try {
            await categoriesApi.remove(id)
            set((state) => ({
                items: state.items.filter((item) => item.id !== id),
                loading: false,
            }))
        } catch (error) {
            set({ loading: false, error: getErrorMessage(error) })
        }
    },
}))
