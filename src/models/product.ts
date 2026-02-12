import { z } from 'zod'

const priceSchema = z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, 'Price must be a valid amount')

const stockSchema = z.number().int().min(0, 'Stock must be 0 or greater').optional()

export const productCreateSchema = z.object({
    sku: z.string().min(1, 'SKU is required').max(80, 'SKU is too long'),
    name: z.string().min(1, 'Name is required').max(200, 'Name is too long'),
    description: z.string().optional().or(z.literal('')),
    price: priceSchema,
    stock: stockSchema,
    categoryId: z.string().uuid('Category must be selected'),
    isActive: z.boolean().optional(),
})

export const productUpdateSchema = productCreateSchema.partial()

export type ProductCreateInput = z.infer<typeof productCreateSchema>
export type ProductUpdateInput = z.infer<typeof productUpdateSchema>

export type Product = {
    id: string
    sku: string
    name: string
    description?: string | null
    price: string
    stock?: number | null
    isActive?: boolean | null
    categoryId: string
    createdAt: string
    updatedAt: string
}
