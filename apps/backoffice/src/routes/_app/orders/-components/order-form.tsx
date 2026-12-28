import { ApiError } from "@madela/api/client/api-error";
import type {
  Order,
  OrderInput,
} from "@madela/api/orders/schemas/order-schemas";
import type { Product } from "@madela/api/products/schemas/product-schemas";
import { HTTP_STATUS } from "@madela/shared/constants/http-status";
import { useSchemaForm } from "@madela/shared/hooks/use-schema-form";
import { buttonStyles } from "@madela/ui/components/button/button";
import { FormAlert } from "@madela/ui/components/form-alert/form-alert";
import { SubmitButton } from "@madela/ui/components/submit-button/submit-button";
import { Link, useNavigate } from "@tanstack/react-router";
import { type FormEvent, useCallback, useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/page-header";
import { BackToOrders } from "@/routes/_app/orders/-components/back-to-orders";
import { OrderDetailsSection } from "@/routes/_app/orders/-components/order-details-section";
import { OrderItemsSection } from "@/routes/_app/orders/-components/order-items-section";
import { orderFormSchema } from "@/routes/_app/orders/-schemas/order-form-schema";

const hasStatus = (error: unknown, status: number) =>
  error instanceof ApiError && error.status === status;

export interface OrderFormProps {
  onSave: (input: OrderInput) => Promise<Order>;
  order?: Order;
  products: Product[];
  title: string;
}

export function OrderForm({ onSave, order, products, title }: OrderFormProps) {
  const { clearFieldError, errors, setFieldError, validate } =
    useSchemaForm(orderFormSchema);
  const [message, setMessage] = useState<string>();
  const [isPending, setIsPending] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const form = event.currentTarget;
      const values = validate(form);
      setMessage(undefined);

      if (!values || isPending) {
        return;
      }

      setIsPending(true);

      try {
        const { code, id } = await onSave(values);
        toast.success(`Pedido ${code} salvo`);
        await navigate({
          params: { orderId: id },
          search: true,
          to: "/orders/$orderId",
        });
      } catch (error) {
        if (hasStatus(error, HTTP_STATUS.CONFLICT)) {
          setFieldError(
            form,
            "code",
            "Este canal já tem um pedido com este código."
          );
        } else if (hasStatus(error, HTTP_STATUS.UNPROCESSABLE_CONTENT)) {
          setMessage("Este pedido já foi enviado ou cancelado.");
        } else {
          setMessage(
            "Não foi possível salvar o pedido. Tente de novo em instantes."
          );
        }
      } finally {
        setIsPending(false);
      }
    },
    [isPending, navigate, onSave, setFieldError, validate]
  );

  const cancelStyles = buttonStyles({ variant: "outline" });

  return (
    <form
      className="flex flex-col gap-9"
      noValidate
      onInput={clearFieldError}
      onSubmit={handleSubmit}
    >
      <div className="flex flex-col gap-5">
        <BackToOrders />
        <PageHeader
          actions={
            <div className="flex flex-col-reverse gap-3 sm:flex-row">
              {order ? (
                <Link
                  className={cancelStyles}
                  params={{ orderId: order.id }}
                  search={true}
                  to="/orders/$orderId"
                >
                  Cancelar
                </Link>
              ) : (
                <Link className={cancelStyles} search={true} to="/orders">
                  Cancelar
                </Link>
              )}
              <SubmitButton isPending={isPending} pendingLabel="Salvando...">
                Salvar pedido
              </SubmitButton>
            </div>
          }
          title={title}
        />
      </div>

      {message ? <FormAlert>{message}</FormAlert> : null}

      <div className="grid items-start gap-9 xl:grid-cols-2 xl:gap-11">
        <OrderDetailsSection errors={errors} order={order} />
        <OrderItemsSection
          errors={errors}
          items={order?.items}
          products={products}
        />
      </div>
    </form>
  );
}
