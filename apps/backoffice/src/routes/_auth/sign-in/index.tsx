import { createFileRoute } from "@tanstack/react-router";
import { SignInForm } from "@/routes/_auth/sign-in/-components/sign-in-form";
import { signInSearchSchema } from "@/routes/_auth/sign-in/-schemas/sign-in-search-schema";

export const Route = createFileRoute("/_auth/sign-in/")({
  component: SignInPage,
  validateSearch: signInSearchSchema,
});

function SignInPage() {
  const { redirect } = Route.useSearch();

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2.5">
        <h1 className="text-[40px]/12.25 font-semibold tracking-[-1px]">
          Entrar
        </h1>

        <p className="text-muted-foreground text-[15px]/4.5 font-medium">
          Custos, despesas e madeira da Mádela.
        </p>
      </header>

      <SignInForm redirectTo={redirect} />
    </div>
  );
}
