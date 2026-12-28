import { useCreateProduct } from "@madela/api/products/hooks/use-create-product";
import { createFileRoute } from "@tanstack/react-router";
import { requirePermission } from "@/lib/route-guards";
import { ProductForm } from "@/routes/_app/products/-components/product-form";
import { productsSearchSchema } from "@/routes/_app/products/-schemas/products-search-schema";

export const Route = createFileRoute("/_app/products/new/")({
  beforeLoad: requirePermission("PRODUCTS_EDIT"),
  component: NewProductPage,
  validateSearch: productsSearchSchema,
});

function NewProductPage() {
  const { mutateAsync } = useCreateProduct();

  return <ProductForm onSave={mutateAsync} title="Novo produto" />;
}
