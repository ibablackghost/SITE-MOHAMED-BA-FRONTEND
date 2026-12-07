import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function DemoDataBadge({ className }: { className?: string }) {
  return (
    <Badge variant="demo" className={cn("normal-case tracking-normal font-medium", className)} title="Données de démonstration">
      Démo
    </Badge>
  );
}
