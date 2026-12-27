import { z } from "zod";
import { emailSchema } from "@/routes/_auth/-schemas/email-schema";

export const requestCodeSchema = z.object({ email: emailSchema });
