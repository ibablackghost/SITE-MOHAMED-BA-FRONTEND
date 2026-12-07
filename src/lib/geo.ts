/** Zones / villes (filtres Destination) */
export const DESTINATIONS = {
  dakar: "Dakar",
  saly: "Saly",
  somone: "Somone",
  capSkirring: "Cap Skirring",
  petiteCote: "Petite Côte",
  dss: "Aéroport DSS",
} as const;

/** Quartiers de Dakar — pas des destinations séparées */
export const DAKAR_NEIGHBORHOODS = [
  "Almadies",
  "Ngor",
  "Corniche",
  "Plateau",
  "Ouakam",
  "Mermoz",
] as const;

const DAKAR_ALIASES = [
  "dakar",
  "almadies",
  "ngor",
  "corniche",
  "plateau",
  "ouakam",
  "mermoz",
  "point e",
  "pointé",
  "les almadies",
];

/**
 * Normalise un libellé lieu pour l'affichage.
 * Ex. "Almadies" → "Almadies, Dakar"
 */
export function formatLocationLabel(raw?: string | null): string {
  if (!raw) return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";

  const lower = trimmed.toLowerCase();
  if (lower.includes("dakar")) return trimmed;

  for (const n of DAKAR_NEIGHBORHOODS) {
    if (lower === n.toLowerCase() || lower.startsWith(`${n.toLowerCase()},`)) {
      return `${n}, Dakar`;
    }
  }

  return trimmed;
}

/**
 * Match soft pour le filtre Destination.
 * "Dakar" couvre aussi Almadies / Ngor / Corniche / Plateau, etc.
 */
export function matchesDestination(
  haystack: string,
  destination: string
): boolean {
  const h = haystack.toLowerCase();
  const d = destination.toLowerCase().trim();

  if (!d) return true;
  if (h.includes(d)) return true;

  if (d === "dakar") {
    return DAKAR_ALIASES.some((alias) => h.includes(alias));
  }

  if (d === "petite côte" || d === "petite cote") {
    return (
      h.includes("saly") ||
      h.includes("somone") ||
      h.includes("petite côte") ||
      h.includes("petite cote") ||
      h.includes("mbour")
    );
  }

  if (d === "aéroport dss" || d === "aeroport dss" || d === "dss") {
    return (
      h.includes("dss") ||
      h.includes("aéroport") ||
      h.includes("aeroport") ||
      h.includes("blaise diagne")
    );
  }

  return false;
}
