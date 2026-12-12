// Measurements behind the two figures of the PFAS article.
//
// Producer: Agence de l'eau Rhône Méditerranée Corse.
// Database: ADES (groundwater quality), read through the Hub'Eau API
//   « Qualité des nappes d'eau souterraine » (OFB, BRGM), v1.5.0.
// Point: BSS001SGSB (former code 06796X0006/F), « Forage de Cayenne »,
//   Sallanches, groundwater body « Alluvions de l'Arve ». Raw water, before
//   any treatment: this is not tap water.
// Addresses:
//   PFOA: https://hubeau.eaufrance.fr/api/v1/qualite_nappes/analyses?bss_id=BSS001SGSB&code_param=5347&size=50&sort=asc
//   TFA:  https://hubeau.eaufrance.fr/api/v1/qualite_nappes/analyses?bss_id=BSS001SGSB&code_param=8858&size=50
// Extracted on 12 December 2026.
//
// Concentrations are kept in µg/L, as published. 0.001 µg/L = 1 ng/L.
// `below` is true when the database carries the Sandre remark code 10,
// « Résultat inférieur au seuil de quantification »: the number published is
// then the limit of quantification, not a measurement.
//
// The counts quoted in the article's text (51 tap samples, 20 groundwater
// points, 28 river stations…) come from the same extraction day:
//   tap:    https://hubeau.eaufrance.fr/api/v1/qualite_eau_potable/resultats_dis (SISE-Eaux, ministère de la Santé)
//   aquifer: https://hubeau.eaufrance.fr/api/v1/qualite_nappes/analyses (ADES)
//   rivers: https://hubeau.eaufrance.fr/api/v2/qualite_rivieres/analyse_pc (Naïades)
// filtered on the ten communes of the Pays du Mont-Blanc (Insee codes 74083,
// 74085, 74089, 74099, 74103, 74173, 74208, 74215, 74236, 74256).

export interface Analysis {
  /** Day of sampling, YYYY-MM-DD. */
  date: string;
  /** True when the result is published as « < limit of quantification ». */
  below: boolean;
  /** Published result, in µg/L. The limit itself when `below` is true. */
  result: number;
  /** Limit of quantification, in µg/L. */
  loq: number;
  /** Limit of detection, in µg/L. */
  lod: number;
  /** Uncertainty declared by the laboratory, in %. Null when not given. */
  uncertainty: number | null;
}

/** The borehole both figures draw on. */
export const BOREHOLE = {
  id: "BSS001SGSB",
  commune: "Sallanches",
  aquifer: "Alluvions de l’Arve",
  producer: "Agence de l’eau Rhône Méditerranée Corse",
} as const;

/** The PFOA line of 21 May 2026 (Sandre parameter 5347). */
export const PFOA_LINE = {
  parameter: "Acide perfluoro-octanoïque",
  short: "PFOA",
  unit: "µg/L",
  date: "2026-05-21",
  below: true,
  result: 0.001,
  loq: 0.001,
  lod: 0.0003,
  uncertainty: 31,
  /** PFAS searched in the same sample, and how many of them were quantified. */
  searched: 55,
  quantified: 1,
} as const;

/**
 * Every TFA result published for the same borehole (Sandre parameter 8858),
 * oldest first. The limit of quantification went from 20 to 10, then to
 * 0.05 µg/L.
 */
export const TFA_SERIES: Analysis[] = [
  {
    date: "2024-05-30",
    below: true,
    result: 20,
    loq: 20,
    lod: 7,
    uncertainty: null,
  },
  {
    date: "2024-11-28",
    below: true,
    result: 10,
    loq: 10,
    lod: 3,
    uncertainty: null,
  },
  {
    date: "2025-05-22",
    below: true,
    result: 10,
    loq: 10,
    lod: 3,
    uncertainty: 60,
  },
  {
    date: "2025-11-27",
    below: true,
    result: 10,
    loq: 10,
    lod: 3,
    uncertainty: 60,
  },
  {
    date: "2026-05-21",
    below: false,
    result: 0.92,
    loq: 0.05,
    lod: 0.017,
    uncertainty: 40,
  },
];
