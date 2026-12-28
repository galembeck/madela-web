import { z } from "zod";

export const productsSearchSchema = z.object({
  level: z.enum(["low", "ok"]).optional().catch(undefined),
  page: z.coerce.number().int().min(1).optional().catch(undefined),
  search: z.coerce.string().optional().catch(undefined),
});
