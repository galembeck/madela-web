import { Button } from "@madela/ui/components/button/button";
import { cn } from "@madela/ui/lib/utils";
import { useCallback } from "react";

export interface DataTablePageButtonProps {
  isCurrent: boolean;
  onSelect: (page: number) => void;
  page: number;
}

export function DataTablePageButton({
  isCurrent,
  onSelect,
  page,
}: DataTablePageButtonProps) {
  const handleClick = useCallback(() => {
    onSelect(page);
  }, [onSelect, page]);

  return (
    <Button
      aria-current={isCurrent ? "page" : undefined}
      aria-label={`Página ${page}`}
      className={cn(
        "size-8 text-sm",
        !isCurrent && "text-muted-foreground font-medium"
      )}
      onClick={handleClick}
      size="icon"
      variant={isCurrent ? "primary" : "ghost"}
    >
      {page}
    </Button>
  );
}
