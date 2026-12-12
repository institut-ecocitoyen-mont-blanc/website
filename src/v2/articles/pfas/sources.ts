import type { SourceEntry } from "../types";

const CONSULTED = "consulté le 12 décembre 2026";

// The sources of the PFAS article, in the order they are numbered. The article
// and its figures point to them by name, through REF, so a source can be added
// or moved without renumbering by hand.
const LIST = {
  nappes: {
    publisher: "Hub’Eau (OFB, BRGM)",
    title: "Qualité des nappes d’eau souterraine, données de la base ADES",
    href: "https://hubeau.eaufrance.fr/page/api-qualite-nappes",
    date: CONSULTED,
    note: "Analyses de PFAS des dix communes, de 2017 à 2026. Producteurs : Agence de l’eau Rhône Méditerranée Corse (forage BSS001SGSB, à Sallanches) et ARS de la Haute-Savoie (19 captages).",
  },
  robinet: {
    publisher: "Hub’Eau (OFB, BRGM)",
    title:
      "Qualité de l’eau potable, résultats du contrôle sanitaire (base SISE-Eaux du ministère de la Santé)",
    href: "https://hubeau.eaufrance.fr/page/api-qualite-eau-potable",
    date: CONSULTED,
    note: "Analyses de PFAS des dix communes, de février 2025 à juillet 2026.",
  },
  rivieres: {
    publisher: "Hub’Eau (OFB, BRGM)",
    title: "Qualité des cours d’eau, données de la base Naïades",
    href: "https://hubeau.eaufrance.fr/page/api-qualite-cours-deau",
    date: CONSULTED,
    note: "Analyses de PFAS des stations des dix communes, de 2015 à 2025, et de la station du Chamberon à Cluses (06001091, producteur : SM3A).",
  },
  ministere: {
    publisher: "Ministère de la Transition écologique",
    title: "PFAS : surveillance de l’état des eaux de la France",
    href: "https://www.ecologie.gouv.fr/politiques-publiques/pfas-surveillance-letat-eaux-france",
    date: "mis à jour le 7 octobre 2026",
  },
  arsSavoir: {
    publisher: "ARS Auvergne-Rhône-Alpes",
    title: "PFAS, ce qu’il faut savoir",
    href: "https://www.auvergne-rhone-alpes.ars.sante.fr/pfas-ce-quil-faut-savoir",
    date: "1er décembre 2026",
  },
  arsEau: {
    publisher: "ARS Auvergne-Rhône-Alpes",
    title: "PFAS : surveillance dans l’eau de consommation",
    href: "https://www.auvergne-rhone-alpes.ars.sante.fr/pfas-surveillance-dans-leau-de-consommation",
    date: "9 juillet 2026",
  },
  efsa: {
    publisher: "Autorité européenne de sécurité des aliments (EFSA)",
    title: "PFAS in food: EFSA assesses risks and sets tolerable intake",
    href: "https://www.efsa.europa.eu/en/news/pfas-food-efsa-assesses-risks-and-sets-tolerable-intake",
    date: "17 septembre 2020",
    note: "En anglais.",
  },
  circ: {
    publisher: "Centre international de recherche sur le cancer (CIRC)",
    title:
      "IARC Monographs evaluate the carcinogenicity of perfluorooctanoic acid (PFOA) and perfluorooctanesulfonic acid (PFOS)",
    href: "https://www.iarc.who.int/news-events/iarc-monographs-evaluate-the-carcinogenicity-of-perfluorooctanoic-acid-pfoa-and-perfluorooctanesulfonic-acid-pfos/",
    date: "1er décembre 2023",
    note: "En anglais.",
  },
  esteban: {
    publisher: "Santé publique France",
    title:
      "Imprégnation de la population française par les composés perfluorés : programme national de biosurveillance, Esteban 2014-2016",
    href: "https://www.santepubliquefrance.fr/determinants-de-sante/exposition-a-des-substances-chimiques/perturbateurs-endocriniens/documents/rapport-synthese/impregnation-de-la-population-francaise-par-les-composes-perfluores-programme-national-de-biosurveillance-esteban-2014-2016",
    date: "septembre 2019",
  },
  lignesDirectrices: {
    publisher: "Commission européenne",
    title:
      "Lignes directrices techniques relatives aux méthodes d’analyse pour la surveillance des PFAS dans les eaux destinées à la consommation humaine (C/2024/4910)",
    href: "https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=OJ:C_202404910",
    date: "7 août 2024",
  },
  directiveEauPotable: {
    publisher: "Union européenne",
    title:
      "Directive (UE) 2020/2184 relative à la qualité des eaux destinées à la consommation humaine",
    href: "https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:32020L2184",
    date: "16 décembre 2020",
    note: "Annexe I, partie B : « Somme PFAS », 0,10 µg/L.",
  },
  directiveAnalyses: {
    publisher: "Union européenne",
    title:
      "Directive 2009/90/CE établissant des spécifications techniques pour l’analyse chimique et la surveillance de l’état des eaux",
    href: "https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:32009L0090",
    date: "31 juillet 2009",
    note: "Article 2 : définitions de la limite de détection et de la limite de quantification.",
  },
  directiveRivieres: {
    publisher: "Union européenne",
    title:
      "Directive 2013/39/UE modifiant les directives 2000/60/CE et 2008/105/CE en ce qui concerne les substances prioritaires pour la politique dans le domaine de l’eau",
    href: "https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:32013L0039",
    date: "12 août 2013",
    note: "Annexe I, ligne 35 : norme de qualité environnementale du PFOS, 0,00065 µg/L en moyenne annuelle.",
  },
  dgs: {
    publisher: "Direction générale de la santé",
    title:
      "Instruction n° DGS/EA4/2025/22 relative à la gestion des risques sanitaires liés à la présence de composés perfluorés (PFAS) dans les eaux destinées à la consommation humaine",
    href: "https://aida.ineris.fr/reglementation/instruction-ndeg-dgsea4202522-190225-relative-a-gestion-risques-sanitaires-lies-a",
    date: "19 février 2025",
  },
  conseils: {
    publisher:
      "Ministère de la Transition écologique, document élaboré par la direction générale de la santé",
    title: "PFAS : s’informer pour réduire son exposition",
    href: "https://www.ecologie.gouv.fr/dossiers/pfas/pfas-sinformer-reduire-son-exposition",
    date: "23 avril 2026",
  },
  loi: {
    publisher: "République française",
    title:
      "Loi n° 2025-188 visant à protéger la population des risques liés aux substances perfluoroalkylées et polyfluoroalkylées",
    href: "https://aida.ineris.fr/reglementation/loi-ndeg-2025-188-270225-visant-a-proteger-population-risques-lies-substances",
    date: "27 février 2025",
  },
  decret: {
    publisher: "République française",
    title:
      "Décret n° 2025-1376 relatif à la prévention des risques résultant de l’exposition aux substances perfluoroalkylées et polyfluoroalkylées",
    href: "https://aida.ineris.fr/reglementation/decret-ndeg-2025-1376-281225-relatif-a-prevention-risques-resultant-lexposition",
    date: "28 décembre 2025",
    note: "Il laisse douze mois pour écouler les stocks fabriqués avant l’interdiction.",
  },
  laboratoires: {
    publisher: "République française",
    title:
      "Arrêté du 30 juillet 2026 modifiant l’arrêté du 5 juillet 2016 relatif aux conditions d’agrément des laboratoires pour la réalisation des prélèvements et des analyses du contrôle sanitaire des eaux",
    href: "https://aida.ineris.fr/reglementation/arrete-300726-modifiant-larrete-5-juillet-2016-relatif-conditions-dagrement",
  },
  stations: {
    publisher: "République française",
    title:
      "Arrêté du 3 septembre 2025 relatif à l’analyse de substances per- et polyfluoroalkylées dans les eaux en entrée et sortie de stations de traitement des eaux usées urbaines",
    href: "https://aida.ineris.fr/reglementation/arrete-030925-relatif-a-lanalyse-substances-per-polyfluoroalkylees-eaux-entree",
    date: "modifié le 20 avril 2026",
  },
  brgm: {
    publisher: "BRGM",
    title: "Polluants éternels : comment surveiller les PFAS dans les eaux ?",
    href: "https://www.brgm.fr/fr/actualite/article/polluants-eternels-comment-surveiller-pfas-eaux",
    date: "29 mai 2024",
  },
  inrs: {
    publisher: "INRS",
    title:
      "Pfas ou polluants éternels et santé au travail : explications de l’INRS",
    href: "https://www.inrs.fr/actualites/pfas-polluants-eternels-explications.html",
    date: "mis à jour le 5 avril 2024",
  },
} satisfies Record<string, SourceEntry>;

type SourceId = keyof typeof LIST;

export const SOURCES: SourceEntry[] = Object.values(LIST);

/** The number of each source, as `<Ref n>` expects it. */
export const REF = Object.fromEntries(
  Object.keys(LIST).map((id, index) => [id, index + 1]),
) as Record<SourceId, number>;
