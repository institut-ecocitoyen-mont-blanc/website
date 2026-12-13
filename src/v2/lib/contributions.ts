import { ATLAS_PRESETS, atlasHref, PAGES } from "@/v2/nav";

export interface Contribution {
  id: string;
  /** Short status shown on the chip. */
  state: string;
  /** Whether residents can contribute right now. */
  open: boolean;
  title: string;
  /** What the Institut asks for. */
  ask: string;
  meta: string;
  action: { label: string; href: string } | null;
  secondary?: { label: string; href: string };
}

/**
 * What residents can bring to the Institut's research, open contributions
 * first. `mappedSites` is left out of the text when it is unknown.
 */
export function getContributions(mappedSites: number | null): Contribution[] {
  return [
    {
      id: "inventaire",
      state: "Ouvert",
      open: true,
      title: "Inventaire participatif",
      ask: "Un lieu, une époque, une activité.",
      meta: mappedSites
        ? `${mappedSites} lieux sur la carte. Formulaire en ligne.`
        : "Formulaire en ligne.",
      action: { label: "Proposer un lieu", href: PAGES.inventaire },
      secondary: {
        label: "Voir la carte",
        href: atlasHref(ATLAS_PRESETS.sources),
      },
    },
    {
      id: "livre-blanc",
      state: "Collecte en cours",
      open: true,
      title: "Livre blanc",
      ask: "Une étude ou un document sur la vallée.",
      meta: "Première publication prévue courant 2027.",
      action: { label: "Transmettre un document", href: PAGES.livreBlanc },
    },
    {
      id: "lichens",
      state: "Appel à volontaires",
      open: true,
      title: "Lichens",
      ask: "Observer les lichens pour lire la qualité de l’air.",
      meta: "Formation gratuite d’une journée, en janvier ou février 2027.",
      action: { label: "Voir le projet", href: PAGES.lichens },
    },
    {
      id: "ateliers",
      state: "Deux rencontres en 2026",
      open: false,
      title: "Ateliers",
      ask: "Une question que la recherche devrait traiter.",
      meta: "Le 18 avril à Passy, le 12 mai à Sallanches.",
      action: { label: "Lire le compte rendu", href: PAGES.ateliers },
    },
  ];
}
