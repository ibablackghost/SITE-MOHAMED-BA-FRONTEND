import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-lg border border-[var(--ela-border)] bg-white px-3 py-2 text-base text-[var(--ela-black)] placeholder:text-[var(--ela-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ela-gold)] disabled:cursor-not-allowed disabled:opacity-50 sm:h-11 sm:text-sm",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
