import type { ReactNode } from "react";
import { ProductPhoto } from "@/components/product-photo";

export interface ProductCellProps {
  children: ReactNode;
  detail: ReactNode;
  photo: string | null;
}

export function ProductCell({ children, detail, photo }: ProductCellProps) {
  return (
    <div className="flex items-center gap-3.5">
      <ProductPhoto src={photo} />

      <div className="flex min-w-0 flex-col items-start gap-1">
        {children}
        <span className="text-muted-foreground text-[13px]/4">{detail}</span>
      </div>
    </div>
  );
}
