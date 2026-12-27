export type Step = "code" | "done" | "password" | "request";

export const STEP_HEADINGS: Record<
  Step,
  { description: string; title: string }
> = {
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
