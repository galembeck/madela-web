import type { ProductDemand } from "@madela/api/orders/schemas/order-schemas";
import { WOOD_SPECIES_LABELS } from "@madela/shared/enums/wood-species";
import { formatArea } from "@madela/shared/utils/format";
import { DetailList } from "@/components/detail-list";
import { ProductPhoto } from "@/components/product-photo";

export interface MissingBatchCardProps {
  demand: ProductDemand;
}

export function MissingBatchCard({ demand }: MissingBatchCardProps) {
  const { minimumStock, missing, photoUrl, productName, sold, stock } = demand;
  const { woodArea, woodSpecies } = demand;
  const figures = [
    { label: "Vendidas em pedidos abertos", value: sold },
    { label: "Prontas no estoque", value: stock },
    { label: "Mínimo no estoque", value: minimumStock },
  ];
  const wood =
    woodSpecies && woodArea !== null
      ? [
          {
            label: `Madeira necessária (${WOOD_SPECIES_LABELS[woodSpecies].toLowerCase()})`,
            value: formatArea(woodArea),
          },
        ]
      : [];

  return (
    <section
      aria-label={productName}
      className="bg-accent flex flex-col gap-4 p-5 font-medium"
    >
      <div className="flex items-center gap-3.5">
        <ProductPhoto className="size-16" src={photoUrl} />

        <div className="flex flex-col gap-1.5">
          <h3 className="text-base/5 font-semibold">
            {missing === 1 ? "Falta" : "Faltam"} {missing} {productName}
          </h3>
          <p className="text-destructive text-[13px]/4 font-semibold">
            Nenhum lote em andamento
          </p>
        </div>
      </div>

      <DetailList details={[...figures, ...wood]} />
    </section>
  );
}
