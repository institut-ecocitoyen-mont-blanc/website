import { S } from "./sources";

// Local measurements and rules shown by the charts and the sorting game.
// They are constants: nothing is fetched when the page renders. Each block
// names its producer, its address and the day it was read.

const NBSP = String.fromCharCode(160);

/** Short name of Escherichia coli, kept on one line. */
export const ECOLI = `E.${NBSP}coli`;

/** The volume bacteria are counted in, kept on one line. */
export const ML100 = `100${NBSP}mL`;

// ── Bathing ──
// Escherichia coli in the six 2026 samples of the bathing site « Passy Îles »
// (lac de Passy), per 100 mL. `below` marks a result published as « < 15 ».
// `grade` is the qualification of the sample given on the site sheet.
// Producer: ministère chargé de la santé (contrôle sanitaire des baignades).
// https://baignades.sante.gouv.fr/baignades/consultSite.do?annee=2026&dptddass=074&isite=074003360&plv=all&site=074003360
// Read on 12 December 2026.
export const PASSY_ILES_2026: {
  date: string;
  ecoli: number;
  below: boolean;
  grade: "bon" | "moyen";
}[] = [
  { date: "15 juin", ecoli: 15, below: true, grade: "bon" },
  { date: "30 juin", ecoli: 15, below: true, grade: "bon" },
  { date: "16 juillet", ecoli: 61, below: false, grade: "bon" },
  { date: "30 juillet", ecoli: 110, below: false, grade: "moyen" },
  { date: "13 août", ecoli: 46, below: false, grade: "bon" },
  { date: "27 août", ecoli: 45, below: false, grade: "bon" },
];

/** Marks drawn across the samples, in E. coli per 100 mL (fresh water). */
export const BATHING_MARKS = {
  // Above it, the ministry's grid calls a single sample « moyen ».
  sample: 100,
  // Class « excellente » of directive 2006/7/CE, judged at the 95th percentile
  // of four seasons, not on one sample.
  excellent: 500,
};

// ── Rivers ──
// The six monitoring stations of the ten communes with a 2026 assessment.
// `potential` is true for a heavily modified water body, whose ecological
// result is called a « potentiel ».
// Producer: agence de l'eau Rhône Méditerranée Corse, export « état des cours
// d'eau », Haute-Savoie.
// https://www.rhone-mediterranee.eaufrance.fr/streams-quality-data/export-data-search
// Downloaded on 12 December 2026.
export const RIVER_STATES_2026: {
  code: string;
  river: string;
  place: string;
  ecological: "bon" | "moyen";
  potential: boolean;
  chemical: "bon" | "non atteint";
  downgrader?: string;
}[] = [
  {
    code: "06820171",
    river: "Bon Nant",
    place: "Saint-Gervais-les-Bains",
    ecological: "bon",
    potential: false,
    chemical: "bon",
  },
  {
    code: "06135350",
    river: "Planay",
    place: "Megève",
    ecological: "bon",
    potential: false,
    chemical: "bon",
  },
  {
    code: "06061475",
    river: "Ugine",
    place: "Passy",
    ecological: "bon",
    potential: false,
    chemical: "non atteint",
    downgrader: "benzo(a)pyrène",
  },
  {
    code: "06580009",
    river: "Arve",
    place: "Passy, point 1",
    ecological: "moyen",
    potential: true,
    chemical: "non atteint",
    downgrader: "benzo(a)pyrène",
  },
  {
    code: "06580010",
    river: "Arve",
    place: "Passy, point 2",
    ecological: "moyen",
    potential: true,
    chemical: "non atteint",
    downgrader: "benzo(a)pyrène",
  },
  {
    code: "06061000",
    river: "Arve",
    place: "Magland, en aval de Sallanches",
    ecological: "moyen",
    potential: true,
    chemical: "bon",
  },
];

// ── Tap water ──
// Conclusion of the latest published sample of each of the 42 distribution
// networks of the ten communes. Samples dated 30 March to 1 September 2026.
// One sample per network: a snapshot, not a yearly review.
// Producer: ministère chargé de la santé (contrôle sanitaire), served by
// Hub'Eau.
// https://hubeau.eaufrance.fr/api/v1/qualite_eau_potable/resultats_dis?code_reseau=CODE&size=1&sort=desc
// Queried on 12 December 2026.
export const NETWORKS_LATEST = {
  total: 42,
  /** Within every limit and every reference. */
  compliant: 17,
  /** Within every limit, outside at least one reference. */
  referenceOnly: 22,
  /** Above a bacteriological limit. */
  limitExceeded: 3,
};

// ── The sorting game ──

/** The three controls, and what « counting » means in each. */
export const REGIMES = [
  { id: "baignade", label: "Baignade", verdict: "le classement" },
  { id: "riviere", label: "Rivière", verdict: "l’état de la rivière" },
  { id: "robinet", label: "Robinet", verdict: "limites et références" },
] as const;

export type RegimeId = (typeof REGIMES)[number]["id"];

interface Rule {
  /** Does this measurement enter the verdict of the control? */
  counts: boolean;
  /** The threshold when it counts, the reason when it does not. */
  text: string;
  refs?: number[];
}

export interface SortCard {
  id: string;
  name: string;
  /** A Latin name, set in italics. */
  latin?: boolean;
  /** What the measurement is, in one line. */
  what: string;
  rules: Record<RegimeId, Rule>;
  /** A dated measurement from the territory. */
  local: { text: string; refs: number[] };
}

const TWO_BACTERIA: Rule = {
  counts: false,
  text: "Le classement ne retient que deux bactéries.",
  refs: [S.bathingOrg],
};
const NO_CHEMISTRY: Rule = {
  counts: false,
  text: "Aucune analyse chimique n’entre dans le classement.",
  refs: [S.bathingHow],
};
const NO_BACTERIA: Rule = {
  counts: false,
  text: "Ni l’état écologique ni l’état chimique ne comptent de bactéries.",
  refs: [S.waterDirective, S.riverRules],
};
const NOT_A_TAP_THRESHOLD: Rule = {
  counts: false,
  text: "Aucune limite ni référence de qualité du robinet ne porte sur cette mesure.",
};

// Which control takes each measurement into account, and with which
// threshold: directives 2006/7/CE (bathing), 2008/105/CE and arrêté du 25
// janvier 2010 (rivers), directive (UE) 2020/2184 and the ministry's database
// served by Hub'Eau (tap water). Local examples: same extractions as above,
// plus the 2025 samples of the network « Principale de Passy » (code
// 074002403) and the 2024 sheet of the bathing site « Passy Cavettaz ».
// All read on 12 December 2026.
export const SORT_CARDS: SortCard[] = [
  {
    id: "ecoli",
    name: "Escherichia coli",
    latin: true,
    what: "Une bactérie dont la présence signale une contamination d’origine fécale.",
    rules: {
      baignade: {
        counts: true,
        text: `Classement « excellente » : 500 pour ${ML100} au plus, dans 95 % des cas, sur quatre étés.`,
        refs: [S.bathingDirective],
      },
      riviere: NO_BACTERIA,
      robinet: {
        counts: true,
        text: `Limite de qualité : 0 pour ${ML100}.`,
        refs: [S.tapDirective],
      },
    },
    local: {
      text: `Lac de Passy, site des Îles, 30 juillet 2026 : 110 pour ${ML100}, et le site reste classé « Excellent ». Réseau principal de Passy, 23 juin 2025 : moins de 1 pour ${ML100}.`,
      refs: [S.bathingPassy, S.hubeauTap],
    },
  },
  {
    id: "invertebres",
    name: "Invertébrés du fond",
    what: "Les petits animaux sans colonne vertébrale qui vivent au fond de l’eau.",
    rules: {
      baignade: TWO_BACTERIA,
      riviere: {
        counts: true,
        text: "État écologique : on relève les espèces présentes et leur abondance, puis on calcule un indice, l’I2M2.",
        refs: [S.waterDirective, S.riverRules],
      },
      robinet: NOT_A_TAP_THRESHOLD,
    },
    local: {
      text: "Bon Nant à Saint-Gervais-les-Bains, évaluation 2026 : invertébrés en « très bon » état. Ugine à Passy : « bon ».",
      refs: [S.riverStates],
    },
  },
  {
    id: "nitrates",
    name: "Nitrates",
    what: "Une substance dissoute, mesurée en milligrammes par litre.",
    rules: {
      baignade: NO_CHEMISTRY,
      riviere: {
        counts: true,
        text: "État écologique : 50 mg/L au plus pour le bon état.",
        refs: [S.riverRules],
      },
      robinet: {
        counts: true,
        text: "Limite de qualité : 50 mg/L, le même chiffre qu’en rivière.",
        refs: [S.tapDirective],
      },
    },
    local: {
      text: "Réseau principal de Passy, 23 juin 2025 : 0,6 mg/L. Dans un autre réseau du territoire, 3 août 2026 : 2,6 mg/L.",
      refs: [S.hubeauTap],
    },
  },
  {
    id: "temperature",
    name: "Température de l’eau",
    what: "En degrés Celsius, au moment du prélèvement.",
    rules: {
      baignade: {
        counts: false,
        text: "Ce n’est pas un paramètre réglementé de la baignade.",
        refs: [S.bathingHow],
      },
      riviere: {
        counts: true,
        text: "État écologique : 21,5 °C au plus pour le bon état, dans les eaux à truites.",
        refs: [S.riverRules],
      },
      robinet: {
        counts: true,
        text: "Référence de qualité : 25 °C au plus. C’est un témoin de fonctionnement, pas une limite sanitaire.",
        refs: [S.hubeauTap, S.tapControl],
      },
    },
    local: {
      text: "Bon Nant à Saint-Gervais-les-Bains, évaluation 2026 : température en « très bon » état. Réseau principal de Passy, 23 juin 2025 : 6,5 °C. Dans un autre réseau du territoire, 3 août 2026 : 26,9 °C. La référence est dépassée, les limites sont respectées.",
      refs: [S.riverStates, S.hubeauTap],
    },
  },
  {
    id: "enterocoques",
    name: "Entérocoques intestinaux",
    what: "Des bactéries qui signalent, elles aussi, une contamination d’origine fécale.",
    rules: {
      baignade: {
        counts: true,
        text: `Classement « excellente » : 200 pour ${ML100} au plus, dans 95 % des cas, sur quatre étés.`,
        refs: [S.bathingDirective],
      },
      riviere: NO_BACTERIA,
      robinet: {
        counts: true,
        text: `Limite de qualité : 0 pour ${ML100}.`,
        refs: [S.tapDirective],
      },
    },
    local: {
      text: `Site de la Cavettaz, à Passy, 18 juillet 2024 : 290 pour ${ML100}, prélèvement « moyen », et le site est resté classé « Excellent ». Dans un réseau d’eau potable du territoire, 31 août 2026 : 1 pour ${ML100}, prélèvement non conforme.`,
      refs: [S.bathingCavettaz, S.hubeauTap],
    },
  },
  {
    id: "diatomees",
    name: "Diatomées",
    what: "Des algues microscopiques.",
    rules: {
      baignade: TWO_BACTERIA,
      riviere: {
        counts: true,
        text: "État écologique : elles ont leur indice, l’IBD.",
        refs: [S.riverRules],
      },
      robinet: NOT_A_TAP_THRESHOLD,
    },
    local: {
      text: "Arve à Passy, point 1, évaluation 2026 : diatomées classées « moyen », comme le potentiel écologique du point. Bon Nant à Saint-Gervais-les-Bains : « très bon ».",
      refs: [S.riverStates],
    },
  },
  {
    id: "benzoapyrene",
    name: "Benzo(a)pyrène",
    what: "Un hydrocarbure aromatique polycyclique.",
    rules: {
      baignade: NO_CHEMISTRY,
      riviere: {
        counts: true,
        text: "État chimique : 0,00017 µg/L au plus, en moyenne sur l’année.",
        refs: [S.eqsDirective],
      },
      robinet: {
        counts: true,
        text: "Limite de qualité : 0,010 µg/L, soit environ 60 fois la norme de la rivière.",
        refs: [S.tapDirective],
      },
    },
    local: {
      text: "Évaluation 2026 : c’est la substance qui empêche l’Ugine et deux points de l’Arve, à Passy, d’atteindre le bon état chimique.",
      refs: [S.riverStates],
    },
  },
  {
    id: "ph",
    name: "pH",
    what: "L’acidité de l’eau.",
    rules: {
      baignade: {
        counts: false,
        text: "L’ARS peut le mesurer en plus des deux bactéries, mais il n’entre pas dans le classement.",
        refs: [S.bathingHow],
      },
      riviere: {
        counts: true,
        text: "État écologique : pour le bon état, le pH ne descend pas sous 6 et ne dépasse pas 9.",
        refs: [S.riverRules],
      },
      robinet: {
        counts: true,
        text: "Référence de qualité : entre 6,5 et 9.",
        refs: [S.hubeauTap],
      },
    },
    local: {
      text: "Bon Nant à Saint-Gervais-les-Bains, évaluation 2026 : acidification en « bon » état.",
      refs: [S.riverStates],
    },
  },
  {
    id: "oxygene",
    name: "Oxygène dissous",
    what: "L’oxygène que contient l’eau, en milligrammes par litre.",
    rules: {
      baignade: {
        counts: false,
        text: "Ce n’est pas un paramètre réglementé de la baignade.",
        refs: [S.bathingHow],
      },
      riviere: {
        counts: true,
        text: "État écologique : 6 mg/L au moins pour le bon état.",
        refs: [S.riverRules],
      },
      robinet: NOT_A_TAP_THRESHOLD,
    },
    local: {
      text: "Bon Nant à Saint-Gervais-les-Bains, évaluation 2026 : oxygène en « très bon » état.",
      refs: [S.riverStates],
    },
  },
];
