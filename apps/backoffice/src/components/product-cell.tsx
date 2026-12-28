import type { ReactNode } from "react";

export interface ProductCellProps {
  children: ReactNode;
  detail: string;
  photo: string;
}

export function ProductCell({ children, detail, photo }: ProductCellProps) {
  return (
    <div className="flex items-center gap-3.5">
      <img
        alt=""
        className="size-12 shrink-0 rounded-md object-cover"
        height={48}
        src={photo}
        width={48}
      />

      <div className="flex min-w-0 flex-col items-start gap-1">
        {children}
        <span className="text-muted-foreground text-[13px]/4">{detail}</span>
      </div>
    </div>
  );
}
