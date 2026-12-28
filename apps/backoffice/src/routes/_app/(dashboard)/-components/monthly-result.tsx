import { formatCurrency, formatPercent } from "@madela/shared/utils/format";
import { ResultFigure } from "@/routes/_app/(dashboard)/-components/result-figure";
import type { MonthlyResultData } from "@/routes/_app/(dashboard)/-types/dashboard";

export interface MonthlyResultProps {
  result: MonthlyResultData;
}

export function MonthlyResult({ result }: MonthlyResultProps) {
  const { expenses, productionCosts, sales, taxesAndFees } = result;
  const profit = sales - taxesAndFees - productionCosts - expenses;
  const shareOfSales = (amount: number) =>
    `${formatPercent(amount, sales)} das vendas`;

  return (
    <section aria-label="Resultado do mês" className="border-y py-5.5">
      <ul className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between xl:gap-3">
        <ResultFigure
          detail={`${result.orders} pedidos`}
          label={`Vendas em ${result.salesChannels} canais`}
          value={formatCurrency(sales, 0)}
        />
        <ResultFigure
          detail={shareOfSales(taxesAndFees)}
          label="Impostos e taxas"
          operator="−"
          value={formatCurrency(taxesAndFees, 0)}
        />
        <ResultFigure
          detail={shareOfSales(productionCosts)}
          label="Custos de produção"
          operator="−"
          value={formatCurrency(productionCosts, 0)}
        />
        <ResultFigure
          detail={shareOfSales(expenses)}
          label="Despesas"
          operator="−"
          value={formatCurrency(expenses, 0)}
        />
        <ResultFigure
          className="text-primary"
          detail={shareOfSales(profit)}
          label="Resultado"
          operator="="
          value={formatCurrency(profit, 0)}
        />
      </ul>
    </section>
  );
}
