import { z } from 'zod'

export const categoryCreateSchema = z.object({
    name: z.string().min(1, 'Name is required').max(120, 'Name is too long'),
    description: z
        .string()
        .max(500, 'Description is too long')
        .optional()
        .or(z.literal('')),
})

export const categoryUpdateSchema = categoryCreateSchema.partial()

export type CategoryCreateInput = z.infer<typeof categoryCreateSchema>
export type CategoryUpdateInput = z.infer<typeof categoryUpdateSchema>

export type Category = {
    id: string
    name: string
    slug: string
    description?: string | null
    createdAt: string
    updatedAt: string
}
