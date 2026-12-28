import { useUpdateProduct } from "@madela/api/products/hooks/use-update-product";
import { productQuery } from "@madela/api/products/queries/product-query";
import type { ProductInput } from "@madela/api/products/schemas/product-schemas";
import { createFileRoute } from "@tanstack/react-router";
import { useCallback } from "react";
import { requirePermission } from "@/lib/route-guards";
import { ProductForm } from "@/routes/_app/products/-components/product-form";
import { ProductNotFound } from "@/routes/_app/products/-components/product-not-found";
import { productsSearchSchema } from "@/routes/_app/products/-schemas/products-search-schema";
import { findOrNotFound } from "@/utils/find-or-not-found";

export const Route = createFileRoute("/_app/products/$productId/edit/")({
  beforeLoad: requirePermission("PRODUCTS_EDIT"),
  component: EditProductPage,
  // The form must start from what is saved now, not from an earlier visit.
  gcTime: 0,
  loader: ({ context, params }) =>
    findOrNotFound(
      context.queryClient.fetchQuery({
        ...productQuery(params.productId),
        staleTime: 0,
      })
    ),
  notFoundComponent: ProductNotFound,
  validateSearch: productsSearchSchema,
});

function EditProductPage() {
  const { id, version, ...product } = Route.useLoaderData();
  const { mutateAsync } = useUpdateProduct();

  const save = useCallback(
    (input: ProductInput) => mutateAsync({ ...input, id, version }),
    [id, mutateAsync, version]
  );

  return (
    <ProductForm
      onSave={save}
      product={{ ...product, id, version }}
      title={`Editar ${product.name}`}
    />
  );
}
