export const BUTTON_BASE_STYLES =
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md font-semibold font-sans transition-colors focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50";

export const BUTTON_VARIANT_STYLES = {
  ghost: "text-foreground hover:bg-muted",
  inverse: "bg-white text-ink hover:bg-white/90",
  inverseOutline: "border border-white/40 text-white hover:bg-white/10",
  outline: "border border-input text-foreground hover:bg-muted",
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
} as const;

export const BUTTON_SIZE_STYLES = {
  icon: "size-9.5",
  lg: "px-7.5 py-4.25 text-base/5 lg:py-4.5",
  md: "h-11.5 px-5.5 text-sm",
  sm: "px-3.5 py-2.25 text-[13px]/4",
} as const;
