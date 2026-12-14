import { ROUTES } from "@/v2/nav";

/**
 * The glossary of Comprendre: every word the articles explain in a `<Term>`.
 * An article points to an entry by its id, so a word has one definition
 * across the site, and the glossary page lists the articles that use it.
 *
 * Definitions follow the writing guide: short sentences, common words, and
 * local facts only when an article states them with a source.
 */
export interface GlossaryEntry {
  /** The word as the glossary lists it. */
  term: string;
  def: string;
  /** Articles that explain the word in their text rather than in a `<Term>`. */
  articles?: string[];
}

const ENTRIES = {
  astreinte: {
    term: "Astreinte",
    def: "Une somme que le juge fait payer tant que sa décision n’est pas exécutée.",
  },
  "bassin-d-air": {
    term: "Bassin d’air",
    def: "Le territoire sur lequel se décide une vigilance. Celui de la vallée de l’Arve réunit cinq intercommunalités, du Pays Rochois à la vallée de Chamonix, et la commune de Châtillon-sur-Cluses.",
  },
  "benzo-a-pyrene": {
    term: "Benzo(a)pyrène",
    def: "Une molécule de la famille des hydrocarbures aromatiques polycycliques (HAP). Elle se forme quand une combustion est incomplète. Dans l’air, on la dose dans les particules PM10, en nanogrammes par mètre cube (ng/m³). Pour l’eau, elle figure sur la liste européenne des substances prioritaires.",
  },
  brgm: {
    term: "BRGM",
    def: "Bureau de recherches géologiques et minières, un établissement public. Il publie le tableau qui relie chaque activité aux polluants qu’elle a pu laisser.",
  },
  casias: {
    term: "CASIAS",
    def: "Carte des anciens sites industriels et activités de service. L’État la dresse à partir d’archives. Elle se consulte sur le site Géorisques.",
  },
  "chromatographie-spectrometrie-de-masse": {
    term: "Chromatographie couplée à la spectrométrie de masse",
    def: "Méthode d’analyse en deux temps. Une colonne sépare les molécules, qui en sortent une à une. Un spectromètre de masse les identifie ensuite et les dose d’après leur masse.",
  },
  cohorte: {
    term: "Cohorte",
    def: "Un grand groupe de personnes suivies pendant des années, pour relier l’air qu’elles ont respiré à leur santé.",
  },
  "controle-sanitaire": {
    term: "Contrôle sanitaire",
    def: "Les analyses de l’eau du robinet organisées par l’Agence régionale de santé (ARS). Leurs résultats sont publics.",
  },
  "deces-attribuables": {
    term: "Décès attribuables",
    def: "Des décès qui, d’après le calcul, n’auraient pas eu lieu cette année-là si l’air avait été moins chargé. Ce ne sont pas des personnes identifiées.",
  },
  diatomees: {
    term: "Diatomées",
    def: "Des algues microscopiques. Elles servent à calculer un indice de l’état écologique, l’IBD.",
  },
  directive: {
    term: "Directive",
    def: "Un texte européen qui fixe un résultat à atteindre. Chaque État doit ensuite l’inscrire dans son propre droit avant une date fixée : c’est la transposition.",
  },
  fourchette: {
    term: "Fourchette (intervalle de confiance)",
    def: "L’intervalle dans lequel la vraie valeur a de fortes chances de se trouver. Les épidémiologistes l’appellent intervalle de confiance à 95 %.",
  },
  hap: {
    term: "Hydrocarbures aromatiques polycycliques (HAP)",
    def: "Une famille de molécules qui se forment quand une combustion est incomplète. Le benzo(a)pyrène en fait partie.",
  },
  "enterocoques-intestinaux": {
    term: "Entérocoques intestinaux",
    def: "Des bactéries dont la présence dans l’eau signale, comme celle d’Escherichia coli, une contamination d’origine fécale.",
  },
  "indice-atmo": {
    term: "Indice ATMO",
    def: "Indice de communication publié chaque jour, établi à partir de cinq polluants, dont les PM2,5. Il est distinct de la procédure d’épisode de pollution.",
  },
  "inversion-de-temperature": {
    term: "Inversion de température",
    def: "Situation où l’air est plus froid au sol qu’en altitude. L’air du bas ne peut plus monter, et ce qu’il contient reste sur place.",
  },
  invertebres: {
    term: "Invertébrés",
    def: "Les petits animaux sans colonne vertébrale qui vivent au fond de la rivière. On relève les espèces présentes et leur abondance.",
  },
  "limite-de-quantification": {
    term: "Limite de quantification",
    def: "La plus petite concentration qu’un laboratoire sait chiffrer de façon fiable avec sa méthode. En dessous, il écrit « < » suivi de cette limite.",
  },
  micrometre: {
    term: "Micromètre (µm)",
    def: "Un micromètre (µm) vaut un millième de millimètre. Un cheveu mesure environ 70 µm d’épaisseur.",
  },
  microgramme: {
    term: "Microgramme (µg)",
    def: "Un microgramme vaut un millionième de gramme. Le microgramme par litre s’écrit µg/L.",
  },
  "microgramme-par-metre-cube": {
    term: "Microgramme par mètre cube (µg/m³)",
    def: "Microgrammes par mètre cube : la masse de polluant contenue dans un cube d’air d’un mètre de côté. Un microgramme vaut un millionième de gramme.",
  },
  "milligramme-par-kilogramme": {
    term: "Milligramme par kilogramme (mg/kg)",
    def: "Milligrammes par kilogramme : la masse de la substance contenue dans un kilo de terre. Un milligramme par kilo représente un millionième.",
  },
  modelisation: {
    term: "Modélisation",
    def: "Un calcul par ordinateur qui estime les niveaux de pollution sur tout un territoire, et pas seulement là où se trouve une station.",
  },
  "moyenne-journaliere": {
    term: "Moyenne journalière",
    def: "La moyenne des concentrations sur une journée entière, de 0 h à 24 h.",
  },
  "nanogramme-par-litre": {
    term: "Nanogramme par litre (ng/L)",
    def: "Nanogramme par litre : un milliardième de gramme dans un litre d’eau. C’est mille fois plus petit que le microgramme par litre (µg/L) des bulletins officiels.",
  },
  nappe: {
    term: "Nappe",
    def: "Une réserve d’eau souterraine. Celle de l’Arve porte le nom d’« Alluvions de l’Arve et du Giffre ».",
  },
  "niveau-recommande": {
    term: "Niveau recommandé (OMS)",
    def: "Le niveau d’exposition le plus faible pour lequel l’OMS juge prouvés des effets nocifs sur la santé. Il n’a pas de force juridique.",
  },
  "norme-de-qualite": {
    term: "Norme de qualité",
    def: "Concentration à ne pas dépasser pour qu’un cours d’eau soit jugé en bon état. Elle est fixée par l’Union européenne. Pour le PFOS : 0,65 ng/L en moyenne sur l’année.",
  },
  "personnes-sensibles": {
    term: "Personnes sensibles",
    def: "Personnes qui se reconnaissent comme sensibles lors des pics de pollution, ou dont les symptômes apparaissent ou sont amplifiés lors des pics. Par exemple : personnes diabétiques, immunodéprimées, souffrant d’affections neurologiques ou à risque cardiaque, respiratoire, infectieux.",
  },
  pfas: {
    term: "PFAS",
    def: "Sigle anglais de « per- and polyfluoroalkyl substances » : substances per- et polyfluoroalkylées. Une famille de plusieurs milliers de molécules qui contiennent du fluor lié à du carbone.",
  },
  "plan-de-protection-de-l-atmosphere": {
    term: "Plan de protection de l’atmosphère",
    def: "Un plan approuvé par arrêté du préfet, qui fixe les mesures à prendre sur un territoire pour améliorer la qualité de l’air. Celui de la vallée de l’Arve date de 2012. Révisé en 2019, il couvre 41 communes, de La Roche-sur-Foron à Chamonix.",
  },
  pm10: {
    term: "PM10",
    def: "Les particules de 10 micromètres ou moins. Un micromètre vaut un millième de millimètre. Les PM2,5, plus fines, mesurent 2,5 micromètres ou moins.",
  },
  pm25: {
    term: "PM2,5",
    def: "Les particules de 2,5 micromètres ou moins. Elles font partie des PM10. Elles atteignent les alvéoles, au fond des poumons.",
    articles: ["particules-fines"],
  },
  "potentiel-ecologique": {
    term: "Potentiel écologique",
    def: "Pour un cours d’eau classé « fortement modifié », comme l’Arve, l’agence de l’eau parle de potentiel écologique plutôt que d’état écologique.",
  },
  "reseau-d-eau": {
    term: "Réseau d’eau (unité de distribution)",
    def: "Ce que l’ARS appelle une « unité de distribution ». Les dix communes du Pays du Mont-Blanc en comptent 42.",
  },
  rendement: {
    term: "Rendement (chauffage au bois)",
    def: "La part de l’énergie du bois qui chauffe réellement le logement. Le reste est perdu.",
  },
  "risque-relatif": {
    term: "Risque relatif",
    def: "Le rapport entre le risque des personnes les plus exposées et celui des personnes les moins exposées. Un risque relatif de 1,15 veut dire 15 % de risque en plus.",
  },
  "secteur-d-information-sur-les-sols": {
    term: "Secteur d’information sur les sols",
    def: "Terrain où l’État a connaissance d’une pollution des sols. Le plus souvent, c’est ce qui reste après la remise en état d’un site industriel.",
  },
  tfa: {
    term: "TFA",
    def: "Acide trifluoroacétique : l’un des plus petits PFAS, dit « à chaîne ultracourte ». Il est mobile dans l’eau et ne fait pas partie des 20 PFAS contrôlés au robinet.",
  },
} satisfies Record<string, GlossaryEntry>;

/** An entry of the glossary. A typo in an id fails the type check. */
export type GlossaryId = keyof typeof ENTRIES;

export const GLOSSARY: Record<GlossaryId, GlossaryEntry> = ENTRIES;

/** Address of an entry on the glossary page. */
export const glossaryHref = (id: GlossaryId) => `${ROUTES.glossaire}#${id}`;
