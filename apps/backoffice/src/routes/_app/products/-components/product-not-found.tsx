import { BackLink } from "@/components/back-link";
import { PageHeader } from "@/components/page-header";

export function ProductNotFound() {
  return (
    <div className="flex flex-col gap-5">
      <BackLink search={true} to="/products">
        Voltar aos produtos
      </BackLink>
      <PageHeader
        description="Confira o endereço ou procure o produto na lista."
        title="Produto não encontrado"
      />
    </div>
  );
}
