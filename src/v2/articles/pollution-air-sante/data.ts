// Figures of the article « Pollution de l'air : que risque-t-on vraiment ? ».
// Every number below is copied from a published table. Nothing is modelled
// here: the only arithmetic the article adds is written next to its result.

// ── The valley, and four scenarios ──────────────────────────────────────────
// Producer: Santé publique France — Pascal M., De Crouy Chanel P., Wagner V.,
// Yvon J.-M., Saura C., « Impacts de l'exposition chronique aux particules
// fines sur la mortalité dans la vallée de l'Arve », September 2017.
// Address: https://www.santepubliquefrance.fr/sites/default/files/rdd/document/41234_13568-ps.pdf
// Tableau 1 (p. 11) and results (p. 18) for the population; Tableau 2 (p. 21)
// for the scenarios. Read on 2026-12-12.

/** The study area: the 41 communes of the valley's air protection plan, 2012-2013. */
export const VALLEY = {
  communes: 41,
  period: "2012-2013",
  /** Residents aged 30 and over (Insee). */
  adults: 97937,
  /** Deaths per year among them (CépiDc). */
  deaths: 1009,
  /** Published death rate of residents aged 30 and over, per 100 000. */
  deathsPer100k: 1030,
} as const;

export interface Scenario {
  id: string;
  /** The button. */
  label: string;
  /** What the scenario changes in the air, as the study defines it. */
  what: string;
  /** Deaths avoided per year: central estimate, then the 95 % interval. */
  deaths: number;
  low: number;
  high: number;
  /** Share of the yearly deaths of residents aged 30 and over, in %. */
  share: number;
  /**
   * Life expectancy gained at 30, in months: the median the table publishes,
   * then its interval. Null where the table only says « <1 ».
   */
  months: [value: number, low: number, high: number] | null;
  /** What else the report says about that gain, when the table is not enough. */
  monthsNote?: string;
}

/** Tableau 2, column by column, from the largest benefit to the smallest. */
export const SCENARIOS: Scenario[] = [
  {
    id: "sans-pollution",
    label: "Sans pollution d’origine humaine",
    what: "Il ne reste dans l’air que les particules attendues sans activité humaine. L’écart avec l’air réel donne le poids total des particules fines.",
    deaths: 85,
    low: 31,
    high: 131,
    share: 8.4,
    months: [9, 3, 15],
  },
  {
    id: "moins-30",
    label: "30 % de particules en moins",
    what: "La moyenne annuelle baisse de 30 % dans toutes les communes. Santé publique France rapproche ce scénario de l’objectif du plan de protection de l’atmosphère de la vallée : 30 % d’émissions de PM10 en moins.",
    deaths: 45,
    low: 16,
    high: 70,
    share: 4.5,
    months: [5, 2, 8],
  },
  {
    id: "dix-partout",
    label: "10 µg/m³ partout",
    what: "Aucune commune ne dépasse 10 µg/m³ en moyenne annuelle. Seuls y gagnent les habitants exposés à davantage : 68 % de la population dans cette étude.",
    deaths: 21,
    low: 7,
    high: 33,
    share: 2.1,
    months: null,
    monthsNote:
      "Médiane : moins d’un mois (tableau) ; moyenne : 2 mois (texte du rapport).",
  },
  {
    id: "moins-10",
    label: "10 % de particules en moins",
    what: "La moyenne annuelle baisse de 10 % dans toutes les communes.",
    deaths: 15,
    low: 5,
    high: 24,
    share: 1.5,
    months: [2, 1, 3],
  },
];

// ── Short-term and long-term effects ────────────────────────────────────────
// Producer: European project Aphekom, nine French cities, 2004-2006, as quoted
// by Santé publique France in the report above (p. 8): deaths per year due to
// levels above the WHO guideline values of the time, for PM10 (short term) and
// PM2.5 (long term). Read on 2026-12-12.
export const NINE_CITIES = { shortTerm: 245, longTerm: 2906 } as const;

// ── Causes of death, worldwide ──────────────────────────────────────────────
// Producer: World Health Organization, fact sheet « Pollution de l'air ambiant
// (extérieur) et santé », 24 October 2024.
// Address: https://www.who.int/fr/news-room/fact-sheets/detail/ambient-(outdoor)-air-quality-and-health
// Shares of the 4.2 million premature deaths attributed to outdoor air
// pollution in 2019, in %. Read on 2026-12-12.
export const WORLD_SHARES = {
  heartAndStroke: 68,
  copd: 14,
  respiratoryInfections: 14,
  lungCancer: 4,
} as const;

// ── Most exposed intercommunalities of the region ───────────────────────────
// Producer: Santé publique France — Yvon J.-M., Yvroud M., « Évaluation
// quantitative d'impact sur la santé (EQIS) de la pollution de l'air ambiant en
// région Auvergne-Rhône-Alpes, 2016-2018 », October 2021.
// Address: https://www.santepubliquefrance.fr/sites/default/files/rdd/document/451781_spf00003235.pdf
// Text p. 24 and Tableau A2.2 (p. 62): mean exposure of residents to PM2.5,
// modelled, 2016-2018, in µg/m³. Read on 2026-12-12.
export const MOST_EXPOSED: [name: string, exposure: number][] = [
  ["Métropole de Lyon", 13.8],
  ["Métropole de Grenoble", 13],
  ["Grand Annecy", 12.5],
  ["Pays du Mont-Blanc", 12.5],
];
