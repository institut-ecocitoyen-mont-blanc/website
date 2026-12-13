/** The seven colleges of the Institut's governance and the role of each. */
export const COLLEGES = [
  {
    id: "habitants",
    title: "Habitants",
    votes: true,
    years: 3,
    roles: [
      "Représenter l’ensemble des habitants, dans la diversité des communes et des profils.",
      "Écouter les attentes des habitants et faire remonter les préoccupations du territoire.",
      "Restituer une information scientifique validée par l’Institut.",
      "Faire participer la population aux protocoles de sciences participatives.",
    ],
  },
  {
    id: "scientifiques",
    title: "Scientifiques",
    votes: true,
    years: 3,
    roles: [
      "Représenter les chercheuses et chercheurs membres de l’Institut.",
      "Aider à identifier les questions scientifiques pouvant être traitées par l’Institut.",
      "Développer une connaissance scientifique indépendante sur les impacts des pollutions sur la santé.",
    ],
  },
  {
    id: "jeunes",
    title: "Jeunes",
    votes: true,
    years: 2,
    roles: [
      "Sensibiliser les établissements scolaires et les jeunes du territoire.",
      "Relayer sur les réseaux sociaux l’information scientifique validée par l’Institut.",
    ],
  },
  {
    id: "sante",
    title: "Praticiens de santé",
    votes: true,
    years: 3,
    roles: [
      "Représenter les praticiens de santé médicaux et paramédicaux, hors médecines parallèles ou douces.",
      "Informer le public, les décideurs et les professionnels à partir de la littérature scientifique.",
      "Mettre en place des études locales et partager de façon transparente les connaissances sur les impacts sanitaires des polluants.",
    ],
  },
  {
    id: "experts",
    title: "Experts",
    votes: false,
    years: 3,
    roles: [
      "Apporter des connaissances techniques liées à leur domaine d’expertise ou à des études privées issues de laboratoires industriels ou agricoles.",
      "Éclairer, par un avis technique, la façon dont les données scientifiques s’appliquent au contexte local.",
    ],
  },
  {
    id: "entreprises",
    title: "Entreprises",
    votes: true,
    years: 3,
    roles: [
      "Promouvoir la diminution des pollutions et les projets pour la santé et la nature en entreprise.",
      "Représenter les entreprises et en engager de nouvelles dans l’Institut.",
      "Faciliter une communication transparente en partageant les données et études utiles à la connaissance scientifique.",
    ],
  },
  {
    id: "associations",
    title: "Associations",
    votes: true,
    years: 3,
    roles: [
      "Représenter les associations adhérentes et encourager l’engagement d’associations locales dans l’Institut.",
      "Relayer les actions et documents officiels de l’Institut auprès des citoyens adhérents ou accueillis par les associations.",
    ],
  },
] as const;

export type CollegeId = (typeof COLLEGES)[number]["id"];

/** What every member commits to, whatever the college. */
export const MEMBER_DUTIES = [
  "Participer à la vie de l’association : événements, réunions inter-collèges, conseil d’administration et assemblées générales.",
  "Représenter les intérêts et les opinions diverses des personnes du collège, et non une opinion personnelle.",
  "Prendre connaissance des comptes rendus et des informations transmises par l’Institut.",
  "Respecter la charte et le règlement intérieur.",
];
