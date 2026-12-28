import { openOrdersQuery } from "@madela/api/orders/queries/open-orders-query";
import { productDemandsQuery } from "@madela/api/orders/queries/product-demands-query";
import { buttonStyles } from "@madela/ui/components/button/button";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import { getOrdersSummary } from "@/utils/get-orders-summary";

export function OpenOrdersBanner() {
  const { data: orders, isError } = useQuery(openOrdersQuery);
  const { data: demands = [] } = useQuery(productDemandsQuery);
  const shortage = demands.find(({ batchPieces }) => batchPieces === null);
  const fallback = isError
    ? "Não foi possível carregar os pedidos"
    : "Carregando pedidos...";

  const summary = orders ? getOrdersSummary(orders) : fallback;

  return (
    <section
      aria-label="Pedidos abertos"
      className="bg-accent flex flex-col gap-4 px-6 py-4.5 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex flex-col gap-1.25">
        <p className="text-base/5 font-semibold">{summary}</p>

        {shortage ? (
          <p className="text-destructive text-[13px]/4 font-semibold">
            {shortage.missing === 1 ? "Falta" : "Faltam"} {shortage.missing}{" "}
            {shortage.productName} e nenhum lote foi criado.
          </p>
        ) : null}
      </div>

      <Link
        className={buttonStyles({
          className: "bg-background",
          variant: "outline",
        })}
        to="/orders"
      >
        <ArrowRightIcon aria-hidden="true" className="size-4.5" />
        Ver pedidos
      </Link>
    </section>
  );
}
