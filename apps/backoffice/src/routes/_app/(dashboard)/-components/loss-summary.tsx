import {
  formatArea,
  formatCurrency,
  formatNumber,
  formatPercent,
} from "@madela/shared/utils/format";
import { buttonStyles } from "@madela/ui/components/button/button";
import { Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import { PermissionGate } from "@/components/permission-gate";
import { LossChart } from "@/routes/_app/(dashboard)/-components/loss-chart";
import { SectionHeader } from "@/routes/_app/(dashboard)/-components/section-header";
import type {
  CutSpecies,
  LossHighlight,
  LossHistory,
} from "@/routes/_app/(dashboard)/-types/dashboard";
import { getCutArea } from "@/routes/_app/(dashboard)/-utils/get-cut-area";

export interface LossSummaryProps {
  highlight: LossHighlight;
  history: LossHistory;
  species: CutSpecies[];
}

export function LossSummary({ highlight, history, species }: LossSummaryProps) {
  const loss = species.reduce((sum, item) => sum + item.loss, 0);
  const area = species.reduce((sum, item) => sum + getCutArea(item), 0);

  return (
    <section className="flex w-full max-w-md flex-col gap-4.5 xl:max-w-none">
      <SectionHeader title="Perda" />

      <p className="flex items-end gap-3">
        <span className="text-5xl/12 font-semibold">
          {formatPercent(loss, area, 1)}
        </span>
        <span className="text-muted-foreground pb-1.25 text-sm/4.25 font-medium">
          meta de {history.goal}%
        </span>
      </p>

      <LossChart history={history} />

      <p className="text-sm/5.25 font-medium">
        A {highlight.species} respondeu por {formatNumber(highlight.loss, 1)}{" "}
        dos {formatArea(loss)} perdidos
        <PermissionGate permission="FINANCE_VIEW">
          , ou {formatCurrency(highlight.cost, 0)} em madeira
        </PermissionGate>
        .
      </p>

      <Link className={buttonStyles({ variant: "outline" })} to="/production">
        <ArrowRightIcon aria-hidden="true" className="size-4.5" />
        Ver cortes de {highlight.species}
      </Link>
    </section>
  );
}
