import { Link } from "@tanstack/react-router";
import { ArrowLeftIcon } from "lucide-react";

export function BackToOrders() {
  return (
    <Link
      className="text-primary focus-visible:outline-ring flex items-center gap-2 self-start rounded-md text-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
      search={true}
      to="/orders"
    >
      <ArrowLeftIcon aria-hidden="true" className="size-4" />
      Voltar aos pedidos
    </Link>
  );
}
