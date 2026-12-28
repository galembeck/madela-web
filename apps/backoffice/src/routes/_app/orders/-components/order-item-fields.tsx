import type { FieldErrors } from "@madela/shared/utils/get-field-errors";
import { Button } from "@madela/ui/components/button/button";
import {
  SelectField,
  type SelectFieldOption,
} from "@madela/ui/components/select-field/select-field";
import { TextField } from "@madela/ui/components/text-field/text-field";
import { Trash2Icon } from "lucide-react";
import { useCallback } from "react";
import { QUANTITY_MAX } from "@/routes/_app/orders/-constants/field-limits";

export interface OrderItemFieldsProps {
  canRemove: boolean;
  errors: FieldErrors;
  onRemove: (row: number) => void;
  options: SelectFieldOption[];
  productId: string;
  quantity: number;
  row: number;
}

export function OrderItemFields({
  canRemove,
  errors,
  onRemove,
  options,
  productId,
  quantity,
  row,
}: OrderItemFieldsProps) {
  const handleRemove = useCallback(() => onRemove(row), [onRemove, row]);

  return (
    <li className="flex items-start gap-4">
      <SelectField
        className="min-w-0 grow"
        defaultValue={productId}
        error={errors[`items.${row}.productId`]}
        label="Produto"
        name={`items.${row}.productId`}
        options={options}
        placeholder="Escolha"
      />

      <TextField
        className="w-24 shrink-0"
        defaultValue={quantity}
        error={errors[`items.${row}.quantity`]}
        inputMode="numeric"
        label="Peças"
        max={QUANTITY_MAX}
        min={1}
        name={`items.${row}.quantity`}
        type="number"
      />

      {canRemove ? (
        <Button
          aria-label="Remover produto"
          className="text-destructive mt-7"
          onClick={handleRemove}
          size="icon"
          title="Remover produto"
          variant="ghost"
        >
          <Trash2Icon aria-hidden="true" className="size-4.5" />
        </Button>
      ) : null}
    </li>
  );
}
