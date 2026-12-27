import { z } from "zod";
import { INTERNAL_PATH_PATTERN } from "@/routes/_auth/-constants/patterns";

export const signInSearchSchema = z.object({
  redirect: z.string().regex(INTERNAL_PATH_PATTERN).optional().catch(undefined),
});
