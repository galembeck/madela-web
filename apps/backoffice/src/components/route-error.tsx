import { Button, buttonStyles } from "@madela/ui/components/button/button";
import {
  type ErrorComponentProps,
  Link,
  useRouter,
} from "@tanstack/react-router";
import { useCallback } from "react";
import { PageHeader } from "@/components/page-header";
import { ForbiddenError } from "@/lib/forbidden-error";

export function RouteError({ error }: ErrorComponentProps) {
  const router = useRouter();
  const handleRetry = useCallback(() => router.invalidate(), [router]);

  if (error instanceof ForbiddenError) {
    return (
      <div className="flex flex-col items-start gap-6">
        <PageHeader
          description="Se você precisa desta tela, fale com quem administra o sistema."
          title="Você não tem acesso a esta tela"
        />

        <Link className={buttonStyles()} to="/">
          Voltar ao início
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-6">
      <PageHeader
        description="Tente de novo em alguns minutos."
        title="Não foi possível abrir esta tela"
      />

      <Button onClick={handleRetry}>Tentar de novo</Button>
    </div>
  );
}
