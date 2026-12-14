import {
  ATLAS_URL_LAYERS,
  type AtlasUrlLayer,
} from "@/atlas/lib/atlas-url-state";
import { articleHref } from "./articles/types";
import { fr } from "./lib/typo";

export type Theme =
  | "air"
  | "lichen"
  | "cartes"
  | "soutenir"
  | "eau"
  | "sols"
  | "mesure"
  | "sante";

/**
 * Pages of the redesign. They live under /v2 until they replace the current
 * site. A page that replaces one of the current site keeps its address, so
 * going live only drops the /v2 prefix.
 */
export const ROUTES = {
  home: "/v2",
  comprendre: "/v2/comprendre",
  glossaire: "/v2/comprendre/glossaire",
  atlas: "/v2/atlas",
  participer: "/v2/sciences-participatives",
  soutenir: "/v2/soutenir",
  agenda: "/v2/agenda",
  institut: "/v2/a-propos",
  actualites: "/v2/actualites",
  projets: "/v2/projets",
  carte: "/v2/carte",
  mentions: "/v2/mentions-legales",
  confidentialite: "/v2/politique-de-confidentialite",
} as const;

/** A news item or an event of the CMS. */
export const postHref = (slug: string) => `${ROUTES.actualites}/${slug}`;
/** A project of the CMS. */
export const projectHref = (slug: string) => `${ROUTES.projets}/${slug}`;

/** CMS pages and files the navigation points to. */
export const PAGES = {
  inventaire: projectHref("livre-blanc-pollutions-polluants"),
  livreBlanc: projectHref("livre-blanc-etudes-documents"),
  lichens: projectHref("lichens"),
  ateliers: postHref(
    "journee-d-etude-participative-en-vallee-de-l-arve-quand-science-et-citoyennete-dialoguent-autour-des-pollutions",
  ),
  permanence: postHref(
    "nouvelle-permanence-a-l-institut-eco-citoyen-du-pays-du-mont-blanc",
  ),
  mardis: postHref("les-mardis-de-l-institut"),
  charte: "/Charte.pdf",
  reglement: "/Reglement_Interieur.pdf",
} as const;

/** The current site, which the footer offers to go back to. */
export const CURRENT_SITE = "/";

const HELLOASSO =
  "https://www.helloasso.com/associations/institut-ecocitoyen-de-recherche-et-d-action-environnementale-du-pays-du-mont-blanc";
const CONTACT = "contact@institut-ecocitoyen-pmb.fr";
const mailto = (subject: string, body: string) =>
  `mailto:${CONTACT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const EXTERNAL = {
  adherer: HELLOASSO,
  don: `${HELLOASSO}/formulaires/1`,
  benevole: mailto(
    "Devenir bénévole",
    "Bonjour,\n\nJe souhaite devenir bénévole auprès de l’Institut écocitoyen.\n\nCordialement,\n[Votre nom]",
  ),
  lettre: mailto(
    "Inscription à la lettre d’information",
    "Bonjour,\n\nJe souhaite recevoir la lettre d’information de l’Institut écocitoyen.\n\nCordialement,\n[Votre nom]",
  ),
} as const;

export const SOCIALS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/Institut-Écocitoyen-Pays-du-Mont-Blanc/61570992711918/",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/institut_ecocitoyen_du_pays_mb",
  },
  { label: "YouTube", href: "https://www.youtube.com/@IECPMB" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/institut-ecocitoyen-pays-du-mont-blanc",
  },
] as const;

/** Atlas layer selections offered as shortcuts. Layers follow ATLAS_URL_LAYERS order. */
export const ATLAS_PRESETS = {
  air: ["atmo", "atmo-model-pm25"],
  eau: ["rivers", "bathing", "drinking"],
  sources: ["inventory"],
} as const satisfies Record<string, readonly AtlasUrlLayer[]>;

export const atlasHref = (layers: readonly AtlasUrlLayer[]) =>
  `${ROUTES.atlas}?layers=${layers.join(",")}`;

export interface NavLink {
  label: string;
  detail?: string;
  href: string;
}

export interface Tab {
  id: "comprendre" | "cartes" | "participer" | "soutenir";
  theme: Theme;
  label: string;
  href: string;
  /** Other pages the tab leads to, which highlight it in the header. */
  sections?: string[];
  /** What a resident has in mind when this tab is the right one. */
  question: string;
  description: string;
  cta: string;
  links: NavLink[];
  feature: { kicker: string; title: string; href: string; cta?: string };
}

export const TABS: Tab[] = [
  {
    id: "comprendre",
    theme: "air",
    label: "Comprendre",
    href: ROUTES.comprendre,
    question: fr("« J’entends parler des PFAS. De quoi s’agit-il ? »"),
    description:
      "Des articles clairs sur l’air, l’eau, les sols et la santé, avec un quiz à la fin.",
    cta: "Découvrir la rubrique",
    links: [
      {
        label: "Air",
        detail: "Particules fines, chauffage au bois",
        href: `${ROUTES.comprendre}#air`,
      },
      {
        label: "Eau",
        detail: "Rivières, lacs, eau du robinet, PFAS",
        href: `${ROUTES.comprendre}#eau`,
      },
      {
        label: "Sols",
        detail: "Anciens ateliers, sols pollués",
        href: `${ROUTES.comprendre}#sols`,
      },
      {
        label: "Santé",
        detail: "Risques, pics de pollution",
        href: `${ROUTES.comprendre}#sante`,
      },
      {
        label: "Lire une mesure",
        detail: "Limites, valeurs cibles, repères de l’OMS",
        href: `${ROUTES.comprendre}#lire-une-mesure`,
      },
      {
        label: "Glossaire",
        detail: "Les mots des articles, expliqués",
        href: ROUTES.glossaire,
      },
      {
        label: "Le Livre blanc",
        detail: "L’état des connaissances sur la vallée, en préparation",
        href: PAGES.livreBlanc,
      },
    ],
    feature: {
      kicker: "À lire en premier",
      title: fr("Les particules fines, c’est quoi au juste ?"),
      href: articleHref("particules-fines"),
      cta: "Lire l’article",
    },
  },
  {
    id: "cartes",
    theme: "cartes",
    label: "Cartes et données",
    href: ROUTES.atlas,
    sections: [ROUTES.carte],
    question: fr("« Que sait-on de l’air ou de l’eau près de chez moi ? »"),
    description: `L’atlas rassemble ${ATLAS_URL_LAYERS.length} couches de données sur le Pays du Mont-Blanc.`,
    cta: "Ouvrir l’atlas",
    links: [
      {
        label: "Atlas environnemental",
        detail: "Toutes les couches, à superposer",
        href: ROUTES.atlas,
      },
      {
        label: "L’air sur la carte",
        detail: "Stations de mesure et carte des PM2,5",
        href: atlasHref(ATLAS_PRESETS.air),
      },
      {
        label: "L’eau sur la carte",
        detail: "Rivières, baignade, eau potable",
        href: atlasHref(ATLAS_PRESETS.eau),
      },
      {
        label: "Les sources potentielles",
        detail: "Les lieux recensés avec les habitants",
        href: atlasHref(ATLAS_PRESETS.sources),
      },
    ],
    feature: {
      kicker: "Raccourci",
      title: "Les lieux de l’inventaire participatif",
      href: atlasHref(ATLAS_PRESETS.sources),
    },
  },
  {
    id: "participer",
    theme: "lichen",
    label: "Sciences participatives",
    href: ROUTES.participer,
    // Projects are where contributions go.
    sections: [ROUTES.projets],
    question: fr(
      "« Je connais un ancien atelier. Est-ce utile de le signaler ? »",
    ),
    description:
      "Apportez un lieu, une observation, un document ou une question.",
    cta: "Voir comment contribuer",
    links: [
      {
        label: fr("Inventaire : proposer un lieu"),
        detail: "Ouvert",
        href: PAGES.inventaire,
      },
      {
        label: fr("Livre blanc : transmettre une étude"),
        detail: "Collecte en cours",
        href: PAGES.livreBlanc,
      },
      {
        label: fr("Lichens : observer l’air"),
        detail: "Appel à volontaires",
        href: `${ROUTES.participer}#lichens`,
      },
      {
        label: fr("Ateliers : choisir les questions de recherche"),
        detail: "Deux rencontres en 2026",
        href: `${ROUTES.participer}#ateliers`,
      },
      {
        label: "Ce que deviennent vos contributions",
        detail: "La carte, les priorités de recherche",
        href: `${ROUTES.participer}#resultats`,
      },
    ],
    feature: {
      kicker: "Ouvert en ce moment",
      title: "Proposer un lieu pour l’inventaire",
      href: PAGES.inventaire,
    },
  },
  {
    id: "soutenir",
    theme: "soutenir",
    label: "Soutenir l’Institut",
    href: ROUTES.soutenir,
    question: fr("« J’aimerais adhérer, donner ou aider. »"),
    description:
      "L’Institut est une association. Adhérer, donner ou aider lui donne les moyens de chercher.",
    cta: "Voir comment soutenir",
    links: [
      {
        label: "Adhérer",
        detail: "Devenir membre de l’association",
        href: `${ROUTES.soutenir}#adherer`,
      },
      {
        label: "Faire un don",
        detail: "Financer une recherche indépendante",
        href: `${ROUTES.soutenir}#don`,
      },
      {
        label: "Devenir bénévole",
        detail: "Donner du temps",
        href: `${ROUTES.soutenir}#benevole`,
      },
      {
        label: "Rejoindre un collège",
        detail: "Habitants, scientifiques, jeunes, praticiens de santé…",
        href: `${ROUTES.soutenir}#colleges`,
      },
      {
        label: "Relayer nos informations",
        detail: "Faire connaître l’Institut",
        href: `${ROUTES.soutenir}#relayer`,
      },
    ],
    feature: {
      kicker: "Le plus simple",
      title: "Adhérer à l’association",
      href: `${ROUTES.soutenir}#adherer`,
    },
  },
];

/** Secondary navigation, above the tabs and in the footer. */
export const SECONDARY: NavLink[] = [
  { label: "L’Institut", href: ROUTES.institut },
  { label: "Agenda", href: ROUTES.agenda },
  { label: "Actualités", href: ROUTES.actualites },
];
