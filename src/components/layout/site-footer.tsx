import Link from "next/link";
import { Globe, Share2 } from "lucide-react";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";

export function SiteFooter() {
  return (
    <footer className="bg-[var(--ela-black)] text-white">
      <div className="container-ela grid gap-10 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--ela-gold)] text-sm font-bold text-[var(--ela-black)]">
              E
            </span>
            <span className="text-xl font-semibold">ELA</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/65">
            Conciergerie premium au Sénégal : voitures, villas, événements et
            transferts privés.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold">Services</p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <Link href="/voitures" className="hover:text-[var(--ela-gold)]">
                Voitures
              </Link>
            </li>
            <li>
              <Link href="/villas" className="hover:text-[var(--ela-gold)]">
                Villas
              </Link>
            </li>
            <li>
              <Link href="/evenements" className="hover:text-[var(--ela-gold)]">
                Événements
              </Link>
            </li>
            <li>
              <Link href="/transferts" className="hover:text-[var(--ela-gold)]">
                Transferts
              </Link>
            </li>
            <li>
              <Link href="/actualites" className="hover:text-[var(--ela-gold)]">
                Actualités
              </Link>
            </li>
            <li>
              <Link href="/projets" className="hover:text-[var(--ela-gold)]">
                Projets réalisés
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold">Compte</p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <Link href="/mon-compte" className="hover:text-[var(--ela-gold)]">
                Mon compte
              </Link>
            </li>
            <li>
              <Link href="/mes-reservations" className="hover:text-[var(--ela-gold)]">
                Mes demandes
              </Link>
            </li>
            <li>
              <Link href="/devis" className="hover:text-[var(--ela-gold)]">
                Demande de devis
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold">Contact</p>
          <div className="mt-4 space-y-3 text-sm text-white/70">
            <p>Dakar, Sénégal</p>
            <p>+221 XX XXX XX XX</p>
            <WhatsAppButton
              className="text-[var(--ela-gold)] hover:text-white"
              label="WhatsApp"
            />
            <div className="flex gap-3 pt-1">
              <a href="#" aria-label="Site" className="hover:text-[var(--ela-gold)]">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Réseaux" className="hover:text-[var(--ela-gold)]">
                <Share2 className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-ela flex flex-col gap-2 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ELA Conciergerie. Tous droits réservés.</p>
          <p>Paiements sécurisés — bientôt disponibles.</p>
        </div>
      </div>
    </footer>
  );
}
