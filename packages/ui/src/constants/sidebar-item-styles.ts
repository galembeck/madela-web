export const SIDEBAR_ITEM_BASE_STYLES =
  "flex min-h-11 w-full cursor-pointer items-center gap-2.75 rounded-md text-left text-[13px]/4.5 font-medium transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring lg:min-h-10";

export const SIDEBAR_ITEM_VARIANT_STYLES = {
  account:
    "hover:bg-border/60 aria-[current=page]:bg-background aria-[current=page]:inset-ring-2 aria-[current=page]:inset-ring-primary",
  link: "px-3 hover:bg-border/60 [&_svg]:text-muted-foreground aria-[current=page]:bg-primary aria-[current=page]:font-semibold aria-[current=page]:text-primary-foreground aria-[current=page]:focus-visible:outline-foreground aria-[current=page]:[&_svg]:text-current",
} as const;
