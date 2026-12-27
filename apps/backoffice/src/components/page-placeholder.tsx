import { PageHeader, type PageHeaderProps } from "@/components/page-header";

export type PagePlaceholderProps = Omit<PageHeaderProps, "description">;

export function PagePlaceholder(props: PagePlaceholderProps) {
  return (
    <PageHeader description="Esta tela ainda não foi construída." {...props} />
  );
}
