import { ApiError } from "@madela/api/client/api-error";
import type {
  Product,
  ProductInput,
} from "@madela/api/products/schemas/product-schemas";
import { HTTP_STATUS } from "@madela/shared/constants/http-status";
import {
  WOOD_SPECIES_LABELS,
  WoodSpecies,
} from "@madela/shared/enums/wood-species";
import { useSchemaForm } from "@madela/shared/hooks/use-schema-form";
import { buttonStyles } from "@madela/ui/components/button/button";
import { FormAlert } from "@madela/ui/components/form-alert/form-alert";
import { SelectField } from "@madela/ui/components/select-field/select-field";
import { SubmitButton } from "@madela/ui/components/submit-button/submit-button";
import { TextField } from "@madela/ui/components/text-field/text-field";
import { Link, useNavigate } from "@tanstack/react-router";
import { type FormEvent, useCallback, useState } from "react";
import { toast } from "sonner";
import { BackLink } from "@/components/back-link";
import { PageHeader } from "@/components/page-header";
import { productFormSchema } from "@/routes/_app/products/-schemas/product-form-schema";

const hasStatus = (error: unknown, status: number) =>
  error instanceof ApiError && error.status === status;

export interface ProductFormProps {
  onSave: (input: ProductInput) => Promise<Product>;
  product?: Product;
  title: string;
}

export function ProductForm({ onSave, product, title }: ProductFormProps) {
  const { clearFieldError, errors, setFieldError, validate } =
    useSchemaForm(productFormSchema);
  const [message, setMessage] = useState<string>();
  const [isPending, setIsPending] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const form = event.currentTarget;
      const values = validate(form);
      setMessage(undefined);

      if (!values || isPending) {
        return;
      }

      setIsPending(true);

      try {
        const { name } = await onSave(values);
        toast.success(`${name} salvo`);
        await navigate({ search: true, to: "/products" });
      } catch (error) {
        if (hasStatus(error, HTTP_STATUS.UNPROCESSABLE_CONTENT)) {
          setFieldError(form, "name", "Já existe um produto com este nome.");
        } else if (hasStatus(error, HTTP_STATUS.CONFLICT)) {
          setMessage(
            "Este produto mudou enquanto você editava. Volte aos produtos e abra de novo."
          );
        } else {
          setMessage(
            "Não foi possível salvar o produto. Tente de novo em instantes."
          );
        }
      } finally {
        setIsPending(false);
      }
    },
    [isPending, navigate, onSave, setFieldError, validate]
  );

  return (
    <form
      className="flex flex-col gap-9"
      noValidate
      onInput={clearFieldError}
      onSubmit={handleSubmit}
    >
      <div className="flex flex-col gap-5">
        <BackLink search={true} to="/products">
          Voltar aos produtos
        </BackLink>
        <PageHeader
          actions={
            <div className="flex flex-col-reverse gap-3 sm:flex-row">
              <Link
                className={buttonStyles({ variant: "outline" })}
                search={true}
                to="/products"
              >
                Cancelar
              </Link>
              <SubmitButton isPending={isPending} pendingLabel="Salvando...">
                Salvar produto
              </SubmitButton>
            </div>
          }
          title={title}
        />
      </div>

      {message ? <FormAlert>{message}</FormAlert> : null}

      <div className="grid max-w-3xl items-start gap-5 sm:grid-cols-2">
        <TextField
          autoComplete="off"
          className="sm:col-span-2"
          defaultValue={product?.name}
          error={errors.name}
          label="Nome"
          name="name"
          placeholder="Ozzy Duplo M"
        />
        <TextField
          defaultValue={product?.stock}
          error={errors.stock}
          inputMode="numeric"
          label="Prontas no estoque"
          min={0}
          name="stock"
          type="number"
        />
        <TextField
          defaultValue={product?.minimumStock}
          error={errors.minimumStock}
          inputMode="numeric"
          label="Mínimo no estoque"
          min={0}
          name="minimumStock"
          type="number"
        />
        <SelectField
          defaultValue={product?.woodSpecies ?? ""}
          error={errors.woodSpecies}
          label="Madeira"
          name="woodSpecies"
          options={Object.values(WoodSpecies).map((value) => ({
            label: WOOD_SPECIES_LABELS[value],
            value,
          }))}
          placeholder="Sem madeira"
        />
        <TextField
          defaultValue={product?.woodArea ?? undefined}
          error={errors.woodArea}
          inputMode="decimal"
          label="Madeira por peça, em m²"
          min={0}
          name="woodArea"
          step="any"
          type="number"
        />
        <TextField
          autoComplete="off"
          className="sm:col-span-2"
          defaultValue={product?.photoUrl ?? undefined}
          error={errors.photoUrl}
          hint="Opcional. Copie o endereço da foto na loja."
          label="Endereço da foto"
          name="photoUrl"
          placeholder="https://"
          type="url"
        />
      </div>
    </form>
  );
}
