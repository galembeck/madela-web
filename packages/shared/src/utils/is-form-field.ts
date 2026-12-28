export function isFormField(
  element: unknown
): element is HTMLInputElement | HTMLSelectElement {
  return (
    element instanceof HTMLInputElement || element instanceof HTMLSelectElement
  );
}
