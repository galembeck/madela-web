import { formatShortDate } from "@madela/shared/utils/format";
import { DetailList } from "@/routes/_app/orders/-components/detail-list";
import type { OrderShipping } from "@/routes/_app/orders/-types/order";

export interface ShippingDetailsProps {
  shipping: OrderShipping;
}

export function ShippingDetails({ shipping }: ShippingDetailsProps) {
  const { city, recipient, sendBy, service } = shipping;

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
          { label: "Enviar até", value: formatShortDate(sendBy) },
          { label: "Serviço", value: service },
          { label: "Destinatário", value: recipient },
          { label: "Cidade", value: city },
        ]}
      />
    </section>
  );
}
