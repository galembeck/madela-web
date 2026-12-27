import { userSchema } from "@madela/api/auth/schemas/auth-schemas";
import { apiRequest } from "@madela/api/client/api-request";
import { queryOptions } from "@tanstack/react-query";

export const currentUserQuery = queryOptions({
  queryFn: ({ signal }) =>
    apiRequest("/auth/me", { schema: userSchema, signal }),
  queryKey: ["auth", "current-user"],
});
