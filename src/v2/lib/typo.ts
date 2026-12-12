// A no-break space, written by its code so it stays visible in the source.
const NBSP = String.fromCharCode(160);

// Units a figure must not be separated from at a line break.
const UNITS =
  "µg|ng|mg|µm|pg|kg|km|mL|kWh|GJ|m²|m³|°C|%|fois|€|g\\b|L\\b|m\\b|h\\b|t\\b|ha\\b";
const NUMBER_THEN_UNIT = new RegExp(`(\\d) (?=(?:${UNITS}))`, "g");

/**
 * French spacing: binds « » ? ! : ; to the word they belong to, and a figure
 * to its unit, so a line never starts with a lone punctuation mark or unit.
 */
export const fr = (text: string) =>
  text
    .replace(/ ([?!:;»])/g, `${NBSP}$1`)
    .replace(/« /g, `«${NBSP}`)
    .replace(NUMBER_THEN_UNIT, `$1${NBSP}`);
