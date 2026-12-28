import { Button } from "@madela/ui/components/button/button";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

export function MonthStepper() {
  return (
    <div className="flex gap-1">
      <Button
        aria-label="Mês anterior"
        className="border-border size-9"
        disabled
        size="icon"
        variant="outline"
      >
        <ChevronLeftIcon aria-hidden="true" className="size-4.5" />
      </Button>

      <Button
        aria-label="Próximo mês"
        className="border-border size-9"
        disabled
        size="icon"
        variant="outline"
      >
        <ChevronRightIcon aria-hidden="true" className="size-4.5" />
      </Button>
    </div>
  );
}
