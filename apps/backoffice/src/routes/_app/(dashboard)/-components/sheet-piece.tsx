import { formatArea } from "@madela/shared/utils/format";
import type { CutPiece } from "@/routes/_app/(dashboard)/-types/dashboard";

export interface SheetPieceProps {
  piece: CutPiece;
  texture: string;
}

export function SheetPiece({ piece, texture }: SheetPieceProps) {
  return (
    <div
      className="min-w-0 basis-0 overflow-hidden bg-cover bg-center p-1.5 min-[1440px]:p-2.5"
      style={{ backgroundImage: `url(${texture})`, flexGrow: piece.area }}
    >
      <p className="bg-background flex w-fit max-w-full flex-col gap-0.75 rounded-[1px] px-2.25 py-1.5 text-xs/3.75 font-medium">
        <span className="font-semibold">{piece.product}</span>
        {formatArea(piece.area)}
      </p>
    </div>
  );
}
