import Link from "next/link";
import { atlasHref, ROUTES } from "@/v2/nav";
import {
  BarChart,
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
import { PASSY_DAYS_ABOVE_50, WOOD_SHARE_WINTER_2013 } from "./data";
import styles from "./figure.module.css";
import { FireFigure } from "./FireFigure";
import { TopDownDrawing } from "./TopDownDrawing";

const ATLAS = atlasHref(["atmo", "atmo-model-pm10"]);

// The sources, in the order they are listed. `src` gives each one its number,
// so a <Ref> names its source instead of counting.
const SOURCE = {
  decombio: {
    publisher: "ADEME, programme DECOMBIO",
    title:
      "Déconvolution de la contribution de la combustion de la biomasse aux particules PM10 dans la vallée de l’Arve, projets DECOMBIO 1 et 2",
    href: "https://librairie.ademe.fr/air/1178-deconvolution-de-la-contribution-de-la-combustion-de-la-biomasse-aux-particules-pm10-dans-la-vallee-de-l-arve.html",
    date: "septembre 2020",
  },
  ppa: {
    publisher: "Préfecture de la Haute-Savoie",
    title:
      "Plan de protection de l’atmosphère de la vallée de l’Arve 2019-2023, rapport",
    href: "https://www.ppa-arve.fr/wp-content/uploads/2025/05/PPA2VA2019-2023-Rapport-VF.pdf",
    date: "version du 16 avril 2019",
  },
  method: {
    publisher: "revue Pollution atmosphérique",
    title:
      "DECOMBIO – Contribution de la combustion de la biomasse aux PM10 en vallée de l’Arve : mise en place et qualification d’un dispositif de suivi",
    href: "https://www.peren-revues.fr/pollutionatmospherique/5952",
    date: "2016",
  },
  atmo: {
    publisher: "Atmo Auvergne-Rhône-Alpes",
    title:
      "Évaluation quantitative du plan de protection de l’atmosphère de la vallée de l’Arve",
    href: "https://www.auvergne-rhone-alpes.developpement-durable.gouv.fr/IMG/pdf/2024_rapport_evaluation_ppa_arve.pdf",
    date: "octobre 2024",
  },
  citepa: {
    publisher: "CITEPA",
    title:
      "Rapport OMINEA, 23e édition, chapitre « 1A4. Autres secteurs », tableau 14",
    href: "https://www.citepa.org/donnees-air-climat/methodologie-de-linventaire-ominea/",
    date: "2026",
  },
  choisir: {
    publisher: "ADEME",
    title: "Comment choisir un chauffage au bois ?",
    href: "https://librairie.ademe.fr/batiment/8794-comment-choisir-un-chauffage-au-bois--9791029725098.html",
    date: "juin 2026",
  },
  usage: {
    publisher: "ADEME",
    title: "Comment bien se chauffer au bois ?",
    href: "https://librairie.ademe.fr/energies/7322-comment-bien-se-chauffer-au-bois--9791029726286.html",
    date: "juin 2026",
  },
  plan: {
    publisher: "Ministère de la Transition écologique",
    title:
      "Plan d’action : réduction des émissions issues du chauffage au bois en France",
    href: "https://www.ecologie.gouv.fr/sites/default/files/documents/Plan%20d%27action%20chauffage%20au%20bois.pdf",
    date: "juillet 2021",
  },
  ban: {
    publisher: "Préfecture de la Haute-Savoie",
    title:
      "Arrêté n° PAIC-2019-0150 interdisant l’utilisation des foyers ouverts",
    href: "https://www.haute-savoie.gouv.fr/contenu/telechargement/31777/188772/file/AP+interdic+FO+sign%C3%A9.pdf",
    date: "3 décembre 2019",
  },
  fund2023: {
    publisher: "SM3A, Fonds Air Bois",
    title: "Le Fonds Air Bois EnR évolue",
    href: "https://www.fonds-air-bois.fr/le-fonds-air-bois-enr-evolue/",
    date: "26 janvier 2023",
  },
  fund: {
    publisher: "SM3A, Fonds Air Bois",
    title: "Fonds Air Bois EnR, page d’accueil",
    href: "https://www.fonds-air-bois.fr/",
    date: "page modifiée le 10 décembre 2026",
  },
  passy: {
    publisher: "Geod’air et Atmo Auvergne-Rhône-Alpes",
    title: "station de Passy, mesures 2013-2025",
    href: ATLAS,
    note: "Données reprises dans l’atlas de l’Institut. Les moyennes par saison et par mois, et le nombre de jours au-dessus de 50 µg/m³, ont été calculés pour cet article.",
  },
  directive: {
    publisher: "Union européenne",
    title:
      "Directive (UE) 2024/2881 concernant la qualité de l’air ambiant, annexe I",
    href: "https://eur-lex.europa.eu/eli/dir/2024/2881/oj/fra",
    date: "23 octobre 2024",
  },
  thresholds: {
    publisher: "Plan de protection de l’atmosphère de la vallée de l’Arve",
    title: "La gestion des épisodes de pollution",
    href: "https://www.ppa-arve.fr/mesurer/la-gestion-des-episodes-de-pollution/",
  },
  episodes: {
    publisher: "Préfecture de la Haute-Savoie",
    title: "Épisodes de pollution : bassin d’air de la vallée de l’Arve",
    href: "https://www.haute-savoie.gouv.fr/Actions-de-l-Etat/Prevenir-le-risque-et-se-proteger/Air/Gestion-des-episodes-de-pollution/Vallee-de-l-Arve",
    date: "page mise à jour le 4 mai 2026",
  },
} satisfies Record<string, SourceEntry>;

const SOURCES: SourceEntry[] = Object.values(SOURCE);
const src = Object.fromEntries(
  Object.keys(SOURCE).map((key, index) => [key, index + 1]),
) as Record<keyof typeof SOURCE, number>;

const QUIZ: QuizQuestion[] = [
  {
    question:
      "À Sallanches, un voisin garde sa cheminée ouverte « pour l’ambiance, le dimanche ». Est-ce permis ?",
    options: [
      "Oui, tant qu’elle ne sert pas de chauffage principal",
      "Oui, sauf les jours de pic de pollution",
      "Non : c’est interdit, même pour l’agrément",
    ],
    answer: 2,
    why: "Depuis le 1er janvier 2022, utiliser une cheminée ouverte est interdit dans les 41 communes du plan de protection de l’atmosphère. L’interdiction vaut aussi en appoint ou pour l’agrément.",
    back: "bilan",
  },
  {
    question:
      "On vous livre en octobre du bois coupé au printemps, sans indication du vendeur. Que faites-vous ?",
    options: [
      "Vous le brûlez dès cet hiver : il a passé l’été dehors",
      "Vous le stockez sous abri et vous attendez l’hiver suivant",
      "Vous le rentrez deux jours au chaud : cela suffit à le sécher",
    ],
    answer: 1,
    why: "Comptez au moins 18 mois de séchage. Rentrer les bûches un jour ou deux n’enlève que l’humidité de surface.",
    back: "gestes",
  },
  {
    question:
      "Avant de vous coucher, vous fermez l’arrivée d’air pour retrouver des braises au matin. Bonne idée ?",
    options: [
      "Non : un feu étouffé fume davantage",
      "Oui : le feu dure plus longtemps, donc il pollue moins",
      "Peu importe : seul l’appareil compte",
    ],
    answer: 0,
    why: "Arrivées d’air fermées, un appareil émet jusqu’à 2 fois plus de particules qu’à pleine allure. Il faut donc réduire l’air sans jamais le fermer complètement, même la nuit.",
    back: "gestes",
  },
  {
    question:
      "Votre voisine remplace sa cheminée ouverte par un poêle à bûches récent et se chauffe autant qu’avant. Que devient sa consommation de bois ?",
    options: [
      "Elle ne change pas : même chaleur, même bois",
      "Elle est divisée par huit environ",
      "Elle augmente : un poêle chauffe plus fort",
    ],
    answer: 1,
    why: "Une cheminée ouverte ne rend que 10 % de l’énergie du bois, un poêle à bûches 75 % en moyenne. Pour la même chaleur, l’ADEME compte 8 fois moins de bois, et 25 fois moins de particules fines.",
    back: "foyer",
  },
  {
    question:
      "Du bois humide (jusqu’à 6 fois plus de particules), un feu allumé par le bas (jusqu’à 2 fois plus), un tirage fermé (jusqu’à 2 fois plus). Peut-on dire que ce feu émet 24 fois plus ?",
    options: [
      "Oui : pour combiner des effets, on les multiplie toujours",
      "Non : il faut les additionner, soit 10 fois plus",
      "Non : ce sont des maxima tirés d’études différentes",
    ],
    answer: 2,
    why: "Chaque « jusqu’à » est le plus grand écart relevé dans une étude. Rien ne dit comment ces effets se combinent. On ne peut donc ni les multiplier ni les additionner.",
    back: "foyer",
  },
];

function Body() {
  return (
    <>
      <Essentiel>
        <li>
          <strong>
            En hiver, les particules de la vallée viennent d’abord des feux de
            bois.
          </strong>{" "}
          Pendant l’hiver 2013-2014, ils expliquaient 62 à 73 % des PM10 selon
          le lieu.
        </li>
        <li>
          <strong>
            Ici, beaucoup de foyers se chauffent au bois pendant de longs hivers
          </strong>
          , dans un air qui circule peu.
        </li>
        <li>
          <strong>
            Les émissions dépendent beaucoup de l’appareil et des gestes.
          </strong>{" "}
          Pour la même chaleur, une cheminée ouverte émet en moyenne 25 fois
          plus de particules fines qu’un poêle à bûches récent.
        </li>
      </Essentiel>

      <Guess
        tag="Avant de lire · votre intuition"
        question="À Passy, pendant l’hiver 2013-2014, quelle part des particules PM10 venait de la combustion du bois ?"
        options={[
          "Environ un quart",
          "Environ la moitié",
          "Environ les trois quarts",
        ]}
        answer={2}
      >
        <p>
          À Passy, la combustion du bois expliquait près des trois quarts des
          PM10, soit 73 %. À Marnaz et à Chamonix, les deux autres lieux de
          mesure, le bois arrivait aussi en tête.
        </p>
        <HBars items={WOOD_SHARE_WINTER_2013} />
        <Caption>
          Part de la combustion du bois dans les PM10 mesurées dans l’air, en
          moyenne sur l’hiver 2013-2014. Source : programme de recherche
          DECOMBIO, ADEME.
          <Ref n={src.decombio} />
        </Caption>
      </Guess>

      <Section
        id="hiver"
        title="En hiver, les particules de la vallée viennent d’abord des cheminées"
      >
        <p>
          Pendant l’hiver 2013-2014, des chercheurs ont aspiré l’air de la
          vallée à travers des filtres, à Chamonix, à Marnaz et à Passy. Ils ont
          ensuite cherché d’où venait ce qui s’y était déposé. La combustion du
          bois expliquait 62 % des{" "}
          <Term def="Les particules de 10 micromètres (millièmes de millimètre) ou moins. Les PM2,5, plus fines, mesurent 2,5 micromètres ou moins.">
            PM10
          </Term>{" "}
          à Chamonix, 71 % à Marnaz et 73 % à Passy.
          <Ref n={src.decombio} /> Le trafic routier en expliquait 5 à 10 %.
          <Ref n={src.ppa} />
        </p>
        <p>
          Chaque filtre garde les particules d’une journée. Les chimistes y
          dosent plus de cent composés, dont certains signent une source
          précise. Un calcul répartit ensuite la masse des particules entre une
          dizaine de sources.
          <Ref n={src.method} />
        </p>
        <More title="comment reconnaît-on la fumée de bois sur un filtre ?">
          <p>
            Quand le bois chauffe, sa cellulose se décompose et libère une
            molécule, le lévoglucosan. C’est le traceur le plus utilisé de la
            combustion du bois. En trouver sur un filtre, c’est y retrouver la
            trace d’un feu. D’autres molécules, les hopanes, signent les gaz
            d’échappement. Dans la vallée, un second instrument a suivi en
            continu le carbone des suies. Ses résultats recoupent très bien ceux
            des filtres.
            <Ref n={src.method} />
          </p>
        </More>
        <p>
          La station de Passy confirme qu’il s’agit d’une pollution d’hiver.
          Elle a relevé en moyenne 25,7{" "}
          <Term def="Microgrammes par mètre cube : la masse de particules contenue dans un cube d’air d’un mètre de côté. Un microgramme vaut un millionième de gramme.">
            µg/m³
          </Term>{" "}
          de PM2,5 de décembre 2024 à février 2025. De juin à août 2025, la
          moyenne était de 9,4.
          <Ref n={src.passy} /> Le{" "}
          <Term def="Un composé de la famille des hydrocarbures aromatiques polycycliques (HAP), qui se forme quand une combustion est incomplète. Il se mesure en nanogrammes par mètre cube (ng/m³) : des milliardièmes de gramme.">
            benzo[a]pyrène
          </Term>
          , né des combustions incomplètes,
          <Ref n={src.atmo} /> y passe de 2,10 ng/m³ en janvier 2025 à 0,04 en
          juillet. Ce sont des moyennes calculées pour cet article.
          <Ref n={src.passy} />
        </p>
        <Piege>
          <p>
            <strong>Le piège à éviter.</strong> Vous lirez aussi que les
            logements rejettent 72 % des PM10 de la vallée.
            <Ref n={src.atmo} /> Ce chiffre de 2021 ne mesure pas la même chose.
            Il vient d’un inventaire, c’est-à-dire d’un calcul de ce qui sort en
            un an des cheminées, des pots d’échappement et des usines. Les 62 à
            73 % de l’hiver 2013-2014 viennent, eux, de particules captées dans
            l’air.
          </p>
        </Piege>
      </Section>

      <Section
        id="ici"
        title="Ici, on brûle beaucoup de bois pendant de longs hivers, dans une vallée qui garde sa fumée"
      >
        <p>
          On brûle d’abord beaucoup de bois dans la vallée. Lors d’une enquête
          menée en 2017-2018, près des deux tiers des ménages ont déclaré se
          chauffer au bois.
          <Ref n={src.ppa} />
        </p>
        <p>
          Il faut ensuite chauffer davantage. Les besoins de chauffage sont au
          moins 25 % plus élevés dans la vallée qu’à Bron, la station de plaine
          qui sert de référence.
          <Ref n={src.ppa} />
        </p>
        <p>
          Enfin, l’air circule peu. Le vent est très faible près de 80 % du
          temps à Chamonix et 55 % du temps à Bonneville, contre 32 % à Bron.
          <Ref n={src.ppa} /> Les nuits d’hiver, une{" "}
          <Term def="Situation où l’air est plus froid au sol qu’en altitude. L’air du bas ne peut plus monter, et ce qu’il contient reste sur place.">
            inversion de température
          </Term>{" "}
          retient en plus les fumées près du sol. L’air peut y être jusqu’à sept
          fois plus chargé en particules qu’en altitude.
          <Ref n={src.decombio} />{" "}
          <Link href={`${articleHref("particules-fines")}#couvercle`}>
            Comment la vallée se referme comme un couvercle
          </Link>
          .
        </p>
      </Section>

      <Section
        id="foyer"
        title="D’un foyer à l’autre, les émissions vont de 1 à plus de 100"
      >
        <p>
          En chauffant, la bûche dégage des gaz, et ce sont eux qui brûlent.
          <Ref n={src.choisir} /> Quand la chaleur ou l’air manquent, une partie
          de ces gaz s’échappe sans avoir brûlé.
        </p>
        <Visual
          need="Le même conduit de cheminée photographié deux fois depuis la rue, un jour d’hiver : juste après l’allumage, avec un panache sombre et épais ; puis une fois le feu bien lancé, avec une fumée presque invisible. Avec le lieu, la date, l’heure de chaque prise de vue et le type d’appareil."
          caption={
            <>
              La même cheminée juste après l’allumage, puis une fois le feu bien
              lancé. Une fumée sombre et odorante signale une mauvaise
              combustion.
              <Ref n={src.usage} />
            </>
          }
          from="un habitant volontaire de la vallée, ou le SM3A, qui anime le Fonds Air Bois"
          ratio="16 / 9"
        />
        <p>
          Un bon appareil se distingue d’un mauvais par ce qui part en fumée à
          chaque bûche, mais aussi par son{" "}
          <Term def="La part de l’énergie du bois qui chauffe réellement le logement. Le reste est perdu.">
            rendement
          </Term>
          . Une cheminée ouverte ne rend à la pièce que 10 % de l’énergie du
          bois, contre 75 % en moyenne pour un poêle à bûches.
          <Ref n={src.choisir} /> Elle fume plus à chaque bûche, et il lui faut
          aussi bien plus de bûches. Les deux effets se multiplient. Pour la
          même chaleur, un poêle à bûches récent émet donc en moyenne 25 fois
          moins de particules fines qu’une cheminée ouverte. Il brûle aussi 8
          fois moins de bois.
          <Ref n={src.choisir} /> Un poêle à granulés récent en émet en moyenne
          260 fois moins qu’une cheminée ouverte.
          <Ref n={src.usage} />
        </p>
        <FireFigure
          refs={{
            factors: src.citepa,
            efficiency: src.choisir,
            old: src.decombio,
            habits: src.usage,
          }}
        />
        <p>
          Le même poêle fume plus ou moins selon la façon dont on s’en sert.
          D’après l’ADEME, un bois sec émet jusqu’à 6 fois moins de particules
          qu’un bois humide. Un feu allumé par le haut en émet jusqu’à 50 % de
          moins qu’un feu allumé par le bas. Un appareil aux arrivées d’air
          fermées en émet jusqu’à 2 fois plus qu’à pleine allure.
          <Ref n={src.usage} />
        </p>
        <Piege>
          <p>
            <strong>Le piège à éviter.</strong> Ces « jusqu’à » sont des maxima,
            relevés dans des études différentes. Ils ne se multiplient pas entre
            eux. Personne ne peut donc affirmer qu’un bois humide, mal allumé,
            dans un feu étouffé, émet 6 × 2 × 2 = 24 fois plus.
          </p>
        </Piege>
        <More title="comment la figure est-elle calculée ?">
          <p>
            Le CITEPA, qui dresse l’inventaire national des émissions, attribue
            à la cheminée ouverte 932 g de particules par gigajoule de bois
            brûlé.
            <Ref n={src.citepa} /> Comme elle ne rend que 10 % de cette énergie,
            il faut dix gigajoules de bois pour un gigajoule de chaleur. Elle
            émet donc 9&nbsp;320 g de particules pour un gigajoule de chaleur.
            Pour un poêle à bûches performant, 282 g et un rendement de 75 %
            donnent 376 g. Le rapport entre les deux, 25, est celui que publie
            l’ADEME.
            <Ref n={src.choisir} /> Pour le poêle à granulés, le calcul donne
            environ 250. L’ADEME annonce 260, d’après l’édition 2025 des
            chiffres du CITEPA et pour un poêle « d’après 2012 ».
            <Ref n={src.usage} />
          </p>
          <p>
            Ces chiffres comptent aussi les particules qui se forment juste
            après la sortie du conduit, quand les fumées refroidissent. Elles
            apparaissent comme la buée de l’haleine par temps froid.
            <Ref n={src.citepa} />
          </p>
        </More>
      </Section>

      <Section
        id="bilan"
        title="Ce que la vallée a déjà changé, et ce qui reste"
      >
        <p>
          Depuis 2013, le Fonds Air Bois aide les habitants à remplacer leurs
          vieux appareils. Son dernier bilan daté, au 26 janvier 2023, en
          comptait 5&nbsp;200 remplacés, pour un objectif de 6&nbsp;700.
          <Ref n={src.fund2023} /> Depuis le 1er janvier 2022, il est aussi
          interdit d’utiliser une cheminée ouverte dans les 41 communes du{" "}
          <Term def="Le plan par lequel le préfet fixe des mesures pour améliorer l’air d’un territoire. Celui de la vallée de l’Arve couvre 41 communes, de La Roche-sur-Foron à Chamonix.">
            plan de protection de l’atmosphère
          </Term>
          . L’interdiction vaut même en appoint ou pour l’agrément.
          <Ref n={src.ban} />
        </p>
        <Guess
          question="En 2013, la station de Passy a compté 58 jours à plus de 50 µg/m³ de PM10. Et en 2025 ?"
          options={["Environ 50 jours", "12 jours", "Aucun"]}
          answer={1}
        >
          <p>
            La station en a compté 12 en 2025, contre 58 en 2013. Ce niveau de
            50 µg/m³ en moyenne sur une journée est celui à partir duquel le
            préfet informe la population.
            <Ref n={src.thresholds} />
          </p>
          <div className={styles.days}>
            <BarChart
              label="Nombre de jours par an où les PM10 ont dépassé 50 microgrammes par mètre cube à Passy"
              data={PASSY_DAYS_ABOVE_50}
              max={64}
            />
          </div>
          <Caption>
            Nombre de jours par an où la moyenne journalière de PM10 a dépassé
            50 µg/m³ à la station de Passy. Calcul fait pour cet article à
            partir des mesures horaires. Le résultat varie de deux jours au plus
            selon la façon de découper les journées. En 2017, environ deux mois
            de mesures manquent. Source : Geod’air et Atmo Auvergne-Rhône-Alpes,
            données reprises dans l’atlas de l’Institut.
            <Ref n={src.passy} />
          </Caption>
        </Guess>
        <p>
          À Passy, la moyenne annuelle de PM10 mesurée dans l’air est passée de
          31 µg/m³ en 2013 à 19 en 2025.
          <Ref n={src.passy} /> Les particules du bois ont aussi été suivies à
          part. Les jours où le temps disperse bien les polluants, l’air en
          contenait environ 20 % de moins à l’hiver 2018-2019 qu’à l’hiver
          2013-2014.
          <Ref n={src.decombio} /> Selon le bilan d’Atmo, trois actions du plan
          sont les plus efficaces contre les particules. Ce sont le Fonds Air
          Bois, l’interdiction des cheminées ouvertes et la rénovation des
          logements.
          <Ref n={src.atmo} />
        </p>
        <p>
          En 2025, Passy affichait encore 13 µg/m³ de PM2,5 en moyenne annuelle,
          <Ref n={src.passy} /> alors que la limite européenne sera de 10 en
          2030.
          <Ref n={src.directive} /> Le benzo[a]pyrène y tourne autour de 1 ng/m³
          depuis 2021.
          <Ref n={src.passy} /> C’est la valeur que l’Europe rendra obligatoire
          en 2030.
          <Ref n={src.directive} />{" "}
          <Link href={articleHref("seuils")}>
            Qui fixe ces seuils, et lesquels sont obligatoires
          </Link>
          .
        </p>
      </Section>

      <Section
        id="gestes"
        title="Ce que vous pouvez faire ce soir, et cet hiver"
      >
        <Guess
          question="À quel moment un feu de bois pollue-t-il le plus ?"
          options={[
            "Pendant le premier quart d’heure",
            "Quand il flambe à plein régime",
            "Quand il ne reste que des braises",
          ]}
          answer={0}
        >
          <p>
            Selon le plan national sur le chauffage au bois, le feu pollue le
            plus au tout début. Environ 80 % des émissions polluantes d’une
            flambée ont lieu dans les 10 à 15 minutes qui suivent l’allumage à
            froid.
            <Ref n={src.plan} />
          </p>
        </Guess>
        <p>
          Ce soir, allumez par le haut. Empilez les bûches, les plus petites
          au-dessus, puis le petit bois et l’allume-feu au sommet. Ouvrez les
          arrivées d’air et allumez. Le feu descend alors peu à peu, si bien que
          le foyer et les bûches chauffent d’abord et brûlent mieux. Quand il a
          bien pris, réduisez l’air sans jamais le fermer complètement, même la
          nuit.
          <Ref n={src.usage} />
        </p>
        <Visual
          kind="schema"
          need="Un poêle à bûches vu en coupe, prêt pour un allumage par le haut : les grosses bûches fendues en bas, des bûches plus petites au-dessus, le petit bois et l’allume-feu tout en haut, les arrivées d’air ouvertes. Une flèche montre le feu qui descend. À côté, en plus petit, l’allumage par le bas, barré."
          caption={
            <>
              L’allumage par le haut : les grosses bûches en bas, le petit bois
              et l’allume-feu au sommet. Le feu descend peu à peu.
              <Ref n={src.usage} />
            </>
          }
          drawing={<TopDownDrawing />}
          animated
          credit="Schéma réalisé pour cet article, d’après l’ADEME."
        />
        <p>
          Cet hiver, brûlez du bois sec, à 23 % d’eau au plus. Une bûche humide
          dépense son énergie à chasser son eau au lieu de chauffer. Sans
          indication du vendeur, comptez au moins 18 mois de séchage sous abri.
          Rentrez ensuite les bûches un jour ou deux avant de les brûler, pour
          sécher leur surface. Faites aussi ramoner le conduit au moins une fois
          par an, ce qui est obligatoire.
          <Ref n={src.usage} />
        </p>
        <Visual
          need="Une bûche sèche et une bûche fraîchement coupée, posées côte à côte et vues en bout, en gros plan. La bûche sèche est fendue, avec de petites fissures et peu d’écorce. Si possible, un humidimètre planté dans chacune, l’affichage lisible : moins de 23 % pour la bûche sèche."
          caption={
            <>
              À gauche, une bûche sèche : fendue, légère, marquée de petites
              fissures. Elle contient au plus 23 % d’eau.
              <Ref n={src.usage} />
            </>
          }
          from="un habitant ou un vendeur de bois de la vallée, ou la photothèque de l’ADEME"
        />
        <p>
          Dans votre résidence principale, le Fonds Air Bois EnR aide à
          remplacer un appareil d’avant 2005 ou une cheminée ouverte. Son aide
          va jusqu’à 2&nbsp;000 €, et jusqu’à 4&nbsp;000 € sous conditions de
          ressources. L’aide est annoncée jusqu’au 31 décembre 2026. Au 12
          décembre 2026, son site n’annonce rien pour 2027.
          <Ref n={src.fund} /> Pendant un épisode de pollution, il est interdit
          de se servir d’un appareil au bois d’appoint peu performant.
          <Ref n={src.episodes} />{" "}
          <Link href={articleHref("pic-de-pollution")}>
            Que faire pendant un pic de pollution
          </Link>
          .
        </p>
      </Section>

      <Limits>
        <li>
          La part du bois dans les particules (62 %, 71 % et 73 %) a été mesurée
          pendant l’hiver 2013-2014. C’était avant l’essentiel des remplacements
          d’appareils et l’interdiction des cheminées ouvertes. Il n’existe pas,
          à notre connaissance, de mesure publiée plus récente. Nous ignorons
          donc cette part aujourd’hui.
        </li>
        <li>
          Les chiffres par appareil sont des moyennes nationales, qui ne
          comptent ni l’allumage ni l’extinction du feu. Un appareil réel peut
          s’en écarter nettement.
        </li>
        <li>
          Le dernier bilan chiffré et daté du Fonds Air Bois remonte à janvier
          2023. Nous ne savons ni combien d’appareils anciens restent en
          service, ni si l’aide sera reconduite en 2027.
        </li>
      </Limits>

      <Next>
        <NextCard title="Regarder les mesures près de chez vous">
          L’atlas de l’Institut affiche la station de Passy et la carte annuelle
          des PM10. <Link href={ATLAS}>Ouvrir la carte</Link>
        </NextCard>
        <NextCard title="Remplacer un vieil appareil">
          Conditions, montants et démarches sont sur le site du Fonds Air Bois
          EnR. Attendez son accord avant de commencer les travaux.{" "}
          <a href="https://www.fonds-air-bois.fr/">Voir fonds-air-bois.fr</a>
        </NextCard>
        <NextCard title="Participer">
          Les habitants aident l’Institut à repérer les sources de pollution du
          territoire.{" "}
          <Link href={ROUTES.participer}>Voir comment contribuer</Link>
        </NextCard>
      </Next>

      <Quiz
        questions={QUIZ}
        perfect="Vous pouvez expliquer le bon feu à vos voisins."
      />
      <Sources items={SOURCES} />
    </>
  );
}

const article: Article = {
  meta: {
    slug: "chauffage-au-bois",
    door: "air",
    title: "Le chauffage au bois : pourquoi pollue-t-il autant ici ?",
    standfirst:
      "Parce qu’ici beaucoup de foyers brûlent du bois pendant de longs hivers, dans une vallée qui garde ses fumées. Pour la même chaleur, un appareil peut émettre plus de cent fois plus de particules qu’un autre. Chaque foyer peut donc aussi agir sur cette pollution.",
    minutes: 7,
    status: "relecture",
    checked: "2026-12-12",
  },
  Body,
};

export default article;
