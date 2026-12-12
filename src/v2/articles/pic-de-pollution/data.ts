// Daily PM10 means at the Passy station, 25 to 31 December 2024, in µg/m³.
//
// Producer: Atmo Auvergne-Rhône-Alpes, published by Geod'air (LCSQA-Ineris),
//   station Passy FR33220, hourly PM10 ("moyenne horaire validée").
// Address: https://www.geodair.fr/donnees/api
// Extracted: December 2024 imported by the Institut's atlas on 2026-12-07,
//   hourly file assembled on 2026-12-12.
// Method: for each day in universal time (00:00 to 24:00 UTC), the mean of the
//   valid hourly values (validity flag 1), kept only when at least 18 of the
//   24 hours are valid, then rounded to the unit. All seven days have 24 valid
//   hours, except 31 December (23). Unrounded means: 42.3, 37.6, 67.4, 74.8,
//   95.5, 89.8, 78.3.
// Check: the maximum, 96 on 29 December, is the daily maximum Atmo gives for
//   Passy in its December 2024 bulletin.
// Around the week: 12 and 15 on 23 and 24 December, 36 on 1 January 2025. All
//   are under 50, as the figure assumes for the days it does not show.
//
// These are measurements at one station. A vigilance is decided on a forecast
// modelled for the whole air basin, on local-time days: the colours the figure
// computes from this series may differ from the ones that were declared.
export const PASSY_DECEMBER_2024 = [
  { day: "mercredi", short: "mer.", date: 25, pm10: 42 },
  { day: "jeudi", short: "jeu.", date: 26, pm10: 38 },
  { day: "vendredi", short: "ven.", date: 27, pm10: 67 },
  { day: "samedi", short: "sam.", date: 28, pm10: 75 },
  { day: "dimanche", short: "dim.", date: 29, pm10: 96 },
  { day: "lundi", short: "lun.", date: 30, pm10: 90 },
  { day: "mardi", short: "mar.", date: 31, pm10: 78 },
] as const;
