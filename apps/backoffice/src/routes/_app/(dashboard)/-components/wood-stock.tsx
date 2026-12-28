import { formatArea, formatMonthName } from "@madela/shared/utils/format";
import { buttonStyles } from "@madela/ui/components/button/button";
import { Link } from "@tanstack/react-router";
import { ShoppingCartIcon } from "lucide-react";
import { PermissionGate } from "@/components/permission-gate";
import { SectionHeader } from "@/routes/_app/(dashboard)/-components/section-header";
import { StockLevel } from "@/routes/_app/(dashboard)/-components/stock-level";
import type { WoodStockData } from "@/routes/_app/(dashboard)/-types/dashboard";

export interface WoodStockProps {
  month: string;
  stock: WoodStockData;
}

export function WoodStock({ month, stock }: WoodStockProps) {
  const { capacity, leftovers, species } = stock;
  const belowMinimum = species.find(({ area, minimum }) => area < minimum);

  return (
    <section className="flex w-full max-w-md flex-col gap-5 xl:max-w-none">
      <SectionHeader title="Madeira em estoque" />

      {species.map((item) => (
        <StockLevel capacity={capacity} key={item.name} species={item} />
      ))}

      <div className="flex flex-col gap-2.5">
        <p className="flex items-center justify-between text-sm/4.25 font-semibold">
          Sobras guardadas
          <span className="text-xl/6">{formatArea(leftovers.total)}</span>
        </p>
        <p className="text-muted-foreground text-[13px]/4.75 font-medium">
          {formatArea(leftovers.addedThisMonth)} vieram dos cortes de{" "}
          {formatMonthName(month)}.
        </p>
      </div>

      {belowMinimum ? (
        <PermissionGate permission="PURCHASES_EDIT">
          <Link
            className={buttonStyles({ variant: "outline" })}
            to="/purchases"
          >
            <ShoppingCartIcon aria-hidden="true" className="size-4.5" />
            Pedir {belowMinimum.name.toLowerCase()}
          </Link>
        </PermissionGate>
      ) : null}
    </section>
  );
}
