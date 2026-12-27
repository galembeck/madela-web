import { verifyPasswordCode } from "@madela/api/auth/requests/auth-requests";
import { useMutation } from "@tanstack/react-query";

export function useVerifyPasswordCode() {
  return useMutation({
    mutationFn: verifyPasswordCode,
    mutationKey: ["auth", "verify-password-code"],
  });
}
