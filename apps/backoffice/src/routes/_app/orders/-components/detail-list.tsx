import type { ReactNode } from "react";

export interface DetailListProps {
  details: { label: string; value: ReactNode }[];
}

export function DetailList({ details }: DetailListProps) {
  return (
    <dl className="flex flex-col gap-3.5 text-sm/4.25 font-medium">
      {details.map(({ label, value }) => (
        <div className="flex justify-between gap-4" key={label}>
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="text-right font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
