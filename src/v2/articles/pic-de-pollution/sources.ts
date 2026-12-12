import { ATLAS_PRESETS, atlasHref } from "@/v2/nav";
import type { SourceEntry } from "../types";

const PREFECTURE = "Préfecture de la Haute-Savoie";
const ATMO = "Atmo Auvergne-Rhône-Alpes";
const MINISTERE = "Ministère chargé de la santé";

// The sources of the article, in the order they are listed. The article and its
// figure refer to them by name, so a source can be added without renumbering.
const ENTRIES = {
  grille: {
    publisher: PREFECTURE,
    title:
      "Seuils de déclenchement des procédures en cas d’épisode de pollution",
    href: "https://www.haute-savoie.gouv.fr/Actions-de-l-Etat/Prevenir-le-risque-et-se-proteger/Air/Gestion-des-episodes-de-pollution/Seuils-de-declenchement",
    date: "mis à jour le 14 avril 2026",
  },
  arrete: {
    publisher: PREFECTURE,
    title:
      "Arrêté n° PAIC-2025-0051 relatif aux procédures préfectorales d’information-recommandation et d’alerte du public en cas d’épisode de pollution de l’air ambiant",
    href: "https://www.haute-savoie.gouv.fr/contenu/telechargement/46468/295684/file/2025-0051_ap_pollution_air_ambiant_74.pdf",
    date: "11 juillet 2025",
  },
  vallee: {
    publisher: PREFECTURE,
    title: "Vallée de l’Arve : les mesures par niveau d’épisode",
    href: "https://www.haute-savoie.gouv.fr/Actions-de-l-Etat/Prevenir-le-risque-et-se-proteger/Air/Gestion-des-episodes-de-pollution/Vallee-de-l-Arve",
    date: "mis à jour le 4 mai 2026",
  },
  cadre: {
    publisher: "Préfecture de la zone de défense et de sécurité Sud-Est",
    title:
      "Document-cadre zonal relatif aux procédures préfectorales en cas d’épisodes de pollution de l’air ambiant, annexes",
    href: "https://www.auvergne-rhone-alpes.developpement-durable.gouv.fr/IMG/pdf/3_-_annexe_dcz_2024.pdf",
    date: "12 février 2024",
    note: "Annexe 7 : recommandations sanitaires et comportementales.",
  },
  sante: {
    publisher: MINISTERE,
    title: "Recommandations en cas d’épisode de pollution",
    href: "https://sante.gouv.fr/sante-et-environnement/air-exterieur/qualite-de-l-air-exterieur-10984/article/recommandations-en-cas-d-episode-de-pollution",
    date: "mis à jour le 9 août 2024",
    note: "Page lue sur une copie archivée le 22 avril 2025.",
  },
  arrete2014: {
    publisher: MINISTERE,
    title:
      "Arrêté du 20 août 2014 relatif aux recommandations sanitaires en vue de prévenir les effets de la pollution de l’air sur la santé",
    href: "https://aida.ineris.fr/reglementation/arrete-200814-relatif-recommandations-sanitaires-vue-prevenir-effets-pollution-lair",
    date: "modifié le 13 mars 2018",
    note: "Texte lu sur AIDA, la base réglementaire de l’INERIS.",
  },
  anses: {
    publisher: "Anses",
    title:
      "Évaluation du bénéfice sanitaire attendu de dispositifs respiratoires dits antipollution",
    href: "https://www.anses.fr/fr/system/files/AIR2015SA0218Ra.pdf",
    date: "avis du 30 mai 2018",
    note: "Lu sur une copie archivée le 31 décembre 2025.",
  },
  hcsp: {
    publisher: "Haut Conseil de la santé publique",
    title:
      "Messages sanitaires à diffuser en cas d’épisodes de pollution de l’air ambiant",
    href: "https://www.hcsp.fr/Explore.cgi/AvisRapportsDomaine?clefr=1355",
    date: "avis du 20 octobre 2023",
  },
  spf: {
    publisher: "Santé publique France",
    title: "Cas particulier des pics de pollution",
    href: "https://www.santepubliquefrance.fr/air/cas-particulier-des-pics-de-pollution",
    date: "mis à jour le 29 janvier 2025",
  },
  effets: {
    publisher: MINISTERE,
    title: "Qualité de l’air : sources de pollution et effets sur la santé",
    href: "https://sante.gouv.fr/sante-et-environnement/air-exterieur/qualite-de-l-air-exterieur-10984/article/qualite-de-l-air-sources-de-pollution-et-effets-sur-la-sante",
    date: "mis à jour le 25 février 2025",
    note: "Page lue sur une copie archivée.",
  },
  bilan2023: {
    publisher: ATMO,
    title:
      "Bilan de la qualité de l’air en Pays du Mont-Blanc, décembre 2023 et bilan annuel 2023",
    href: "https://www.atmo-auvergnerhonealpes.fr/sites/aura/files/medias/documents/2024-02/2023_12_PaysMontBlanc.pdf",
  },
  atmo: {
    publisher: ATMO,
    title: "Gestion d’un épisode de pollution",
    href: "https://www.atmo-auvergnerhonealpes.fr/article/gestion-dun-episode-de-pollution",
    note: "Page consultée le 12 décembre 2026.",
  },
  code: {
    publisher: "Code de l’environnement",
    title: "article R. 221-1 : seuils d’information et d’alerte",
    href: "https://aida.ineris.fr/reglementation/livre-ii-milieux-physiques-titre-ii-air-atmosphere-partie-reglementaire",
    note: "Version consolidée lue sur AIDA, la base réglementaire de l’INERIS.",
  },
  passy: {
    publisher: "Geod’air et Atmo Auvergne-Rhône-Alpes",
    title: "station de Passy, mesures horaires de PM10, décembre 2024",
    href: atlasHref(ATLAS_PRESETS.air),
    note: "Moyennes journalières calculées par l’Institut. Données reprises dans l’atlas de l’Institut.",
  },
  bilan2024: {
    publisher: ATMO,
    title: "Bilan de la qualité de l’air en Pays du Mont-Blanc, décembre 2024",
    href: "https://www.atmo-auvergnerhonealpes.fr/sites/aura/files/medias/documents/2025-02/2024_12_PaysMontBlanc.pdf",
  },
  directive: {
    publisher: "Union européenne",
    title:
      "Directive (UE) 2024/2881 concernant la qualité de l’air ambiant et un air pur pour l’Europe",
    href: "https://eur-lex.europa.eu/eli/dir/2024/2881/oj/fra",
    date: "23 octobre 2024",
  },
  oms: {
    publisher: "Organisation mondiale de la santé",
    title:
      "Lignes directrices mondiales sur la qualité de l’air, questions et réponses (en anglais)",
    href: "https://www.who.int/news-room/questions-and-answers/item/who-global-air-quality-guidelines",
    date: "22 septembre 2021",
  },
  ppa: {
    publisher: ATMO,
    title:
      "Évaluation du plan de protection de l’atmosphère de la vallée de l’Arve",
    href: "https://www.auvergne-rhone-alpes.developpement-durable.gouv.fr/IMG/pdf/2024_rapport_evaluation_ppa_arve.pdf",
    date: "octobre 2024",
  },
} satisfies Record<string, SourceEntry>;

type SourceName = keyof typeof ENTRIES;

export const SOURCES: SourceEntry[] = Object.values(ENTRIES);

/** The number of each source in the list, for `<Ref n={REF.grille} />`. */
export const REF = Object.fromEntries(
  Object.keys(ENTRIES).map((name, index) => [name, index + 1]),
) as Record<SourceName, number>;
