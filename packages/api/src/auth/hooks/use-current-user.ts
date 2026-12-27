import { currentUserQuery } from "@madela/api/auth/queries/current-user-query";
import { useQuery } from "@tanstack/react-query";

export function useCurrentUser() {
  return useQuery(currentUserQuery);
}
