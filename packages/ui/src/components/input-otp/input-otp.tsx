import { cn } from "@madela/ui/lib/utils";
import { OTPInput, OTPInputContext } from "input-otp";
import { MinusIcon } from "lucide-react";
import { type ComponentProps, useContext } from "react";

export type InputOTPProps = ComponentProps<typeof OTPInput> & {
  containerClassName?: string;
};

export function InputOTP({
  className,
  containerClassName,
  ...props
}: InputOTPProps) {
  return (
    <OTPInput
      className={cn("disabled:cursor-not-allowed", className)}
      containerClassName={cn(
        "flex items-center gap-2.5 has-disabled:opacity-50",
        containerClassName
      )}
      data-slot="input-otp"
      {...props}
    />
  );
}

export function InputOTPGroup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex grow items-center gap-2.5", className)}
      data-slot="input-otp-group"
      {...props}
    />
  );
}

export type InputOTPSlotProps = ComponentProps<"div"> & {
  index: number;
};

export function InputOTPSlot({
  className,
  index,
  ...props
}: InputOTPSlotProps) {
  const { slots } = useContext(OTPInputContext);
  const slot = slots[index];

  return (
    <div
      className={cn(
        "border-input bg-card text-foreground aria-invalid:border-destructive data-[active=true]:border-ring data-[active=true]:inset-ring-ring data-[active=true]:aria-invalid:border-destructive data-[active=true]:aria-invalid:inset-ring-destructive relative flex h-16 min-w-0 flex-1 items-center justify-center rounded-md border text-2xl font-semibold transition-[border-color,box-shadow] data-[active=true]:inset-ring-1",
        className
      )}
      data-active={slot?.isActive}
      data-slot="input-otp-slot"
      {...props}
    >
      {slot?.char}

      {slot?.hasFakeCaret ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="animate-caret-blink bg-foreground h-6 w-px duration-1000 motion-reduce:animate-none" />
        </div>
      ) : null}
    </div>
  );
}

export function InputOTPSeparator(props: ComponentProps<"div">) {
  return (
    <div aria-hidden="true" data-slot="input-otp-separator" {...props}>
      <MinusIcon />
    </div>
  );
}
