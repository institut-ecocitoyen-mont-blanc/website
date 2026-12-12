// How the PFAS article writes numbers, units and dates. Everything is built by
// hand, without Intl, so the server and the browser print the same characters.

// No-break spaces, written by their code so they stay visible in the source.
export const NBSP = String.fromCharCode(160);
const THIN = String.fromCharCode(8239);

/** A number the French way: decimal comma, thousands kept on one line. */
export function french(value: number, digits = 0) {
  const [whole, fraction] = value.toFixed(digits).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, THIN);
  return fraction ? `${grouped},${fraction}` : grouped;
}

/**
 * µg/L, as published, to ng/L, as the article counts. Rounded to the
 * thousandth of a nanogramme, so 0.0003 µg/L gives 0.3 exactly.
 */
export const toNg = (microgrammes: number) =>
  Math.round(microgrammes * 1e6) / 1e3;

/** « 20 000 ng/L », from a concentration in ng/L, never split across lines. */
export const ng = (nanogrammes: number, digits = 0) =>
  `${french(nanogrammes, digits)}${NBSP}ng/L`;

const MONTHS = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];

const SHORT_MONTHS = [
  "janv.",
  "févr.",
  "mars",
  "avr.",
  "mai",
  "juin",
  "juil.",
  "août",
  "sept.",
  "oct.",
  "nov.",
  "déc.",
];

/** « mai 2026 », from YYYY-MM-DD. `short` gives « nov. 2025 », for tight labels. */
export function monthYear(date: string, short = false) {
  const [year, month] = date.split("-").map(Number);
  return `${(short ? SHORT_MONTHS : MONTHS)[month - 1]} ${year}`;
}

/** « 21 mai 2026 », from YYYY-MM-DD, the day bound to its month. */
export function day(date: string) {
  const dayOfMonth = Number(date.slice(8));
  return `${dayOfMonth === 1 ? "1er" : dayOfMonth}${NBSP}${monthYear(date)}`;
}
