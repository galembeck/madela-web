export function hasPermission(granted: readonly string[], required: string) {
  return required.endsWith("*")
    ? granted.some((permission) => permission.startsWith(required.slice(0, -1)))
    : granted.includes(required);
}
