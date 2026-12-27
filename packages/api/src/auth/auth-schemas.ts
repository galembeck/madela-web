import { z } from "zod";

export const sessionSchema = z.object({
  accessToken: z.string().min(1),
  expiresAtUtc: z.iso.datetime({ offset: true }),
  refreshToken: z.string().min(1),
  refreshTokenExpiresAtUtc: z.iso.datetime({ offset: true }),
});

export type Session = z.output<typeof sessionSchema>;

export interface Credentials {
  email: string;
  password: string;
}

export interface PasswordReset {
  code: string;
  email: string;
  password: string;
}
