import { useEffect } from "react";
import ErrorState from "../components/ErrorState";
import LoadingState from "../components/LoadingState";
import ProductCard from "../components/ProductCard";
import SectionHeader from "../components/SectionHeader";
import { Badge } from "../components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { useCategoriesStore } from "../stores/categoriesStore";
import { useProductsStore } from "../stores/productsStore";

export default function HomePage() {
  const categories = useCategoriesStore((state) => state.items);
  const categoriesLoading = useCategoriesStore((state) => state.loading);
  const categoriesError = useCategoriesStore((state) => state.error);
  const loadCategories = useCategoriesStore((state) => state.load);

  const products = useProductsStore((state) => state.items);
  const productsLoading = useProductsStore((state) => state.loading);
  const productsError = useProductsStore((state) => state.error);
  const loadProducts = useProductsStore((state) => state.load);

  useEffect(() => {
    if (!categories.length) {
      void loadCategories();
    }
    if (!products.length) {
      void loadProducts();
    }
  }, [categories.length, loadCategories, loadProducts, products.length]);

  const categoryMap = new Map(
    categories.map((category) => [category.id, category.name]),
  );

  return (
    <div className="flex flex-col gap-12">
      <section className="flex flex-col gap-6">
        <SectionHeader
          title="Storefront overview"
          subtitle="Track live categories and product availability across the catalog."
        />
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="animate-fade-up">
            <CardHeader>
              <CardTitle>Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold">{categories.length}</p>
              <p className="text-sm text-black/60">
                Active groups in the catalog.
              </p>
            </CardContent>
          </Card>
          <Card className="animate-fade-up" style={{ animationDelay: "0.1s" }}>
            <CardHeader>
              <CardTitle>Products</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold">{products.length}</p>
              <p className="text-sm text-black/60">Items currently listed.</p>
            </CardContent>
          </Card>
          <Card className="animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <CardHeader>
              <CardTitle>API Health</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400" />
                <p className="text-sm font-medium text-black/70">Connected</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex items-end justify-between gap-4">
          <SectionHeader
            title="Categories"
            subtitle="Quick glance at the collections powering your catalog."
          />
          <Badge tone="accent">{categories.length} total</Badge>
        </div>
        {categoriesLoading ? (
          <LoadingState label="Loading categories..." />
        ) : null}
        {categoriesError ? (
          <ErrorState message={categoriesError} onRetry={loadCategories} />
        ) : null}
        <div className="grid gap-4 md:grid-cols-2">
          {categories.map((category, index) => (
            <Card
              key={category.id}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{category.name}</CardTitle>
                  <Badge>{category.slug}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-black/60">
                  {category.description ?? "No description provided."}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      <section className="flex flex-col gap-6">
        <div className="flex items-end justify-between gap-4">
          <SectionHeader
            title="Products"
            subtitle="Featured items from the live catalog."
          />
          <Badge tone="accent">{products.length} total</Badge>
        </div>
        {productsLoading ? <LoadingState label="Loading products..." /> : null}
        {productsError ? (
          <ErrorState message={productsError} onRetry={loadProducts} />
        ) : null}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 0.04}s` }}
            >
              <ProductCard
                product={product}
                categoryName={categoryMap.get(product.categoryId)}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
