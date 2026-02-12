import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { type Product } from "../models/product";

type ProductCardProps = {
  product: Product;
  categoryName?: string;
};

const placeholderSvg = encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#bae6fd"/><stop offset="1" stop-color="#fbcfe8"/>' +
    "</linearGradient></defs>" +
    '<rect width="600" height="400" fill="url(#g)"/>' +
    '<circle cx="420" cy="120" r="80" fill="#0f172a" opacity="0.1"/>' +
    '<rect x="80" y="230" width="440" height="26" rx="13" fill="#0f172a" opacity="0.2"/>' +
    "</svg>",
);

const placeholderImage = `data:image/svg+xml;utf8,${placeholderSvg}`;

export default function ProductCard({
  product,
  categoryName,
}: ProductCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden p-0">
      <div className="relative h-40 w-full">
        <img
          src={placeholderImage}
          alt="Product placeholder"
          className="h-full w-full object-cover"
        />
      </div>
      <CardHeader className="px-6 pt-5">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{product.name}</CardTitle>
          {product.isActive === false ? (
            <Badge tone="neutral">Inactive</Badge>
          ) : null}
        </div>
        <p className="text-sm text-black/55">SKU: {product.sku}</p>
      </CardHeader>
      <CardContent className="px-6 pb-6">
        <div className="flex items-center justify-between">
          <span className="text-xl font-semibold">${product.price}</span>
          <span className="text-sm text-black/60">
            {categoryName ?? "Uncategorized"}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
