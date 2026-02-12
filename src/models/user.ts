import { z } from 'zod'

export const userCreateSchema = z.object({
    email: z.string().email('Email must be valid'),
    name: z.string().min(1, 'Name is required').max(120, 'Name is too long'),
    password: z.string().min(6, 'Password is too short').max(72),
    role: z.enum(['admin', 'customer']).optional(),
})

export const userUpdateSchema = userCreateSchema.partial().extend({
    isActive: z.boolean().optional(),
    password: z.string().min(6).max(72).optional(),
})

export type UserCreateInput = z.infer<typeof userCreateSchema>
export type UserUpdateInput = z.infer<typeof userUpdateSchema>

export type User = {
    id: string
    email: string
    name: string
    role?: 'admin' | 'customer'
    isActive?: boolean | null
    avatarUrl?: string | null
    createdAt: string
    updatedAt: string
}
