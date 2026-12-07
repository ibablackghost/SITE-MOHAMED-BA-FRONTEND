import Link from "next/link";
import { Button } from "@/components/ui/button";

type Props = { searchParams: Promise<{ id?: string }> };

export const metadata = {
  title: "Demande envoyée | ELA Conciergerie",
  description: "Votre demande a bien été enregistrée.",
};

export default async function DemandeMerciPage({ searchParams }: Props) {
  const { id } = await searchParams;

  return (
    <section className="container-ela flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ela-gold)]">
        Demande envoyée
      </p>
      <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
        Merci — nous revenons vers vous
      </h1>
      <p className="mt-4 max-w-lg text-[var(--ela-muted)]">
        Votre demande{id ? ` n°${id}` : ""} a bien été enregistrée. Un conseiller
        ELA vous contacte sous 24–48h.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/">Retour à l&apos;accueil</Link>
        </Button>
        <Button asChild variant="outlineDark">
          <Link href="/projets">Voir nos projets</Link>
        </Button>
      </div>
    </section>
  );
}
