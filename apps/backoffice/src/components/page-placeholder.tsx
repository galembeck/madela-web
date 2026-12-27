export interface PagePlaceholderProps {
  title: string;
}

export function PagePlaceholder({ title }: PagePlaceholderProps) {
  return (
    <div className="flex flex-col gap-2.5">
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>

      <p className="text-muted-foreground text-[15px]">
        Esta tela ainda não foi construída.
      </p>
    </div>
  );
}
