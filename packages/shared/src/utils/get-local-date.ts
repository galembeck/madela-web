/** The day of a moment in the person's time zone, as `2026-12-28`. */
export function getLocalDate(moment: Date | string) {
  const date = new Date(moment);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${date.getFullYear()}-${month}-${day}`;
}
