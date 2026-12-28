import { BackLink } from "@/components/back-link";

export function BackToOrders() {
  return (
    <BackLink search={true} to="/orders">
      Voltar aos pedidos
    </BackLink>
  );
}
