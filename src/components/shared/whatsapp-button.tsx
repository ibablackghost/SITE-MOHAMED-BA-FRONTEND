import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  message?: string;
  className?: string;
  label?: string;
};

export function WhatsAppButton({
  message = "Bonjour ELA Conciergerie, je souhaite être accompagné.",
  className,
  label = "WhatsApp",
}: Props) {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || "221000000000";
  const href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 text-sm font-medium text-[var(--ela-black)] hover:text-[var(--ela-gold)] transition-colors",
        className
      )}
    >
      <MessageCircle className="h-4 w-4" />
      {label}
    </a>
  );
}
