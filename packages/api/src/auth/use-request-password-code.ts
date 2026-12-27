import { requestPasswordCode } from "@madela/api/auth/auth-requests";
import { useMutation } from "@tanstack/react-query";

export function useRequestPasswordCode() {
  return useMutation({
    mutationFn: requestPasswordCode,
    mutationKey: ["auth", "request-password-code"],
  });
}
