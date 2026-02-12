import apiClient from './apiClient'
import {
    type Category,
    type CategoryCreateInput,
    type CategoryUpdateInput,
} from '../models/category.ts'
import {
    type Product,
    type ProductCreateInput,
    type ProductUpdateInput,
} from '../models/product.ts'
import { type User, type UserCreateInput, type UserUpdateInput } from '../models/user.ts'

export const categoriesApi = {
    async list() {
        const response = await apiClient.get<Category[]>('/categories')
        return response.data
    },
    async get(id: string) {
        const response = await apiClient.get<Category>(`/categories/${id}`)
        return response.data
    },
    async create(payload: CategoryCreateInput) {
        const response = await apiClient.post<Category>('/categories', payload)
        return response.data
    },
    async update(id: string, payload: CategoryUpdateInput) {
        const response = await apiClient.patch<Category>(`/categories/${id}`, payload)
        return response.data
    },
    async remove(id: string) {
        await apiClient.delete(`/categories/${id}`)
    },
}

export const productsApi = {
    async list() {
        const response = await apiClient.get<Product[]>('/products')
        return response.data
    },
    async get(id: string) {
        const response = await apiClient.get<Product>(`/products/${id}`)
        return response.data
    },
    async create(payload: ProductCreateInput) {
        const response = await apiClient.post<Product>('/products', payload)
        return response.data
    },
    async update(id: string, payload: ProductUpdateInput) {
        const response = await apiClient.patch<Product>(`/products/${id}`, payload)
        return response.data
    },
    async remove(id: string) {
        await apiClient.delete(`/products/${id}`)
    },
}

export const usersApi = {
    async list() {
        const response = await apiClient.get<User[]>('/users')
        return response.data
    },
    async get(id: string) {
        const response = await apiClient.get<User>(`/users/${id}`)
        return response.data
    },
    async create(payload: UserCreateInput) {
        const response = await apiClient.post<User>('/users', payload)
        return response.data
    },
    async update(id: string, payload: UserUpdateInput) {
        const response = await apiClient.patch<User>(`/users/${id}`, payload)
        return response.data
    },
    async remove(id: string) {
        await apiClient.delete(`/users/${id}`)
    },
}
