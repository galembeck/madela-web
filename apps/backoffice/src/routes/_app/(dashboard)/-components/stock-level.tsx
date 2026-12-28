import { formatArea } from "@madela/shared/utils/format";
import type { WoodStockData } from "@/routes/_app/(dashboard)/-types/dashboard";

export interface StockLevelProps {
  capacity: number;
  species: WoodStockData["species"][number];
}

export function StockLevel({ capacity, species }: StockLevelProps) {
  const { area, minimum, name, texture } = species;

  return (
    <div className="flex flex-col gap-2.5">
      <p className="flex items-center justify-between text-sm/4.25 font-semibold">
        {name}
        <span className="text-xl/6">{formatArea(area)}</span>
      </p>

      <div aria-hidden="true" className="bg-muted relative h-8.5">
        <div
          className="h-full max-w-full bg-cover bg-center"
          style={{
            backgroundImage: `url(${texture})`,
            width: `${(area / capacity) * 100}%`,
          }}
        />
        <div
          className="bg-foreground absolute -inset-y-1.25 w-0.5"
          style={{ left: `${(minimum / capacity) * 100}%` }}
        />
      </div>

      {area < minimum ? (
        <p className="text-destructive text-[13px]/4 font-semibold">
          Abaixo do mínimo de {minimum} m²
        </p>
      ) : (
        <p className="text-muted-foreground text-[13px]/4 font-medium">
          Mínimo de {minimum} m²
        </p>
      )}
    </div>
  );
}
