import Image from "next/image";
import { ConciergeSection } from "@/components/home/concierge-section";
import { DestinationsSection } from "@/components/home/destinations-section";
import { ExclusiveSelection } from "@/components/home/exclusive-selection";
import { HeroSearch } from "@/components/home/hero-search";
import { ServicesSection } from "@/components/home/services-section";
import { StoriesSection } from "@/components/home/stories-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[680px] w-full items-center pb-12 pt-28 sm:min-h-[740px] lg:min-h-[800px]">
        <Image
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=2000&q=80"
          alt="Côte sénégalaise"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,17,0.55)_0%,rgba(17,17,17,0.28)_40%,rgba(17,17,17,0.72)_100%)]" />

        <div className="relative container-ela flex w-full flex-col gap-8 pt-8">
          <div className="max-w-3xl text-white">
            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-[60px] lg:leading-[1.1]">
              Votre prochain séjour d&apos;exception
            </h1>
            <p className="mt-4 text-base text-white/85 sm:text-lg">
              Voitures, villas, événements et transferts — offres exclusives au
              Sénégal, orchestrées par ELA Conciergerie.
            </p>
          </div>
          <HeroSearch />
        </div>
      </section>

      <StoriesSection />
      <DestinationsSection />
      <ServicesSection />
      <ExclusiveSelection />
      <ConciergeSection />
      <TestimonialsSection />
    </>
  );
}
