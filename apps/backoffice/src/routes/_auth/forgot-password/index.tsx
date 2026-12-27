import { FormAlert } from "@madela/ui/components/form-alert/form-alert";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { CodeForm } from "@/routes/_auth/forgot-password/-components/code-form";
import { NewPasswordForm } from "@/routes/_auth/forgot-password/-components/new-password-form";
import { RequestCodeForm } from "@/routes/_auth/forgot-password/-components/request-code-form";

export const Route = createFileRoute("/_auth/forgot-password/")({
  component: ForgotPasswordPage,
});

type Step = "code" | "done" | "password" | "request";

const headings: Record<Step, { description: string; title: string }> = {
  code: {
    description:
      "Se houver uma conta com este e-mail, o código chega em instantes.",
    title: "Digite o código",
  },
  done: { description: "Entre com a senha nova.", title: "Senha trocada" },
  password: {
    description: "Você vai usar esta senha para entrar no backoffice.",
    title: "Criar senha nova",
  },
  request: {
    description: "Enviamos um código para você criar uma senha nova.",
    title: "Recuperar senha",
  },
};

function ForgotPasswordPage() {
  const [step, setStep] = useState<Step>("request");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [isCodeRejected, setIsCodeRejected] = useState(false);
  const { description, title } = headings[step];

  const handleSent = useCallback((sentTo: string) => {
    setEmail(sentTo);
    setIsCodeRejected(false);
    setStep("code");
  }, []);

  const handleContinue = useCallback((typedCode: string) => {
    setCode(typedCode);
    setStep("password");
  }, []);

  const handleCodeRejected = useCallback(() => {
    setCode("");
    setIsCodeRejected(true);
    setStep("code");
  }, []);

  const handleSaved = useCallback(() => {
    setCode("");
    setStep("done");
  }, []);

  const handleRequestAnother = useCallback(() => setStep("request"), []);

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2.5">
        <h1 className="text-[40px]/12.25 font-semibold tracking-[-1px]">
          {title}
        </h1>

        <p className="text-muted-foreground text-[15px]/5.5 font-medium">
          {description}
        </p>
      </header>

      {step === "request" ? (
        <RequestCodeForm defaultEmail={email} onSent={handleSent} />
      ) : null}

      {step === "code" ? (
        <CodeForm
          email={email}
          isCodeRejected={isCodeRejected}
          onContinue={handleContinue}
          onRequestAnother={handleRequestAnother}
        />
      ) : null}

      {step === "password" ? (
        <NewPasswordForm
          code={code}
          email={email}
          onCodeRejected={handleCodeRejected}
          onSaved={handleSaved}
        />
      ) : null}

      {step === "done" ? (
        <FormAlert tone="success">Sua senha foi trocada.</FormAlert>
      ) : null}

      <Link
        className="text-primary self-start text-sm/5 font-semibold hover:underline"
        to="/sign-in"
      >
        {step === "done" ? "Entrar" : "Voltar para entrar"}
      </Link>
    </div>
  );
}
