import Link from "next/link";
import { ATLAS_PRESETS, atlasHref, ROUTES } from "@/v2/nav";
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
import { LidFigure } from "./LidFigure";
import { SizeFigure } from "./SizeFigure";

const SOURCES: SourceEntry[] = [
  {
    publisher: "Atmo Auvergne-Rhône-Alpes",
    title:
      "Évaluation du plan de protection de l’atmosphère de la vallée de l’Arve",
    href: "https://www.auvergne-rhone-alpes.developpement-durable.gouv.fr/IMG/pdf/2024_rapport_evaluation_ppa_arve.pdf",
    date: "octobre 2024",
  },
  {
    publisher: "Santé publique France",
    title:
      "Impact de l’exposition chronique aux particules fines sur la mortalité dans la vallée de l’Arve",
    href: "https://www.santepubliquefrance.fr/determinants-de-sante/pollution-et-sante/air/documents/rapport-synthese/impact-de-l-exposition-chronique-aux-particules-fines-sur-la-mortalite-dans-la-vallee-de-l-arve",
    date: "2017",
  },
  {
    publisher: "Anses",
    title: "Pollution de l’air extérieur : quels enjeux pour notre santé ?",
    href: "https://www.anses.fr/fr/content/pollution-de-l-air-exterieur-quels-enjeux-pour-notre-sante",
  },
  {
    publisher: "Geod’air et Atmo Auvergne-Rhône-Alpes",
    title: "station de Passy, moyennes annuelles 2013-2025",
    href: atlasHref(ATLAS_PRESETS.air),
    note: "Données reprises dans l’atlas de l’Institut.",
  },
  {
    publisher: "Conseil de l’Union européenne",
    title: "La qualité de l’air et la directive révisée en 2024",
    href: "https://www.consilium.europa.eu/fr/policies/air-quality/",
  },
];

// Annual PM2.5 means at the Passy station (Geod'air, station FR33220), in µg/m³.
// 2015 is left out: the year of measurements is incomplete.
const PASSY_PM25 = [
  ["2016", 16],
  ["2017", 17],
  ["2018", 13],
  ["2019", 14],
  ["2020", 13],
  ["2021", 14],
  ["2022", 15],
  ["2023", 13],
  ["2024", 13],
  ["2025", 13],
].map(([label, value]) => ({ label: String(label), value: Number(value) }));

const QUIZ: QuizQuestion[] = [
  {
    question: "Que signifie « 2,5 » dans PM2,5 ?",
    options: [
      "La particule mesure 2,5 micromètres ou moins",
      "L’air contient 2,5 % de particules",
      "La particule contient 2,5 substances différentes",
    ],
    answer: 0,
    why: "C’est une taille. Le nom ne dit rien de ce que contient la particule.",
    back: "taille",
  },
  {
    question:
      "Une station affiche 19 µg/m³ de PM10 et 13 µg/m³ de PM2,5. Quelle masse de particules de moins de 10 µm contient un mètre cube d’air ?",
    options: ["32 µg", "19 µg", "6 µg"],
    answer: 1,
    why: "Les PM2,5 font partie des PM10, donc les 13 sont déjà comptés dans les 19. Les 6 µg d’écart correspondent aux particules comprises entre 2,5 et 10 µm.",
    back: "taille",
  },
  {
    question:
      "Pourquoi les PM2,5 préoccupent-elles plus que les grosses poussières ?",
    options: [
      "Elles restent bloquées dans le nez",
      "Elles sont visibles à l’œil nu",
      "Elles descendent jusqu’au fond des poumons, et les plus fines passent dans le sang",
    ],
    answer: 2,
    why: "Le nez et la gorge arrêtent les grosses poussières. Les PM2,5 atteignent les alvéoles, au fond des poumons.",
    back: "corps",
  },
  {
    question:
      "Un soir d’hiver sans vent, la station mesure deux fois plus de particules que la veille. Que peut-on en conclure ?",
    options: [
      "Pas forcément plus de fumées : un couvercle d’air a pu les retenir au fond de la vallée",
      "Les habitants ont brûlé deux fois plus de bois",
      "La station est sûrement en panne",
    ],
    answer: 0,
    why: "Avec la même quantité de fumées, la concentration grimpe dès que l’air disponible diminue. C’est l’effet de l’inversion de température.",
    back: "couvercle",
  },
  {
    question:
      "En 2025, la moyenne annuelle de PM2,5 à Passy est de 13 µg/m³. Quelle phrase est exacte ?",
    options: [
      "Elle dépasse la limite européenne actuelle",
      "Elle respecte la limite actuelle, mais dépasse celle de 2030 et le niveau recommandé par l’OMS",
      "Elle est en dessous du niveau recommandé par l’OMS",
    ],
    answer: 1,
    why: "Avec 13, Passy se situe sous la limite actuelle (25), mais au-dessus de celle de 2030 (10) et du niveau recommandé par l’OMS (5).",
    back: "passy",
  },
];

function Body() {
  return (
    <>
      <Essentiel>
        <li>
          <strong>PM10 et PM2,5 désignent une taille</strong>. Ces noms ne
          disent rien de ce que contient la particule.
        </li>
        <li>
          <strong>Plus une particule est petite, plus elle descend loin</strong>{" "}
          dans le corps, jusqu’au fond des poumons et parfois jusque dans le
          sang.
        </li>
        <li>
          <strong>À Passy, l’air s’améliore</strong>, mais il reste au-dessus du
          niveau recommandé par l’Organisation mondiale de la santé.
        </li>
      </Essentiel>

      <Guess
        tag="Avant de lire · votre intuition"
        question="Combien de particules PM2,5 faut-il aligner pour atteindre l’épaisseur d’un cheveu ?"
        options={["Environ 3", "Environ 30", "Environ 300"]}
        answer={1}
      >
        <p>
          Il en faut une trentaine. Un cheveu mesure à peu près 70 micromètres
          d’épaisseur. Une PM2,5 en mesure 2,5 au plus (70 ÷ 2,5 = 28).
        </p>
      </Guess>

      <Section id="taille" title="Des poussières bien plus fines qu’un cheveu">
        <p>
          Une bûche qui brûle, un pneu qui frotte la route, un chantier : tout
          cela envoie dans l’air de minuscules grains de matière, les
          particules. Elles sont si légères qu’elles y flottent pendant des
          heures, parfois des jours.
        </p>
        <p>
          On les classe selon leur taille, en{" "}
          <Term def="Un micromètre (µm) vaut un millième de millimètre. Un cheveu mesure environ 70 µm d’épaisseur.">
            micromètres
          </Term>{" "}
          (µm). Les <strong>PM10</strong> mesurent 10 µm ou moins. Les{" "}
          <strong>PM2,5</strong> mesurent 2,5 µm ou moins. « PM » vient de
          l’anglais <i lang="en">particulate matter</i>, « matière en particules
          ».
        </p>
        <p>
          Ce nom dit donc seulement à quel point la particule est petite. Il ne
          dit rien de ce qu’elle contient : suie, poussière de route,
          gouttelette…
        </p>
        <Visual
          need="Des particules de fumée de bois vues au microscope électronique, posées sur un filtre de prélèvement, avec une barre d’échelle de 1 µm."
          caption="Des particules vues au microscope électronique. La barre d’échelle mesure un micromètre."
          from="un laboratoire qui analyse les filtres de la vallée, ou Atmo Auvergne-Rhône-Alpes"
          ratio="16 / 9"
        />
        <Piege>
          <p>
            <strong>Le piège à éviter.</strong> Les PM2,5 font partie des PM10.
            En 2025, la station de Passy a mesuré en moyenne 19{" "}
            <Term def="Microgrammes par mètre cube : la masse de particules contenue dans un cube d’air d’un mètre de côté. Un microgramme vaut un millionième de gramme.">
              µg/m³
            </Term>{" "}
            de PM10 et 13 µg/m³ de PM2,5.
            <Ref n={4} /> Il ne faut pas additionner les deux, parce que les 13
            sont déjà comptés dans les 19.
          </p>
        </Piege>
        <More title="comment mesurer un grain biscornu ?">
          <p>
            Un grain de suie n’est pas une bille. Pour lui donner un « diamètre
            », on observe d’abord à quelle vitesse il tombe dans l’air. On
            cherche ensuite la taille de la bille de référence qui tomberait à
            la même vitesse. C’est le <em>diamètre aérodynamique</em>. Les
            instruments trient les particules selon ce critère, sans les
            photographier une par une.
          </p>
        </More>
      </Section>

      <Section
        id="corps"
        title="Plus elles sont petites, plus elles descendent loin"
      >
        <p>
          Le nez et la gorge arrêtent les grosses poussières. Les particules
          fines, elles, passent ce barrage.
        </p>
        <SizeFigure />
        <p>
          Les PM2,5 atteignent les alvéoles, ces petits sacs au fond des poumons
          où l’air rencontre le sang. Les plus fines peuvent traverser leur
          paroi et circuler dans le corps. C’est pourquoi les effets ne se
          limitent pas aux poumons. Respirer ces particules pendant des années
          augmente le risque de maladies respiratoires, de maladies du cœur et
          de cancers.
        </p>
        <p>
          Les chercheurs n’ont pas trouvé de niveau en dessous duquel il n’y
          aurait aucun effet.
          <Ref n={3} />
        </p>
        <p>
          Dans la vallée de l’Arve, Santé publique France a estimé en 2017 que 8
          % des décès étaient attribuables aux PM2,5. Cela représente environ 85
          décès par an.
          <Ref n={2} />
        </p>
        <More title="d’où vient ce chiffre de 85 décès ?">
          <p>
            Ce chiffre sort d’un calcul statistique. Il ne correspond à aucune
            liste de personnes identifiées. Les épidémiologistes partent des
            niveaux de PM2,5 respirés par les habitants, ici ceux de 2012-2013.
            Ils s’appuient aussi sur les liens entre exposition et mortalité
            établis par de grandes études. Ils en déduisent la part des décès
            qui serait évitée avec un air moins chargé. Le chiffre décrit cette
            période, et les niveaux ont baissé depuis.
          </p>
        </More>
      </Section>

      <Section
        id="sources-locales"
        title="Dans la vallée, la première source est le chauffage au bois"
      >
        <Guess
          question="Sur 100 grammes de PM2,5 émis dans la vallée de l’Arve, combien viennent des logements ?"
          options={[
            "Environ 25 grammes",
            "Environ 50 grammes",
            "Environ 75 grammes",
          ]}
          answer={2}
        >
          <p>
            Les logements arrivent très loin devant, avec 75 grammes sur 100.
          </p>
          <HBars
            items={[
              {
                label: "Logements",
                detail: "surtout le chauffage au bois",
                value: 75,
              },
              { label: "Industrie", value: 12 },
              { label: "Transport routier", value: 9 },
              { label: "Autres", value: 4 },
            ]}
          />
          <Caption>
            Part de chaque secteur dans les émissions de PM2,5 de la vallée de
            l’Arve en 2021. Source : Atmo Auvergne-Rhône-Alpes.
            <Ref n={1} />
          </Caption>
        </Guess>
        <p>
          On pense d’abord aux camions de l’autoroute, mais les trois quarts des
          PM2,5 émises dans la vallée viennent des logements. Elles sortent
          surtout des appareils de chauffage au bois anciens ou peu performants.
          Quand le bois brûle mal, une partie s’échappe en fumée au lieu de se
          consumer. Cette fumée est chargée de particules.{" "}
          <Link href={articleHref("chauffage-au-bois")}>
            Pourquoi le chauffage au bois pollue autant ici
          </Link>
          .
        </p>
        <p>
          Le trafic est en revanche la première source d’un autre polluant de
          l’air, les oxydes d’azote. Il produit 57 % de leurs émissions.
          <Ref n={1} />
        </p>
        <More title="des particules qui naissent dans l’air">
          <p>
            Toutes les particules ne sortent pas d’une cheminée ou d’un pot
            d’échappement. Certaines se forment dans l’atmosphère, quand des gaz
            réagissent entre eux. On les appelle des{" "}
            <em>particules secondaires</em>. Une station peut donc mesurer des
            particules qui n’existaient pas encore à la sortie de la cheminée.
            Les pourcentages ci-dessus ne comptent que les particules émises
            directement.
          </p>
        </More>
      </Section>

      <Section
        id="couvercle"
        title="En hiver, la vallée se referme comme un couvercle"
      >
        <p>
          D’habitude, plus on monte, plus l’air est froid. L’air du fond de
          vallée, plus chaud et plus léger, s’élève et emporte les fumées avec
          lui.
        </p>
        <p>
          Par les nuits d’hiver claires et sans vent, c’est l’inverse. Le sol se
          refroidit vite et refroidit l’air juste au-dessus. Cet air froid et
          lourd reste au fond, coincé sous une couche d’air plus doux. C’est une{" "}
          <Term def="Situation où l’air est plus froid au sol qu’en altitude. L’air du bas ne peut plus monter, et ce qu’il contient reste sur place.">
            inversion de température
          </Term>
          . Les fumées ne montent plus et s’accumulent sous ce couvercle, entre
          les versants.
          <Ref n={1} />
        </p>
        <Visual
          need="La vallée de l’Arve un matin d’hiver, photographiée depuis un versant : une nappe de brume et de fumées au fond, le ciel dégagé au-dessus. Avec le lieu et la date de la prise de vue."
          caption="Un matin d’inversion dans la vallée de l’Arve. Les fumées restent sous la couche d’air doux."
          from="la photothèque de l’Institut, ou un appel aux habitants"
        />
        <LidFigure />
        <p>
          Un pic de pollution ne veut donc pas forcément dire qu’on a brûlé plus
          de bois ce jour-là. Il suffit que le couvercle descende. Les pics
          arrivent en hiver parce que deux effets s’additionnent. On chauffe
          davantage, et le couvercle se forme plus souvent.{" "}
          <Link href={articleHref("pic-de-pollution")}>
            Que faire pendant un pic de pollution
          </Link>
          .
        </p>
      </Section>

      <Section
        id="passy"
        title="À Passy, l’air s’améliore mais reste au-dessus des repères de santé"
      >
        <p>
          À Passy, une station mesure les particules en continu. Le résultat
          s’exprime en µg/m³. Cette unité donne la masse de particules contenue
          dans un cube d’air d’un mètre de côté. Un microgramme vaut un
          millionième de gramme.
        </p>
        <Visual
          need="La station de mesure de la qualité de l’air de Passy, vue de l’extérieur, avec ses têtes de prélèvement sur le toit."
          caption="La station de Passy. L’air entre par les têtes de prélèvement, sur le toit."
          from="Atmo Auvergne-Rhône-Alpes, qui exploite la station"
          ratio="4 / 3"
        />
        <p>
          Pour savoir si un chiffre est élevé, on le compare à des repères, tous
          exprimés en moyenne sur l’année :
        </p>
        <Reperes
          items={[
            ["25 µg/m³", "la limite européenne actuelle"],
            [
              "10 µg/m³",
              <>
                la limite européenne à partir de 2030
                <Ref n={5} />
              </>,
            ],
            [
              "5 µg/m³",
              "le niveau recommandé par l’Organisation mondiale de la santé",
            ],
          ]}
        />
        <p>
          Ces repères n’ont pas tous le même statut.{" "}
          <Link href={articleHref("seuils")}>
            Qui fixe les seuils, et lesquels sont obligatoires
          </Link>
          .
        </p>
        <Guess
          question="En 2025, où se situait la moyenne annuelle de PM2,5 à Passy ?"
          options={[
            "En dessous de 5 µg/m³",
            "Entre 5 et 10 µg/m³",
            "Au-dessus de 10 µg/m³",
          ]}
          answer={2}
        >
          <p>La moyenne était de 13 µg/m³ en 2025, contre 16 en 2016.</p>
          <BarChart
            label="PM2,5 à Passy, moyenne annuelle en microgrammes par mètre cube"
            data={PASSY_PM25}
            max={27}
            refs={[
              {
                value: 25,
                label: "limite européenne actuelle",
                short: "UE aujourd’hui",
              },
              {
                value: 10,
                label: "limite européenne en 2030",
                short: "UE en 2030",
              },
              { value: 5, label: "niveau recommandé par l’OMS", short: "OMS" },
            ]}
          />
          <Caption>
            Moyennes annuelles de PM2,5 à la station de Passy, en µg/m³. 2015
            n’est pas représentée, car l’année de mesures est incomplète. Source
            : Geod’air et Atmo Auvergne-Rhône-Alpes, données reprises dans
            l’atlas de l’Institut.
            <Ref n={4} />
          </Caption>
        </Guess>
        <p>
          Passy respecte donc la limite actuelle, mais pas encore celle de 2030.
          L’air y contient aussi plus de deux fois le niveau recommandé par
          l’OMS.
        </p>
        <p>
          Pour les PM10, la moyenne annuelle a baissé de 31 µg/m³ en 2013 à 19
          en 2025.
          <Ref n={4} /> D’après le bilan du plan de protection de l’atmosphère,
          ce sont les actions sur le chauffage au bois qui ont le plus d’effet.
          <Ref n={1} />
        </p>
        <More title="pourquoi peser les particules au lieu de les compter ?">
          <p>
            Une bille de 10 µm pèse autant que 64 billes de 2,5 µm faites de la
            même matière. Une balance ne voit pas la différence, contrairement à
            un compteur. Les particules ultrafines, de moins de 0,1 µm, sont
            très nombreuses mais ne pèsent presque rien. Une mesure en µg/m³ les
            remarque donc à peine. Pour les suivre, il faut les compter, avec
            d’autres instruments.
          </p>
        </More>
      </Section>

      <Limits>
        <li>
          Une station mesure l’air à un endroit précis. Dans votre rue, les
          niveaux peuvent être différents.
        </li>
        <li>
          Une moyenne annuelle lisse les pics d’hiver. Deux années à 13 µg/m³
          peuvent cacher des épisodes très différents.
        </li>
        <li>
          Les chiffres d’émissions disent d’où partent les particules, sans dire
          ce que chacun respire.
        </li>
      </Limits>

      <Next>
        <NextCard title="Regarder les mesures près de chez vous">
          L’atlas de l’Institut affiche la station de Passy et la carte annuelle
          des PM2,5.{" "}
          <Link href={atlasHref(ATLAS_PRESETS.air)}>Ouvrir la carte</Link>
        </NextCard>
        <NextCard title="Vous vous chauffez au bois ?">
          Avec du bois bien sec, un feu allumé par le haut et un appareil récent
          et entretenu, les fumées diminuent nettement.
        </NextCard>
        <NextCard title="Participer">
          Les habitants aident l’Institut à repérer les sources de pollution du
          territoire.{" "}
          <Link href={ROUTES.participer}>Voir comment contribuer</Link>
        </NextCard>
      </Next>

      <Quiz
        questions={QUIZ}
        perfect="Vous pouvez expliquer les particules fines à vos voisins."
      />
      <Sources items={SOURCES} />
    </>
  );
}

const article: Article = {
  meta: {
    slug: "particules-fines",
    door: "air",
    title: "Les particules fines, c’est quoi au juste ?",
    standfirst:
      "Ce sont des poussières si petites qu’elles flottent dans l’air et descendent jusqu’au fond de nos poumons. Dans la vallée de l’Arve, elles viennent surtout du chauffage au bois, et l’hiver les retient au fond de la vallée.",
    minutes: 6,
    status: "relecture",
    checked: "2026-12-12",
  },
  Body,
};

export default article;
