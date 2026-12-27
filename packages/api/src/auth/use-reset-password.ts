import { resetPassword } from "@madela/api/auth/auth-requests";
import { useMutation } from "@tanstack/react-query";

export function useResetPassword() {
  return useMutation({
    mutationFn: resetPassword,
    mutationKey: ["auth", "reset-password"],
  });
}
