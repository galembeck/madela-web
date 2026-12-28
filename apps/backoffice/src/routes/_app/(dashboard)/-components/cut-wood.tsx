import { formatArea } from "@madela/shared/utils/format";
import { SectionHeader } from "@/routes/_app/(dashboard)/-components/section-header";
import { WoodSheet } from "@/routes/_app/(dashboard)/-components/wood-sheet";
import type { CutSpecies } from "@/routes/_app/(dashboard)/-types/dashboard";
import { getCutArea } from "@/routes/_app/(dashboard)/-utils/get-cut-area";

export interface CutWoodProps {
  lossGoal: number;
  species: CutSpecies[];
}

export function CutWood({ lossGoal, species }: CutWoodProps) {
  const total = species.reduce((sum, item) => sum + getCutArea(item), 0);

  return (
    <section className="flex min-w-0 flex-col gap-4">
      <SectionHeader title={`${formatArea(total)} de madeira cortada`} />

      <div className="flex flex-col gap-6 md:flex-row md:gap-0">
        {species.map((item) => (
          <WoodSheet key={item.name} lossGoal={lossGoal} species={item} />
        ))}
      </div>
    </section>
  );
}
