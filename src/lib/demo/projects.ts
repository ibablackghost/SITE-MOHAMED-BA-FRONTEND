import type { UiProject } from "@/lib/types";

export const demoProjects: UiProject[] = [
  {
    slug: "team-building-saly",
    title: "Team building plage pour 80 collaborateurs",
    clientType: "Groupe industriel",
    location: "Saly",
    services: ["Événements", "Transferts"],
    summary:
      "Journée d'équipe sur la Petite Côte : activités, facilitation et dîner sunset sans friction logistique.",
    coverUrl:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1600&q=80",
    coverCaption: "Lancement des ateliers en bord de mer.",
    year: "2026",
    videoYoutubeId: "aqz-KE-bpKQ",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=80",
        caption: "Moment collectif après les challenges.",
      },
      {
        src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
        caption: "Brief de clôture.",
      },
      {
        src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&q=80",
        caption: "Dîner sunset.",
      },
      {
        src: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200&q=80",
        caption: "Transferts groupés Dakar → Saly.",
      },
    ],
    body: [
      {
        type: "paragraph",
        text: "Brief RH en amont, contraintes horaires et objectifs de cohésion : une journée rythmée entre ateliers et temps libre en bord de mer.",
      },
      {
        type: "heading",
        text: "Dispositif",
      },
      {
        type: "paragraph",
        text: "Transferts groupés, facilitation sur site, traiteur et coordination jusqu'au dernier départ. Un chef de projet ELA unique pour le client.",
      },
      {
        type: "quote",
        text: "Zéro friction visible pour les collaborateurs — tout était anticipé.",
        attribution: "DRH, groupe client",
      },
      {
        type: "paragraph",
        text: "Le format est rejouable : 40 à 120 personnes, demi-journée ou journée complète.",
      },
    ],
  },
  {
    slug: "mariage-corniche",
    title: "Mariage privé sur la corniche",
    clientType: "Particuliers",
    location: "Corniche, Dakar",
    services: ["Événements"],
    summary:
      "Cérémonie et réception face à l'Atlantique, scénographie signature et coordination jour J.",
    coverUrl:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=80",
    year: "2025",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1200&q=80",
        caption: "Allée florale.",
      },
      {
        src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&q=80",
        caption: "Réception nocturne.",
      },
      {
        src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=80",
        caption: "Piste et light design.",
      },
    ],
    body: [
      {
        type: "paragraph",
        text: "Direction artistique, traiteur et timing des prestataires centralisés sous un seul interlocuteur ELA.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1400&q=80",
        caption: "Vœux au soleil couchant.",
      },
      {
        type: "paragraph",
        text: "Les mariés sont restés présents à leur soirée — zéro friction opérationnelle.",
      },
    ],
  },
  {
    slug: "transfert-vip-dss-board",
    title: "Accueil board exécutif à DSS",
    clientType: "Cabinet international",
    location: "Aéroport DSS → Plateau",
    services: ["Transferts"],
    summary:
      "Protocole VIP : suivi de vol, panneau nominatif et berlines luxe pour un comité de direction.",
    coverUrl:
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1600&q=80",
    year: "2026",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&q=80",
        caption: "Berline luxe dédiée.",
      },
      {
        src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80",
        caption: "Trajet nocturne vers le Plateau.",
      },
    ],
    body: [
      {
        type: "paragraph",
        text: "Cinq arrivées échelonnées sur 36h, véhicules luxe dédiés et chauffeurs bilingues briefés.",
      },
      {
        type: "paragraph",
        text: "Reporting en temps réel au desk voyage du client.",
      },
    ],
  },
  {
    slug: "villa-weekend-direction",
    title: "Week-end direction en villa Almadies",
    clientType: "Scale-up tech",
    location: "Almadies, Dakar",
    services: ["Villas", "Chef privé"],
    summary:
      "Retraite stratégique de 12 personnes : villa vue océan, chef et espaces de travail discrets.",
    coverUrl:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600&q=80",
    year: "2026",
    videoYoutubeId: "ScMzIvxBSi4",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
        caption: "Espace plénière.",
      },
      {
        src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
        caption: "Déjeuner chef privé.",
      },
      {
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
        caption: "Terrasse de travail.",
      },
    ],
    body: [
      {
        type: "paragraph",
        text: "Sélection villa selon capacité et confidentialité, option chef pour les déjeuners de travail.",
      },
      {
        type: "paragraph",
        text: "Check-in fluide, staff discret, connexion fibre pour les sessions board.",
      },
    ],
  },
  {
    slug: "lancement-produit-rooftop",
    title: "Lancement produit rooftop Dakar",
    clientType: "Marque lifestyle",
    location: "Dakar",
    services: ["Événements"],
    summary:
      "Soirée de lancement 150 invités : scénographie, technique et accueil hôtes clé en main.",
    coverUrl:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&q=80",
    year: "2025",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&q=80",
        caption: "Scène et lumière.",
      },
      {
        src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&q=80",
        caption: "Accueil VIP.",
      },
    ],
    body: [
      {
        type: "paragraph",
        text: "Direction artistique alignée sur l'identité de marque, run-of-show minute par minute.",
      },
      {
        type: "paragraph",
        text: "Technique lumière/son, catering signature et équipe d'accueil VIP.",
      },
    ],
  },
  {
    slug: "incentive-saly",
    title: "Incentive commerciale 2 jours",
    clientType: "Réseau bancaire",
    location: "Saly",
    services: ["Événements", "Villas"],
    summary:
      "Récompense top performers : hébergement villa, activités et soirée de gala.",
    coverUrl:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1600&q=80",
    year: "2025",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
        caption: "Hébergement premium.",
      },
      {
        src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=80",
        caption: "Activités journée.",
      },
      {
        src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=80",
        caption: "Soirée de remise.",
      },
    ],
    body: [
      {
        type: "paragraph",
        text: "Programme 48h : arrivée, activités, moments networking et cérémonie de remise.",
      },
      {
        type: "paragraph",
        text: "Hébergement premium et transferts inclus dans un devis unique.",
      },
    ],
  },
  {
    slug: "seminaire-retreat-petite-cote",
    title: "Séminaire retreat Petite Côte",
    clientType: "ONG régionale",
    location: "Petite Côte",
    services: ["Villas", "Transferts"],
    summary:
      "Retreat de 3 jours pour 25 cadres : salles de travail, chambres et navettes quotidiennes.",
    coverUrl:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80",
    year: "2026",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
        caption: "Plénière en villa.",
      },
      {
        src: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200&q=80",
        caption: "Navette matinale.",
      },
    ],
    body: [
      {
        type: "paragraph",
        text: "Villa adaptée aux plénières et breakout rooms, restauration selon régimes alimentaires.",
      },
      {
        type: "paragraph",
        text: "Navettes Dakar–site chaque matin et soir selon le planning RH.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): UiProject | undefined {
  return demoProjects.find((p) => p.slug === slug);
}
