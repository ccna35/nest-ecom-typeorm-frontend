import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import ConfirmDialog from "../components/ConfirmDialog";
import ErrorState from "../components/ErrorState";
import LoadingState from "../components/LoadingState";
import SectionHeader from "../components/SectionHeader";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select } from "../components/ui/select";
import { Switch } from "../components/ui/switch";
import { Textarea } from "../components/ui/textarea";
import {
  type ProductUpdateInput,
  productCreateSchema,
} from "../models/product";
import { useCategoriesStore } from "../stores/categoriesStore";
import { useProductsStore } from "../stores/productsStore";

const updateFormSchema = z.object({
  id: z.string().uuid("Product ID is required"),
  sku: z.string().max(80).optional().or(z.literal("")),
  name: z.string().max(200).optional().or(z.literal("")),
  description: z.string().optional().or(z.literal("")),
  price: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/)
    .optional()
    .or(z.literal("")),
  stock: z.number().int().min(0, "Stock must be 0 or greater").optional(),
  categoryId: z.string().uuid().optional().or(z.literal("")),
  status: z.enum(["keep", "active", "inactive"]).optional(),
});

type CreateFormValues = z.infer<typeof productCreateSchema>;
type UpdateFormValues = z.infer<typeof updateFormSchema>;

export default function ProductsPage() {
  const categories = useCategoriesStore((state) => state.items);
  const loadCategories = useCategoriesStore((state) => state.load);
  const {
    items,
    loading,
    error,
    load,
    createProduct,
    updateProduct,
    removeProduct,
  } = useProductsStore();

  const createForm = useForm<CreateFormValues>({
    resolver: zodResolver(productCreateSchema),
    defaultValues: {
      sku: "",
      name: "",
      description: "",
      price: "",
      stock: undefined,
      categoryId: "",
      isActive: true,
    },
  });

  const isActiveValue = useWatch({
    control: createForm.control,
    name: "isActive",
  });

  const updateForm = useForm<UpdateFormValues>({
    resolver: zodResolver(updateFormSchema),
    defaultValues: {
      id: "",
      sku: "",
      name: "",
      description: "",
      price: "",
      stock: undefined,
      categoryId: "",
      status: "keep",
    },
  });

  useEffect(() => {
    if (!items.length) {
      void load();
    }
    if (!categories.length) {
      void loadCategories();
    }
  }, [items.length, load, categories.length, loadCategories]);

  const handleCreate = createForm.handleSubmit(async (values) => {
    await createProduct({
      ...values,
      description: values.description || undefined,
      isActive: values.isActive ?? true,
    });
    createForm.reset();
  });

  const handleUpdate = updateForm.handleSubmit(async (values) => {
    const { id, status, ...payload } = values;
    const cleaned = Object.fromEntries(
      Object.entries(payload).filter(
        ([, value]) => value !== "" && value !== undefined,
      ),
    ) as ProductUpdateInput;
    if (status === "active") {
      cleaned.isActive = true;
    }
    if (status === "inactive") {
      cleaned.isActive = false;
    }
    await updateProduct(id, cleaned);
    updateForm.reset();
  });

  return (
    <div className="flex flex-col gap-10">
      <SectionHeader
        title="Products"
        subtitle="Manage items and catalog inventory."
      />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>New Product</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="flex flex-col gap-4" onSubmit={handleCreate}>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="product-sku">SKU</Label>
                  <Input id="product-sku" {...createForm.register("sku")} />
                  {createForm.formState.errors.sku ? (
                    <p className="text-xs text-red-600">
                      {createForm.formState.errors.sku.message}
                    </p>
                  ) : null}
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="product-name">Name</Label>
                  <Input id="product-name" {...createForm.register("name")} />
                  {createForm.formState.errors.name ? (
                    <p className="text-xs text-red-600">
                      {createForm.formState.errors.name.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="product-description">Description</Label>
                <Textarea
                  id="product-description"
                  {...createForm.register("description")}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="product-price">Price</Label>
                  <Input id="product-price" {...createForm.register("price")} />
                  {createForm.formState.errors.price ? (
                    <p className="text-xs text-red-600">
                      {createForm.formState.errors.price.message}
                    </p>
                  ) : null}
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="product-stock">Stock</Label>
                  <Input
                    id="product-stock"
                    type="number"
                    {...createForm.register("stock", {
                      setValueAs: (value) =>
                        value === "" ? undefined : Number(value),
                    })}
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="product-category">Category</Label>
                  <Select
                    id="product-category"
                    {...createForm.register("categoryId")}
                  >
                    <option value="">Select category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </Select>
                  {createForm.formState.errors.categoryId ? (
                    <p className="text-xs text-red-600">
                      {createForm.formState.errors.categoryId.message}
                    </p>
                  ) : null}
                </div>
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-black/5 bg-white/70 px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold">Active</p>
                    <p className="text-xs text-black/60">
                      Show product in catalog.
                    </p>
                  </div>
                  <Switch
                    checked={Boolean(isActiveValue)}
                    onCheckedChange={(value) =>
                      createForm.setValue("isActive", value)
                    }
                  />
                </div>
              </div>

              <Button type="submit" disabled={loading}>
                Create product
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Update Product</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="flex flex-col gap-4" onSubmit={handleUpdate}>
              <div className="flex flex-col gap-2">
                <Label htmlFor="product-id">Product ID</Label>
                <Input id="product-id" {...updateForm.register("id")} />
                {updateForm.formState.errors.id ? (
                  <p className="text-xs text-red-600">
                    {updateForm.formState.errors.id.message}
                  </p>
                ) : null}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="product-sku-update">SKU</Label>
                  <Input
                    id="product-sku-update"
                    {...updateForm.register("sku")}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="product-name-update">Name</Label>
                  <Input
                    id="product-name-update"
                    {...updateForm.register("name")}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="product-description-update">Description</Label>
                <Textarea
                  id="product-description-update"
                  {...updateForm.register("description")}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="product-price-update">Price</Label>
                  <Input
                    id="product-price-update"
                    {...updateForm.register("price")}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="product-stock-update">Stock</Label>
                  <Input
                    id="product-stock-update"
                    type="number"
                    {...updateForm.register("stock", {
                      setValueAs: (value) =>
                        value === "" ? undefined : Number(value),
                    })}
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="product-category-update">Category</Label>
                  <Select
                    id="product-category-update"
                    {...updateForm.register("categoryId")}
                  >
                    <option value="">No change</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="product-status">Status</Label>
                  <Select
                    id="product-status"
                    {...updateForm.register("status")}
                  >
                    <option value="keep">No change</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </Select>
                </div>
              </div>

              <Button type="submit" variant="secondary" disabled={loading}>
                Update product
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {loading ? <LoadingState label="Updating products..." /> : null}
      {error ? <ErrorState message={error} onRetry={load} /> : null}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product List</CardTitle>
            <Badge>{items.length} total</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {items.map((product) => (
              <div
                key={product.id}
                className="rounded-2xl border border-black/5 bg-white/80 p-4 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold">{product.name}</p>
                    <p className="text-xs text-black/50">SKU {product.sku}</p>
                    <p className="text-xs text-black/50">${product.price}</p>
                  </div>
                  <ConfirmDialog
                    title="Delete product"
                    description="This will permanently remove the product from the catalog."
                    confirmLabel="Delete"
                    onConfirm={() => removeProduct(product.id)}
                  >
                    <Button size="sm" variant="ghost">
                      Remove
                    </Button>
                  </ConfirmDialog>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
