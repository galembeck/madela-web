import { WHITESPACE_PATTERN } from "@madela/shared/constants/patterns";

export function getInitials(name: string): string {
  const [first, second] = name.trim().split(WHITESPACE_PATTERN);
  return `${first?.[0] ?? ""}${second?.[0] ?? ""}`.toUpperCase();
}
