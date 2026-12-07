import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--ela-ivory)] px-4 text-center">
      <p className="text-5xl text-[var(--ela-black)]">ELA</p>
      <h1 className="mt-6 text-3xl">Page introuvable</h1>
      <p className="mt-3 max-w-md text-[var(--ela-muted)]">
        Cette adresse n&apos;existe pas ou n&apos;est plus disponible.
      </p>
      <Button asChild variant="champagne" className="mt-8">
        <Link href="/">Retour à l&apos;accueil</Link>
      </Button>
    </div>
  );
}
