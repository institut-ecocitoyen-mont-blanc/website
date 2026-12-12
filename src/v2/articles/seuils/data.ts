import { fr } from "@/v2/lib/typo";

// Figures of the thresholds article, as constants: nothing is fetched when the
// page renders. Every block names its producer, its address and the day the
// values were read.

export type PollutantId = "pm25" | "pm10" | "no2" | "bap";

/** One annual mean measured at the Passy station. */
export interface Reading {
  year: number;
  /** The mean as Geod'air publishes it, rounded to the unit. */
  value: number;
  /**
   * The unrounded mean, to two decimals. Kept for benzo(a)pyrene only: every
   * year since 2017 is published as « 1 », so the raw value is what moves.
   */
  raw?: number;
}

/** A fixed mark on the ruler. */
export interface Mark {
  value: number;
  /** The value as its text writes it: « 1,0 » for the 2030 limit of benzo(a)pyrene. */
  text: string;
}

export interface Pollutant {
  id: PollutantId;
  /** Button label. */
  label: string;
  /** Name inside a sentence, after « de » or « du ». */
  of: string;
  unit: "µg/m³" | "ng/m³";
  /** The unit spelled out, for screen readers. */
  spoken: string;
  /** Decimals of the value placed on the ruler. */
  digits: 0 | 2;
  /** Right end of the ruler and of the « Et si… » slider. */
  max: number;
  step: number;
  ticks: number[];
  /** WHO recommended level of 2021, annual mean. Null when that edition gives none. */
  who: Mark | null;
  /** EU limit value to be met by 1 January 2030, annual mean. */
  eu2030: Mark;
  /** EU value in force until then, annual mean. */
  euNow: Mark;
  /** A limit value must not be exceeded; a target value is met « dans la mesure du possible ». */
  nowKind: "limite" | "cible";
  readings: Reading[];
}

/**
 * Annual means at the Passy station (code FR33220, suburban, background).
 *
 * Producer: Atmo Auvergne-Rhône-Alpes, published in Geod'air (LCSQA-Ineris),
 * Licence Ouverte.
 * Address: dataset `geodair-history` of the Institut's atlas,
 * https://institut-ecocitoyen-mont-blanc.github.io/iec-atlas-data/data/geodair-history.json
 * (origin: https://www.geodair.fr/donnees/api).
 * Extracted on 1 December 2026 (`fetchedAt` 2026-12-01T20:21:32Z), read again
 * on 12 December 2026. The producer may revise these results.
 * Reading: `data.annual`, `valueType = "Moy. annuelle"`, `validity = 1`;
 * `value` is the published mean, `rawValue` the unrounded one.
 *
 * PM2.5 starts in 2016: the 2015 mean is flagged invalid (47 % coverage).
 * Benzo(a)pyrene is not measured continuously: 24-hour samples, about one day
 * in three (30 to 33 % coverage).
 *
 * Thresholds, all annual means:
 * - WHO: « Lignes directrices OMS relatives à la qualité de l’air », 2021,
 *   table 0.1, https://iris.who.int/handle/10665/346555. No level for
 *   benzo(a)pyrene in that edition.
 * - EU: directive (UE) 2024/2881, annex I, section 1, table 1 (limit values
 *   for 1 January 2030), table 2 (limit values in force until then) and
 *   table 3 (target values in force until then),
 *   https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=OJ:L_202402881.
 * - Benzo(a)pyrene target value in force (« 1 » ng/m³): directive
 *   2004/107/CE, annex I,
 *   https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32004L0107.
 *   The figure cites this directive for it.
 * Read on 12 December 2026.
 */
export const POLLUTANTS: Pollutant[] = [
  {
    id: "pm25",
    label: "PM2,5",
    of: "de PM2,5",
    unit: "µg/m³",
    spoken: "microgrammes par mètre cube",
    digits: 0,
    max: 30,
    step: 1,
    ticks: [0, 10, 20, 30],
    who: { value: 5, text: "5" },
    eu2030: { value: 10, text: "10" },
    euNow: { value: 25, text: "25" },
    nowKind: "limite",
    readings: [
      { year: 2016, value: 16 },
      { year: 2017, value: 17 },
      { year: 2018, value: 13 },
      { year: 2019, value: 14 },
      { year: 2020, value: 13 },
      { year: 2021, value: 14 },
      { year: 2022, value: 15 },
      { year: 2023, value: 13 },
      { year: 2024, value: 13 },
      { year: 2025, value: 13 },
    ],
  },
  {
    id: "pm10",
    label: "PM10",
    of: "de PM10",
    unit: "µg/m³",
    spoken: "microgrammes par mètre cube",
    digits: 0,
    max: 45,
    step: 1,
    ticks: [0, 10, 20, 30, 40],
    who: { value: 15, text: "15" },
    eu2030: { value: 20, text: "20" },
    euNow: { value: 40, text: "40" },
    nowKind: "limite",
    readings: [
      { year: 2013, value: 31 },
      { year: 2014, value: 29 },
      { year: 2015, value: 28 },
      { year: 2016, value: 24 },
      { year: 2017, value: 23 },
      { year: 2018, value: 23 },
      { year: 2019, value: 20 },
      { year: 2020, value: 18 },
      { year: 2021, value: 20 },
      { year: 2022, value: 21 },
      { year: 2023, value: 19 },
      { year: 2024, value: 19 },
      { year: 2025, value: 19 },
    ],
  },
  {
    id: "no2",
    label: "Dioxyde d’azote",
    of: "de dioxyde d’azote",
    unit: "µg/m³",
    spoken: "microgrammes par mètre cube",
    digits: 0,
    max: 45,
    step: 1,
    ticks: [0, 10, 20, 30, 40],
    who: { value: 10, text: "10" },
    eu2030: { value: 20, text: "20" },
    euNow: { value: 40, text: "40" },
    nowKind: "limite",
    readings: [
      { year: 2013, value: 20 },
      { year: 2014, value: 17 },
      { year: 2015, value: 22 },
      { year: 2016, value: 18 },
      { year: 2017, value: 18 },
      { year: 2018, value: 15 },
      { year: 2019, value: 16 },
      { year: 2020, value: 14 },
      { year: 2021, value: 15 },
      { year: 2022, value: 13 },
      { year: 2023, value: 12 },
      { year: 2024, value: 10 },
      { year: 2025, value: 10 },
    ],
  },
  {
    id: "bap",
    label: "Benzo(a)pyrène",
    of: "de benzo(a)pyrène",
    unit: "ng/m³",
    spoken: "nanogrammes par mètre cube",
    digits: 2,
    max: 2,
    step: 0.01,
    ticks: [0, 0.5, 1, 1.5, 2],
    who: null,
    eu2030: { value: 1, text: "1,0" },
    euNow: { value: 1, text: "1" },
    nowKind: "cible",
    readings: [
      { year: 2013, value: 2, raw: 1.77 },
      { year: 2014, value: 2, raw: 1.51 },
      { year: 2015, value: 2, raw: 1.73 },
      { year: 2016, value: 2, raw: 1.56 },
      { year: 2017, value: 1, raw: 1.41 },
      { year: 2018, value: 1, raw: 1.11 },
      { year: 2019, value: 1, raw: 1.13 },
      { year: 2020, value: 1, raw: 1.31 },
      { year: 2021, value: 1, raw: 0.96 },
      { year: 2022, value: 1, raw: 1.07 },
      { year: 2023, value: 1, raw: 1.05 },
      { year: 2024, value: 1, raw: 1.09 },
      { year: 2025, value: 1, raw: 0.96 },
    ],
  },
];

/**
 * Share of the residents of the valley's air-protection plan area (41
 * communes) exposed in 2023 to an annual PM2.5 mean above each threshold.
 * An estimate: modelled maps crossed with where people live.
 *
 * Producer: Atmo Auvergne-Rhône-Alpes, « Évaluation quantitative du PPA de la
 * vallée de l’Arve », October 2024, p. 17.
 * Address: https://www.ppa-arve.fr/wp-content/uploads/2025/10/Rapport_evaluation_PPA_Arve.pdf
 * Read on 12 December 2026.
 */
export const EXPOSED_2023 = [
  { label: "Niveau de l’OMS", detail: "plus de 5 µg/m³", value: 97 },
  { label: "Limite de 2030", detail: "plus de 10 µg/m³", value: 10 },
  { label: "Limite en vigueur", detail: "plus de 25 µg/m³", value: 0 },
].map((item) => ({ ...item, detail: fr(item.detail) }));
