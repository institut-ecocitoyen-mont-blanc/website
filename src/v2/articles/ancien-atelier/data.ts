// Local counts behind the article. Nothing is fetched at render time.

/**
 * Establishments listed by the State's map of former industrial sites and
 * service activities (CASIAS) in the ten communes of the Pays du Mont-Blanc.
 *
 * Producer: Géorisques (ministry in charge of the environment and BRGM),
 * API v1, service SSP.
 * Address: https://www.georisques.gouv.fr/api/v1/ssp/casias?code_insee=74083,74085,74089,74099,74103,74173,74208,74215,74236,74256
 * Extracted on 12 December 2026.
 *
 * The other counts the article quotes come from the same producer, for the
 * same communes, on the same day:
 * - `/api/v1/ssp/instructions`: 9 sites followed by the administration for a
 *   suspected or proven pollution;
 * - `/api/v1/ssp/conclusions_sis`: 1 soil information sector, in Passy;
 * - 30 CASIAS establishments whose `nom_etablissement` contains « décollet »,
 *   22 of them in Sallanches.
 *
 * The Institut's own inventory was read the same day in the file the atlas
 * publishes (updated on 9 December 2026): 85 mapped places, of which 62 are
 * current activities, 21 past ones and 2 unspecified. Its 21 mapped
 * bar-turning workshops are all current.
 * https://institut-ecocitoyen-mont-blanc.github.io/iec-atlas-data/data/inventory.json
 */
export const CASIAS_BY_COMMUNE: [commune: string, sites: number][] = [
  ["Sallanches", 127],
  ["Passy", 81],
  ["Saint-Gervais-les-Bains", 48],
  ["Megève", 45],
  ["Domancy", 11],
  ["Combloux", 10],
  ["Les Contamines-Montjoie", 9],
  ["Praz-sur-Arly", 9],
  ["Demi-Quartier", 6],
  ["Cordon", 3],
];

/** 349 on 12 December 2026. */
export const CASIAS_TOTAL = CASIAS_BY_COMMUNE.reduce(
  (total, [, sites]) => total + sites,
  0,
);
