import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em]",
  {
    variants: {
      variant: {
        default: "bg-[var(--ela-black)] text-white",
        gold: "bg-[var(--ela-gold)] text-[var(--ela-black)]",
        soft: "bg-white/95 text-[var(--ela-black)] shadow-sm backdrop-blur-sm",
        outline: "border border-[var(--ela-border)] text-[var(--ela-muted)]",
        demo: "bg-black/55 text-white/95 backdrop-blur-sm",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export function Badge({
  className,
  variant,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof badgeVariants>) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
