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
import { articleHref, type Article, type QuizQuestion } from "../types";
import { EXPOSED_2023 } from "./data";
import { RulerFigure } from "./RulerFigure";
import { S, SOURCES } from "./sources";
import { TimelineDrawing } from "./TimelineDrawing";

const QUIZ: QuizQuestion[] = [
  {
    question:
      "Passy respecte la valeur limite européenne pour les PM2,5. L’air y est-il sans risque ?",
    options: [
      "Oui : la valeur limite marque le seuil de danger",
      "Non : la limite dit ce qui est exigible, pas ce qui est sans effet",
      "Oui : le niveau de l’OMS n’est pas obligatoire, il ne compte donc pas",
    ],
    answer: 1,
    why: "En 2025, Passy est à 13 µg/m³, sous la limite de 25. C’est pourtant au-dessus du niveau recommandé par l’OMS (5), le plus bas où des effets sont prouvés. Le risque varie de façon continue.",
    back: "oms",
  },
  {
    question:
      "En 2015, la station de Passy a mesuré 22 µg/m³ de dioxyde d’azote en moyenne sur l’année. Comparé aux repères d’aujourd’hui, où se situe ce chiffre ?",
    options: [
      "Au-dessus de la valeur limite : l’État était en infraction",
      "Sous le niveau recommandé par l’OMS, puisque la limite est respectée",
      "Sous la limite en vigueur (40), au-dessus de celle de 2030 (20)",
    ],
    answer: 2,
    why: "La limite en vigueur est de 40, et celle du 1er janvier 2030 de 20. Le niveau recommandé par l’OMS est de 10. Avec 22, Passy était conforme, mais au-dessus des deux autres repères.",
    back: "depassement",
  },
  {
    question:
      "Benzo(a)pyrène à Passy en 2024 : 1,09 ng/m³ en moyenne, pour une valeur cible de 1. La valeur cible est-elle dépassée ?",
    options: [
      "Non : la moyenne s’arrondit à 1, et le dépassement commence à 1,5",
      "Oui : 1,09 est plus grand que 1",
      "Oui, et l’État doit payer une astreinte",
    ],
    answer: 0,
    why: "La moyenne publiée est arrondie à l’unité. Une valeur cible est à atteindre « dans la mesure du possible ». Elle n’a donc pas la force d’une valeur limite.",
    back: "depassement",
  },
  {
    question:
      "Un jour de janvier, une station mesure 60 µg/m³ de PM10 en moyenne sur la journée. La limite de 40 µg/m³ est-elle dépassée ?",
    options: [
      "Oui : 60 est plus grand que 40",
      "Oui, et la France est en infraction dès ce premier jour",
      "Impossible à dire : 40 est une moyenne sur l’année",
    ],
    answer: 2,
    why: "40 µg/m³ se juge sur l’année entière. Sur une journée, la limite est de 50 µg/m³, et elle peut être dépassée jusqu’à 35 fois par an.",
    back: "reglages",
  },
  {
    question:
      "En 2030, la limite européenne pour les PM2,5 passera de 25 à 10 µg/m³. Votre voisin en conclut que l’air se dégrade. A-t-il raison ?",
    options: [
      "Oui : on ne durcit une règle que lorsque la situation empire",
      "Non : l’air s’améliore, mais les effets sont mieux connus",
      "Oui : la norme suit toujours le niveau de pollution",
    ],
    answer: 1,
    why: "À Passy, les PM2,5 sont passées de 16 µg/m³ en 2016 à 13 en 2025. La limite baisse parce que des effets ont été établis à des niveaux plus bas.",
    back: "europe",
  },
];

function Body() {
  return (
    <>
      <Essentiel>
        <li>
          <strong>L’OMS recommande des niveaux qui n’obligent personne.</strong>{" "}
          Son niveau recommandé est le plus bas pour lequel des effets sur la
          santé sont prouvés.
        </li>
        <li>
          <strong>L’Europe, puis la France, fixent ce qui est exigible.</strong>{" "}
          Une valeur limite est obligatoire. Une valeur cible est à atteindre «
          dans la mesure du possible ».
        </li>
        <li>
          <strong>
            Le même air peut être conforme et au-dessus du niveau recommandé.
          </strong>{" "}
          En 2025, l’air de Passy contenait en moyenne 13 µg/m³ de particules
          PM2,5.
          <Ref n={S.passy} /> C’est environ la moitié de la limite en vigueur,
          et plus de deux fois le niveau recommandé par l’OMS.
        </li>
      </Essentiel>

      <Guess
        tag="Avant de lire · votre intuition"
        question="En 2023, quelle part des habitants de la vallée de l’Arve respirait un air au-dessus de la limite européenne pour les particules PM2,5 ? Et au-dessus du niveau recommandé par l’OMS ?"
        options={["10 % et 50 %", "0 % et 97 %", "30 % et 97 %"]}
        answer={1}
      >
        <p>
          Aucun habitant ne respirait un air au-dessus de la limite européenne,
          alors que 97 % étaient au-dessus du niveau recommandé par l’OMS. Les
          deux pourcentages décrivent pourtant le même air.
        </p>
        <HBars items={EXPOSED_2023} />
        <Caption>
          Part des habitants exposés en 2023 à un air au-dessus de chaque
          repère, pour les PM2,5 en moyenne sur l’année. Périmètre : les 41
          communes du plan de protection de l’atmosphère de la vallée de l’Arve.
          Estimation tirée de cartes modélisées. Source : Atmo
          Auvergne-Rhône-Alpes.
          <Ref n={S.atmoPlan} />
        </Caption>
      </Guess>

      <Section id="reglages" title="Un seuil n’est jamais un chiffre seul">
        <p>
          Une phrase comme « la limite pour les particules est de 40 » ne suffit
          pas à comprendre un seuil. Il faut aussi connaître le polluant, la
          durée sur laquelle on fait la moyenne, le nombre de dépassements
          tolérés, la date à partir de laquelle le seuil s’applique et sa force,
          du simple conseil à l’obligation.
        </p>
        <p>
          Pour les particules PM10, la limite européenne en vigueur est de 40{" "}
          <Term def="Microgrammes par mètre cube : la masse de polluant contenue dans un cube d’air d’un mètre de côté. Un microgramme vaut un millionième de gramme.">
            µg/m³
          </Term>{" "}
          en moyenne sur l’année. Sur une journée, elle est de 50 µg/m³ en
          moyenne, à ne pas dépasser plus de 35 fois par an.
          <Ref n={S.directive2024} />
        </p>
        <Piege>
          <p>
            <strong>Le piège à éviter.</strong> Comparer la mesure d’un jour à
            un seuil annuel, ou l’inverse. Un pic de pollution se juge sur une
            courte durée, avec ses propres seuils d’information et d’alerte.
            <Ref n={S.directive2024} />{" "}
            <Link href={articleHref("pic-de-pollution")}>
              Pic de pollution : que faire, et pour qui ?
            </Link>
          </p>
        </Piege>
      </Section>

      <Section id="oms" title="Le niveau de l’OMS repose sur la santé seule">
        <p>
          L’Organisation mondiale de la santé (OMS) cherche seulement à savoir à
          partir de quel niveau on observe des effets sur la santé. Un groupe
          d’experts passe en revue les études publiées.
          <Ref n={S.whoReport} /> Pour chaque polluant, le{" "}
          <Term def="Le niveau d’exposition le plus faible pour lequel l’OMS juge prouvés des effets nocifs sur la santé. Il n’a pas de force juridique.">
            niveau recommandé
          </Term>{" "}
          correspond à l’exposition la plus faible pour laquelle des effets
          nocifs sont prouvés.
          <Ref n={S.whoSummary} />
        </p>
        <p>
          Ce niveau ne s’impose à personne, puisque les lignes directrices de
          l’OMS « ne contiennent pas de normes juridiquement contraignantes ».
          <Ref n={S.whoSummary} /> L’OMS le revoit quand les connaissances
          progressent.
        </p>
        <Guess
          question="En 2005, l’OMS recommandait de ne pas dépasser 40 µg/m³ de dioxyde d’azote en moyenne sur l’année. Et depuis 2021 ?"
          options={["10 µg/m³", "20 µg/m³", "30 µg/m³"]}
          answer={0}
        >
          <p>
            Depuis 2021, l’OMS recommande 10 µg/m³, soit quatre fois moins.
            <Ref n={S.whoReport} /> La limite européenne est restée à 40 et
            passera à 20 en 2030.
            <Ref n={S.directive2024} />
          </p>
        </Guess>
        <p>
          Entre 2005 et 2021, de nouvelles études ont montré des effets sur la
          mortalité en dessous de 10 µg/m³ de particules PM2,5. L’OMS a donc
          divisé par deux son niveau recommandé, ramené à 5 µg/m³. Elle a aussi
          divisé par quatre celui du dioxyde d’azote.
          <Ref n={S.whoReport} />
        </p>
        <p>
          Aucun de ces chiffres ne sépare un air sain d’un air dangereux. Le
          risque augmente avec la concentration, de façon continue. Même sous le
          niveau recommandé, l’effet est seulement moins certain.
          <Ref n={S.whoReport} />{" "}
          <Link href={articleHref("pollution-air-sante")}>
            Pourquoi il n’existe pas de seuil sans effet
          </Link>
          .
        </p>
      </Section>

      <Section
        id="europe"
        title="L’Europe et la France fixent ce qu’on peut exiger, par paliers"
      >
        <p>
          Le législateur cherche à savoir quel niveau on peut exiger de tous, et
          pour quelle date. En Europe, le Parlement et le Conseil fixent ce
          niveau dans une{" "}
          <Term def="Un texte européen qui fixe un résultat à atteindre. Chaque État doit ensuite l’inscrire dans son propre droit avant une date fixée : c’est la transposition.">
            directive
          </Term>
          . La dernière date d’octobre 2024.
          <Ref n={S.directive2024} /> En France, les normes sont fixées par
          décret, après avis de l’Anses, l’agence nationale de sécurité
          sanitaire.
          <Ref n={S.code} />
        </p>
        <p>
          La <strong>valeur limite</strong> est un niveau « à ne pas dépasser
          une fois atteint ». Les particules et le dioxyde d’azote en ont une.
          La <strong>valeur cible</strong> est à atteindre « dans la mesure du
          possible ». C’est le cas pour l’ozone.
          <Ref n={S.directive2024} /> C’est aussi le cas du{" "}
          <Term def="Une molécule de la famille des hydrocarbures aromatiques polycycliques, dosée dans les particules PM10. Elle se compte en nanogrammes par mètre cube (ng/m³) : un nanogramme vaut un millième de microgramme.">
            benzo(a)pyrène
          </Term>
          , suivi comme traceur du risque de cancer lié à sa famille de
          polluants.
          <Ref n={S.directive2004} />
        </p>
        <p>
          Pour les PM2,5, la valeur limite est de 25 µg/m³ depuis 2015.
          <Ref n={S.directive2008} /> Elle passera à 10 le 1er janvier 2030,
          soit encore le double du niveau de l’OMS. Pour le dioxyde d’azote, la
          valeur limite passera de 40 à 20.
          <Ref n={S.directive2024} />
        </p>
        <p>
          Les valeurs européennes restent au-dessus des niveaux de l’OMS parce
          qu’une norme légale pèse aussi la technique et les coûts. L’OMS y voit
          elle-même une décision politique.
          <Ref n={S.whoReport} /> La Commission européenne a fait le calcul pour
          un alignement complet sur l’OMS dès 2030. Dans ce cas, 71 % des points
          de mesure n’auraient pas respecté les normes sans efforts locaux
          supplémentaires. Avec l’option qu’elle a proposée, ce chiffre était de
          6 %.
          <Ref n={S.proposal2022} /> La directive garde l’alignement sur l’OMS
          comme une « perspective », pour 2050 au plus tard.
          <Ref n={S.directive2024} />
        </p>
        <Visual
          kind="schema"
          need="Une frise de 2005 à 2050, sur deux lignes, pour les particules PM2,5 en moyenne annuelle. En haut, l’OMS : 10 µg/m³ en 2005, puis 5 µg/m³ en 2021. En bas, l’Europe : la directive de 2008 (25 µg/m³, obligatoire en 2015), la directive de 2024 (10 µg/m³ au 1er janvier 2030), puis 2050 en pointillé. Un trait relie le 10 de l’OMS en 2005 au 10 européen de 2030."
          caption={
            <>
              Les calendriers de l’OMS et de l’Europe pour les PM2,5. En 2030,
              la limite européenne passera à 10 µg/m³.
              <Ref n={S.directive2024} /> C’est le niveau que l’OMS recommandait
              en 2005.
              <Ref n={S.whoReport} />
            </>
          }
          drawing={<TimelineDrawing />}
          credit="Schéma réalisé pour cet article, à partir des dates et des valeurs du texte."
        />
        <Piege>
          <p>
            <strong>Le piège à éviter.</strong> Croire qu’une limite qui baisse
            annonce un air qui se dégrade. À Passy, la moyenne annuelle de PM2,5
            est pourtant passée de 16 µg/m³ en 2016 à 13 en 2025.
            <Ref n={S.passy} />
          </p>
        </Piege>
      </Section>

      <Section
        id="depassement"
        title="Dépasser une valeur limite engage l’État"
      >
        <p>
          Quand une valeur limite est dépassée, l’État doit établir un plan pour
          que la période de dépassement soit « la plus courte possible ».
          <Ref n={S.directive2024} /> En octobre 2019, la Cour de justice de
          l’Union européenne a examiné le cas de la France pour le dioxyde
          d’azote. Elle a jugé que, depuis 2010, la France dépassait « de
          manière systématique et persistante » la valeur limite annuelle de ce
          polluant. Douze zones étaient concernées, dont celle de la vallée de
          l’Arve.
          <Ref n={S.court2019} />
        </p>
        <p>
          En juillet 2020, le Conseil d’État a prononcé contre l’État une{" "}
          <Term def="Une somme que le juge fait payer tant que sa décision n’est pas exécutée.">
            astreinte
          </Term>{" "}
          de 10 millions d’euros par semestre de retard. La vallée de l’Arve en
          a été exceptée en raison de son{" "}
          <Term def="Un plan approuvé par arrêté du préfet, qui fixe les mesures à prendre sur un territoire pour améliorer la qualité de l’air. Celui de la vallée de l’Arve date de 2012 et a été révisé en 2019.">
            plan de protection de l’atmosphère
          </Term>
          , adopté en avril 2019. Selon le Conseil d’État, ce plan comportait «
          une série de mesures suffisamment précises et détaillées ».
          <Ref n={S.council2020} />
        </p>
        <p>
          Dépasser le niveau recommandé par l’OMS ne déclenche rien en droit.
          C’est une information de santé, car la valeur se trouve alors
          au-dessus du plus bas niveau où des effets sont prouvés.
        </p>
        <p>
          En octobre 2025, l’arrêté de la préfète constate que toutes les
          valeurs limites sont respectées dans la vallée. Il prolonge pourtant
          le plan jusqu’en 2030, pour « anticiper les contraintes réglementaires
          qui entreront en application en 2030 ».
          <Ref n={S.prefect2025} />
        </p>
        <p>
          Pour savoir où l’on en est, on peut regarder la station d’Atmo
          Auvergne-Rhône-Alpes à Passy. Elle mesure l’air heure par heure. On en
          tire la moyenne de l’année, que l’on pose sur la règle ci-dessous.
          <Ref n={S.passy} />
        </p>
        <RulerFigure />
        <p>
          Essayez le benzo(a)pyrène, dosé sur des prélèvements de 24 heures,
          environ un jour sur trois. En 2024, sa moyenne non arrondie était de
          1,09 ng/m³, pour une valeur cible de 1. La moyenne publiée, arrondie à
          l’unité, vaut 1.
          <Ref n={S.passy} /> Selon la règle d’arrondi que rappelle Atmo, la
          valeur cible n’est dépassée qu’à partir de 1,5.
          <Ref n={S.atmoPlan} />
        </p>
        <More title="et pour l’eau et les sols ?">
          <p>
            Au robinet, les <em>limites de qualité</em> protègent la santé, avec
            par exemple 50 mg/L pour les nitrates. La réglementation fixe aussi
            des <em>références de qualité</em>, comme 200 µg/L pour le fer.
            <Ref n={S.tapOrder} /> Elles portent sur des paramètres « témoins du
            fonctionnement des installations de production et de distribution ».
            Un dépassement peut donc révéler un dysfonctionnement de ces
            installations.
            <Ref n={S.tapMinistry} />
          </p>
          <p>
            En rivière, la norme de qualité environnementale est une
            concentration « qui ne doit pas être dépassée, afin de protéger la
            santé humaine et l’environnement ».
            <Ref n={S.waterDirective} /> Pour les sols, la politique nationale
            raisonne « suivant l’usage des milieux ». La pollution qu’on laisse
            en place doit rester compatible avec l’usage du terrain, industriel
            ou résidentiel.
            <Ref n={S.soils} />{" "}
            <Link href={articleHref("riviere-lac-robinet")}>
              Rivière, lac, robinet : parle-t-on de la même eau ?
            </Link>
          </p>
        </More>
      </Section>

      <Limits>
        <li>
          La France devait transposer la directive de 2024 au plus tard le 11
          décembre 2026.
          <Ref n={S.directive2024} /> Au 12 décembre 2026, nous n’avons pas pu
          vérifier si le décret français est paru. Les valeurs données ici sont
          donc celles des textes européens. Le nom donné en France à certains
          seuils a pu changer.
        </li>
        <li>
          La figure montre des moyennes annuelles, à une seule station.
          Plusieurs seuils comptent pourtant des jours ou des heures. Les
          chiffres changent aussi d’un lieu à l’autre. À la station des Bossons,
          à Chamonix, sous l’influence du trafic, le dioxyde d’azote dépassait
          40 µg/m³ jusqu’en 2019.
          <Ref n={S.atmoPlan} />
        </li>
        <li>
          L’échéance de 2030 peut être repoussée pour une zone, jusqu’en 2040 au
          plus, par exemple à cause du relief ou du chauffage domestique.
          <Ref n={S.directive2024} /> Nous ne savons pas si ce sera demandé pour
          la vallée de l’Arve.
        </li>
      </Limits>

      <Next>
        <NextCard title="Regarder les mesures de Passy">
          L’atlas de l’Institut affiche la station de Passy et la carte annuelle
          des PM2,5.{" "}
          <Link href={atlasHref(ATLAS_PRESETS.air)}>Ouvrir la carte</Link>
        </NextCard>
        <NextCard title="Devant un chiffre, cinq questions">
          Quel polluant, sur quelle durée, avec combien de dépassements tolérés,
          depuis quand, et avec quelle force ? Pour la première, lisez{" "}
          <Link href={articleHref("particules-fines")}>
            Les particules fines, c’est quoi au juste ?
          </Link>
        </NextCard>
        <NextCard title="Participer">
          Les habitants aident l’Institut à repérer les sources de pollution du
          territoire.{" "}
          <Link href={ROUTES.participer}>Voir comment contribuer</Link>
        </NextCard>
      </Next>

      <Quiz
        questions={QUIZ}
        perfect="Vous savez lire un chiffre de pollution avec ses seuils."
      />
      <Sources items={SOURCES} />
    </>
  );
}

const article: Article = {
  meta: {
    slug: "seuils",
    door: "mesure",
    title: "Limite, valeur cible, repère de l’OMS : qui fixe les seuils ?",
    standfirst:
      "L’Organisation mondiale de la santé recommande des niveaux fondés sur la santé seule, sans force de loi. L’Union européenne, puis l’État français, fixent les valeurs obligatoires en pesant aussi ce qui est réalisable. Le même air peut donc être conforme et au-dessus du niveau recommandé.",
    minutes: 4,
    status: "relecture",
    checked: "2026-12-12",
  },
  Body,
};

export default article;
