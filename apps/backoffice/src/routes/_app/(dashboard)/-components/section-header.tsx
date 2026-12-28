import type { ReactNode } from "react";

export interface SectionHeaderProps {
  children?: ReactNode;
  title: string;
}

export function SectionHeader({ children, title }: SectionHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <h2 className="text-xl/6 font-semibold">{title}</h2>
      {children}
    </div>
  );
}
