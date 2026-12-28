import { isFormField } from "@madela/shared/utils/is-form-field";

type FormValues = Record<string, unknown>;

/** Reads the fields by name. Dots nest them: `items.0.quantity` goes into `items`. */
export function readFormValues(form: HTMLFormElement): FormValues {
  const values: FormValues = {};

  for (const element of form.elements) {
    if (!(isFormField(element) && element.name)) {
      continue;
    }

    const path = element.name.split(".");
    const field = path.pop() ?? "";
    let group = values;

    for (const key of path) {
      group[key] ??= {};
      group = group[key] as FormValues;
    }

    group[field] =
      element instanceof HTMLInputElement && element.type === "checkbox"
        ? element.checked
        : element.value;
  }

  return values;
}
