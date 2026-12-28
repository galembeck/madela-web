import { Button, buttonStyles } from "@madela/ui/components/button/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@madela/ui/components/dialog/dialog";
import { Link } from "@tanstack/react-router";
import { PlusIcon } from "lucide-react";
import { PermissionGate } from "@/components/permission-gate";
import { CoveredDemands } from "@/routes/_app/orders/-components/covered-demands";
import { MissingBatchCard } from "@/routes/_app/orders/-components/missing-batch-card";
import type { ProductDemand } from "@/routes/_app/orders/-types/order";
import { getMissingPieces } from "@/routes/_app/orders/-utils/get-missing-pieces";

export interface ToProduceDialogProps {
  demands: ProductDemand[];
  onOpenChange: (open: boolean) => void;
  open: boolean;
}

export function ToProduceDialog({
  demands,
  onOpenChange,
  open,
}: ToProduceDialogProps) {
  const missing = demands.filter((demand) => getMissingPieces(demand) > 0);
  const uncovered = missing.filter(({ batchPieces }) => batchPieces === null);
  const covered = missing.filter(({ batchPieces }) => batchPieces !== null);
  const pieces = uncovered.reduce(
    (sum, demand) => sum + getMissingPieces(demand),
    0
  );

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent
        className="flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-160 flex-col p-0"
        closeLabel="Fechar"
      >
        <DialogTitle className="border-b px-5 py-5 text-xl/6 md:px-6">
          Para produzir
        </DialogTitle>

        <div className="flex min-h-0 flex-col gap-5 overflow-y-auto p-5 md:p-6">
          {uncovered.map((demand) => (
            <MissingBatchCard demand={demand} key={demand.product} />
          ))}

          {covered.length > 0 ? <CoveredDemands demands={covered} /> : null}

          <DialogDescription className="text-[13px]/5 font-medium">
            {missing.length > 0
              ? "Falta é o que foi vendido mais o mínimo, menos o que está pronto."
              : "Nada para produzir. O estoque cobre os pedidos e o mínimo."}
          </DialogDescription>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t px-5 py-4 sm:flex-row sm:justify-end md:px-6">
          <DialogClose asChild>
            <Button variant="outline">Fechar</Button>
          </DialogClose>

          {uncovered.length > 0 ? (
            <PermissionGate permission="PRODUCTION_EDIT">
              <Link className={buttonStyles()} to="/production/new-cut">
                <PlusIcon aria-hidden="true" className="size-4.5" />
                {uncovered.length === 1
                  ? `Criar lote de ${pieces} ${pieces === 1 ? "peça" : "peças"}`
                  : `Criar ${uncovered.length} lotes`}
              </Link>
            </PermissionGate>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
