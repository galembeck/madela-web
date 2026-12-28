import { formatArea } from "@madela/shared/utils/format";
import { DetailList } from "@/routes/_app/orders/-components/detail-list";
import type { ProductDemand } from "@/routes/_app/orders/-types/order";
import { getMissingPieces } from "@/routes/_app/orders/-utils/get-missing-pieces";

export interface MissingBatchCardProps {
  demand: ProductDemand;
}

export function MissingBatchCard({ demand }: MissingBatchCardProps) {
  const { inStock, minimum, photo, product, sold, wood } = demand;
  const pieces = getMissingPieces(demand);
  const figures = [
    { label: "Vendidas em pedidos abertos", value: sold },
    { label: "Prontas no estoque", value: inStock },
    { label: "Mínimo no estoque", value: minimum },
    {
      label: "Madeira necessária",
      value: `${formatArea(wood.area)} de ${wood.species}`,
    },
  ];

  return (
    <section
      aria-label={product}
      className="bg-accent flex flex-col gap-4 p-5 font-medium"
    >
      <div className="flex items-center gap-3.5">
        <img
          alt=""
          className="size-16 shrink-0 rounded-md object-cover"
          height={64}
          src={photo}
          width={64}
        />

        <div className="flex flex-col gap-1.5">
          <h3 className="text-base/5 font-semibold">
            {pieces === 1 ? "Falta" : "Faltam"} {pieces} {product}
          </h3>
          <p className="text-destructive text-[13px]/4 font-semibold">
            Nenhum lote em andamento
          </p>
        </div>
      </div>

      <DetailList details={figures} />
    </section>
  );
}
