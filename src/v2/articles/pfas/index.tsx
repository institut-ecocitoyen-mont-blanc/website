import Link from "next/link";
import { ROUTES } from "@/v2/nav";
import {
  Essentiel,
  Guess,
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
import { articleHref, type Article, type QuizQuestion } from "../types";
import { NBSP, ng } from "./format";
import { LineFigure } from "./LineFigure";
import { MoleculesDrawing } from "./MoleculesDrawing";
import { SensitivityFigure } from "./SensitivityFigure";
import { REF, SOURCES } from "./sources";

// Where a reader finds the results: the national map of PFAS measurements, kept
// by the BRGM, and the tap-water results of the ARS, commune by commune.
const INFO_PFAS = "https://macarte.ign.fr/carte/HzWzr5/Info-PFAS";
const TAP_RESULTS =
  "https://orobnat.sante.gouv.fr/orobnat/afficherPage.do?methode=menu&usd=AEP&idRegion=84";

// « < 0,001 µg/L », the sign bound to its number so a line never ends on it.
const below = (limit: string) => `<${NBSP}${limit}`;

const QUIZ: QuizQuestion[] = [
  {
    question: `Un laboratoire écrit « ${below("0,001 µg/L")} » sur la ligne du PFOA. Que sait-on de cette eau ?`,
    options: [
      "Elle ne contient aucun PFAS",
      "Elle contient exactement 1 ng/L de PFOA",
      "Elle contient moins de 1 ng/L de PFOA, et la ligne ne dit rien des autres molécules",
    ],
    answer: 2,
    why: "Le nombre écrit après « < » est la limite de la méthode, et non une mesure. Une ligne ne parle que d’une molécule. Le même jour, dans le même forage, le TFA était chiffré à 920 ng/L.",
    back: "mesure",
  },
  {
    question: `Dans un forage, le TFA est noté « ${below("10 µg/L")} » en 2025, puis « 0,92 µg/L » en 2026. La nappe s’est-elle chargée en TFA ?`,
    options: [
      "On ne peut pas le dire : en 2025, l’analyse ne chiffrait rien d’aussi bas",
      "Oui : la nappe n’en contenait pas en 2025, il est apparu en 2026",
      "Non : la nappe en contenait déjà 920 ng/L en 2025",
    ],
    answer: 0,
    why: `Comme 0,92 est inférieur à 10, les deux lignes sont compatibles. Entre les deux, la limite de quantification est passée de ${ng(10000)} à 50. La concentration de 2025 reste inconnue.`,
    back: "mesure",
  },
  {
    question:
      "L’eau de votre réseau est déclarée conforme pour les PFAS. Peut-on en conclure qu’elle ne contient pas de TFA ?",
    options: [
      "Oui : le TFA est un PFAS, il est donc compté dans la limite réglementaire",
      "Non : le TFA ne fait pas partie des 20 molécules contrôlées",
      "Oui : une eau conforme ne contient aucun PFAS",
    ],
    answer: 1,
    why: "La limite de 100 ng/L porte sur la somme de 20 molécules. Le TFA n’en fait pas partie, et il n’a pas été recherché au robinet dans les dix communes.",
    back: "notre-eau",
  },
  {
    question:
      "Le forage de Sallanches affiche 920 ng/L de TFA. Est-ce ce qui coule au robinet à Sallanches ?",
    options: [
      "Oui : la nappe et le robinet, c’est la même eau",
      "Oui, à peu près : le traitement de l’eau n’en retire qu’une partie",
      "On ne peut pas le dire : c’est une eau de nappe, en un seul point",
    ],
    answer: 2,
    why: "Le forage dit ce que contient la nappe à cet endroit, avant tout traitement. L’eau du robinet se contrôle à part, réseau par réseau, et le TFA n’y a pas été recherché.",
    back: "notre-eau",
  },
  {
    question:
      "Un voisin veut installer un filtre sous son évier et faire doser les PFAS dans son sang. Que disent les autorités de santé ?",
    options: [
      "Les deux sont conseillés dès qu’une analyse trouve des PFAS dans l’eau",
      "Le filtre n’est pas nécessaire, le dosage n’est pas recommandé",
      "Le filtre est superflu, mais le dosage sanguin mesure le risque",
    ],
    answer: 1,
    why: "Pour le ministère, un filtre individuel n’est pas nécessaire, car l’eau du robinet est déjà contrôlée. Pour l’ARS, un dosage sanguin ne renseigne ni sur la source ni sur la période de l’exposition.",
    back: "agir",
  },
];

function Body() {
  return (
    <>
      <Essentiel>
        <li>
          <strong>« PFAS » est un nom de famille.</strong> Il regroupe des
          milliers de molécules très stables, qui se dégradent très peu dans la
          nature.
        </li>
        <li>
          <strong>Au robinet, les analyses en trouvent très peu.</strong> Dans
          les dix communes, aucun résultat ne dépasse 3 % de la limite
          réglementaire.
        </li>
        <li>
          <strong>Une analyse ne trouve que ce qu’elle cherche.</strong> Au
          robinet, on cherche 20 molécules. On ne les trouve qu’au-dessus de ce
          que le laboratoire sait chiffrer.
        </li>
      </Essentiel>

      <Guess
        tag="Avant de lire · votre intuition"
        question="La famille des PFAS compte plusieurs milliers de molécules. Combien le contrôle de l’eau du robinet en recherche-t-il ?"
        options={["20", "Environ 200", "Plusieurs milliers"]}
        answer={0}
      >
        <p>
          Le contrôle en recherche vingt. La limite européenne pour l’eau du
          robinet porte sur la somme de 20 PFAS.
          <Ref n={REF.directiveEauPotable} /> En 2024, on ne savait en doser
          qu’une centaine, et pas dans tous les laboratoires.
          <Ref n={REF.brgm} />
        </p>
        <Reperes
          items={[
            ["20", "molécules recherchées dans l’eau du robinet"],
            ["Une centaine", "molécules que l’on savait doser en 2024"],
            ["Des milliers", "molécules dans la famille"],
          ]}
        />
      </Guess>

      <Section
        id="famille"
        title="Les PFAS forment une famille de milliers de molécules qui partagent une liaison très solide"
      >
        <p>
          Une poêle où rien n’attache, un vêtement de pluie, un emballage
          alimentaire, une mousse anti-incendie ou un fart de ski ont pu
          contenir des{" "}
          <Term def="Sigle anglais de « per- and polyfluoroalkyl substances » : substances per- et polyfluoroalkylées. Une famille de plusieurs milliers de molécules qui contiennent du fluor lié à du carbone.">
            PFAS
          </Term>
          . Ces substances sont antiadhésives, imperméabilisantes et résistantes
          aux fortes chaleurs. On les utilise largement depuis les années 1950.
          <Ref n={REF.ministere} />
          <Ref n={REF.arsSavoir} />
        </p>
        <p>
          Le mot désigne une famille de plusieurs milliers de substances
          fabriquées par l’industrie.
          <Ref n={REF.ministere} />
          <Ref n={REF.efsa} /> Dans chacune, des atomes de carbone sont liés à
          des atomes de fluor. Cette liaison compte parmi les plus stables de la
          chimie.
          <Ref n={REF.ministere} /> Une fois dans la nature, ces molécules se
          dégradent donc très peu, ce qui leur vaut le surnom de « polluants
          éternels ». Elles peuvent rester dans l’environnement des décennies,
          voire des siècles.
          <Ref n={REF.inrs} />
        </p>
        <Visual
          kind="schema"
          need="Trois molécules dessinées côte à côte, à la même échelle : un PFAS à chaîne longue (le PFOA), un PFAS à chaîne courte (le PFBA) et le TFA, l’un des plus petits. Sur chacune : la chaîne d’atomes de carbone, les atomes de fluor qui l’entourent dans une couleur à part, et une flèche sur une liaison carbone-fluor. Formules à faire valider par un chimiste avant publication."
          caption="Trois PFAS, du plus long au plus court. Tous ont des atomes de fluor liés à des atomes de carbone."
          drawing={<MoleculesDrawing />}
          credit="Schéma réalisé pour cet article."
        />
        <p>
          Les deux PFAS les plus connus sont le PFOA et le PFOS.
          <Ref n={REF.ministere} /> Certaines molécules se fixent dans les sols
          et les sédiments. D’autres, plus mobiles, s’infiltrent vite vers les
          eaux souterraines.
          <Ref n={REF.brgm} /> L’un des plus petits de la famille, le{" "}
          <Term def="Acide trifluoroacétique : l’un des plus petits PFAS, dit « à chaîne ultracourte ». Il est mobile dans l’eau et ne fait pas partie des 20 PFAS contrôlés au robinet.">
            TFA
          </Term>
          , fait partie des molécules mobiles. Il arrive dans l’eau surtout
          quand d’autres produits fluorés se dégradent.
          <Ref n={REF.lignesDirectrices} />
        </p>
        <More title="par où les PFAS arrivent-ils dans l’environnement ?">
          <p>
            Le ministère de la Transition écologique cite des sources multiples
            : les sites industriels, les eaux usées domestiques et les produits
            phytosanitaires. Il cite aussi les aéroports et les sites de
            formation à la lutte contre l’incendie, à cause des mousses
            anti-incendie, et les stations de ski, à cause des farts.
            <Ref n={REF.ministere} /> Pour le TFA, la Commission européenne cite
            les pesticides, les gaz réfrigérants, le traitement des eaux usées
            et la pollution industrielle.
            <Ref n={REF.lignesDirectrices} />
          </p>
          <p>
            Ces listes valent pour la France et pour l’Europe. Elles ne disent
            pas d’où viennent les PFAS mesurés ici.
          </p>
        </More>
      </Section>

      <Section
        id="sante"
        title="Quatre effets possibles sur la santé ont un niveau de preuve jugé suffisant"
      >
        <Guess
          question="Entre 2014 et 2016, une étude nationale a dosé 17 PFAS dans le sang de 744 adultes. Chez combien a-t-elle trouvé le PFOA et le PFOS ?"
          options={["Environ 5 % d’entre eux", "Environ 40 %", "Tous"]}
          answer={2}
        >
          <p>
            Elle les a trouvés chez les 744 adultes, et aussi chez les 249
            enfants de l’étude.
            <Ref n={REF.esteban} /> C’est l’étude Esteban, menée par Santé
            publique France.
          </p>
        </Guess>
        <p>
          Toute la population est exposée, à des niveaux variables. D’après
          l’Agence régionale de santé (ARS), la principale source d’exposition
          est l’alimentation, en particulier les produits de la mer, la viande,
          les fruits, les œufs et l’eau de boisson.
          <Ref n={REF.arsSavoir} />
        </p>
        <p>
          Tous les effets sur la santé ne sont pas établis avec la même
          certitude. L’ARS retient quatre effets possibles dont le niveau de
          preuve est jugé suffisant : une réponse immunitaire plus faible à la
          vaccination, un excès de cholestérol ou de triglycérides dans le sang,
          un poids de naissance plus bas et un risque accru de cancer du rein.
          <Ref n={REF.arsSavoir} /> D’autres sont suspectés, avec un niveau de
          preuve moins élevé : maladies de la thyroïde, troubles de la
          reproduction et de la fertilité.
          <Ref n={REF.arsSavoir} /> La toxicité diffère aussi d’une molécule à
          l’autre. Pour la plupart d’entre elles, les informations restent très
          limitées.
          <Ref n={REF.ministere} />
        </p>
        <p>
          En 2023, le Centre international de recherche sur le cancer a classé
          le PFOA « cancérogène pour les humains ». Il a classé le PFOS «
          peut-être cancérogène pour les humains ».
          <Ref n={REF.circ} />
          <Ref n={REF.arsSavoir} /> Ce classement évalue si une substance peut
          provoquer un cancer. Il ne dit pas quel est le risque pour un niveau
          d’exposition donné.
          <Ref n={REF.circ} /> Pour cela, il faut connaître les quantités
          auxquelles on est exposé, et donc les mesurer.
        </p>
        <More title="la dose tolérable fixée par l’agence européenne">
          <p>
            En 2020, l’Autorité européenne de sécurité des aliments a fixé une
            dose hebdomadaire tolérable pour la somme de quatre PFAS : le PFOA,
            le PFOS, le PFNA et le PFHxS. Cette dose est de 4,4 nanogrammes par
            kilogramme de poids corporel et par semaine.
            <Ref n={REF.efsa} /> Un nanogramme vaut un milliardième de gramme.
            Pour fixer cette dose, les experts de l’agence ont retenu la baisse
            de la réponse immunitaire à la vaccination, l’effet qu’ils jugeaient
            le plus critique.
            <Ref n={REF.efsa} />
          </p>
        </More>
      </Section>

      <Section
        id="mesure"
        title="On ne trouve que ce qu’on cherche, et seulement au-dessus de ce que l’appareil sait chiffrer"
      >
        <p>
          Aucune méthode ne dose tous les PFAS d’un coup.
          <Ref n={REF.lignesDirectrices} /> Le laboratoire part donc d’une
          liste. Une molécule qui n’est pas sur la liste passe inaperçue.
          L’appareil du laboratoire sépare les molécules, puis les identifie une
          à une. Cette méthode s’appelle la{" "}
          <Term def="Méthode d’analyse en deux temps. Une colonne sépare les molécules, qui en sortent une à une. Un spectromètre de masse les identifie ensuite et les dose d’après leur masse.">
            chromatographie couplée à la spectrométrie de masse
          </Term>
          .
        </p>
        <Visual
          need="Dans un laboratoire d’analyse des eaux : un flacon de prélèvement étiqueté au premier plan et, derrière lui, l’appareil de chromatographie liquide couplée à la spectrométrie de masse, avec son passeur d’échantillons. Avec le nom du laboratoire et la date de la prise de vue."
          caption="Un flacon de prélèvement et l’appareil qui sépare les molécules, puis les identifie une à une."
          from="un laboratoire agréé pour le contrôle sanitaire des eaux, par l’intermédiaire de l’ARS ou d’une régie des eaux"
        />
        <p>
          L’appareil a aussi un plancher. Si vous posez une plume sur une
          balance de cuisine graduée au gramme, elle affiche zéro. La plume a
          pourtant une masse, et la réponse honnête est « moins d’un gramme ».
          Pour une analyse, ce plancher s’appelle la{" "}
          <Term def="La plus petite concentration qu’un laboratoire sait chiffrer de façon fiable avec sa méthode. En dessous, il écrit « < » suivi de cette limite.">
            limite de quantification
          </Term>
          .<Ref n={REF.directiveAnalyses} /> En dessous, le laboratoire écrit le
          signe « &lt; » suivi de sa limite.
        </p>
        <p>
          Voici une vraie ligne. Le 21 mai 2026, à Sallanches, de l’eau a été
          prélevée dans un forage où l’Agence de l’eau suit la nappe de l’Arve.
          Pour le PFOA, la base publique affiche « &lt;&nbsp;0,001 µg/L ».
          <Ref n={REF.nappes} /> Les bulletins officiels comptent en
          microgrammes par litre (µg/L). Cet article compte en{" "}
          <Term def="Nanogramme par litre : un milliardième de gramme dans un litre d’eau. C’est mille fois plus petit que le microgramme par litre (µg/L) des bulletins officiels.">
            nanogrammes par litre
          </Term>{" "}
          (ng/L), mille fois plus petits. Ainsi, 0,001 µg/L = 1 ng/L.
        </p>
        <LineFigure
          sources={{
            data: REF.nappes,
            definitions: REF.directiveAnalyses,
            ars: REF.arsEau,
          }}
        />
        <Guess
          question="Ce jour-là, dans ce même forage, le laboratoire a recherché 55 PFAS. Combien a-t-il pu en chiffrer ?"
          options={["Aucun", "Un seul", "Une douzaine", "Les 55"]}
          answer={1}
        >
          <p>
            Un seul a été chiffré, le TFA, à 920 ng/L. Les 54 autres lignes
            portent le signe « &lt; ».
            <Ref n={REF.nappes} /> Or le TFA ne fait pas partie des 20 molécules
            contrôlées au robinet.
            <Ref n={REF.dgs} />
          </p>
        </Guess>
        <p>
          Le TFA était pourtant recherché dans ce forage depuis 2024. Ce qui a
          changé en 2026, c’est la sensibilité de l’analyse. Sa limite de
          quantification est passée de {ng(10000)} à 50.
          <Ref n={REF.nappes} />
        </p>
        <SensitivityFigure sources={{ data: REF.nappes, ars: REF.arsEau }} />
        <Piege>
          <p>
            <strong>Le piège à éviter.</strong> « &lt;&nbsp;0,001 µg/L » ne veut
            dire ni « zéro », ni « il y en a 0,001 ». Cela veut dire qu’il y a
            moins de 1 ng/L de cette molécule, zéro compris. « Non recherché »
            est encore autre chose. Avant février 2025, aucun PFAS n’était
            recherché dans l’eau du robinet des dix communes.
            <Ref n={REF.robinet} />
          </p>
        </Piege>
        <More
          title={`pourquoi la somme des 20 PFAS s’écrit « ${below("0,029")} »`}
        >
          <p>
            Sur un bulletin d’eau du robinet, la ligne « Somme de 20 PFAS »
            affiche souvent « &lt;&nbsp;0,029 µg/L ».
            <Ref n={REF.robinet} /> Ce nombre ne veut pas dire que l’on a mesuré
            29 ng/L. Aucune des 20 molécules n’a été chiffrée, et le laboratoire
            a additionné ses vingt limites de quantification.
          </p>
          <p>
            Quand un chiffre existe, il a une marge. Pour l’ARS, avec une
            incertitude de 30 %, un résultat de 10 signifie que la « vraie »
            valeur peut se situer entre 7 et 13.
            <Ref n={REF.arsEau} />
          </p>
        </More>
      </Section>

      <Section
        id="notre-eau"
        title="On trouve très peu de PFAS au robinet et un peu dans la nappe, mais les rivières sont peu suivies"
      >
        <p>
          Dans les dix communes du Pays du Mont-Blanc, la réponse change selon
          l’eau que l’on regarde.{" "}
          <Link href={articleHref("riviere-lac-robinet")}>
            Pourquoi la nappe, la rivière et le robinet ne se jugent pas de la
            même façon
          </Link>
          .
        </p>
        <p>
          <strong>Au robinet.</strong> Le{" "}
          <Term def="Les analyses de l’eau du robinet organisées par l’Agence régionale de santé (ARS). Leurs résultats sont publics.">
            contrôle sanitaire
          </Term>{" "}
          recherche 20 PFAS depuis février 2025. Jusqu’en juillet 2026, il a
          analysé 51 prélèvements, répartis dans les dix communes.
          <Ref n={REF.robinet} />
        </p>
        <Reperes
          items={[
            ["45 sur 51", "aucune des 20 molécules n’a pu être chiffrée"],
            ["6 sur 51", "une seule molécule chiffrée, entre 1 et 3 ng/L"],
            [
              "100 ng/L",
              <>
                la limite réglementaire, pour la somme des 20
                <Ref n={REF.directiveEauPotable} />
              </>,
            ],
          ]}
        />
        <p>
          Le résultat le plus élevé est donc 33 fois plus bas que la limite.
          Celle-ci est une valeur de gestion, qui ne correspond pas à un seuil
          sanitaire.
          <Ref n={REF.arsEau} />{" "}
          <Link href={articleHref("seuils")}>
            Ce que cette différence veut dire
          </Link>
          . Les quatre molécules jugées les plus préoccupantes, dont le PFOA et
          le PFOS, n’ont jamais été chiffrées. Leurs résultats sont toujours
          restés sous 1 ng/L.
          <Ref n={REF.robinet} />
          <Ref n={REF.lignesDirectrices} /> Mais sur les 42{" "}
          <Term def="Ce que l’ARS appelle une « unité de distribution ». Les dix communes en comptent 42.">
            réseaux d’eau
          </Term>
          , 14 n’ont encore aucun résultat publié, et le TFA n’a pas été
          recherché.
          <Ref n={REF.robinet} />
        </p>
        <p>
          <strong>Dans la nappe.</strong> L’eau souterraine a été analysée en 20
          points depuis 2017 : le forage de Sallanches, deux fois par an, et 19
          captages, une fois chacun en 2024 ou 2025.
          <Ref n={REF.nappes} /> Sur 828 résultats, 9 sont chiffrés. Huit vont
          de 1 à 5 ng/L. Le neuvième est le TFA du forage de Sallanches, à 920
          ng/L. C’est une eau de nappe, prélevée avant tout traitement. Ce
          chiffre ne dit donc pas ce qui coule au robinet. Une instruction de la
          direction générale de la santé, datée de février 2025, traite du TFA
          dans l’eau du robinet. En attendant l’avis de l’Anses, elle permet de
          retenir une valeur sanitaire indicative de {ng(60000)}. Elle fixe
          aussi l’objectif de descendre sous {ng(10000)}.
          <Ref n={REF.dgs} /> Dans la nappe, le TFA n’a été recherché dans aucun
          autre point.
          <Ref n={REF.nappes} />
        </p>
        <p>
          <strong>Dans les rivières et les lacs.</strong> Ce sont les eaux les
          moins suivies. Sur 28 stations de mesure, 6 ont recherché des PFAS, en
          2015 puis de 2023 à 2025. Quatre d’entre elles ne suivent qu’une
          molécule, le PFOS.
          <Ref n={REF.rivieres} /> Sur 455 résultats, le seul chiffré est 1,9
          ng/L de PFOS, dans l’Arve en novembre 2023. Pour le PFOS, la{" "}
          <Term def="Concentration à ne pas dépasser pour qu’un cours d’eau soit jugé en bon état. Elle est fixée par l’Union européenne. Pour le PFOS : 0,65 ng/L en moyenne sur l’année.">
            norme de qualité
          </Term>{" "}
          des rivières est de 0,65 ng/L en moyenne sur l’année.
          <Ref n={REF.directiveRivieres} /> Cette mesure isolée vaut près de
          trois fois ce niveau, sans suffire à dire que la norme est dépassée.
          Aucune de ces analyses ne chiffre le PFOS sous 1 ng/L. Un résultat «
          &lt; » ne dit donc pas si la norme est respectée. Plus bas dans la
          vallée, hors du territoire, le syndicat de rivière (SM3A) a suivi le
          Chamberon, à Cluses. Le 1er juillet 2025, il y a mesuré jusqu’à{" "}
          {ng(1010)} de PFOS.
          <Ref n={REF.rivieres} />
        </p>
      </Section>

      <Section
        id="agir"
        title="Les contrôles se renforcent d’ici 2027, et leurs résultats sont publics"
      >
        <p>
          Depuis janvier 2026, la recherche des PFAS est obligatoire dans le
          contrôle sanitaire de l’eau du robinet.
          <Ref n={REF.arsEau} /> Fin 2027 au plus tard, les laboratoires devront
          savoir chiffrer chaque molécule dès 1,5 ng/L.
          <Ref n={REF.laboratoires} /> Les grandes stations d’épuration doivent
          mesurer les PFAS à l’entrée et à la sortie d’ici l’été 2027.
          <Ref n={REF.stations} /> Les farts qui contiennent des PFAS sont
          interdits à la fabrication et à la vente depuis le 1er janvier 2026.
          <Ref n={REF.loi} /> Les stocks fabriqués avant cette date peuvent
          encore être vendus jusqu’à fin 2026.
          <Ref n={REF.decret} />
        </p>
        <p>
          Les résultats du contrôle sanitaire sont{" "}
          <a href={TAP_RESULTS}>publiés commune par commune</a>. Le ministère
          invite aussi à se renseigner auprès de sa mairie ou de l’ARS.
          <Ref n={REF.conseils} /> La{" "}
          <a href={INFO_PFAS}>carte nationale Info-PFAS</a>, tenue par le BRGM,
          rassemble les mesures faites au robinet, dans les nappes, les rivières
          et les rejets industriels.
          <Ref n={REF.ministere} /> Le forage de Sallanches y porte
          l’identifiant BSS001SGSB.
        </p>
        <p>
          Côté gestes, le ministère juge qu’un filtre individuel n’est pas
          nécessaire, car l’eau du robinet est déjà contrôlée. Il demande en
          revanche de ne pas utiliser l’eau d’un puits privé non contrôlé pour
          boire, cuisiner ou se laver. En cuisine, il conseille le verre, l’inox
          ou la fonte plutôt que les poêles antiadhésives, surtout usées.
          <Ref n={REF.conseils} /> Enfin, l’ARS ne recommande pas les prises de
          sang, car elles ne renseignent ni sur la source, ni sur la période de
          l’exposition.
          <Ref n={REF.arsSavoir} />
        </p>
      </Section>

      <Limits>
        <li>
          Les analyses du robinet portent sur vingt molécules. Elles ne disent
          rien des milliers d’autres PFAS, TFA compris.
        </li>
        <li>
          Les mesures locales sont peu nombreuses : un à trois prélèvements pour
          la plupart des réseaux d’eau, une seule série longue dans la nappe,
          rien de publié pour la neige, les sols ou les poissons. Elles ne
          disent pas non plus d’où viennent les PFAS trouvés.
        </li>
        <li>
          Une concentration dans l’eau ne suffit pas à évaluer un risque pour la
          santé. Elle ne dit rien de l’alimentation, première source
          d’exposition, et la toxicité de la plupart des PFAS reste mal connue.
        </li>
      </Limits>

      <Next>
        <NextCard title="Regarder les résultats près de chez vous">
          La carte Info-PFAS affiche les mesures point par point. Les résultats
          du contrôle sanitaire se consultent commune par commune.{" "}
          <a href={INFO_PFAS}>Ouvrir la carte Info-PFAS</a> ·{" "}
          <a href={TAP_RESULTS}>Voir les résultats de l’eau du robinet</a>
        </NextCard>
        <NextCard title="Votre réseau n’a pas encore de résultat ?">
          Posez la question à votre mairie ou à votre régie des eaux, puis à
          l’ARS. Si vous utilisez un puits privé non contrôlé, le ministère
          demande de ne pas s’en servir pour boire, cuisiner ou se laver.
          <Ref n={REF.conseils} />
        </NextCard>
        <NextCard title="Participer">
          Les habitants aident l’Institut à repérer les sources de pollution du
          territoire.{" "}
          <Link href={ROUTES.participer}>Voir comment contribuer</Link>
        </NextCard>
      </Next>

      <Quiz
        questions={QUIZ}
        perfect="Vous pouvez lire une ligne d’analyse sans vous faire piéger."
      />
      <Sources items={SOURCES} />
    </>
  );
}

const article: Article = {
  meta: {
    slug: "pfas",
    door: "eau",
    title: "Les PFAS, c’est quoi, et y en a-t-il dans notre eau ?",
    standfirst:
      "Les PFAS sont une famille de milliers de molécules fabriquées par l’industrie, si stables qu’elles ne se dégradent presque pas. Dans l’eau du robinet des dix communes, les analyses en trouvent très peu. Mais elles ne cherchent que vingt molécules et n’ont pas encore couvert tous les réseaux.",
    minutes: 7,
    status: "relecture",
    checked: "2026-12-12",
  },
  Body,
};

export default article;
