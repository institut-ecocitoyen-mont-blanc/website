import { ATLAS_PRESETS, atlasHref } from "@/v2/nav";
import type { SourceEntry } from "../types";

// The sources of the article, in the order of the list at the bottom of the
// page. `S` gives each one its number, so a <Ref> names its source instead of
// relying on a position that moves when an entry is added.
const ENTRIES = {
  whoSummary: {
    publisher: "Organisation mondiale de la santé",
    title:
      "Lignes directrices OMS relatives à la qualité de l’air : résumé d’orientation",
    href: "https://iris.who.int/handle/10665/346555",
    date: "2021",
  },
  whoReport: {
    publisher: "Organisation mondiale de la santé",
    title: "WHO global air quality guidelines",
    href: "https://iris.who.int/handle/10665/345329",
    date: "22 septembre 2021",
    note: "Rapport complet, en anglais : la méthode, et la comparaison avec les niveaux de 2005.",
  },
  directive2024: {
    publisher: "Parlement européen et Conseil",
    title:
      "Directive (UE) 2024/2881 concernant la qualité de l’air ambiant et un air pur pour l’Europe",
    href: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=OJ:L_202402881",
    date: "23 octobre 2024",
  },
  proposal2022: {
    publisher: "Commission européenne",
    title:
      "Proposition de directive concernant la qualité de l’air ambiant et un air pur pour l’Europe, COM(2022) 542",
    href: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:52022PC0542",
    date: "26 octobre 2022",
  },
  directive2008: {
    publisher: "Parlement européen et Conseil",
    title:
      "Directive 2008/50/CE concernant la qualité de l’air ambiant et un air pur pour l’Europe",
    href: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32008L0050",
    date: "21 mai 2008",
  },
  directive2004: {
    publisher: "Parlement européen et Conseil",
    title:
      "Directive 2004/107/CE concernant l’arsenic, le cadmium, le mercure, le nickel et les hydrocarbures aromatiques polycycliques dans l’air ambiant",
    href: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32004L0107",
    date: "15 décembre 2004",
  },
  passy: {
    publisher: "Geod’air et Atmo Auvergne-Rhône-Alpes",
    title: "station de Passy, moyennes annuelles 2013-2025",
    href: atlasHref(ATLAS_PRESETS.air),
    date: "données extraites le 1er décembre 2026",
    note: "Données reprises dans l’atlas de l’Institut. Résultats susceptibles de révision.",
  },
  atmoPlan: {
    publisher: "Atmo Auvergne-Rhône-Alpes",
    title: "Évaluation quantitative du PPA de la vallée de l’Arve",
    href: "https://www.ppa-arve.fr/wp-content/uploads/2025/10/Rapport_evaluation_PPA_Arve.pdf",
    date: "octobre 2024",
  },
  court2019: {
    publisher: "Cour de justice de l’Union européenne",
    title: "arrêt Commission contre France, affaire C-636/18",
    href: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:62018CJ0636",
    date: "24 octobre 2019",
  },
  council2020: {
    publisher: "Conseil d’État",
    title: "décision n° 428409",
    href: "https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2020-07-10/428409",
    date: "10 juillet 2020",
  },
  prefect2025: {
    publisher: "Préfète de la Haute-Savoie",
    title:
      "Arrêté n° PAIC-2025-0086 modifiant l’arrêté d’approbation du plan de protection de l’atmosphère de la vallée de l’Arve",
    href: "https://www.ppa-arve.fr/wp-content/uploads/2025/11/20251028-DEC-APpoursuitePPA-resserre.pdf",
    date: "28 octobre 2025",
  },
  code: {
    publisher: "Code de l’environnement",
    title: "article L. 221-1 : normes de qualité de l’air",
    href: "https://aida.ineris.fr/reglementation/livre-ii-milieux-physiques-partie-legislative",
    note: "Version lue sur AIDA, la base réglementaire de l’INERIS, le 12 décembre 2026.",
  },
  tapOrder: {
    publisher: "Journal officiel",
    title:
      "Arrêté du 11 janvier 2007 relatif aux limites et références de qualité des eaux brutes et des eaux destinées à la consommation humaine",
    href: "https://aida.ineris.fr/reglementation/arrete-110107-relatif-limites-references-qualite-eaux-brutes-eaux-destinees-a",
    note: "Version modifiée en dernier lieu le 30 décembre 2022, lue sur AIDA.",
  },
  tapMinistry: {
    publisher: "Ministère chargé de la santé",
    title: "Le contrôle de la qualité de l’eau du robinet",
    href: "https://sante.gouv.fr/sante-et-environnement/eaux/article/le-controle-de-la-qualite-de-l-eau-du-robinet",
    date: "29 novembre 2023",
    note: "Lu dans une copie d’archive du 24 janvier 2025.",
  },
  waterDirective: {
    publisher: "Parlement européen et Conseil",
    title:
      "Directive 2000/60/CE établissant un cadre pour une politique communautaire dans le domaine de l’eau",
    href: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32000L0060",
    date: "23 octobre 2000",
  },
  soils: {
    publisher: "Ministère chargé de la transition écologique",
    title: "Sites et sols pollués",
    href: "https://www.ecologie.gouv.fr/politiques-publiques/sites-sols-pollues",
    date: "mis à jour le 28 juillet 2025",
  },
} satisfies Record<string, SourceEntry>;

export const SOURCES: SourceEntry[] = Object.values(ENTRIES);

/** Number of each source in the list, for `<Ref n={S.directive2024} />`. */
export const S = Object.fromEntries(
  Object.keys(ENTRIES).map((key, index) => [key, index + 1]),
) as Record<keyof typeof ENTRIES, number>;
