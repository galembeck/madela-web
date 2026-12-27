import { useConnectionMonitor } from "@madela/api/connection/hooks/use-connection-monitor";
import { useEffect } from "react";
import { toast } from "sonner";

export function ConnectionToast() {
  const isOffline = useConnectionMonitor();

  useEffect(() => {
    if (!isOffline) {
      return;
    }

    const id = toast.error("Estamos com um problema", {
      closeButton: true,
      description:
        "Não conseguimos conectar ao servidor. Tente de novo em alguns minutos.",
      duration: Number.POSITIVE_INFINITY,
      id: "connection",
    });

    return () => {
      toast.dismiss(id);
    };
  }, [isOffline]);

  return null;
}
