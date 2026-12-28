import type { Order } from "@madela/api/orders/schemas/order-schemas";
import type { Product } from "@madela/api/products/schemas/product-schemas";
import type { FieldErrors } from "@madela/shared/utils/get-field-errors";
import { Button } from "@madela/ui/components/button/button";
import { Link } from "@tanstack/react-router";
import { PlusIcon } from "lucide-react";
import { useMemo } from "react";
import { OrderItemFields } from "@/routes/_app/orders/-components/order-item-fields";
import { ITEMS_MAX } from "@/routes/_app/orders/-constants/field-limits";
import { useOrderRows } from "@/routes/_app/orders/-hooks/use-order-rows";

export interface OrderItemsSectionProps {
  errors: FieldErrors;
  items?: Order["items"];
  products: Product[];
}

export function OrderItemsSection({
  errors,
  items,
  products,
}: OrderItemsSectionProps) {
  const { addRow, removeRow, rows } = useOrderRows(items);
  const options = useMemo(
    () =>
      products.map(({ id, name, stock }) => ({
        label: `${name}, ${stock} em estoque`,
        value: id,
      })),
    [products]
  );
  const canAdd = rows.length < Math.min(products.length, ITEMS_MAX);

  return (
    <section
      aria-labelledby="order-items"
      className="bg-card flex flex-col gap-5 rounded-md border p-5 md:p-6"
    >
      <h2 className="text-xl/6 font-semibold" id="order-items">
        Produtos
      </h2>

      {products.length === 0 ? (
        <p className="text-muted-foreground text-sm/5 font-medium">
          Nenhum produto cadastrado.{" "}
          <Link
            className="text-primary font-semibold hover:underline"
            to="/products/new"
          >
            Cadastrar produto
          </Link>
        </p>
      ) : null}

      <ul className="flex flex-col gap-5">
        {rows.map(({ productId, quantity, row }) => (
          <OrderItemFields
            canRemove={rows.length > 1}
            errors={errors}
            key={row}
            onRemove={removeRow}
            options={options}
            productId={productId}
            quantity={quantity}
            row={row}
          />
        ))}
      </ul>

      {canAdd ? (
        <Button
          className="self-start"
          onClick={addRow}
          size="sm"
          variant="outline"
        >
          <PlusIcon aria-hidden="true" className="size-4" />
          Adicionar produto
        </Button>
      ) : null}
    </section>
  );
}
