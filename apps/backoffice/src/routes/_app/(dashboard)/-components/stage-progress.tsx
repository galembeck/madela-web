import { cn } from "@madela/ui/lib/utils";
import { PRODUCTION_STAGES } from "@/routes/_app/(dashboard)/-constants/production-stages";

export interface StageProgressProps {
  stage: string;
}

export function StageProgress({ stage }: StageProgressProps) {
  const current = PRODUCTION_STAGES.indexOf(stage);

  return (
    <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-1.75">
      {stage}

      <div aria-hidden="true" className="flex gap-0.75">
        {PRODUCTION_STAGES.map((name, index) => (
          <span
            className={cn(
              "h-1.25 w-6 md:w-8",
              index <= current ? "bg-copper" : "bg-border"
            )}
            key={name}
          />
        ))}
      </div>
    </div>
  );
}
