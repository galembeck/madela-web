import { UserRole } from "@madela/shared/enums/user-role";
import { z } from "zod";

export const sessionSchema = z.object({
  accessToken: z.string().min(1),
  expiresAtUtc: z.iso.datetime({ offset: true }),
  refreshToken: z.string().min(1),
  refreshTokenExpiresAtUtc: z.iso.datetime({ offset: true }),
});

export type Session = z.output<typeof sessionSchema>;

export const userSchema = z.object({
  email: z.string(),
  id: z.string(),
  name: z.string(),
  role: z.enum(UserRole),
});

export type User = z.output<typeof userSchema>;

export interface Credentials {
  email: string;
  password: string;
}

export interface PasswordReset {
  code: string;
  email: string;
  password: string;
}
