import type { ProductDemand } from "@/routes/_app/orders/-types/order";
import { getMissingPieces } from "@/routes/_app/orders/-utils/get-missing-pieces";

export interface CoveredDemandsProps {
  demands: ProductDemand[];
}

export function CoveredDemands({ demands }: CoveredDemandsProps) {
  return (
    <section
      aria-labelledby="covered-demands"
      className="flex flex-col gap-3 text-sm/4.25 font-medium"
    >
      <h3 className="text-base/5 font-semibold" id="covered-demands">
        Já cobertos por lotes
      </h3>

      <table aria-labelledby="covered-demands" className="w-full">
        <thead className="text-muted-foreground text-[13px]/4">
          <tr className="border-b">
            <th className="py-2 text-left font-medium" scope="col">
              Produto
            </th>
            <th className="w-20 py-2 text-right font-medium" scope="col">
              Falta
            </th>
            <th className="w-20 py-2 text-right font-medium" scope="col">
              No lote
            </th>
          </tr>
        </thead>

        <tbody>
          {demands.map((demand) => (
            <tr className="border-b" key={demand.product}>
              <th className="h-12 text-left font-semibold" scope="row">
                {demand.product}
              </th>
              <td className="text-right">{getMissingPieces(demand)}</td>
              <td className="text-right">{demand.batchPieces}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
