import Link from "next/link";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { Button } from "@/components/ui/button";

export function ConciergeSection() {
  return (
    <section className="bg-[var(--ela-black)] py-16 text-white sm:py-20">
      <div className="container-ela grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold sm:text-3xl">
            Une conciergerie à vos côtés
          </h2>
          <p className="mt-4 max-w-xl text-white/75 leading-relaxed">
            De l&apos;aéroport à la villa, en passant par votre événement privé :
            un interlocuteur unique pour tout organiser, rapidement et avec goût.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild>
              <Link href="/devis">Demander un devis</Link>
            </Button>
            <WhatsAppButton className="text-[var(--ela-gold)] hover:text-white" />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            "Coordination multi-services",
            "Adresses locales premium",
            "Assistance pendant le séjour",
            "Standards internationaux",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/15 bg-white/5 px-5 py-6 text-sm"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
