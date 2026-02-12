import { create } from 'zustand'
import { productsApi } from '../lib/api'
import { getErrorMessage } from '../lib/utils'
import { type Product, type ProductCreateInput, type ProductUpdateInput } from '../models/product'

type ProductsState = {
    items: Product[]
    loading: boolean
    error: string | null
    load: () => Promise<void>
    createProduct: (payload: ProductCreateInput) => Promise<void>
    updateProduct: (id: string, payload: ProductUpdateInput) => Promise<void>
    removeProduct: (id: string) => Promise<void>
}

export const useProductsStore = create<ProductsState>((set) => ({
    items: [],
    loading: false,
    error: null,
    load: async () => {
        set({ loading: true, error: null })
        try {
            const items = await productsApi.list()
            set({ items, loading: false })
        } catch (error) {
            set({ loading: false, error: getErrorMessage(error) })
        }
    },
    createProduct: async (payload) => {
        set({ loading: true, error: null })
        try {
            const created = await productsApi.create(payload)
            set((state) => ({ items: [created, ...state.items], loading: false }))
        } catch (error) {
            set({ loading: false, error: getErrorMessage(error) })
        }
    },
    updateProduct: async (id, payload) => {
        set({ loading: true, error: null })
        try {
            const updated = await productsApi.update(id, payload)
            set((state) => ({
                items: state.items.map((item) => (item.id === id ? updated : item)),
                loading: false,
            }))
        } catch (error) {
            set({ loading: false, error: getErrorMessage(error) })
        }
    },
    removeProduct: async (id) => {
        set({ loading: true, error: null })
        try {
            await productsApi.remove(id)
            set((state) => ({
                items: state.items.filter((item) => item.id !== id),
                loading: false,
            }))
        } catch (error) {
            set({ loading: false, error: getErrorMessage(error) })
        }
    },
}))
