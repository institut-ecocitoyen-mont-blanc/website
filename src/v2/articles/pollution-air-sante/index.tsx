import Link from "next/link";
import { ATLAS_PRESETS, atlasHref, ROUTES } from "@/v2/nav";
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
import { MOST_EXPOSED, NINE_CITIES, WORLD_SHARES } from "./data";
import { HealthPyramidDrawing } from "./HealthPyramidDrawing";
import { ParticlePathDrawing } from "./ParticlePathDrawing";
import { ScenarioFigure } from "./ScenarioFigure";
import { ValueBars } from "./ValueBars";

const SOURCES: SourceEntry[] = [
  {
    publisher: "Santé publique France",
    title:
      "Impacts de l’exposition chronique aux particules fines sur la mortalité dans la vallée de l’Arve",
    href: "https://www.santepubliquefrance.fr/determinants-de-sante/pollution-et-sante/air/documents/rapport-synthese/impact-de-l-exposition-chronique-aux-particules-fines-sur-la-mortalite-dans-la-vallee-de-l-arve",
    date: "septembre 2017",
    note: "41 communes, air et décès de 2012-2013.",
  },
  {
    publisher: "Santé publique France",
    title:
      "Évaluation quantitative d’impact sur la santé de la pollution de l’air ambiant en région Auvergne-Rhône-Alpes, 2016-2018",
    href: "https://www.santepubliquefrance.fr/determinants-de-sante/pollution-et-sante/air/documents/enquetes-etudes/evaluation-quantitative-d-impact-sur-la-sante-eqis-de-la-pollution-de-l-air-ambiant-en-region-auvergne-rhone-alpes-2016-2018",
    date: "octobre 2021",
    note: "Annexes 1, 2 et 4 pour la Haute-Savoie, le Pays du Mont-Blanc et la vallée de l’Arve.",
  },
  {
    publisher: "Santé publique France",
    title: "Pollution atmosphérique : quels sont les risques ?",
    href: "https://www.santepubliquefrance.fr/air/pollution-atmospherique-quels-sont-les-risques",
    date: "mise à jour du 29 janvier 2025",
  },
  {
    publisher: "Santé publique France",
    title: "Cas particulier des pics de pollution",
    href: "https://www.santepubliquefrance.fr/air/cas-particulier-des-pics-de-pollution",
    date: "mise à jour du 29 janvier 2025",
  },
  {
    publisher: "Santé publique France",
    title:
      "Pollution atmosphérique : que peut-on faire pour réduire les risques ?",
    href: "https://www.santepubliquefrance.fr/air/pollution-atmospherique-que-peut-faire-pour-reduire-les-risques",
    date: "mise à jour du 29 janvier 2025",
  },
  {
    publisher: "Santé publique France",
    title:
      "Pollution atmosphérique. Guide pour la réalisation d’une évaluation quantitative des impacts sur la santé (EQIS)",
    href: "https://www.santepubliquefrance.fr/pollution-et-sante/air/guide/pollution-atmospherique-guide-pour-la-realisation-dune-evaluation-0",
    date: "2019",
  },
  {
    publisher: "Ministère chargé de la Santé",
    title: "Questions/Réponses Air extérieur et santé (version experts)",
    href: "https://sante.gouv.fr/IMG/pdf/questions_reponses_air_et_sante_experts_juin_2024.pdf",
    date: "juillet 2024",
    note: "Lu sur la copie archivée du 22 octobre 2025.",
  },
  {
    publisher: "Organisation mondiale de la santé",
    title: "WHO global air quality guidelines",
    href: "https://iris.who.int/handle/10665/345329",
    date: "22 septembre 2021",
    note: "En anglais.",
  },
  {
    publisher: "Organisation mondiale de la santé",
    title: "Pollution de l’air ambiant (extérieur) et santé",
    href: "https://www.who.int/fr/news-room/fact-sheets/detail/ambient-(outdoor)-air-quality-and-health",
    date: "24 octobre 2024",
  },
  {
    publisher: "Centre international de recherche sur le cancer",
    title:
      "La pollution atmosphérique une des premières causes environnementales de décès par cancer, selon le CIRC",
    href: "https://www.iarc.who.int/wp-content/uploads/2018/07/pr221_F.pdf",
    date: "communiqué n° 221 du 17 octobre 2013",
  },
  {
    publisher: "Légifrance",
    title:
      "Arrêté du 20 août 2014 relatif aux recommandations sanitaires en vue de prévenir les effets de la pollution de l’air sur la santé",
    href: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000029413664",
    note: "Modifié par l’arrêté du 13 mars 2018.",
  },
  {
    publisher: "Santé publique France",
    title:
      "Impacts de l’exposition chronique aux particules fines sur la mortalité en France continentale et analyse des gains en santé de plusieurs scénarios de réduction de la pollution atmosphérique",
    href: "https://www.santepubliquefrance.fr/sites/default/files/rdd/document/40016_12988-ps.pdf",
    date: "juin 2016",
  },
  {
    publisher: "Haut Conseil de la santé publique",
    title: "Messages comportementaux en lien avec la qualité de l’air",
    href: "https://www.hcsp.fr/Explore.cgi/AvisRapportsDomaine?clefr=1120",
    date: "avis du 10 septembre 2021",
  },
  {
    publisher: "EUR-Lex",
    title:
      "Directive (UE) 2024/2881 concernant la qualité de l’air ambiant et un air pur pour l’Europe",
    href: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32024L2881",
    date: "23 octobre 2024",
  },
  {
    publisher: "Geod’air et Atmo Auvergne-Rhône-Alpes",
    title: "station de Passy, moyennes annuelles de PM2,5",
    href: atlasHref(ATLAS_PRESETS.air),
    note: "Données reprises dans l’atlas de l’Institut.",
  },
  {
    publisher: "Ministère chargé de la Santé",
    title: "Recommandations en cas d’épisode de pollution",
    href: "https://sante.gouv.fr/sante-et-environnement/air-exterieur/qualite-de-l-air-exterieur-10984/article/recommandations-en-cas-d-episode-de-pollution",
    date: "mise à jour du 9 août 2024",
    note: "Lu sur la copie archivée du 14 février 2025.",
  },
];

const QUIZ: QuizQuestion[] = [
  {
    question:
      "Un hiver passe sans aucun épisode de pollution déclaré dans la vallée. Que peut-on en conclure pour la santé ?",
    options: [
      "L’air n’a eu aucun effet cet hiver-là, puisque aucun seuil d’alerte n’a été franchi",
      "Pas grand-chose : la plupart des effets se produisent sous les seuils d’alerte",
      "Le risque de l’année est effacé",
    ],
    answer: 1,
    why: "L’air de toute l’année pèse plus que les jours d’alerte. En France, la plupart des effets sur la santé se produisent sous les seuils qui déclenchent un épisode.",
    back: "tous-les-jours",
  },
  {
    question:
      "Votre voisin, 45 ans, sportif, sans asthme, affirme : « La pollution, ça ne concerne que les malades. » Que lui répondre ?",
    options: [
      "Il a raison : en bonne santé, on ne risque rien",
      "Il devrait arrêter de courir dehors, c’est trop risqué",
      "Des années d’exposition augmentent un peu le risque de tout le monde, même si les personnes fragiles sont les premières touchées",
    ],
    answer: 2,
    why: "Les réactions immédiates les plus graves se limitent aux personnes vulnérables ou sensibles. La pollution de tous les jours touche pourtant l’ensemble de la population, et l’activité physique reste bénéfique.",
    back: "fragiles",
  },
  {
    question:
      "Un journal titre : « 85 morts par an à cause de l’air dans la vallée ». Que dit vraiment ce chiffre ?",
    options: [
      "Une estimation pour 41 communes en 2012-2013, avec une fourchette de 31 à 131",
      "Le nombre de certificats de décès qui mentionnaient la pollution, l’an dernier, dans la vallée",
      "Le nombre de personnes mortes pendant les pics de pollution",
    ],
    answer: 0,
    why: "Ce chiffre sort d’un calcul statistique sur une population. Il ne correspond à aucune liste de personnes. Il décrit l’air de 2012-2013, et sa fourchette est large.",
    back: "risque",
  },
  {
    question:
      "Une commune passe de 13 à 10 µg/m³ de particules fines : elle respectera la limite européenne de 2030. Le risque a-t-il disparu ?",
    options: [
      "Oui : sous la limite, l’air est sans danger",
      "Non : il n’existe pas de niveau sans effet, chaque baisse de plus compte",
      "Oui, sauf pour les personnes déjà malades",
    ],
    answer: 1,
    why: "On ne connaît aucun niveau sans effet, donc le risque ne disparaît pas sous une limite. Dans l’estimation de 2017, ramener toutes les communes à 10 µg/m³ évitait 21 décès sur les 85.",
    back: "baisse",
  },
  {
    question:
      "Un mardi ordinaire, sans alerte, vous hésitez à aller courir. Que disent les autorités sanitaires ?",
    options: [
      "Mieux vaut y renoncer : en respirant fort, on se fait plus de mal que de bien",
      "Prenez la voiture jusqu’à un parc : vitres fermées, vous serez à l’abri en chemin",
      "Allez-y, de préférence à l’écart des grands axes routiers",
    ],
    answer: 2,
    why: "Les niveaux observés en France ne remettent pas en cause les bénéfices de l’activité physique. L’habitacle d’une voiture ne protège pas, car les automobilistes sont plus exposés que les piétons et les cyclistes.",
    back: "baisse",
  },
];

const decimal = (value: number) => String(value).replace(".", ",");

function Body() {
  return (
    <>
      <Essentiel>
        <li>
          <strong>Ce qui pèse le plus, c’est l’air de tous les jours</strong>,
          respiré pendant des années, bien plus que les jours de pic.
        </li>
        <li>
          <strong>
            Le risque ajouté reste faible pour une personne, mais toute la
            vallée respire cet air.
          </strong>{" "}
          Santé publique France estime que 8 % des décès des 30 ans et plus y
          sont attribuables aux particules fines (41 communes, 2012-2013).
          <Ref n={1} />
        </li>
        <li>
          <strong>Il n’existe pas de niveau sans effet.</strong> Chaque baisse
          de la moyenne de l’année est un gain pour la santé.
        </li>
      </Essentiel>

      <Guess
        tag="Avant de lire · votre intuition"
        question="Sur une année, qu’est-ce qui pèse le plus sur la santé des habitants ?"
        options={[
          "Les quelques jours de pic de pollution",
          "L’air respiré tous les autres jours",
          "Les deux, à peu près à égalité",
        ]}
        answer={1}
      >
        <p>
          C’est l’air de tous les jours qui pèse le plus, et de loin. Dans neuf
          villes françaises, un projet européen a estimé séparément les effets
          immédiats et les effets de longue durée.
        </p>
        <ValueBars
          label="Décès par an dans neuf villes françaises, 2004-2006"
          items={[
            {
              label: "Effets à court terme, dans les jours qui suivent",
              value: NINE_CITIES.shortTerm,
              text: "245 décès par an",
            },
            {
              label: "Effets à long terme, après des années d’exposition",
              value: NINE_CITIES.longTerm,
              text: "2 906 décès par an",
              strong: true,
            },
          ]}
        />
        <Caption>
          Décès par an liés au dépassement des valeurs que recommandait alors
          l’OMS, dans neuf villes françaises, 2004-2006. Les deux chiffres ne
          s’additionnent pas, car la plupart des effets à court terme sont déjà
          comptés dans les effets à long terme.
          <Ref n={6} /> Source : projet européen Aphekom, cité par Santé
          publique France.
          <Ref n={1} />
        </Caption>
      </Guess>

      <Section
        id="tous-les-jours"
        title="L’air de tous les jours pèse bien plus que les jours de pic"
      >
        <p>
          L’air ordinaire, respiré jour après jour pendant des années, a plus
          d’effet sur la santé d’une population que les jours de pic.
          <Ref n={7} /> Dans certaines villes, les pics représentent jusqu’à 20
          % des effets à court terme.
          <Ref n={4} />
        </p>
        <p>
          Sur des années, la pollution abîme peu à peu les artères et les
          bronches. Un jour plus chargé, elle peut aussi aggraver un asthme ou
          favoriser un infarctus.
          <Ref n={3} /> Ces deux effets sont liés. L’infarctus d’un jour pollué
          survient en général sur des artères abîmées depuis des années par
          plusieurs facteurs de risque, dont la pollution.
          <Ref n={6} />
        </p>
        <p>
          Pour mesurer l’effet immédiat, les épidémiologistes regardent si l’on
          meurt davantage les jours où l’air est plus chargé. Ils l’ont fait
          dans 17 villes françaises, entre 2007 et 2010. Quand les particules
          PM10 y montaient de 10&nbsp;
          <Term def="Microgrammes par mètre cube : la masse de particules contenue dans un cube d’air d’un mètre de côté. Un microgramme vaut un millionième de gramme.">
            µg/m³
          </Term>{" "}
          pendant quelques jours, la mortalité hors accidents augmentait de 0,5
          %.
          <Ref n={3} /> Ces effets immédiats pèsent peu à côté de ceux des
          années d’exposition. Baisser la moyenne de l’année rapporte donc plus
          que d’agir seulement les jours de pic. Cela rend aussi les pics moins
          fréquents et moins forts.
          <Ref n={5} />
        </p>
        <Piege>
          <p>
            <strong>Le piège à éviter.</strong> Un hiver sans alerte a quand
            même des effets sur la santé. En France, la plupart de ces effets se
            produisent en dessous des seuils qui déclenchent une alerte.
            <Ref n={7} />
          </p>
        </Piege>
      </Section>

      <Section id="corps" title="Les particules ne s’arrêtent pas aux poumons">
        <p>
          Un adulte inhale 10&nbsp;000 à 20&nbsp;000 litres d’air par jour.
          <Ref n={3} /> Le nez et la gorge arrêtent les grosses poussières. Plus
          les particules sont fines, plus elles descendent loin dans les
          poumons, jusqu’à passer dans le sang et atteindre d’autres organes.
          <Ref n={7} />{" "}
          <Link href={articleHref("particules-fines")}>
            Les particules fines, c’est quoi au juste ?
          </Link>
        </p>
        <Visual
          kind="schema"
          need="Une silhouette humaine de profil, en coupe simplifiée, sans visage détaillé. Le trajet de l’air est fléché : nez et gorge, bronches, alvéoles au fond des poumons, puis passage dans le sang. Des particules de trois tailles s’arrêtent à des niveaux différents. Le cœur, les artères et le cerveau sont dessinés et reliés aux poumons par la circulation du sang."
          caption={
            <>
              Le trajet des particules dans le corps. Plus elles sont fines,
              plus elles descendent loin dans les poumons ; les plus fines
              passent dans le sang et atteignent d’autres organes.
              <Ref n={7} />
            </>
          }
          drawing={<ParticlePathDrawing />}
          animated
          credit="Schéma réalisé pour cet article, d’après le ministère chargé de la Santé."
        />
        <p>
          Une fois inhalées, elles agressent directement les cellules et
          provoquent une inflammation. Ces réactions ont des effets dans les
          poumons, mais aussi dans tout le corps, en passant par le sang.
          <Ref n={7} /> Avec les années, la pression artérielle augmente, le
          sang coagule plus facilement et les artères s’encrassent. C’est le
          chemin qui mène à l’infarctus et à l’accident vasculaire cérébral
          (AVC).
          <Ref n={3} />
        </p>
        <Guess
          question="Dans le monde, parmi les décès attribués à la pollution de l’air extérieur, quelle part revient aux maladies du cœur et aux AVC ?"
          options={[
            "Environ un dixième",
            "Environ un tiers",
            "Environ deux tiers",
          ]}
          answer={2}
        >
          <p>
            Environ deux tiers de ces décès reviennent aux maladies du cœur et
            aux AVC. On respire par les poumons, mais c’est le cœur et les
            vaisseaux qui pèsent le plus dans le bilan.
          </p>
          <HBars
            items={[
              {
                label: "Cœur et vaisseaux",
                detail: "cardiopathies ischémiques et AVC",
                value: WORLD_SHARES.heartAndStroke,
              },
              {
                label: "BPCO",
                detail: "une maladie chronique des bronches",
                value: WORLD_SHARES.copd,
              },
              {
                label: "Infections respiratoires",
                detail: "aiguës, des voies respiratoires inférieures",
                value: WORLD_SHARES.respiratoryInfections,
              },
              { label: "Cancers du poumon", value: WORLD_SHARES.lungCancer },
            ]}
          />
          <Caption>
            Répartition des 4,2 millions de décès prématurés attribués à la
            pollution de l’air extérieur dans le monde en 2019. Ces parts sont
            mondiales et ne décrivent pas la vallée. Source : OMS.
            <Ref n={9} />
          </Caption>
        </Guess>
        <p>
          En 2021, l’OMS jugeait établi le lien entre les particules fines et la
          mortalité, l’infarctus, l’AVC, la bronchopneumopathie chronique
          obstructive (BPCO, une maladie chronique des bronches), les infections
          respiratoires et le cancer du poumon.
          <Ref n={8} /> En 2013, le Centre international de recherche sur le
          cancer a classé la pollution de l’air extérieur parmi les cancérogènes
          certains pour l’être humain.
          <Ref n={10} /> L’OMS parlait aussi de preuves qui s’accumulent pour le
          diabète de type 2 et le petit poids de naissance. Pour les maladies
          neurologiques, elle parlait d’une simple piste.
          <Ref n={8} /> Le ministère chargé de la Santé cite lui aussi des
          effets pendant la grossesse et à la naissance.
          <Ref n={7} />
        </p>
      </Section>

      <Section
        id="risque"
        title="Un petit risque, appliqué à toute la vallée, donne un grand nombre de décès"
      >
        <p>
          Santé publique France a fait le calcul en 2017 pour 41 communes de la
          vallée de l’Arve, avec l’air de 2012-2013. L’agence estime que 8 % des
          décès des 30 ans et plus y sont{" "}
          <Term def="Des décès qui, d’après le calcul, n’auraient pas eu lieu cette année-là si l’air avait été moins chargé. Ce ne sont pas des personnes identifiées.">
            attribuables
          </Term>{" "}
          aux particules fines, soit 85 décès par an. La{" "}
          <Term def="L’intervalle dans lequel la vraie valeur a de fortes chances de se trouver. Les épidémiologistes l’appellent intervalle de confiance à 95 %.">
            fourchette
          </Term>{" "}
          va de 31 à 131. En moyenne, cela représente une perte de 9 mois
          d’espérance de vie à 30 ans.
          <Ref n={1} />
        </p>
        <p>
          Pour obtenir ce nombre, l’agence part d’un{" "}
          <Term def="Le rapport entre le risque des personnes les plus exposées et celui des personnes les moins exposées. Un risque relatif de 1,15 veut dire 15 % de risque en plus.">
            risque relatif
          </Term>
          . Quand la moyenne annuelle des particules fines monte de 10 µg/m³, le
          risque de décès augmente d’environ 15 % (entre 5 et 25 %).
          <Ref n={1} /> Ce risque relatif vient de{" "}
          <Term def="Un grand groupe de personnes suivies pendant des années, pour relier l’air qu’elles ont respiré à leur santé.">
            cohortes
          </Term>
          . En France, l’une d’elles a suivi plus de 20&nbsp;000 salariés
          volontaires d’une même entreprise de 1989 à 2015.
          <Ref n={3} />
        </p>
        <p>
          Pour une personne, le supplément est petit, parce que le risque de
          départ est faible en moyenne. Dans la vallée, environ un adulte de 30
          ans et plus sur cent meurt chaque année (1&nbsp;030 pour
          100&nbsp;000).
          <Ref n={1} /> La pollution touche pourtant toute la population.
          <Ref n={12} /> Sur près de 100&nbsp;000 adultes, année après année, ce
          petit supplément finit par se compter en décès.
        </p>
        <ScenarioFigure />
        <Piege>
          <p>
            <strong>Le piège à éviter.</strong> Ces 85 décès sont le résultat
            d’un calcul. Ils ne correspondent à aucune personne que l’on
            pourrait nommer. Rapporté aux 97&nbsp;937 adultes de 30 ans et plus
            de ces communes
            <Ref n={1} />, ce nombre donne 85 ÷ 97&nbsp;937 = 0,87 pour
            1&nbsp;000. Cela fait environ un adulte sur mille par an. Santé
            publique France ne publie pas cette division, que nous avons faite
            nous-mêmes. C’est une moyenne sur une population, qu’on ne peut pas
            lire comme le risque d’une personne.
            <Ref n={6} />
          </p>
        </Piege>
        <p>
          Santé publique France a refait le calcul avec l’air de 2016-2018. Elle
          estime alors 93 décès par an pour les mêmes 41 communes, dans une
          fourchette de 33 à 144. Ce chiffre plus élevé ne traduit pas une
          aggravation, car l’air s’était amélioré entre les deux périodes. La
          différence vient d’une mesure plus juste. Depuis 2015, une station
          mesure les PM2,5 à Passy, et l’exposition des habitants est mieux
          estimée.
          <Ref n={2} /> Pour le seul Pays du Mont-Blanc (44&nbsp;219 habitants),
          la même étude estime 32 décès par an.
          <Ref n={2} />
        </p>
        <More title="d’où viennent ces chiffres ?">
          <p>
            Ces chiffres sortent d’un calcul qui combine trois éléments :
            l’exposition des habitants, les décès enregistrés dans les communes
            et le risque relatif tiré des cohortes. Pour l’exposition, un modèle
            d’Atmo Auvergne-Rhône-Alpes estime les particules fines dans les
            zones habitées de chaque commune. On en déduit combien de décès
            n’auraient pas eu lieu cette année-là avec un air moins chargé,
            toutes choses égales par ailleurs.
            <Ref n={1} />
          </p>
          <p>
            Pour un décès, « évité » veut dire retardé : Santé publique France
            parle de « décès anticipés »
            <Ref n={1} /> et d’événements « évités ou reportés ».
            <Ref n={2} /> Elle compte aussi le résultat en mois d’espérance de
            vie.
            <Ref n={2} /> L’agence juge son estimation de 2017 plutôt basse :
            elle fournit, écrit-elle, « un ordre de grandeur a minima ».
            <Ref n={1} />
          </p>
        </More>
      </Section>

      <Section id="fragiles" title="Nous ne partons pas tous du même point">
        <p>
          Le même air n’a pas le même effet sur chacun. La réglementation
          distingue d’abord les personnes vulnérables : femmes enceintes,
          nourrissons et jeunes enfants, plus de 65 ans, personnes asthmatiques,
          personnes qui ont une maladie cardiovasculaire ou une insuffisance
          cardiaque ou respiratoire. Elle distingue aussi les personnes
          sensibles, dont les symptômes apparaissent ou s’aggravent lors des
          pics, par exemple les personnes diabétiques ou immunodéprimées.
          <Ref n={11} /> Les réactions immédiates les plus graves se limitent à
          ces deux groupes.
          <Ref n={7} />
        </p>
        <p>
          L’âge compte aux deux bouts de la vie. Chez l’enfant, les poumons sont
          encore en construction, et les alvéoles finissent de se multiplier
          vers 8 à 10 ans.
          <Ref n={7} /> Après 75 ans, une hausse de quelques jours fait monter
          la mortalité environ deux fois plus que dans l’ensemble de la
          population. Pour 10 µg/m³ de PM10 de plus, la mortalité augmente alors
          de 1,04 % au lieu de 0,5 %.
          <Ref n={3} /> Le lieu compte aussi, car dans la vallée de l’Arve, la
          pollution est plus forte en fond de vallée que sur les versants.
          <Ref n={1} />
        </p>
        <Guess
          question="En 2016-2018, quatre intercommunalités d’Auvergne-Rhône-Alpes étaient les plus exposées aux particules fines : Lyon, Grenoble, Annecy et… ?"
          options={[
            "Le Pays du Mont-Blanc",
            "Saint-Étienne",
            "Clermont-Ferrand",
          ]}
          answer={0}
        >
          <p>
            C’est le Pays du Mont-Blanc, au même niveau que le Grand Annecy. La
            pollution de l’air n’est donc pas réservée aux grandes villes.
          </p>
          <ValueBars
            label="Exposition moyenne des habitants aux PM2,5, 2016-2018"
            items={MOST_EXPOSED.map(([name, exposure], index) => ({
              label: name,
              value: exposure,
              text: `${decimal(exposure)} µg/m³`,
              strong: index === MOST_EXPOSED.length - 1,
            }))}
          />
          <Caption>
            Exposition moyenne des habitants aux PM2,5 en 2016-2018, estimée par
            un modèle et non mesurée par une station. Source : Santé publique
            France.
            <Ref n={2} />
          </Caption>
        </Guess>
        <p>
          Les décès ne sont qu’une partie du bilan. Pour les maladies, les
          estimations n’existent qu’à l’échelle du département. En Haute-Savoie,
          sur 2016-2018, Santé publique France attribue aux particules fines
          environ 5 % des nouveaux cancers du poumon (19 cas par an). Elle leur
          attribue aussi 7 % des AVC (80 par an) et 55 passages d’enfants aux
          urgences pour asthme par an (5 % de ces passages). Ce dernier chiffre
          est le plus incertain, avec une fourchette de 7 à 100 passages.
          <Ref n={2} />
        </p>
        <Visual
          kind="schema"
          need="Une pyramide à étages, sans chiffres, redessinée d’après la figure 9 du guide de Santé publique France (2019, page 66). À la pointe, les décès. En dessous, les hospitalisations, puis les passages aux urgences. À la base, la plus large, les effets qui ne mènent pas à l’hôpital : irritation des yeux, du nez et de la gorge, gêne respiratoire. La largeur de chaque étage dit combien de personnes sont concernées. Les étages sont à vérifier sur la figure d’origine."
          caption={
            <>
              Les décès sont la pointe de la pyramide. Les effets plus légers,
              comme les irritations des yeux ou des voies respiratoires,
              touchent une part beaucoup plus grande de la population.
              <Ref n={6} />
            </>
          }
          drawing={<HealthPyramidDrawing />}
          credit="Schéma réalisé pour cet article, d’après Santé publique France."
        />
        <More title="ce que recouvrent ces trois chiffres">
          <p>
            Les cancers du poumon sont des nouveaux cas et non des décès
            (fourchette de 9 à 28). Les AVC sont ceux qui ont conduit à une
            hospitalisation (26 à 131). Ces deux estimations portent sur des
            effets à long terme, à tout âge. Les passages aux urgences pour
            asthme concernent les enfants de 0 à 15 ans et mesurent un effet à
            court terme. Pour Santé publique France, ce sont les données « qui
            portent le plus d’incertitudes ».
            <Ref n={2} />
          </p>
        </More>
      </Section>

      <Section id="baisse" title="Chaque microgramme en moins compte">
        <p>
          Pour les particules fines, on ne connaît aucun niveau en dessous
          duquel l’effet disparaît.
          <Ref n={4} /> Le risque monte en pente douce dès les faibles niveaux,
          sans marche entre « sans danger » et « dangereux ». Une limite légale
          n’est qu’un repère posé sur cette pente, et le risque ne s’arrête pas
          en dessous. Dans la figure plus haut, ramener toutes les communes à 10
          µg/m³ évitait 21 décès sur les 85 estimés. Une baisse de 30 % partout
          en évitait 45.
          <Ref n={1} />{" "}
          <Link href={articleHref("seuils")}>
            Qui fixe les seuils, et ce qu’ils garantissent
          </Link>
          .
        </p>
        <p>
          À Dublin, l’interdiction de vendre du charbon bitumineux, en 1990, a
          été suivie d’une baisse d’environ 6 % de la mortalité dans les six
          années suivantes.
          <Ref n={7} /> Dans une région de montagne du Montana, on a remplacé
          les poêles à bois par des modèles plus performants. Cela a fait
          reculer les particules fines et plusieurs symptômes respiratoires chez
          les enfants.
          <Ref n={1} />
        </p>
        <p>
          Selon Santé publique France, il n’existe pas de « mesures de
          protection individuelles simples et acceptables » contre cette
          pollution. Ses niveaux peuvent en revanche être baissés par des
          mesures collectives.
          <Ref n={12} />
        </p>
        <p>
          De votre côté, continuez à bouger. Pour le ministère chargé de la
          Santé, les niveaux observés en France, pics compris, ne remettent pas
          en cause les bénéfices d’une activité physique régulière. Il conseille
          de la pratiquer à l’écart des sources majeures de pollution, comme les
          grands axes routiers. Ne comptez pas sur la voiture pour vous
          protéger, car les automobilistes sont plus exposés que les piétons et
          les cyclistes.
          <Ref n={16} /> Si vous vous chauffez au bois, privilégiez un appareil
          performant et labellisé. C’est un conseil validé par le Haut Conseil
          de la santé publique.
          <Ref n={13} /> Les jours de pic, des précautions s’ajoutent, surtout
          pour les personnes fragiles.{" "}
          <Link href={articleHref("pic-de-pollution")}>
            Que faire pendant un pic de pollution
          </Link>
          .
        </p>
        <More title="la fumée de bois est-elle plus toxique que les autres particules ?">
          <p>
            On ne sait pas le dire. Santé publique France cite ici l’OMS.
            D’après l’OMS, les connaissances ne permettent pas de conclure à une
            différence de toxicité entre les particules fines du bois et celles
            d’autres sources urbaines.
            <Ref n={1} /> Les études d’impact comptent donc tous les
            microgrammes de PM2,5 de la même façon.
          </p>
        </More>
        <More title="une vallée d’Australie qui a changé ses appareils de chauffage">
          <p>
            En 2001, dans une vallée encaissée d’Australie, une campagne
            d’information, un renforcement des règles et le remplacement
            d’appareils de chauffage ont fait baisser les particules. La
            mortalité a diminué d’environ 11 % chez les hommes. Chez les femmes,
            la baisse n’était pas assez nette pour être certaine. Santé publique
            France cite cet exemple et celui du Montana. Pour l’agence, les
            actions sur le chauffage des logements peuvent avoir « des
            répercussions sanitaires significatives, rapides et mesurables ».
            <Ref n={1} />
          </p>
        </More>
      </Section>

      <Limits>
        <li>
          La dernière estimation pour la vallée porte sur l’air de 2016-2018.
          Les niveaux de PM2,5 mesurés à Passy ont baissé depuis, de 16 µg/m³ en
          2016 à 13 en 2025.
          <Ref n={15} /> Personne n’a publié le nombre de décès correspondant.
        </li>
        <li>
          Ces chiffres sont des ordres de grandeur. La fourchette va de 31 à
          131, et le résultat dépend du risque relatif retenu. Avec celui que
          proposait l’OMS en 2013, Santé publique France obtient 36 décès par an
          au lieu de 85.
          <Ref n={1} /> L’agence juge son propre risque relatif, tiré de
          cohortes européennes et françaises, mieux adapté à la France.
          <Ref n={1} />
        </li>
        <li>
          Ces études décrivent une population. Elles ne permettent pas de dire
          si la maladie d’une personne vient de l’air qu’elle a respiré.
        </li>
      </Limits>

      <Next>
        <NextCard title="Regarder l’air près de chez vous">
          L’atlas de l’Institut affiche la station de Passy et la carte annuelle
          des PM2,5.{" "}
          <Link href={atlasHref(ATLAS_PRESETS.air)}>Ouvrir la carte</Link>
        </NextCard>
        <NextCard title="Bouger, à l’écart des grands axes">
          Pour marcher, courir ou pédaler, le ministère chargé de la Santé
          conseille de s’éloigner le plus possible des sources majeures de
          pollution. Les grands axes routiers en font partie.
          <Ref n={16} />
        </NextCard>
        <NextCard title="Participer">
          Les habitants aident l’Institut à repérer les sources de pollution du
          territoire.{" "}
          <Link href={ROUTES.participer}>Voir comment contribuer</Link>
        </NextCard>
      </Next>

      <Quiz
        questions={QUIZ}
        perfect="Vous pouvez expliquer ces chiffres à vos voisins."
      />
      <Sources items={SOURCES} />
    </>
  );
}

const article: Article = {
  meta: {
    slug: "pollution-air-sante",
    door: "sante",
    title: "Pollution de l’air : que risque-t-on vraiment ?",
    standfirst:
      "Respirer jour après jour un air chargé en particules fines augmente un peu le risque de maladies du cœur, des vaisseaux et des poumons. Le supplément reste petit pour chacun, mais toute la vallée respire cet air toute l’année. Santé publique France lui attribue environ 8 % des décès des 30 ans et plus.",
    minutes: 7,
    status: "relecture",
    checked: "2026-12-12",
  },
  Body,
};

export default article;
