import {
  BUTTON_BASE_STYLES,
  BUTTON_SIZE_STYLES,
  BUTTON_VARIANT_STYLES,
} from "@madela/ui/constants/button-styles";
import { cn } from "@madela/ui/lib/utils";
import type { ComponentProps } from "react";

export type ButtonVariant = keyof typeof BUTTON_VARIANT_STYLES;
export type ButtonSize = keyof typeof BUTTON_SIZE_STYLES;

interface ButtonStyleOptions {
  className?: string;
  size?: ButtonSize;
  variant?: ButtonVariant;
}

export function buttonStyles({
  className,
  size = "md",
  variant = "primary",
}: ButtonStyleOptions = {}) {
  return cn(
    BUTTON_BASE_STYLES,
    BUTTON_VARIANT_STYLES[variant],
    BUTTON_SIZE_STYLES[size],
    className
  );
}

export type ButtonProps = ComponentProps<"button"> &
  Omit<ButtonStyleOptions, "className">;

export function Button({
  className,
  size,
  type = "button",
  variant,
  ...props
}: ButtonProps) {
  return (
    <button
      className={buttonStyles({ className, size, variant })}
      type={type}
      {...props}
    />
  );
}

export type ButtonLinkProps = ComponentProps<"a"> &
  Omit<ButtonStyleOptions, "className">;

export function ButtonLink({
  className,
  size,
  variant,
  ...props
}: ButtonLinkProps) {
  return (
    <a className={buttonStyles({ className, size, variant })} {...props} />
  );
}
