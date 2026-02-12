import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import ConfirmDialog from '../components/ConfirmDialog'
import ErrorState from '../components/ErrorState'
import LoadingState from '../components/LoadingState'
import SectionHeader from '../components/SectionHeader'
import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Textarea } from '../components/ui/textarea'
import { type CategoryUpdateInput, categoryCreateSchema } from '../models/category'
import { useCategoriesStore } from '../stores/categoriesStore'

const updateFormSchema = z.object({
  id: z.string().uuid('Category ID is required'),
  name: z.string().max(120).optional().or(z.literal('')),
  description: z.string().max(500).optional().or(z.literal('')),
})

type CreateFormValues = z.infer<typeof categoryCreateSchema>
type UpdateFormValues = z.infer<typeof updateFormSchema>

export default function CategoriesPage() {
  const { items, loading, error, load, createCategory, updateCategory, removeCategory } =
    useCategoriesStore()

  const createForm = useForm<CreateFormValues>({
    resolver: zodResolver(categoryCreateSchema),
    defaultValues: {
      name: '',
      description: '',
    },
  })

  const updateForm = useForm<UpdateFormValues>({
    resolver: zodResolver(updateFormSchema),
    defaultValues: {
      id: '',
      name: '',
      description: '',
    },
  })

  useEffect(() => {
    if (!items.length) {
      void load()
    }
  }, [items.length, load])

  const handleCreate = createForm.handleSubmit(async (values) => {
    await createCategory({
      ...values,
      description: values.description || undefined,
    })
    createForm.reset()
  })

  const handleUpdate = updateForm.handleSubmit(async (values) => {
    const { id, ...payload } = values
    const cleaned = Object.fromEntries(
      Object.entries(payload).filter(([, value]) => value !== '' && value !== undefined),
    ) as CategoryUpdateInput
    await updateCategory(id, cleaned)
    updateForm.reset()
  })

  return (
    <div className="flex flex-col gap-10">
      <SectionHeader
        title="Categories"
        subtitle="Create or update category metadata for the storefront."
      />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>New Category</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="flex flex-col gap-4" onSubmit={handleCreate}>
              <div className="flex flex-col gap-2">
                <Label htmlFor="category-name">Name</Label>
                <Input id="category-name" {...createForm.register('name')} />
                {createForm.formState.errors.name ? (
                  <p className="text-xs text-red-600">{createForm.formState.errors.name.message}</p>
                ) : null}
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="category-description">Description</Label>
                <Textarea id="category-description" {...createForm.register('description')} />
                {createForm.formState.errors.description ? (
                  <p className="text-xs text-red-600">
                    {createForm.formState.errors.description.message}
                  </p>
                ) : null}
              </div>
              <Button type="submit" disabled={loading}>
                Create category
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Update Category</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="flex flex-col gap-4" onSubmit={handleUpdate}>
              <div className="flex flex-col gap-2">
                <Label htmlFor="category-id">Category ID</Label>
                <Input id="category-id" {...updateForm.register('id')} />
                {updateForm.formState.errors.id ? (
                  <p className="text-xs text-red-600">{updateForm.formState.errors.id.message}</p>
                ) : null}
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="category-name-update">Name</Label>
                <Input id="category-name-update" {...updateForm.register('name')} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="category-description-update">Description</Label>
                <Textarea id="category-description-update" {...updateForm.register('description')} />
              </div>
              <Button type="submit" variant="secondary" disabled={loading}>
                Update category
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {loading ? <LoadingState label="Updating categories..." /> : null}
      {error ? <ErrorState message={error} onRetry={load} /> : null}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Category List</CardTitle>
            <Badge>{items.length} total</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {items.map((category) => (
              <div
                key={category.id}
                className="rounded-2xl border border-black/5 bg-white/80 p-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">{category.name}</p>
                    <p className="text-xs text-black/50">{category.slug}</p>
                  </div>
                  <ConfirmDialog
                    title="Delete category"
                    description="This will permanently remove the category from the catalog."
                    confirmLabel="Delete"
                    onConfirm={() => removeCategory(category.id)}
                  >
                    <Button size="sm" variant="ghost">
                      Remove
                    </Button>
                  </ConfirmDialog>
                </div>
                <p className="mt-2 text-xs text-black/60">
                  {category.description ?? 'No description provided.'}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
