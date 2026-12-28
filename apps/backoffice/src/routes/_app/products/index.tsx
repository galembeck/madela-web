import { productsQuery } from "@madela/api/products/queries/products-query";
import { buttonStyles } from "@madela/ui/components/button/button";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PlusIcon } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { PermissionGate } from "@/components/permission-gate";
import { requirePermission } from "@/lib/route-guards";
import { ProductsTable } from "@/routes/_app/products/-components/products-table";
import { productsSearchSchema } from "@/routes/_app/products/-schemas/products-search-schema";

export const Route = createFileRoute("/_app/products/")({
  beforeLoad: requirePermission("PRODUCTS_VIEW"),
  component: ProductsPage,
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery),
  validateSearch: productsSearchSchema,
});

function ProductsPage() {
  const { data: products } = useSuspenseQuery(productsQuery);

  return (
    <div className="flex flex-col gap-9">
      <PageHeader
        actions={
          <PermissionGate permission="PRODUCTS_EDIT">
            <Link className={buttonStyles()} search={true} to="/products/new">
              <PlusIcon aria-hidden="true" className="size-4.5" />
              Novo produto
            </Link>
          </PermissionGate>
        }
        title="Produtos"
      />

      <ProductsTable products={products} />
    </div>
  );
}
