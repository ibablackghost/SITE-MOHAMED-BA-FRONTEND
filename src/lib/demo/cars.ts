import type { UiCar } from "@/lib/types";

export const demoCars: UiCar[] = [
  {
    id: 9001,
    title: "Mercedes-Benz Classe S",
    brand: "Mercedes-Benz",
    category: "Berline luxe",
    transmission: "Automatique",
    pricePerDay: 180000,
    currency: "XOF",
    imageUrl:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1563720223185-11003d516935?w=1200&q=80",
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=80",
    ],
    withDriverAvailable: true,
    description:
      "Berline premium pour déplacements d'affaires et transferts VIP à Dakar.",
  },
  {
    id: 9002,
    title: "Range Rover Sport",
    brand: "Land Rover",
    category: "SUV",
    transmission: "Automatique",
    pricePerDay: 220000,
    currency: "XOF",
    imageUrl:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=80",
    withDriverAvailable: true,
    description: "SUV de prestige pour la Côte et les trajets longue distance.",
  },
  {
    id: 9003,
    title: "Porsche Cayenne",
    brand: "Porsche",
    category: "SUV sport",
    transmission: "Automatique",
    pricePerDay: 250000,
    currency: "XOF",
    imageUrl:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80",
    withDriverAvailable: false,
    description: "Performance et élégance pour une expérience de conduite exclusive.",
  },
  {
    id: 9004,
    title: "BMW Série 7",
    brand: "BMW",
    category: "Berline luxe",
    transmission: "Automatique",
    pricePerDay: 170000,
    currency: "XOF",
    imageUrl:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80",
    withDriverAvailable: true,
    description: "Confort absolu pour rendez-vous business et soirées VIP.",
  },
  {
    id: 9005,
    title: "Audi Q8",
    brand: "Audi",
    category: "SUV",
    transmission: "Automatique",
    pricePerDay: 200000,
    currency: "XOF",
    imageUrl:
      "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=1200&q=80",
    withDriverAvailable: true,
    description: "SUV familial premium, idéal pour Saly et les week-ends côtiers.",
  },
  {
    id: 9006,
    title: "Mercedes GLE Coupé",
    brand: "Mercedes-Benz",
    category: "SUV sport",
    transmission: "Automatique",
    pricePerDay: 230000,
    currency: "XOF",
    imageUrl:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=80",
    withDriverAvailable: false,
    description: "Silhouette sportive et habitacle raffiné pour une présence marquée.",
  },
  {
    id: 9007,
    title: "Toyota Land Cruiser Prado",
    brand: "Toyota",
    category: "SUV",
    transmission: "Automatique",
    pricePerDay: 140000,
    currency: "XOF",
    imageUrl:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&q=80",
    withDriverAvailable: true,
    description: "Fiabilité et confort pour les trajets urbains et hors bitume léger.",
  },
  {
    id: 9008,
    title: "Lexus ES 300h",
    brand: "Lexus",
    category: "Berline luxe",
    transmission: "Automatique",
    pricePerDay: 160000,
    currency: "XOF",
    imageUrl:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&q=80",
    withDriverAvailable: true,
    description: "Berline hybride silencieuse, parfaite pour les transferts discrets.",
  },
];
