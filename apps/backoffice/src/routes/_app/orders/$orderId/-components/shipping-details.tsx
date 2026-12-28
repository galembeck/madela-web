import type { Order } from "@madela/api/orders/schemas/order-schemas";
import { formatShortDate } from "@madela/shared/utils/format";
import { DetailList } from "@/components/detail-list";

export interface ShippingDetailsProps {
  order: Order;
}

export function ShippingDetails({ order }: ShippingDetailsProps) {
  const { city, recipient, shipBy, shippingService, state } = order;

  return (
    <section
      aria-labelledby="shipping-details"
      className="bg-card flex flex-col gap-6 rounded-md border p-5 md:p-6"
    >
      <h2 className="text-xl/6 font-semibold" id="shipping-details">
        Envio
      </h2>

      <DetailList
        details={[
          { label: "Enviar até", value: formatShortDate(shipBy) },
          { label: "Serviço", value: shippingService },
          { label: "Destinatário", value: recipient },
          { label: "Cidade", value: `${city}, ${state}` },
        ]}
      />
    </section>
  );
}
