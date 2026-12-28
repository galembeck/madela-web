import { buttonStyles } from "@madela/ui/components/button/button";
import { Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import type { OpenOrders } from "@/routes/_app/(dashboard)/-types/dashboard";

export interface OpenOrdersBannerProps {
  orders: OpenOrders;
}

export function OpenOrdersBanner({ orders }: OpenOrdersBannerProps) {
  const { awaitingProduction, readyToShip, shortage } = orders;

  return (
    <section
      aria-label="Pedidos abertos"
      className="bg-accent flex flex-col gap-4 px-6 py-4.5 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex flex-col gap-1.25">
        <p className="text-base/5 font-semibold">
          {readyToShip} pedidos prontos para enviar, {awaitingProduction}{" "}
          esperam produção
        </p>

        {shortage ? (
          <p className="text-destructive text-[13px]/4 font-semibold">
            Faltam {shortage.pieces} {shortage.product} e nenhum lote foi
            criado.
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
