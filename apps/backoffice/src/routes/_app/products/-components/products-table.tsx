import { useCurrentUser } from "@madela/api/auth/hooks/use-current-user";
import type { Product } from "@madela/api/products/schemas/product-schemas";
import { hasPermission } from "@madela/shared/utils/has-permission";
import { DataTable } from "@madela/ui/components/data-table/data-table";
import { PencilIcon } from "lucide-react";
import { useCallback } from "react";
import { ActionLink } from "@/components/action-link";
import { PRODUCT_COLUMNS } from "@/routes/_app/products/-constants/product-columns";
import { STOCK_LEVELS } from "@/routes/_app/products/-constants/stock-levels";
import { useProductsView } from "@/routes/_app/products/-hooks/use-products-view";
import { getProductName } from "@/routes/_app/products/-utils/get-product-name";

export interface ProductsTableProps {
  products: Product[];
}

export function ProductsTable({ products }: ProductsTableProps) {
  const { changeView, view } = useProductsView();
  const { data: user } = useCurrentUser();
  const canEdit = hasPermission(user?.permissions ?? [], "PRODUCTS_EDIT");

  const renderActions = useCallback(
    ({ id, name }: Product) => (
      <ActionLink
        label={`Editar ${name}`}
        params={{ productId: id }}
        preload={false}
        search={true}
        to="/products/$productId/edit"
      >
        <PencilIcon aria-hidden="true" />
      </ActionLink>
    ),
    []
  );

  return (
    <DataTable
      columns={PRODUCT_COLUMNS}
      data={products}
      emptyMessage="Nenhum produto cadastrado."
      filters={[
        {
          columnId: "stock",
          label: "Estoque",
          options: Object.entries(STOCK_LEVELS).map(([value, label]) => ({
            label,
            value,
          })),
        },
      ]}
      getRowId={getProductName}
      onViewChange={changeView}
      pageSize={10}
      renderActions={canEdit ? renderActions : undefined}
      searchLabel="Buscar produto"
      title="Produtos da loja"
      view={view}
    />
  );
}
