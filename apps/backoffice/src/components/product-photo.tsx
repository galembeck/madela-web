import { cn } from "@madela/ui/lib/utils";
import { PackageIcon } from "lucide-react";

export interface ProductPhotoProps {
  className?: string;
  src: string | null;
}

export function ProductPhoto({ className, src }: ProductPhotoProps) {
  if (!src) {
    return (
      <div
        className={cn(
          "bg-muted text-muted-foreground flex size-12 shrink-0 items-center justify-center rounded-md",
          className
        )}
      >
        <PackageIcon aria-hidden="true" className="size-5" />
      </div>
    );
  }

  return (
    <img
      alt=""
      className={cn("size-12 shrink-0 rounded-md object-cover", className)}
      height={96}
      loading="lazy"
      src={src}
      width={96}
    />
  );
}
