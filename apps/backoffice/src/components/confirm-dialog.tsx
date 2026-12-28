import { Button } from "@madela/ui/components/button/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@madela/ui/components/dialog/dialog";
import { FormAlert } from "@madela/ui/components/form-alert/form-alert";
import { type ReactNode, useCallback, useState } from "react";

export interface ConfirmDialogProps {
  confirmLabel: string;
  description: string;
  error?: string;
  isPending: boolean;
  /** Closes the dialog when it resolves; a rejection keeps it open with `error`. */
  onConfirm: () => Promise<unknown>;
  onOpen: () => void;
  pendingLabel: string;
  title: string;
  trigger: ReactNode;
}

export function ConfirmDialog({
  confirmLabel,
  description,
  error,
  isPending,
  onConfirm,
  onOpen,
  pendingLabel,
  title,
  trigger,
}: ConfirmDialogProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (open) {
        onOpen();
      }

      setIsOpen(open);
    },
    [onOpen]
  );

  const handleConfirm = useCallback(async () => {
    try {
      await onConfirm();
      setIsOpen(false);
    } catch {
      // The dialog stays open, showing `error`.
    }
  }, [onConfirm]);

  const actionLabel = isPending ? pendingLabel : confirmLabel;

  return (
    <Dialog onOpenChange={handleOpenChange} open={isOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent
        className="flex w-[calc(100%-2rem)] flex-col gap-5"
        closeLabel="Fechar"
      >
        <div className="flex flex-col gap-2 pr-8">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </div>

        {error ? <FormAlert>{error}</FormAlert> : null}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <DialogClose asChild>
            <Button variant="outline">Voltar</Button>
          </DialogClose>
          <Button
            aria-busy={isPending || undefined}
            disabled={isPending}
            onClick={handleConfirm}
          >
            {actionLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
