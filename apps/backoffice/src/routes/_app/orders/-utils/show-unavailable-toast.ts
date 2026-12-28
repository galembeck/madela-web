import { toast } from "sonner";

export function showUnavailableToast() {
  toast.info("Ainda não disponível", {
    description:
      "Esta ação depende da conexão com os canais de venda, que ainda não está pronta.",
    id: "orders-unavailable",
  });
}
