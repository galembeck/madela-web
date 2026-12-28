import { SalesChannel } from "@madela/shared/enums/sales-channel";
import { z } from "zod";
import {
  CITY_MAX_LENGTH,
  CODE_MAX_LENGTH,
  QUANTITY_MAX,
  RECIPIENT_MAX_LENGTH,
  SHIPPING_SERVICE_MAX_LENGTH,
} from "@/routes/_app/orders/-constants/field-limits";
import { STATES } from "@/routes/_app/orders/-constants/states";
import { wholeNumberSchema } from "@/schemas/whole-number-schema";

const textSchema = (required: string, maxLength: number) =>
  z
    .string()
    .trim()
    .min(1, required)
    .max(maxLength, `Use até ${maxLength} caracteres.`);

const itemsSchema = z
  .record(
    z.string(),
    z.object({
      productId: z.string().min(1, "Escolha o produto."),
      quantity: wholeNumberSchema({
        max: QUANTITY_MAX,
        min: 1,
        required: "Digite a quantidade.",
      }),
    })
  )
  .superRefine((items, context) => {
    const chosen = new Set<string>();

    for (const [row, { productId }] of Object.entries(items)) {
      if (chosen.has(productId)) {
        context.addIssue({
          code: "custom",
          message: "Este produto já está no pedido.",
          path: [row, "productId"],
        });
      }

      chosen.add(productId);
    }
  })
  .transform((items) => Object.values(items));

export const orderFormSchema = z
  .object({
    channel: z.enum(SalesChannel, "Escolha o canal."),
    city: textSchema("Digite a cidade.", CITY_MAX_LENGTH),
    code: textSchema("Digite o código do pedido.", CODE_MAX_LENGTH),
    items: itemsSchema,
    orderedOn: z.iso.date("Escolha a data da venda."),
    recipient: textSchema("Digite quem recebe.", RECIPIENT_MAX_LENGTH),
    shipBy: z.iso.date("Escolha até quando enviar."),
    shippingService: textSchema(
      "Digite o serviço de envio.",
      SHIPPING_SERVICE_MAX_LENGTH
    ),
    state: z.enum(STATES, "Escolha o estado."),
  })
  .refine(({ orderedOn, shipBy }) => shipBy >= orderedOn, {
    message: "O envio não pode ser antes da venda.",
    path: ["shipBy"],
  });
