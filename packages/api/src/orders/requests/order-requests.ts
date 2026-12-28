import { apiRequest } from "@madela/api/client/api-request";
import {
  type OrderInput,
  orderSchema,
} from "@madela/api/orders/schemas/order-schemas";

export function createOrder(input: OrderInput) {
  return apiRequest("/orders", {
    body: input,
    method: "POST",
    schema: orderSchema,
  });
}

export function updateOrder({ id, input }: { id: string; input: OrderInput }) {
  return apiRequest(`/orders/${id}`, {
    body: input,
    method: "PUT",
    schema: orderSchema,
  });
}

export function shipOrder(id: string) {
  return apiRequest(`/orders/${id}/ship`, {
    method: "POST",
    schema: orderSchema,
  });
}

export function cancelOrder(id: string) {
  return apiRequest(`/orders/${id}/cancel`, {
    method: "POST",
    schema: orderSchema,
  });
}
