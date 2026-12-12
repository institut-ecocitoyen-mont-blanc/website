// Figures of the wood-heating article, as constants: nothing is fetched when
// the page renders. Every block names its producer, its address and the day
// the values were read.

export interface Appliance {
  id: string;
  name: string;
  /** Installation period, after the CITEPA table; the ban for the open fireplace. */
  detail: string;
  /** Grams of particles emitted per gigajoule of wood burnt. */
  factor: number;
  /** Share of the wood's energy that actually heats the home. */
  efficiency: number;
  /** Who publishes that efficiency, as it reads after « selon ». */
  efficiencyFrom: "l’ADEME" | "le rapport DECOMBIO";
  /**
   * The « jusqu’à » ranges of HABITS are drawn for closed log appliances
   * only. Pellets are left out, and so is the open fireplace: it has no air
   * inlet to close and its use is banned in the valley.
   */
  kind: "ouvert" | "buches" | "granules";
}

/**
 * Emission factors: total particles (solid and condensable), in g per GJ of
 * wood burnt. National inventory means, cold start and burn-out excluded.
 * Producer: CITEPA, rapport OMINEA, 23e édition (2026), chapter « 1A4. Autres
 * secteurs », table 14.
 * Address: https://www.citepa.org/donnees-air-climat/methodologie-de-linventaire-ominea/
 * Read on 12 December 2026.
 *
 * Efficiencies: mean real efficiency (« rendement réel moyen »).
 * Producer: ADEME, guide « Comment choisir un chauffage au bois ? », June
 * 2026, p. 12 (open fireplace, 10 %) and table p. 13 (log stoves 75 %, pellet
 * stoves 85 %, pellet boilers 90 %).
 * Address: https://librairie.ademe.fr/batiment/8794-comment-choisir-un-chauffage-au-bois--9791029725098.html
 * Old appliances (0.45): Jaffrezo et al., rapport DECOMBIO 1&2, ADEME,
 * September 2020, p. 56 (appliances replaced by the Fonds Air Bois).
 * Address: https://librairie.ademe.fr/air/1178-deconvolution-de-la-contribution-de-la-combustion-de-la-biomasse-aux-particules-pm10-dans-la-vallee-de-l-arve.html
 * Read on 12 December 2026.
 *
 * The CITEPA class « récents (2005-2020) » is left out: no published
 * efficiency matches it. Ordered from the most to the least emitting.
 */
export const APPLIANCES: Appliance[] = [
  {
    id: "ouverte",
    name: "Cheminée ouverte",
    detail: "interdite dans la vallée depuis 2022",
    factor: 932,
    efficiency: 0.1,
    efficiencyFrom: "l’ADEME",
    kind: "ouvert",
  },
  {
    id: "ancien",
    name: "Poêle ou insert ancien",
    detail: "installé jusqu’en 2009",
    factor: 800,
    efficiency: 0.45,
    efficiencyFrom: "le rapport DECOMBIO",
    kind: "buches",
  },
  {
    id: "performant",
    name: "Poêle à bûches performant",
    detail: "installé de 2015 à 2022",
    factor: 282,
    efficiency: 0.75,
    efficiencyFrom: "l’ADEME",
    kind: "buches",
  },
  {
    id: "ecoconception",
    name: "Poêle à bûches écoconception",
    detail: "installé à partir de 2022",
    factor: 206,
    efficiency: 0.75,
    efficiencyFrom: "l’ADEME",
    kind: "buches",
  },
  {
    id: "poele-granules",
    name: "Poêle à granulés",
    detail: "installé à partir de 2015",
    factor: 32,
    efficiency: 0.85,
    efficiencyFrom: "l’ADEME",
    kind: "granules",
  },
  {
    id: "chaudiere-granules",
    name: "Chaudière à granulés",
    detail: "tous âges confondus",
    factor: 20,
    efficiency: 0.9,
    efficiencyFrom: "l’ADEME",
    kind: "granules",
  },
];

export interface Habit {
  id: string;
  label: string;
  /** The largest published ratio: « jusqu’à » so many times more particles. */
  upTo: number;
  /** What the ratio compares, as the source words it. */
  text: string;
}

/**
 * How the fire is run. Each ratio is a published maximum (« jusqu’à »), from
 * a different study: they are shown one at a time and never multiplied.
 * Producer: ADEME, guide « Comment bien se chauffer au bois ? », June 2026
 * (dry wood: up to 6 times fewer particles; top-down lighting: up to 50 %
 * fewer than bottom-up; closed air inlets: up to twice as many).
 * Address: https://librairie.ademe.fr/energies/7322-comment-bien-se-chauffer-au-bois--9791029726286.html
 * Read on 12 December 2026.
 */
export const HABITS: Habit[] = [
  {
    id: "humide",
    label: "Bois humide",
    upTo: 6,
    text: "Bois humide : jusqu’à 6 fois plus de particules qu’avec du bois sec.",
  },
  {
    id: "bas",
    label: "Allumé par le bas",
    upTo: 2,
    text: "Allumage par le bas : jusqu’à 2 fois plus de particules qu’un allumage par le haut.",
  },
  {
    id: "etouffe",
    label: "Feu étouffé",
    upTo: 2,
    text: "Arrivées d’air fermées : jusqu’à 2 fois plus de particules qu’à pleine allure.",
  },
];

/**
 * Share of wood burning in the PM10 measured in the air, winter mean, in %.
 * Filters sampled from 2 November 2013 to 31 March 2014.
 * Producer: Jaffrezo et al., rapport DECOMBIO 1&2, ADEME, September 2020,
 * p. 27.
 * Address: https://librairie.ademe.fr/air/1178-deconvolution-de-la-contribution-de-la-combustion-de-la-biomasse-aux-particules-pm10-dans-la-vallee-de-l-arve.html
 * Read on 12 December 2026.
 */
export const WOOD_SHARE_WINTER_2013 = [
  { label: "Passy", value: 73 },
  { label: "Marnaz", value: 71 },
  { label: "Chamonix", value: 62 },
];

/**
 * Days a year with a daily PM10 mean above 50 µg/m³ at the Passy station
 * (FR33220). Computed for this article from the validated hourly values: a
 * day counts when at least 18 hours are valid, days cut in universal time.
 * The count moves by two days at most with the way days are cut. 2017 lacks
 * about two months of valid measurements. 2026 is left out: incomplete year.
 * Producer: Atmo Auvergne-Rhône-Alpes, Geod’air / LCSQA-Ineris, republished
 * by the Institut's atlas (open licence), datasets `geodair-hourly-YYYY-MM`.
 * Address: https://institut-ecocitoyen-mont-blanc.github.io/iec-atlas-data/manifest.json
 * Extracted on 12 December 2026.
 */
export const PASSY_DAYS_ABOVE_50 = [
  { label: "2013", value: 58 },
  { label: "2014", value: 46 },
  { label: "2015", value: 45 },
  { label: "2016", value: 36 },
  { label: "2017", value: 22 },
  { label: "2018", value: 13 },
  { label: "2019", value: 10 },
  { label: "2020", value: 11 },
  { label: "2021", value: 16 },
  { label: "2022", value: 17 },
  { label: "2023", value: 7 },
  { label: "2024", value: 13 },
  { label: "2025", value: 12 },
];
