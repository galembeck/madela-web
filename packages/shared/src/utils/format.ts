export function formatNumber(value: number, fractionDigits = 0) {
  return value.toLocaleString("pt-BR", {
    maximumFractionDigits: fractionDigits,
    minimumFractionDigits: fractionDigits,
  });
}

export function formatCurrency(value: number, fractionDigits = 2) {
  return value.toLocaleString("pt-BR", {
    currency: "BRL",
    maximumFractionDigits: fractionDigits,
    minimumFractionDigits: fractionDigits,
    style: "currency",
  });
}

export function formatArea(squareMeters: number) {
  return `${formatNumber(squareMeters, 1)} m²`;
}

export function formatPercent(part: number, total: number, fractionDigits = 0) {
  return `${formatNumber((part / total) * 100, fractionDigits)}%`;
}

export function formatShortDate(isoDate: string) {
  const date = new Date(`${isoDate}T00:00`);
  const month = date
    .toLocaleDateString("pt-BR", { month: "short" })
    .replace(".", "");

  return `${date.getDate()} ${month}`;
}

export function formatMonthName(isoMonth: string) {
  return new Date(`${isoMonth}-01T00:00`).toLocaleDateString("pt-BR", {
    month: "long",
  });
}

export function formatMonth(isoMonth: string) {
  const text = new Date(`${isoMonth}-01T00:00`).toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });

  return text.charAt(0).toUpperCase() + text.slice(1);
}
