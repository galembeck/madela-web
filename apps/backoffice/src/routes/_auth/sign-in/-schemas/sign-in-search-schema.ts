import { z } from "zod";

const INTERNAL_PATH = /^\/(?![/\\])/u;

export const signInSearchSchema = z.object({
  redirect: z.string().regex(INTERNAL_PATH).optional().catch(undefined),
});
