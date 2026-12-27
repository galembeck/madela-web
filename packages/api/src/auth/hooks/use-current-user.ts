import { userSchema } from "@madela/api/auth/schemas/auth-schemas";
import { apiRequest } from "@madela/api/client/api-request";
import { useQuery } from "@tanstack/react-query";

export function useCurrentUser() {
  return useQuery({
    queryFn: ({ signal }) =>
      apiRequest("/auth/me", { schema: userSchema, signal }),
    queryKey: ["auth", "current-user"],
  });
}
