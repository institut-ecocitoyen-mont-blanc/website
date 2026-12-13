import Link from "next/link";
import { ATLAS_PRESETS, atlasHref, PAGES } from "@/v2/nav";
import {
  Caption,
  Essentiel,
  Guess,
  HBars,
  Limits,
  More,
  Next,
  NextCard,
  Piege,
  Quiz,
  Ref,
  Reperes,
  Section,
  Sources,
  Term,
  Visual,
} from "../kit";
import {
  articleHref,
  type Article,
  type QuizQuestion,
  type SourceEntry,
} from "../types";
import { CASIAS_BY_COMMUNE, CASIAS_TOTAL } from "./data";
import { SamplingFigure } from "./SamplingFigure";
import { SoilDrawing } from "./SoilDrawing";

const SOURCES: SourceEntry[] = [
  {
    publisher: "Géorisques",
    title: "Sites et sols pollués ou potentiellement pollués",
    href: "https://www.georisques.gouv.fr/sites-et-sols-pollues-ou-potentiellement-pollues",
    date: "consulté le 12 décembre 2026",
  },
  {
    publisher: "Géorisques",
    title: "Dossier expert sur les sites et sols potentiellement pollués",
    href: "https://www.georisques.gouv.fr/consulter-les-dossiers-thematiques/dossier-expert-sur-les-sites-et-sols-potentiellement-pollues",
    date: "consulté le 12 décembre 2026",
  },
  {
    publisher: "Géorisques",
    title:
      "sites et sols pollués recensés dans les dix communes du Pays du Mont-Blanc",
    href: "https://www.georisques.gouv.fr/doc-api",
    date: "données lues le 12 décembre 2026",
    note: "Décomptes faits à partir du service de données de Géorisques.",
  },
  {
    publisher: "Institut Écocitoyen du Pays du Mont-Blanc",
    title: "inventaire participatif des sources de pollution",
    href: atlasHref(ATLAS_PRESETS.sources),
    date: "lu le 12 décembre 2026",
    note: "Données affichées dans l’atlas de l’Institut.",
  },
  {
    publisher: "Ministère chargé de l’environnement",
    title: "Méthodologie nationale de gestion des sites et sols pollués",
    href: "https://ssp-infoterre.brgm.fr/sites/default/files/documents/2022-02/methodo_ssp_2017.pdf",
    date: "avril 2017",
  },
  {
    publisher: "Ministère de la Transition écologique, BRGM, INERIS et ADEME",
    title: "Guide « Diagnostics des sites et sols pollués »",
    href: "https://ssp-infoterre.brgm.fr/sites/default/files/documents/2023-04/2023-04_18_Guide_MTECT_Diagnostics-SSP_1.pdf",
    date: "avril 2023",
  },
  {
    publisher: "Commissariat général au développement durable",
    title: "Les sites et les sols pollués en France",
    href: "https://www.notre-environnement.gouv.fr/themes/sante/la-pollution-des-sols-ressources/article/les-sites-et-les-sols-pollues-en-france",
    date: "mis à jour le 12 octobre 2026",
  },
  {
    publisher: "Ministère chargé de la Transition écologique",
    title: "Sites et sols pollués",
    href: "https://www.ecologie.gouv.fr/politiques-publiques/sites-sols-pollues",
    date: "mis à jour le 28 juillet 2025",
  },
  {
    publisher: "BRGM",
    title: "Matrice Activités-Polluants, version 4.0",
    href: "https://ssp-infoterre.brgm.fr/fr/base-de-donnees/bd-activipoll",
    date: "21 novembre 2024",
  },
  {
    publisher: "INERIS",
    title: "Portail Substances Chimiques, fiche « Trichloroéthylène »",
    href: "https://substances.ineris.fr/substance/79-01-6",
    date: "consulté le 12 décembre 2026",
  },
  {
    publisher: "Géorisques",
    title:
      "fiche d’un ancien garage-station-service de Saint-Gervais-les-Bains",
    href: "https://fiches-risques.brgm.fr/georisques/infosols/instruction/SSP001146801",
    date: "mise à jour le 10 janvier 2018",
  },
  {
    publisher: "Géorisques",
    title: "fiche d’un ancien site de récupération de métaux à Passy",
    href: "https://fiches-risques.brgm.fr/georisques/infosols/instruction/SSP000066501",
    date: "mise à jour le 22 mai 2017",
  },
  {
    publisher: "Code de l’environnement",
    title: "articles L. 125-6 et L. 125-7",
    href: "https://aida.ineris.fr/reglementation/livre-i-dispositions-communes-partie-legislative",
    date: "version consolidée publiée par l’INERIS, consultée le 12 décembre 2026",
  },
  {
    publisher: "Code de l’environnement",
    title: "articles L. 556-2 et L. 556-3",
    href: "https://aida.ineris.fr/reglementation/livre-v-prevention-pollutions-risques-nuisances-partie-legislative",
    date: "version consolidée publiée par l’INERIS, consultée le 12 décembre 2026",
  },
];

// Share of each commune in the State's map of former sites: the four largest,
// then the six others together.
const share = (sites: number) => Math.round((100 * sites) / CASIAS_TOTAL);
const OTHERS = CASIAS_BY_COMMUNE.slice(4).reduce(
  (total, [, sites]) => total + sites,
  0,
);
const CASIAS_SHARES = [
  ...CASIAS_BY_COMMUNE.slice(0, 4).map(([label, sites]) => ({
    label,
    detail: `${sites} établissements`,
    value: share(sites),
  })),
  {
    label: "Six autres communes",
    detail: `${OTHERS} établissements`,
    value: share(OTHERS),
  },
];

const QUIZ: QuizQuestion[] = [
  {
    question:
      "Sur la carte de l’État, un point signale un ancien atelier à cent mètres de chez vous. Que sait-on ?",
    options: [
      "Que la terre y a été analysée et qu’elle contient un polluant",
      "Qu’une activité a existé à cet endroit",
      "Qu’il est dangereux d’habiter à côté",
    ],
    answer: 1,
    why: "La carte est dressée à partir d’archives, sans prélèvement. L’inscription « ne préjuge pas d’une éventuelle pollution ».",
    back: "carte",
  },
  {
    question:
      "Votre adresse n’apparaît sur aucune carte. Que pouvez-vous en conclure ?",
    options: [
      "Que le lieu n’est pas recensé, rien de plus",
      "Que le sol a été contrôlé et qu’il est sain",
      "Qu’aucune activité n’a jamais existé à cet endroit",
    ],
    answer: 0,
    why: "Les inventaires ont été constitués à partir d’archives partielles. Une adresse absente n’a pas été contrôlée pour autant.",
    back: "carte",
  },
  {
    question:
      "Sur un terrain de 600 m², l’ancienne cuve était enterrée dans un angle. Trois sondages faits au milieu du terrain ne trouvent rien. Que vaut ce résultat ?",
    options: [
      "Le terrain est sain",
      "La cuve n’a jamais fui",
      "Il vaut pour les trois endroits sondés : il faut prélever près de la cuve, plus bas que son fond",
    ],
    answer: 2,
    why: "Un prélèvement décrit l’endroit et la profondeur où il a été fait. Un diagnostic va là où l’enquête historique désigne un risque, ici sous la cuve.",
    back: "prelevements",
  },
  {
    question:
      "Le laboratoire trouve 40 mg de cuivre par kilo de terre dans un jardin. Les sols ordinaires en contiennent de 2 à 20. Que peut-on dire ?",
    options: [
      "Le sol est pollué : il dépasse le seuil légal",
      "Le chiffre seul ne tranche pas : on le compare aux jardins voisins, puis on regarde l’usage du terrain",
      "Le sol est sain : 40 mg, c’est très peu",
    ],
    answer: 1,
    why: "Aucun seuil national ne dit « ce sol est pollué ». Une teneur au-dessus de la gamme ordinaire appelle une comparaison avec les sols voisins, puis un raisonnement selon l’usage.",
    back: "seuil",
  },
  {
    question:
      "Du trichloroéthylène s’est infiltré sous un ancien atelier. Où le chercher ?",
    options: [
      "En profondeur, et dans l’air du sol sous la dalle",
      "À la surface de la nappe, où il flotte",
      "Dans les premiers centimètres de terre, où il reste",
    ],
    answer: 0,
    why: "Plus dense que l’eau, ce solvant descend. Comme il est volatil, il passe aussi dans l’air du sol et remonte sous les bâtiments.",
    back: "tache",
  },
];

function Body() {
  return (
    <>
      <Essentiel>
        <li>
          <strong>Un point sur une carte signale une activité</strong>, pas une
          pollution mesurée.
        </li>
        <li>
          <strong>Une pollution de sol forme une tache</strong>. Pour la
          trouver, on enquête sur l’histoire du lieu, puis on prélève au bon
          endroit.
        </li>
        <li>
          <strong>Aucun seuil national ne dit « ce sol est pollué »</strong>. On
          compare aux sols voisins, puis on regarde l’usage du terrain.
        </li>
      </Essentiel>

      <Guess
        tag="Avant de lire · votre intuition"
        question="L’État tient une carte des anciens sites industriels et des anciennes activités de service. Combien en compte-t-elle dans les dix communes du Pays du Mont-Blanc ?"
        options={["Environ 35", "Environ 120", "Environ 350"]}
        answer={2}
      >
        <p>
          La carte en comptait 349 au 12 décembre 2026, dont plus d’un sur trois
          à Sallanches. Ce nombre recense des activités et ne dit rien de l’état
          des sols.
        </p>
        <HBars items={CASIAS_SHARES} />
        <Caption>
          Part de chaque commune dans les 349 établissements de la carte des
          anciens sites industriels et activités de service. Source :
          Géorisques, données lues le 12 décembre 2026.
          <Ref n={3} />
        </Caption>
      </Guess>

      <Section
        id="carte"
        title="Un point sur la carte signale une activité retrouvée dans les archives"
      >
        <p>
          Cette carte de l’État, la{" "}
          <Term def="Carte des anciens sites industriels et activités de service. L’État la dresse à partir d’archives. Elle se consulte sur le site Géorisques.">
            CASIAS
          </Term>
          , est dressée à partir d’archives et de cartes anciennes.
          <Ref n={2} /> Elle indique qu’une station-service, une blanchisserie
          ou un atelier a existé à telle adresse. Personne n’a prélevé de terre
          pour l’y inscrire. Selon Géorisques, l’inscription « ne préjuge pas
          d’une éventuelle pollution ».
          <Ref n={1} />
        </p>
        <p>
          L’État tient deux autres listes, bien plus courtes. La première réunit
          les terrains où l’administration suit une pollution suspectée ou
          avérée. Elle en compte 9 dans les dix communes. La seconde recense les{" "}
          <Term def="Terrain où l’État a connaissance d’une pollution des sols. Le plus souvent, c’est ce qui reste après la remise en état d’un site industriel.">
            secteurs d’information sur les sols
          </Term>
          , où une pollution est connue. Il n’y en a qu’un, à Passy.
          <Ref n={3} />
        </p>
        <p>
          L’inventaire participatif de l’Institut regarde surtout le présent.
          Sur les 85 lieux de sa carte, 21 concernent une activité passée. Ses
          ateliers de décolletage sont tous en activité, donc il ne contient pas
          encore d’ancien atelier de ce type.
          <Ref n={4} /> Pour le passé, il faut ouvrir la carte de l’État. Sur
          cette carte, 30 établissements portent le mot « décolletage » dans
          leur nom, dont 22 à Sallanches. Pour la plupart des établissements,
          elle ne dit pas si l’activité a cessé.
          <Ref n={3} />
        </p>
        <Piege>
          <p>
            <strong>Le piège à éviter.</strong> Une adresse absente des cartes
            n’a pas été contrôlée pour autant, parce que ces inventaires
            viennent d’archives partielles.
            <Ref n={7} />
          </p>
        </Piege>
        <p>
          Chaque fiche indique d’où vient l’information, une mairie ou les
          archives départementales.
          <Ref n={1} /> Pour en savoir plus sur un lieu, c’est à cette source
          qu’on peut s’adresser.
        </p>
      </Section>

      <Section
        id="tache"
        title="Une pollution de sol forme une tache, qui peut se déplacer"
      >
        <p>
          Un sol se pollue par des gestes précis : un produit renversé, des
          déchets mal stockés, une cuve qui n’était pas étanche.
          <Ref n={7} /> Parfois, la pollution arrive avec des remblais apportés
          d’ailleurs.
          <Ref n={8} />
        </p>
        <p>
          Comme une tache de café sur une chemise, la pollution reste donc là où
          le geste a eu lieu. On y trouve de fortes teneurs sur de petites
          surfaces.
          <Ref n={7} />
        </p>
        <p>
          Ensuite, tout dépend du produit. Les métaux, qui sont solides, restent
          en général dans la terre. Les carburants et les solvants, qui sont
          liquides, s’infiltrent, parfois jusqu’à la nappe d’eau souterraine.
          <Ref n={5} /> Les plus volatils passent dans l’air du sol, puis
          remontent et s’accumulent sous les dalles des bâtiments.
          <Ref n={6} />
        </p>
        <Guess
          question="Du trichloroéthylène, un solvant, s’infiltre jusqu’à la nappe d’eau souterraine. Que fait-il ?"
          options={[
            "Il coule vers le fond, comme du sirop dans un verre d’eau",
            "Il flotte à la surface, comme de l’huile",
            "Il se dilue dans l’eau et disparaît",
          ]}
          answer={0}
        >
          <p>
            Il coule. À volume égal, le trichloroéthylène pèse près d’une fois
            et demie le poids de l’eau.
            <Ref n={10} /> Un liquide plus léger s’étale à la surface de la
            nappe. Un liquide plus lourd descend jusqu’à une couche de terrain
            peu perméable.
            <Ref n={5} /> Ce solvant s’évapore aussi facilement.
            <Ref n={10} /> On le cherche donc en profondeur et dans l’air du
            sol.
            <Ref n={6} />
          </p>
        </Guess>
        {/* After the guess, so the drawing does not give its answer away. */}
        <Visual
          kind="schema"
          need="Coupe d’un terrain sous un ancien atelier, de la dalle jusqu’à la nappe d’eau souterraine. Trois trajets à montrer : des métaux restés dans la terre près de la surface ; un liquide plus léger que l’eau étalé à la surface de la nappe, et un liquide plus dense descendu jusqu’à une couche peu perméable ; des vapeurs qui remontent et s’accumulent sous la dalle du bâtiment."
          caption="Dans le sol, un polluant peut rester sur place, descendre ou s’évaporer."
          drawing={<SoilDrawing />}
          animated
          credit="Schéma réalisé pour cet article, d’après la méthodologie nationale de gestion des sites et sols pollués et le guide « Diagnostics des sites et sols pollués »."
        />
        <p>
          Chaque activité a ses produits. Pour le décolletage, le{" "}
          <Term def="Bureau de recherches géologiques et minières, un établissement public. Il publie le tableau qui relie chaque activité aux polluants qu’elle a pu laisser.">
            BRGM
          </Term>{" "}
          note « très probable » le lien avec des solvants chlorés, des
          hydrocarbures et des métaux comme le chrome, le cuivre ou le plomb.
          <Ref n={9} /> Le BRGM précise que cette liste est indicative. Elle
          sert à choisir quoi analyser et ne prédit pas le résultat.
        </p>
      </Section>

      <Section id="enquete" title="Avant de creuser, on enquête">
        <p>
          Un diagnostic de sol commence dans les archives. La méthode nationale
          fait de cette étude historique une première étape « incontournable ».
          <Ref n={5} /> On y cherche quelles activités ont eu lieu, où, avec
          quels produits, et quels incidents sont arrivés. On en tire une liste
          d’endroits à vérifier, comme une cuve, une fosse ou une aire de
          lavage.
        </p>
        <Visual
          need="Un plan ancien ou une photographie aérienne ancienne d’un atelier de la vallée de l’Arve, où l’on distingue le bâtiment, la cour et, si possible, l’emplacement d’une cuve ou d’un dépôt. Avec l’année du document et le fonds d’archives d’où il vient."
          caption="Une pièce d’archive comme en consulte une enquête historique. Elle montre où se trouvaient les installations."
          from="les archives départementales de la Haute-Savoie, une mairie, ou les photographies aériennes anciennes de l’IGN"
          ratio="4 / 3"
        />
        <p>
          Les souvenirs complètent les documents. La méthode nationale juge
          précieuse la mémoire des riverains, et surtout celle des personnes qui
          ont travaillé sur le site.
          <Ref n={5} /> C’est cette mémoire que recueille l’inventaire
          participatif de l’Institut.
        </p>
        <p>
          L’enquête désigne des endroits à vérifier. Pour savoir ce que contient
          la terre, il faut ensuite y prélever.
          <Ref n={5} />
        </p>
      </Section>

      <Section
        id="prelevements"
        title="Trois prélèvements peuvent passer à côté"
      >
        <p>
          Un prélèvement est un peu de terre prise à un endroit et à une
          profondeur, puis envoyée au laboratoire. Le résultat vaut pour cet
          endroit, cette profondeur et les substances qu’on a demandé de
          chercher. Une recherche de métaux, par exemple, ne dit rien des
          solvants.
        </p>
        <Visual
          need="Un sondage de sol pendant un diagnostic : la tarière ou la pelle mécanique au travail, et la carotte de terre sortie dans sa gaine, posée près d’un mètre qui donne l’échelle. Avec le lieu et la date de la prise de vue."
          caption="Un sondage de sol. Le laboratoire n’analyse que la terre remontée à cet endroit."
          from="un bureau d’études spécialisé dans les sols pollués, le BRGM ou l’ADEME"
        />
        <SamplingFigure />
        <p>
          Pour chercher une tache, un diagnostic ne s’en remet pas au hasard. Il
          multiplie les prélèvements là où l’enquête fait soupçonner une
          pollution, et vérifie le reste du terrain.
          <Ref n={6} /> Comme premier repère, la méthode nationale cite un
          sondage pour 400 à 500 m². Pour cerner une tache, elle cite ensuite
          des mailles de 10 mètres, voire de 5.
          <Ref n={5} />
        </p>
        <p>
          La profondeur se choisit aussi. Autour d’une cuve enterrée de 5 m³, il
          faut descendre à 3 mètres au moins pour atteindre la terre située
          dessous.
          <Ref n={6} /> Enfin, mélanger plusieurs prises en un seul échantillon
          donne une moyenne. Une tache peut s’y diluer jusqu’à passer inaperçue.
          <Ref n={6} />
        </p>
      </Section>

      <Section
        id="seuil"
        title="Aucun seuil national ne dit « ce sol est pollué », donc on compare, puis on regarde l’usage"
      >
        <p>
          Pour l’air, l’eau du robinet ou les aliments, les pouvoirs publics ont
          fixé des valeurs à respecter. Pour les sols, aucun chiffre national ne
          sépare un sol « pollué » d’un sol « sain ».
          <Ref n={5} /> On raisonne donc selon l’usage du terrain. La même
          teneur n’expose pas de la même façon sous un parking et dans un
          potager.
          <Ref n={2} />{" "}
          <Link href={articleHref("seuils")}>
            Qui fixe les seuils, et lesquels sont obligatoires
          </Link>
          .
        </p>
        <p>
          À la place, on se sert de repères. Le premier est un terrain voisin,
          avec un sol de même nature et sans atelier dans son histoire.
          <Ref n={5} /> Le deuxième est la gamme des sols « ordinaires »,
          établie par l’INRA et exprimée en{" "}
          <Term def="Milligrammes par kilogramme : la masse de la substance contenue dans un kilo de terre. Un milligramme par kilo représente un millionième.">
            mg/kg
          </Term>
          .
        </p>
        <Reperes
          items={[
            ["10 à 90", "chrome"],
            ["2 à 20", "cuivre"],
            [
              "9 à 50",
              <>
                plomb
                <Ref n={5} />
              </>,
            ],
          ]}
        />
        <p>
          Pour le plomb s’ajoutent deux valeurs d’alerte du Haut Conseil de la
          santé publique, 100 et 300 mg/kg. Elles servent à repérer les
          personnes exposées et ne permettent pas de classer un sol.
          <Ref n={5} />
        </p>
        <Guess
          question="À Saint-Gervais-les-Bains, un garage avec station-service ferme en 2006. En 2008, cinq sondages descendent à trois mètres près de l’aire de lavage et des fosses de vidange. Qu’ont-ils trouvé ?"
          options={[
            "Des hydrocarbures sur tout le terrain",
            "Aucune contamination des sols",
            "Des hydrocarbures près des fosses seulement",
          ]}
          answer={1}
        >
          <p>
            Aucune. Les analyses, qui cherchaient des hydrocarbures, « n’ont pas
            mis en évidence de contamination résiduelle des sols ».
            <Ref n={11} /> Une ancienne activité ne laisse donc pas toujours de
            pollution. La fiche ne dit pas si la terre a aussi été sondée à
            l’emplacement des cuves de carburant.
          </p>
        </Guess>
        <p>
          À Passy, un ancien site de récupération de métaux montre le cas
          inverse. Une étude remise à l’administration en 2012 y a mesuré 9 100
          mg de chrome par kilo de terre, 460 de cuivre et 560 de plomb.
          <Ref n={12} /> Pour le chrome, c’est environ cent fois le haut de la
          gamme des sols ordinaires, qui s’arrête à 90 mg/kg. Cette comparaison
          dit que le sol est très anormal. Elle ne dit pas qu’il y a un risque
          pour les riverains. Ce risque dépend de ce qu’on fait du terrain et de
          la façon dont on y est exposé. Le terrain est classé en secteur
          d’information sur les sols.
        </p>
        <More title="qui doit dépolluer, et que dit la loi lors d’une vente ?">
          <p>
            Le premier responsable est le dernier exploitant de l’installation à
            l’origine de la pollution. Le propriétaire du terrain ne l’est qu’à
            défaut, et seulement s’il a été négligent ou s’il n’est pas étranger
            à cette pollution.
            <Ref n={14} />
          </p>
          <p>
            Dans un secteur d’information sur les sols, le vendeur ou le
            bailleur doit prévenir par écrit l’acheteur ou le locataire.
            <Ref n={13} /> Tout projet de construction y commence aussi par une
            étude des sols.
            <Ref n={14} />
          </p>
        </More>
      </Section>

      <Limits>
        <li>
          Aucune des cartes citées n’est complète, et l’inventaire de l’Institut
          est en cours de construction.
        </li>
        <li>
          Nous n’avons trouvé aucune mesure publique faite dans le sol d’un
          ancien atelier de décolletage des dix communes du Pays du Mont-Blanc.
          Les seules teneurs locales citées sont celles du site de Passy.
        </li>
        <li>
          Une teneur dans la terre ne dit pas ce que contiennent les légumes qui
          y poussent. Il faut les analyser eux aussi. Pour une question de
          santé, c’est l’agence régionale de santé qui analyse la situation.
          <Ref n={5} />
        </li>
      </Limits>

      <Next>
        <NextCard title="Regarder autour de chez vous">
          L’atlas de l’Institut affiche l’inventaire participatif et les
          terrains suivis par l’administration.{" "}
          <Link href={atlasHref(["inventory", "georisques"])}>
            Ouvrir la carte
          </Link>
        </NextCard>
        <NextCard title="Chercher votre adresse sur Géorisques">
          Le site de l’État dit si un terrain a accueilli une activité
          potentiellement polluante.
          <Ref n={7} /> Avant un achat, le certificat d’urbanisme demandé en
          mairie indique si le terrain figure sur la carte des anciens sites.
          <Ref n={13} />{" "}
          <a href="https://www.georisques.gouv.fr/">Ouvrir Géorisques</a>
        </NextCard>
        <NextCard title="Raconter ce dont vous vous souvenez">
          Pour signaler un atelier disparu, un garage ou une décharge, il suffit
          d’un lieu, d’une époque et d’une activité.{" "}
          <Link href={PAGES.inventaire}>Proposer un lieu à l’inventaire</Link>
        </NextCard>
      </Next>

      <Quiz
        questions={QUIZ}
        perfect="Vous pouvez expliquer à vos voisins ce que dit un point sur la carte, et ce qu’il ne dit pas."
      />
      <Sources items={SOURCES} />
    </>
  );
}

const article: Article = {
  meta: {
    slug: "ancien-atelier",
    door: "sols",
    title: "Un ancien atelier près de chez moi : le sol est-il pollué ?",
    standfirst:
      "Peut-être, et seule une analyse de la terre peut le dire. Sur une carte, un point signale seulement une activité passée. On sait en revanche où chercher, parce qu’un diagnostic commence par une enquête sur l’histoire du lieu.",
    minutes: 7,
    status: "relecture",
    checked: "2026-12-12",
  },
  Body,
};

export default article;
