import { LoaderCircleIcon } from "lucide-react";

export function RoutePending() {
  return (
    <div
      className="text-muted-foreground flex min-h-dvh items-center justify-center gap-2.5 text-sm font-medium"
      role="status"
    >
      <LoaderCircleIcon
        aria-hidden="true"
        className="size-5 animate-spin motion-reduce:animate-none"
      />
      Carregando
    </div>
  );
}
