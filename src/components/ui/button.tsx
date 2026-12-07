import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ela-gold)] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--ela-gold)] text-[var(--ela-black)] hover:bg-[var(--ela-gold-hover)]",
        champagne:
          "bg-[var(--ela-gold)] text-[var(--ela-black)] hover:bg-[var(--ela-gold-hover)]",
        outline:
          "border border-white/70 bg-transparent text-white hover:bg-white hover:text-[var(--ela-black)]",
        outlineDark:
          "border border-[var(--ela-black)] bg-transparent text-[var(--ela-black)] hover:bg-[var(--ela-black)] hover:text-white",
        solidLight: "bg-white text-[var(--ela-black)] hover:bg-white/90",
        ghost: "hover:bg-[var(--ela-soft)] text-[var(--ela-black)]",
        dark: "bg-[var(--ela-black)] text-white hover:bg-black",
        link: "text-[var(--ela-gold)] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 py-2",
        sm: "h-9 px-4 text-xs rounded-md",
        lg: "h-14 px-8 text-base rounded-xl",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
