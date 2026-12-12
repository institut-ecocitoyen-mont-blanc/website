import Link from "next/link";
import { ATLAS_PRESETS, atlasHref, ROUTES } from "@/v2/nav";
import {
  Caption,
  Essentiel,
  Guess,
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
import { BathingSamples, Controls, NetworksBar, RiverStates } from "./Charts";
import { ECOLI, ML100 } from "./data";
import { SortFigure } from "./SortFigure";
import { S, SOURCES } from "./sources";

const QUIZ: QuizQuestion[] = [
  {
    question:
      "Le lac où vous vous baignez est classé « Excellent ». Que pouvez-vous en conclure ?",
    options: [
      "Son eau est potable",
      "Sur quatre étés, les deux bactéries témoins y sont restées rares",
      "Elle ne contient aucun polluant chimique, puisque tout a été analysé",
    ],
    answer: 1,
    why: `Le classement repose sur deux bactéries, suivies sur quatre étés. Il ne contient aucune analyse chimique. Son seuil de 500 ${ECOLI} pour ${ML100} est sans rapport avec la limite du robinet, qui est zéro.`,
    back: "baignade",
  },
  {
    question:
      "Un matin, le bulletin affiché à la plage indique « moyen ». Le classement de l’année, lui, indique « Excellent ». Que se passe-t-il ?",
    options: [
      "Rien d’anormal : le bulletin décrit un prélèvement, le classement quatre étés",
      "L’un des deux affichages est forcément faux",
      "Le lac va perdre son classement avant la fin de la saison",
    ],
    answer: 0,
    why: "Le bulletin décrit un seul prélèvement. Le classement, lui, fait le bilan de quatre étés. Au lac de Passy, le prélèvement du 30 juillet 2026 était « moyen » et le classement 2026 est « Excellent ».",
    back: "baignade",
  },
  {
    question:
      "Sur l’Ugine, à Passy, les invertébrés sont en « bon » état et les diatomées en « très bon » état. Une substance dépasse sa norme. La rivière atteint-elle le bon état ?",
    options: [
      "Oui : deux bons résultats sur trois",
      "Oui : la vie aquatique compte plus que la chimie",
      "Non : le plus mauvais résultat l’emporte",
    ],
    answer: 2,
    why: "L’état d’une rivière ne se calcule pas en moyenne. Il faut le bon état écologique et le bon état chimique. Une seule substance au-dessus de sa norme suffit à le faire manquer.",
    back: "riviere",
  },
  {
    question:
      "Le bulletin de votre réseau indique : « conforme aux limites de qualité, non conforme aux références de qualité ». Comment le lire ?",
    options: [
      "L’eau est dangereuse à boire",
      "Un témoin de fonctionnement sort de sa plage habituelle, sans seuil de santé dépassé",
      "Le laboratoire s’est trompé dans ses analyses",
    ],
    answer: 1,
    why: "Une limite de qualité protège la santé. Une référence de qualité est un témoin du fonctionnement des installations. Une eau à plus de 25 °C, par exemple, s’écarte d’une référence. Regardez quel paramètre est en cause.",
    back: "robinet",
  },
  {
    question: "Où le chiffre de 50 mg/L de nitrates sert-il de seuil ?",
    options: [
      "Au robinet et en rivière",
      "Au robinet seulement",
      "Dans le classement des baignades",
    ],
    answer: 0,
    why: "C’est la limite de qualité au robinet et la frontière du bon état en rivière. Le classement des baignades, lui, ne contient aucune analyse chimique.",
    back: "croisements",
  },
];

function Body() {
  return (
    <>
      <Essentiel>
        <li>
          <strong>Chaque contrôle pose sa propre question.</strong> La rivière
          vit-elle bien ? Peut-on se baigner dans le lac sans tomber malade ?
          Peut-on boire l’eau du robinet tous les jours ?
        </li>
        <li>
          <strong>Un bon résultat ne passe pas d’une eau à l’autre.</strong> Le
          lac de Passy est classé « Excellent » pour la baignade, alors qu’un
          prélèvement de juillet 2026 contenait 110 bactéries <i>{ECOLI}</i>{" "}
          pour 100&nbsp;mL. Au robinet, la limite est zéro.
        </li>
        <li>
          <strong>Sur le territoire</strong>, trois baignades sont classées «
          Excellent » depuis 2022. Deux des six points de rivière évalués en
          2026 atteignent le bon état, et l’eau potable arrive par 42 réseaux.
        </li>
      </Essentiel>

      <Guess
        tag="Avant de lire · votre intuition"
        question={`Le 30 juillet 2026, un prélèvement du lac de Passy contenait 110 bactéries ${ECOLI} pour ${ML100} d’eau. Le lac est pourtant classé « Excellent » pour la baignade. Au robinet, combien en faut-il pour qu’un prélèvement soit non conforme ?`}
        options={["Plus de 500", "Plus de 100", "Plus de 10", "Une seule"]}
        answer={3}
      >
        <p>
          Une seule suffit. Au robinet, la limite est de zéro <i>{ECOLI}</i>{" "}
          dans 100&nbsp;mL.
          <Ref n={S.tapDirective} /> Dans un réseau du territoire, un
          prélèvement du 27 août 2026 en contenait 7. Il a été classé non
          conforme.
          <Ref n={S.hubeauTap} />
        </p>
        <p>
          Cet article explique pourquoi le lac et le robinet ne passent pas le
          même examen.
        </p>
      </Guess>

      <Section
        id="questions"
        title="On ne pose pas la même question à la rivière, au lac et au robinet"
      >
        <p>
          Pour savoir si une eau est « bonne », il faut dire ce qu’on lui
          demande. Une truite doit pouvoir y vivre. Un baigneur ne doit pas en
          tomber malade, et un habitant doit pouvoir la boire tous les jours.
        </p>
        <p>
          La réglementation prévoit donc trois contrôles séparés. Chacun a sa
          question, ses mesures, ses seuils et son calendrier.
        </p>
        <Controls />
        <Caption>
          Les trois contrôles, d’après le ministère chargé de la santé,
          <Ref n={S.bathingOrg} />
          <Ref n={S.bathingHow} />
          <Ref n={S.tapControl} /> les directives européennes,
          <Ref n={S.bathingDirective} />
          <Ref n={S.waterDirective} />
          <Ref n={S.tapDirective} /> l’arrêté du 25 janvier 2010,
          <Ref n={S.riverRules} /> le portail de bassin Rhône-Méditerranée
          <Ref n={S.basinRivers} /> et Hub’Eau.
          <Ref n={S.hubeauTap} />
        </Caption>
        <p>
          Dans les dix communes du Pays du Mont-Blanc, cela représente trois
          baignades contrôlées
          <Ref n={S.bathingPassy} /> et 42 réseaux d’eau potable.
          <Ref n={S.hubeauTap} /> Pour les cours d’eau, 29 points de mesure sont
          référencés, dont un sur le lac d’Anterne.
          <Ref n={S.hubeauRivers} /> Parmi ces 29 points, six ont été évalués en
          2026.
          <Ref n={S.riverStates} />
        </p>
      </Section>

      <Section
        id="baignade"
        title="Au lac, on compte deux bactéries et on juge sur quatre étés"
      >
        <p>
          Pour la baignade, l’agence régionale de santé (ARS) cherche deux
          bactéries : <i lang="la">Escherichia coli</i>, ou <i>{ECOLI}</i>, et
          les{" "}
          <Term def="Des bactéries dont la présence dans l’eau signale, comme celle d’Escherichia coli, une contamination d’origine fécale.">
            entérocoques intestinaux
          </Term>
          .
          <Ref n={S.bathingOrg} /> Aux niveaux qu’on relève d’habitude, elles ne
          sont pas en elles-mêmes un danger pour les baigneurs. Mais leur
          présence indique que des matières fécales ont atteint l’eau, et
          peut-être, avec elles, des microbes qui rendent malade.
          <Ref n={S.bathingHow} /> Elles jouent le rôle d’un détecteur de fumée,
          qui signale qu’il faut aller voir sans dire ce qui brûle.
        </p>
        <Visual
          need="Un prélèvement du contrôle sanitaire au lac de Passy, pendant la saison de baignade : la personne qui prélève remplit un flacon à l’endroit où l’on se baigne, la plage et le lac visibles derrière elle. Avec le lieu et la date de la prise de vue."
          caption={
            <>
              Un prélèvement du contrôle sanitaire au lac de Passy. Il se fait
              toujours au même point. C’est l’endroit où les baigneurs sont les
              plus nombreux, ou celui où le risque de pollution est le plus
              grand.
              <Ref n={S.bathingOrg} />
            </>
          }
          from="l’ARS Auvergne-Rhône-Alpes, le laboratoire qu’elle mandate, ou la commune de Passy"
        />
        <p>
          On compte ces bactéries dans 100 millilitres d’eau, à peu près un
          demi-verre. Chaque prélèvement est comme une photo, prise un jour, à
          un endroit. Le classement, lui, est un bilan. Il se calcule en fin de
          saison sur les résultats de quatre étés, soit au moins seize
          prélèvements. Pour être « excellente », une baignade en eau douce doit
          rester sous 500 <i>{ECOLI}</i> et 200 entérocoques pour 100&nbsp;mL
          dans 95 % des cas.
          <Ref n={S.bathingDirective} />
        </p>
        <p>
          Au lac de Passy, sur le site des Îles, le prélèvement du 15 juin 2026
          contenait moins de 15 <i>{ECOLI}</i> pour 100&nbsp;mL. Celui du 30
          juillet en contenait 110 et a été qualifié de « moyen ». Le site est
          pourtant classé « Excellent » en 2026, comme chaque année depuis 2022.
          <Ref n={S.bathingPassy} />
        </p>
        <BathingSamples />
        <Caption>
          <i>{ECOLI}</i> pour 100&nbsp;mL dans les six prélèvements de 2026 au
          lac de Passy, site des Îles. Au-delà de 100, le ministère qualifie un
          prélèvement de « moyen ».
          <Ref n={S.bathingGrades} /> Le repère de 500 est le seuil du
          classement « excellente ». Il sert au calcul sur quatre étés et ne
          s’applique pas à un prélèvement pris seul. Source : ministère chargé
          de la santé.
          <Ref n={S.bathingPassy} />
        </Caption>
        <Guess
          question="Combien d’analyses chimiques entrent dans le classement « Excellent » d’une baignade ?"
          options={["Aucune", "Deux", "Une trentaine", "Plusieurs centaines"]}
          answer={0}
        >
          <p>
            Aucune. Le classement ne retient que les deux bactéries.
            <Ref n={S.bathingOrg} /> L’ARS peut y ajouter d’autres mesures,
            comme le pH, la transparence ou les cyanobactéries, mais elles
            n’entrent pas dans le classement. Les polluants chimiques, eux, sont
            suivis par un autre contrôle, celui du bon état des eaux, décrit à
            la section suivante.
            <Ref n={S.bathingHow} />
          </p>
        </Guess>
        <Piege>
          <p>
            <strong>Le piège à éviter.</strong> « Excellent » ne veut dire ni «
            potable » ni « sans polluant chimique ». Le classement dit seulement
            que, sur quatre étés, les deux bactéries témoins sont restées rares
            à l’endroit du prélèvement.
          </p>
        </Piege>
        <More title="juger sur les mauvais jours plutôt que sur la moyenne">
          <p>
            Le classement ne retient pas la moyenne des résultats. Il retient
            leur <em>95e percentile</em>,
            <Ref n={S.bathingDirective} /> c’est-à-dire la valeur sous laquelle
            se trouvent 95 % des résultats. Un lac très propre d’ordinaire, mais
            souillé à chaque gros orage, serait donc pénalisé. La pluie peut
            faire déborder les ouvrages d’eaux usées ou ruisseler sur des
            surfaces souillées.
            <Ref n={S.bathingHealth} /> À l’inverse, un résultat élevé mais
            isolé ne suffit pas toujours à changer le classement. Le site de la
            Cavettaz, à Passy, est resté « Excellent » malgré un prélèvement à
            290 entérocoques pour 100&nbsp;mL, le 18 juillet 2024.
            <Ref n={S.bathingCavettaz} />
          </p>
          <p>
            La réglementation ne fixe aucun seuil pour un prélèvement isolé. Les
            mots « bon », « moyen » et « mauvais » d’un bulletin viennent donc
            d’une grille qu’utilise le ministère chargé de la santé. En eau
            douce, un prélèvement est « bon » jusqu’à 100 <i>{ECOLI}</i> et 100
            entérocoques pour 100&nbsp;mL.
            <Ref n={S.bathingGrades} />
          </p>
        </More>
      </Section>

      <Section
        id="riviere"
        title="Dans la rivière, les êtres vivants témoignent et le plus mauvais résultat l’emporte"
      >
        <p>
          Pour une rivière, on ne demande plus si l’eau est sûre pour nous, mais
          si le milieu vit bien. La règle européenne lui donne deux notes.
          <Ref n={S.waterDirective} /> L’<strong>état écologique</strong>{" "}
          regarde ce qui vit dans la rivière : les{" "}
          <Term def="Les petits animaux sans colonne vertébrale qui vivent au fond de la rivière. On relève les espèces présentes et leur abondance.">
            invertébrés
          </Term>{" "}
          du fond, les{" "}
          <Term def="Des algues microscopiques. Elles servent à calculer un indice de l’état écologique, l’IBD.">
            diatomées
          </Term>{" "}
          et les poissons. Il regarde aussi leurs conditions de vie, comme la
          température, l’oxygène et les nutriments. L’
          <strong>état chimique</strong> compare plusieurs dizaines de
          substances, ou groupes de substances, à leur norme.
          <Ref n={S.eqsDirective} />
        </p>
        <p>
          Pourquoi observer des animaux en plus d’analyser l’eau ? Une analyse
          dit ce que l’eau contient à l’instant du prélèvement. Les animaux et
          les algues, eux, vivent dans cette eau en permanence. La directive
          juge justement la qualité de « la structure et du fonctionnement des
          écosystèmes aquatiques ».
          <Ref n={S.waterDirective} />
        </p>
        <Visual
          need="Des invertébrés de rivière triés dans un bac blanc, juste après un prélèvement sur le fond d’un cours d’eau du territoire, le Bon Nant par exemple : les petits animaux bien visibles, une pince ou une main pour donner l’échelle. Avec le lieu et la date de la prise de vue."
          caption={
            <>
              Des invertébrés du fond d’une rivière, triés après un prélèvement.
              Les espèces présentes et leur abondance servent à calculer un
              indice, l’I2M2.
              <Ref n={S.riverRules} />
            </>
          }
          from="l’agence de l’eau Rhône Méditerranée Corse, l’Office français de la biodiversité, ou le bureau d’études qui réalise les prélèvements"
          ratio="4 / 3"
        />
        <p>
          Ensuite, on ne fait pas de moyenne, car le plus mauvais résultat donne
          la note.
          <Ref n={S.waterDirective} />
          <Ref n={S.riverRules} /> C’est la logique du contrôle technique, où
          des freins neufs ne rattrapent pas un pneu lisse.
        </p>
        <Guess
          question="À Passy, sur l’Ugine, les invertébrés sont en « bon » état et les diatomées en « très bon » état. La rivière atteint-elle le bon état ?"
          options={[
            "Oui : la vie aquatique suffit",
            "À moitié : on fait la moyenne",
            "Non",
          ]}
          answer={2}
        >
          <p>
            Non. En 2026, l’Ugine n’atteint pas le bon état chimique, à cause
            d’une seule substance.
          </p>
          <RiverStates />
          <Caption>
            Les six points du territoire évalués en 2026. Pour l’Arve, classée «
            masse d’eau fortement modifiée », l’agence de l’eau parle de
            potentiel écologique plutôt que d’état. Source : agence de l’eau
            Rhône Méditerranée Corse, évaluation 2026.
            <Ref n={S.riverStates} />
          </Caption>
        </Guess>
        <p>
          C’est ce qui arrive à l’Ugine, à Passy. Sa vie aquatique est en bon
          état, mais elle n’atteint pas le bon état chimique en 2026, à cause
          d’une seule substance, le{" "}
          <Term def="Un hydrocarbure aromatique polycyclique. Il figure sur la liste européenne des substances prioritaires pour l’eau.">
            benzo(a)pyrène
          </Term>
          . Sur les six points évalués cette année-là, deux atteignent le bon
          état pour les deux notes. Ce sont le Bon Nant à
          Saint-Gervais-les-Bains et le Planay à Megève. L’Arve, à ses trois
          points, est classée en{" "}
          <Term def="Pour un cours d’eau classé « fortement modifié », comme l’Arve, l’agence de l’eau parle de potentiel écologique plutôt que d’état écologique.">
            potentiel écologique
          </Term>{" "}
          « moyen ».
          <Ref n={S.riverStates} />
        </p>
        <More title="les classes d’état et les indices du vivant">
          <p>
            L’état écologique se range dans cinq classes : très bon, bon, moyen,
            médiocre, mauvais. L’état chimique n’en a que deux, bon ou non
            atteint.
            <Ref n={S.waterDirective} /> Chaque groupe d’êtres vivants a son
            indice : l’I2M2 pour les invertébrés, l’IBD pour les diatomées,
            l’IPR pour les poissons. Pour l’état écologique, l’évaluation
            s’appuie sur les trois années les plus récentes.
            <Ref n={S.riverRules} /> Les mesures brutes sont publiées sur le
            site Naïades.
            <Ref n={S.basinRivers} />
          </p>
        </More>
      </Section>

      <Section
        id="robinet"
        title={`Au robinet, zéro ${ECOLI} toléré et des centaines de paramètres surveillés`}
      >
        <p>
          Au robinet, deux contrôles se superposent : la surveillance de
          l’exploitant, ici une mairie ou une régie des eaux,
          <Ref n={S.hubeauTap} /> et le contrôle sanitaire de l’ARS. On prélève
          au captage, à la mise en distribution et au robinet des habitants.
          Plus un réseau dessert d’habitants, plus les prélèvements sont
          fréquents.
          <Ref n={S.tapControl} />
        </p>
        <Visual
          need="Un prélèvement du contrôle sanitaire de l’eau potable dans une commune du territoire : la personne qui prélève remplit un flacon à un robinet, chez un habitant ou dans un bâtiment public. On doit voir le robinet, le flacon et le geste. Avec le lieu et la date de la prise de vue."
          caption={
            <>
              Un prélèvement du contrôle sanitaire. L’eau est analysée au
              captage, à la mise en distribution et aux robinets qu’utilisent
              les habitants.
              <Ref n={S.tapControl} />
            </>
          }
          from="l’ARS Auvergne-Rhône-Alpes, une mairie ou une régie des eaux du territoire"
        />
        <p>
          L’exigence n’a rien à voir avec celle de la baignade. Pour{" "}
          <i>{ECOLI}</i> et les entérocoques, la limite est zéro dans
          100&nbsp;mL.
          <Ref n={S.tapDirective} /> S’y ajoutent des limites pour une trentaine
          de substances indésirables ou toxiques : nitrates, métaux, solvants,
          pesticides…
          <Ref n={S.tapControl} /> Sur le réseau principal de Passy, les 16
          prélèvements de 2025 ont porté sur 425 paramètres différents. Ce sont
          pour la plupart des pesticides, recherchés un par un.
          <Ref n={S.hubeauTap} /> Les PFAS figurent aussi parmi ces paramètres.{" "}
          <Link href={articleHref("pfas")}>
            Ce que sont les PFAS, et s’il y en a dans notre eau
          </Link>
          .
        </p>
        <p>
          Un bulletin d’analyse distingue deux sortes de seuils. Une{" "}
          <strong>limite de qualité</strong> protège la santé. Si elle est
          dépassée, l’exploitant doit prévenir aussitôt le maire et l’ARS,
          chercher la cause et rétablir la qualité de l’eau. Une{" "}
          <strong>référence de qualité</strong> est un témoin du fonctionnement
          des installations, sans effet direct sur la santé aux teneurs
          habituelles.
          <Ref n={S.tapControl} />{" "}
          <Link href={articleHref("seuils")}>
            Qui fixe les seuils, et lesquels sont obligatoires
          </Link>
          .
        </p>
        <p>
          Le territoire compte 42 réseaux pour dix communes. Il y en a dix à
          Saint-Gervais-les-Bains et huit à Sallanches. Le bon repère est donc
          votre réseau, pas votre commune. Le dernier prélèvement publié de
          chaque réseau a eu lieu entre le 30 mars et le 1<sup>er</sup>{" "}
          septembre 2026. Lors de ce prélèvement, 39 réseaux respectaient toutes
          les limites de qualité, dont 22 en s’écartant d’une référence. Trois
          dépassaient une limite, pour des bactéries.
          <Ref n={S.hubeauTap} />
        </p>
        <NetworksBar />
        <Caption>
          Les 42 réseaux d’eau potable des dix communes, selon la conclusion de
          leur dernier prélèvement publié, daté du 30 mars au 1<sup>er</sup>{" "}
          septembre 2026. Un seul prélèvement par réseau ne fait pas le bilan de
          l’année. Source : ministère chargé de la santé, données diffusées par
          Hub’Eau.
          <Ref n={S.hubeauTap} />
        </Caption>
        <Piege>
          <p>
            <strong>Le piège à éviter.</strong> « Non conforme aux références de
            qualité » ne veut pas dire « eau dangereuse ». Dans un réseau du
            territoire, le 3 août 2026, l’eau était à 26,9 °C pour une référence
            de 25 °C. Le même prélèvement respectait toutes les limites. Ses
            nitrates, par exemple, étaient à 2,6 mg/L pour une limite de 50.
            <Ref n={S.hubeauTap} />
          </p>
        </Piege>
      </Section>

      <Section
        id="croisements"
        title="D’un contrôle à l’autre, le même mot et le même chiffre changent de sens"
      >
        <p>
          À 110 <i>{ECOLI}</i> pour 100&nbsp;mL, le lac de Passy reste «
          Excellent ».
          <Ref n={S.bathingPassy} /> À 7 pour 100&nbsp;mL, un prélèvement d’eau
          du robinet est non conforme.
          <Ref n={S.hubeauTap} /> Les deux contrôles ne posent pas la même
          question. En nageant, on avale une gorgée par accident, alors qu’on
          boit l’eau du robinet tous les jours.
        </p>
        <p>
          Pour les nitrates, le chiffre de 50 milligrammes par litre sert deux
          fois. C’est la limite au robinet
          <Ref n={S.tapDirective} /> et la frontière du bon état en rivière.
          <Ref n={S.riverRules} /> Pour le benzo(a)pyrène, la norme en rivière
          est de 0,00017{" "}
          <Term def="Un microgramme vaut un millionième de gramme. Le microgramme par litre s’écrit µg/L.">
            microgramme
          </Term>{" "}
          par litre (µg/L) en moyenne sur l’année.
          <Ref n={S.eqsDirective} /> Sa limite au robinet est de 0,010 µg/L,
          soit environ 60 fois plus.
          <Ref n={S.tapDirective} /> Une rivière peut donc manquer son bon état
          chimique sans que cela dise quoi que ce soit de l’eau du robinet.
        </p>
        <SortFigure />
        <p>
          Ces contrôles sont séparés, mais l’eau peut passer de l’un à l’autre.
          Le lac de Passy est surtout alimenté par la{" "}
          <Term def="Une réserve d’eau souterraine. Celle-ci porte le nom d’« Alluvions de l’Arve et du Giffre ».">
            nappe
          </Term>{" "}
          de l’Arve, qui remonte. En période de hautes eaux, son trop-plein se
          déverse dans un cours d’eau, la Bialle. C’est ce que décrit le profil
          de baignade du lac, établi en 2011.
          <Ref n={S.bathingProfile} /> À chaque étape, la question qu’on pose à
          l’eau change. Devant un résultat, demandez-vous pour quel usage, à
          quel endroit et sur quelle période il est bon.
        </p>
      </Section>

      <Limits>
        <li>
          Pour l’eau du robinet, les chiffres décrivent le dernier prélèvement
          publié de chaque réseau. Ils ne font pas le bilan de l’année. Nous
          ignorons si les trois prélèvements non conformes ont été suivis d’un
          nouveau contrôle.
        </li>
        <li>
          L’origine de l’eau des 42 réseaux (source, nappe, torrent) n’a pas pu
          être établie. On ne peut donc pas dire si un robinet dépend d’une eau
          suivie aussi en rivière.
        </li>
        <li>
          Une mesure absente ne prouve rien. Les bulletins de baignade consultés
          ne contiennent ni recherche de cyanobactéries ni dosage chimique,
          seulement des relevés « absence ou présence » (huiles, phénols,
          mousses). En rivière, seuls 6 des 29 points de mesure référencés ont
          une évaluation 2026.
        </li>
      </Limits>

      <Next>
        <NextCard title="Voir les trois contrôles sur la carte">
          L’atlas de l’Institut affiche les points de rivière, les baignades et
          les réseaux d’eau potable. Pour une baignade, il montre le dernier
          prélèvement, sans le classement.{" "}
          <Link href={atlasHref(ATLAS_PRESETS.eau)}>Ouvrir la carte</Link>
        </NextCard>
        <NextCard title="Lire les résultats de votre eau">
          Avant de vous baigner, lisez les résultats affichés près de la plage.
          <Ref n={S.bathingHealth} /> Pour le robinet, une synthèse annuelle est
          jointe à la facture d’eau,
          <Ref n={S.tapControl} /> et le ministère chargé de la santé publie les
          analyses réseau par réseau.
          <Ref n={S.tapResults} />{" "}
          <a href={SOURCES[S.tapResults - 1].href}>Chercher votre réseau</a>
        </NextCard>
        <NextCard title="Participer">
          Les habitants aident l’Institut à repérer les sources de pollution du
          territoire, au bord de l’eau comme ailleurs.{" "}
          <Link href={ROUTES.participer}>Voir comment contribuer</Link>
        </NextCard>
      </Next>

      <Quiz
        questions={QUIZ}
        perfect="Vous savez à quelle question répond chaque bulletin d’eau."
      />
      <Sources items={SOURCES} />
    </>
  );
}

const article: Article = {
  meta: {
    slug: "riviere-lac-robinet",
    door: "eau",
    title: "Rivière, lac, robinet : parle-t-on de la même eau ?",
    standfirst:
      "Non, car la rivière, le lac de baignade et le robinet sont jugés par trois contrôles qui ne posent pas la même question. Un bon résultat pour l’un ne dit donc rien des deux autres, même quand l’eau passe de l’un à l’autre.",
    minutes: 7,
    status: "relecture",
    checked: "2026-12-12",
  },
  Body,
};

export default article;
