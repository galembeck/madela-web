import type { Order } from "@madela/api/orders/schemas/order-schemas";
import { SALES_CHANNEL_LABELS } from "@madela/shared/enums/sales-channel";
import type { FieldErrors } from "@madela/shared/utils/get-field-errors";
import { getLocalDate } from "@madela/shared/utils/get-local-date";
import { SelectField } from "@madela/ui/components/select-field/select-field";
import { TextField } from "@madela/ui/components/text-field/text-field";
import { SALES_CHANNEL_ORDER } from "@/routes/_app/orders/-constants/sales-channels";
import { STATES } from "@/routes/_app/orders/-constants/states";

export interface OrderDetailsSectionProps {
  errors: FieldErrors;
  order?: Order;
}

export function OrderDetailsSection({
  errors,
  order,
}: OrderDetailsSectionProps) {
  return (
    <section
      aria-label="Venda e envio"
      className="grid items-start gap-5 sm:grid-cols-2"
    >
      <SelectField
        defaultValue={order?.channel ?? ""}
        error={errors.channel}
        label="Canal"
        name="channel"
        options={SALES_CHANNEL_ORDER.map((value) => ({
          label: SALES_CHANNEL_LABELS[value],
          value,
        }))}
        placeholder="Escolha"
      />
      <TextField
        autoComplete="off"
        defaultValue={order?.code}
        error={errors.code}
        label="Código do pedido"
        name="code"
        placeholder="NS 2107"
      />
      <TextField
        defaultValue={order?.orderedOn ?? getLocalDate(new Date())}
        error={errors.orderedOn}
        label="Data da venda"
        name="orderedOn"
        type="date"
      />
      <TextField
        defaultValue={order?.shipBy}
        error={errors.shipBy}
        label="Enviar até"
        name="shipBy"
        type="date"
      />
      <TextField
        autoComplete="off"
        defaultValue={order?.recipient}
        error={errors.recipient}
        label="Destinatário"
        name="recipient"
      />
      <TextField
        defaultValue={order?.shippingService}
        error={errors.shippingService}
        label="Serviço de envio"
        name="shippingService"
        placeholder="Correios PAC"
      />
      <TextField
        autoComplete="off"
        defaultValue={order?.city}
        error={errors.city}
        label="Cidade"
        name="city"
      />
      <SelectField
        defaultValue={order?.state ?? ""}
        error={errors.state}
        label="Estado"
        name="state"
        options={STATES.map((value) => ({ label: value, value }))}
        placeholder="Escolha"
      />
    </section>
  );
}
