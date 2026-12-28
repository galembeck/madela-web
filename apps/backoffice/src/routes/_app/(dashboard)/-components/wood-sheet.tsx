import { formatArea, formatPercent } from "@madela/shared/utils/format";
import { cn } from "@madela/ui/lib/utils";
import { SheetPiece } from "@/routes/_app/(dashboard)/-components/sheet-piece";
import { SheetStrip } from "@/routes/_app/(dashboard)/-components/sheet-strip";
import type { CutSpecies } from "@/routes/_app/(dashboard)/-types/dashboard";
import { getCutArea } from "@/routes/_app/(dashboard)/-utils/get-cut-area";

export interface WoodSheetProps {
  lossGoal: number;
  species: CutSpecies;
}

export function WoodSheet({ lossGoal, species }: WoodSheetProps) {
  const { leftover, loss, name, rows, texture } = species;
  const area = getCutArea(species);
  const isAboveGoal = (loss / area) * 100 > lossGoal;

  return (
    <div
      className="flex min-w-0 flex-col gap-4 md:basis-0 md:not-first:-ml-0.5"
      style={{ flexGrow: area }}
    >
      <h3 className="flex flex-wrap gap-2 text-sm/4.25 font-semibold">
        {name}
        <span className="text-muted-foreground font-medium">
          {formatArea(area)}
        </span>
        <span
          className={
            isAboveGoal
              ? "text-destructive"
              : "text-muted-foreground font-medium"
          }
        >
          perda {formatPercent(loss, area, 1)}
        </span>
      </h3>

      <div className="bg-ink flex h-80 flex-col gap-0.5 p-0.5 md:h-95">
        {rows.map((pieces) => (
          <div
            className="flex min-h-0 basis-0 gap-0.5"
            key={pieces[0]?.product}
            style={{
              flexGrow: pieces.reduce((sum, piece) => sum + piece.area, 0),
            }}
          >
            {pieces.map((piece) => (
              <SheetPiece key={piece.product} piece={piece} texture={texture} />
            ))}
          </div>
        ))}

        <SheetStrip
          area={leftover}
          className="bg-copper-light"
          label="Sobra guardada"
        />
        <SheetStrip
          area={loss}
          className={cn(
            "bg-muted bg-[repeating-linear-gradient(-45deg,var(--input)_0_1px,transparent_1px_8px)]",
            isAboveGoal && "border-muted ring-ink border-2 ring-2 ring-inset"
          )}
          label="Perda"
          labelClassName="bg-background"
        />
      </div>
    </div>
  );
}
