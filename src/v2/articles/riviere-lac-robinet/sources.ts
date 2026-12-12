import type { SourceEntry } from "../types";

// The sources of the article, in the order they are first cited, which is
// also the order of the list at the bottom of the page. `S` gives each one
// its number, so a <Ref> names its source instead of relying on a position
// that moves when an entry is added.
const ENTRIES = {
  tapDirective: {
    publisher: "Parlement européen et Conseil",
    title:
      "Directive (UE) 2020/2184 relative à la qualité des eaux destinées à la consommation humaine",
    href: "https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:32020L2184",
    date: "16 décembre 2020",
  },
  hubeauTap: {
    publisher: "Hub’Eau (OFB, BRGM)",
    title: "API « Qualité de l’eau potable »",
    href: "https://hubeau.eaufrance.fr/page/api-qualite-eau-potable",
    date: "données extraites le 12 décembre 2026",
    note: "Résultats du contrôle sanitaire du ministère chargé de la santé pour les 42 réseaux des dix communes : dernier prélèvement publié de chacun, et prélèvements de 2025 du réseau principal de Passy.",
  },
  bathingOrg: {
    publisher: "Ministère chargé de la santé",
    title: "Organisation du contrôle de la qualité des eaux de baignade",
    href: "https://baignades.sante.gouv.fr/editorial/fr/controle/organisation.html",
    date: "27 août 2019",
  },
  bathingHow: {
    publisher: "Ministère chargé de la santé",
    title: "Eaux de baignade : réalisation du contrôle",
    href: "https://baignades.sante.gouv.fr/editorial/fr/controle/realisation.html",
    date: "27 août 2019",
  },
  tapControl: {
    publisher: "Ministère chargé de la santé",
    title: "Le contrôle de la qualité de l’eau du robinet",
    href: "https://sante.gouv.fr/sante-et-environnement/eaux/article/le-controle-de-la-qualite-de-l-eau-du-robinet",
    date: "mise à jour du 29 novembre 2023",
    note: "Page lue dans sa copie d’archive du 24 janvier 2025.",
  },
  bathingDirective: {
    publisher: "Parlement européen et Conseil",
    title:
      "Directive 2006/7/CE concernant la gestion de la qualité des eaux de baignade",
    href: "https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:32006L0007",
    date: "15 février 2006",
  },
  waterDirective: {
    publisher: "Parlement européen et Conseil",
    title:
      "Directive 2000/60/CE établissant un cadre pour une politique communautaire dans le domaine de l’eau",
    href: "https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:32000L0060",
    date: "23 octobre 2000",
  },
  riverRules: {
    publisher: "INERIS (AIDA)",
    title:
      "Arrêté du 25 janvier 2010 modifié relatif aux méthodes et critères d’évaluation de l’état écologique, de l’état chimique et du potentiel écologique des eaux de surface",
    href: "https://aida.ineris.fr/reglementation/arrete-250110-relatif-methodes-criteres-devaluation-letat-ecologique-letat-chimique",
    date: "texte consolidé, consulté le 12 décembre 2026",
  },
  basinRivers: {
    publisher: "Portail de bassin Rhône-Méditerranée",
    title: "Surveillance des eaux : cours d’eau",
    href: "https://www.rhone-mediterranee.eaufrance.fr/surveillance-des-eaux/cours-deau",
  },
  bathingPassy: {
    publisher: "Ministère chargé de la santé",
    title: "Eaux de baignade : fiche du site Passy Îles, saison 2026",
    href: "https://baignades.sante.gouv.fr/baignades/consultSite.do?annee=2026&dptddass=074&isite=074003360&plv=all&site=074003360",
    date: "consultée le 12 décembre 2026",
    note: "Classements 2022 à 2026 et prélèvements 2023 à 2026 des trois baignades du territoire : Passy Îles, Passy Cavettaz et Sallanches Ilettes.",
  },
  hubeauRivers: {
    publisher: "Hub’Eau (OFB, BRGM)",
    title: "API « Qualité des cours d’eau », référentiel des stations",
    href: "https://hubeau.eaufrance.fr/page/api-qualite-cours-deau",
    date: "données extraites le 12 décembre 2026",
    note: "29 stations situées dans les contours des dix communes, décompte repris dans l’atlas de l’Institut.",
  },
  riverStates: {
    publisher: "Agence de l’eau Rhône Méditerranée Corse",
    title: "État des cours d’eau : export des stations de Haute-Savoie",
    href: "https://www.rhone-mediterranee.eaufrance.fr/streams-quality-data/export-data-search",
    date: "export du 12 décembre 2026",
    note: "Évaluation 2026 de six stations du territoire.",
  },
  bathingGrades: {
    publisher: "Ministère chargé de la santé",
    title: "Classement des eaux de baignade et qualification des prélèvements",
    href: "https://baignades.sante.gouv.fr/editorial/fr/controle/qualification.html",
    date: "27 août 2019",
  },
  bathingHealth: {
    publisher: "Ministère chargé de la santé",
    title: "La qualité de l’eau de baignade et la santé",
    href: "https://baignades.sante.gouv.fr/editorial/fr/sante/introduction.html",
    date: "27 août 2019",
  },
  bathingCavettaz: {
    publisher: "Ministère chargé de la santé",
    title: "Eaux de baignade : fiche du site Passy Cavettaz, saison 2024",
    href: "https://baignades.sante.gouv.fr/baignades/consultSite.do?annee=2024&dptddass=074&isite=074003361&plv=all&site=074003361",
    date: "consultée le 12 décembre 2026",
  },
  eqsDirective: {
    publisher: "Parlement européen et Conseil",
    title:
      "Directive 2008/105/CE établissant des normes de qualité environnementale dans le domaine de l’eau",
    href: "https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:02008L0105-20130913",
    date: "version consolidée du 13 septembre 2013",
  },
  bathingProfile: {
    publisher:
      "Commune de Passy, profil publié par le ministère chargé de la santé",
    title: "Profil de baignade du lac de Passy",
    href: "https://baignades.sante.gouv.fr/baignades/profil.do?idSite=074003360&codeDept=074",
    date: "août 2011",
  },
  tapResults: {
    publisher: "Ministère chargé de la santé",
    title:
      "Résultats des analyses du contrôle sanitaire des eaux destinées à la consommation humaine, Auvergne-Rhône-Alpes",
    href: "https://orobnat.sante.gouv.fr/orobnat/afficherPage.do?methode=menu&usd=AEP&idRegion=84",
  },
} satisfies Record<string, SourceEntry>;

export const SOURCES: SourceEntry[] = Object.values(ENTRIES);

/** Number of each source in the list, for `<Ref n={S.tapDirective} />`. */
export const S = Object.fromEntries(
  Object.keys(ENTRIES).map((key, index) => [key, index + 1]),
) as Record<keyof typeof ENTRIES, number>;
