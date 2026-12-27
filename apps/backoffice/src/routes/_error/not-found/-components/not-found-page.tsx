import { buttonStyles } from "@madela/ui/components/button/button";
import { Link } from "@tanstack/react-router";

export function NotFoundPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-semibold">Página não encontrada</h1>

      <Link className={buttonStyles()} to="/">
        Voltar ao início
      </Link>
    </main>
  );
}
