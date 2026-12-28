import { createFileRoute } from "@tanstack/react-router";
import { PermissionGate } from "@/components/permission-gate";
import { CutWood } from "@/routes/_app/(dashboard)/-components/cut-wood";
import { DashboardHeader } from "@/routes/_app/(dashboard)/-components/dashboard-header";
import { LatestEntries } from "@/routes/_app/(dashboard)/-components/latest-entries";
import { LossSummary } from "@/routes/_app/(dashboard)/-components/loss-summary";
import { MonthlyResult } from "@/routes/_app/(dashboard)/-components/monthly-result";
import { OpenOrdersBanner } from "@/routes/_app/(dashboard)/-components/open-orders-banner";
import { ProductionBatches } from "@/routes/_app/(dashboard)/-components/production-batches";
import { SpendingByCategory } from "@/routes/_app/(dashboard)/-components/spending-by-category";
import { WoodStock } from "@/routes/_app/(dashboard)/-components/wood-stock";
import {
  CURRENT_MONTH,
  CUT_SPECIES,
  LATEST_ENTRIES,
  LOSS_HIGHLIGHT,
  LOSS_HISTORY,
  MONTHLY_RESULT,
  OPEN_ORDERS,
  PRODUCTION_BATCHES,
  SPENDING_CATEGORIES,
  WOOD_STOCK,
} from "@/routes/_app/(dashboard)/-constants/dashboard-data";

export const Route = createFileRoute("/_app/(dashboard)/")({
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <div className="flex flex-col gap-9">
      <DashboardHeader month={CURRENT_MONTH} />

      <PermissionGate permission="ORDERS_VIEW">
        <OpenOrdersBanner orders={OPEN_ORDERS} />
      </PermissionGate>

      <PermissionGate permission="FINANCE_VIEW">
        <MonthlyResult result={MONTHLY_RESULT} />
      </PermissionGate>

      <PermissionGate permission="PRODUCTION_VIEW">
        <div className="grid gap-9 xl:grid-cols-[minmax(0,1fr)_19.25rem] xl:gap-x-11">
          <CutWood lossGoal={LOSS_HISTORY.goal} species={CUT_SPECIES} />
          <LossSummary
            highlight={LOSS_HIGHLIGHT}
            history={LOSS_HISTORY}
            species={CUT_SPECIES}
          />
          <ProductionBatches batches={PRODUCTION_BATCHES} />
          <WoodStock month={CURRENT_MONTH} stock={WOOD_STOCK} />
        </div>
      </PermissionGate>

      <PermissionGate permission="FINANCE_VIEW">
        <div className="grid gap-9 xl:grid-cols-2 xl:gap-x-11">
          <SpendingByCategory categories={SPENDING_CATEGORIES} />
          <LatestEntries entries={LATEST_ENTRIES} />
        </div>
      </PermissionGate>
    </div>
  );
}
