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
  Reperes,
  Section,
  Sources,
  Term,
  Visual,
} from "../kit";
import { articleHref, type Article, type QuizQuestion } from "../types";
import { REF, SOURCES } from "./sources";
import { WeekFigure } from "./WeekFigure";

const QUIZ: QuizQuestion[] = [
  {
    question:
      "Vigilance jaune. Vous avez 40 ans, aucune maladie connue, et un footing prévu ce soir. Que disent les recommandations ?",
    options: [
      "Annuler : on ne court pas pendant un pic de pollution",
      "Courir, mais avec un masque antipollution",
      "Courir comme prévu, de préférence loin des grands axes",
    ],
    answer: 2,
    why: "En vigilance jaune, la population générale n’a pas à modifier ses activités. Pour tout le monde, l’activité physique se pratique de préférence à l’écart des grands axes routiers.",
    back: "consignes",
  },
  {
    question:
      "Vigilance orange. Votre fille de 9 ans est asthmatique. Ce soir, elle a entraînement de handball en gymnase.",
    options: [
      "En gymnase, elle est à l’abri : l’entraînement peut avoir lieu normalement",
      "À éviter aujourd’hui : l’effort intense compte autant dedans que dehors",
      "Elle peut jouer si elle porte un masque",
    ],
    answer: 1,
    why: "Une personne asthmatique fait partie des personnes vulnérables. En alerte, elles évitent les activités intenses, celles qui font respirer par la bouche, dehors comme dedans.",
    back: "consignes",
  },
  {
    question:
      "Mardi midi. Atmo prévoit 60 µg/m³ de PM10 aujourd’hui et 62 demain. Vous comptiez allumer la cheminée d’agrément demain soir.",
    options: [
      "C’est une vigilance orange : le feu d’agrément est interdit",
      "Tant qu’on reste sous 80, il n’y a pas d’alerte : vous pouvez l’allumer",
      "C’est une vigilance jaune : aucune interdiction ne s’applique",
    ],
    answer: 0,
    why: "Deux jours de suite au-dessus de 50 déclenchent l’alerte par persistance, donc une vigilance orange. Le bois est alors interdit comme chauffage d’appoint ou d’agrément.",
    back: "couleurs",
  },
  {
    question:
      "Votre voisin affirme : « La station de Passy affiche 45, donc il n’y a pas de pic. » Pourtant, la préfecture annonce une vigilance jaune. Qui a raison ?",
    options: [
      "Votre voisin : c’est la station la plus proche qui fait foi",
      "Personne : l’un des deux chiffres est forcément faux",
      "Les deux peuvent avoir raison",
    ],
    answer: 2,
    why: "La vigilance se décide sur une prévision calculée pour tout le bassin d’air, lendemain compris. Une station peut donc rester sous le seuil un jour de vigilance.",
    back: "prevision",
  },
  {
    question:
      "Fin février. Aucune vigilance depuis trois semaines, mais l’indice ATMO du jour est « mauvais » à cause des PM2,5. Que peut-on en conclure ?",
    options: [
      "Il y a une erreur : un indice mauvais déclenche toujours une vigilance",
      "Pas d’épisode au sens des règles, mais l’air n’est pas bon pour autant",
      "Sans vigilance, l’air ne présente pas de risque pour la santé",
    ],
    answer: 1,
    why: "L’indice ATMO tient compte des PM2,5. La procédure d’épisode, elle, n’en tient pas compte. L’absence de vigilance ne signifie pas « zéro pollution ». C’est l’air de tous les jours qui pèse le plus sur la santé.",
    back: "tous-les-jours",
  },
];

function Body() {
  return (
    <>
      <Essentiel>
        <li>
          <strong>Un pic se décide sur une prévision</strong>, pour toute la
          vallée. Deux jours de suite au-dessus de 50 µg/m³ de particules
          suffisent à déclencher l’alerte.
        </li>
        <li>
          <strong>Pour la plupart des gens, presque rien ne change</strong>. On
          continue d’aérer et de sortir, et l’on réduit les efforts intenses en
          vigilance orange ou rouge. Les personnes vulnérables ou sensibles
          suivent des consignes plus strictes.
        </li>
        <li>
          <strong>L’air de tous les jours pèse plus sur la santé</strong> que
          les pics.
        </li>
      </Essentiel>

      <Guess
        tag="Avant de lire · votre intuition"
        question="La prévision annonce 55 microgrammes de particules par mètre cube d’air aujourd’hui, et autant demain. L’alerte est fixée à 80. Quelle vigilance aujourd’hui ?"
        options={["Aucune", "Jaune", "Orange", "Rouge"]}
        answer={2}
      >
        <p>
          Orange. Le niveau n’atteint jamais 80, mais il dépasse 50 deux jours
          de suite. Dans la grille de la préfecture, cela suffit à déclencher
          l’alerte.
          <Ref n={REF.grille} />
        </p>
      </Guess>

      <Section
        id="prevision"
        title="Un pic se décide sur une prévision, pour toute la vallée"
      >
        <p>
          Dans les textes officiels, un pic de pollution s’appelle un « épisode
          de pollution ». Dans la vallée de l’Arve, presque tous ces épisodes
          sont dus aux{" "}
          <Term def="Particules de 10 micromètres ou moins. Un micromètre vaut un millième de millimètre.">
            PM10
          </Term>
          .
          <Ref n={REF.ppa} /> En hiver, ils arrivent par temps froid et calme,
          quand un couvercle d’air plus doux retient les fumées au fond de la
          vallée.{" "}
          <Link href={`${articleHref("particules-fines")}#couvercle`}>
            Comment ce couvercle se forme
          </Link>
          .
        </p>
        <Visual
          need="La vallée de l’Arve un jour de vigilance rouge, photographiée depuis un versant : la couche de brume au fond de la vallée, le ciel dégagé au-dessus. Avec le lieu, la date de la prise de vue et le niveau de vigilance ce jour-là."
          caption="La vallée de l’Arve un jour de vigilance rouge."
          from="la photothèque de l’Institut, ou un appel aux habitants"
          ratio="16 / 9"
        />
        <p>
          Les deux seuils de référence portent sur la{" "}
          <Term def="La moyenne des concentrations sur une journée entière, de 0 h à 24 h.">
            moyenne journalière
          </Term>{" "}
          de PM10, exprimée en{" "}
          <Term def="Microgrammes par mètre cube : la masse de particules contenue dans un cube d’air d’un mètre de côté. Un microgramme vaut un millionième de gramme.">
            µg/m³
          </Term>
          .
          <Ref n={REF.code} />
        </p>
        <Reperes
          items={[
            [
              "50 µg/m³",
              "seuil d’information : au-delà, une exposition de courte durée présente un risque pour les personnes particulièrement sensibles",
            ],
            [
              "80 µg/m³",
              "seuil d’alerte : le risque concerne l’ensemble de la population",
            ],
          ]}
        />
        <p>
          Ces valeurs sont fixées par le code de l’environnement.{" "}
          <Link href={articleHref("seuils")}>
            Qui fixe les seuils, et lesquels sont obligatoires
          </Link>
          .
        </p>
        <p>
          Chaque jour, Atmo Auvergne-Rhône-Alpes calcule par{" "}
          <Term def="Un calcul par ordinateur qui estime les niveaux de pollution sur tout un territoire, et pas seulement là où se trouve une station.">
            modélisation
          </Term>{" "}
          les niveaux attendus sur tout le{" "}
          <Term def="Le territoire sur lequel se décide une vigilance. Celui de la vallée de l’Arve réunit cinq intercommunalités, du Pays Rochois à la vallée de Chamonix, et la commune de Châtillon-sur-Cluses.">
            bassin d’air
          </Term>{" "}
          de la vallée, du Pays Rochois à Chamonix. C’est ce calcul que l’on
          compare aux seuils, et non la mesure d’une station.
          <Ref n={REF.grille} /> Le bulletin d’Atmo, rédigé avant 13 h&nbsp;30,
          donne le niveau de vigilance. La préfète de la Haute-Savoie active
          alors la procédure et l’annonce dans l’après-midi.
          <Ref n={REF.arrete} />
        </p>
        <Piege>
          <p>
            <strong>Le piège à éviter.</strong> « La station de Passy affiche
            45, donc il n’y a pas de pic. » La décision porte pourtant sur tout
            le bassin et sur une prévision, lendemain compris. Une vigilance
            peut donc être annoncée alors que la station la plus proche de chez
            vous reste sous le seuil. L’inverse arrive aussi.
          </p>
        </Piege>
        <More title="à partir de quand une prévision compte-t-elle ?">
          <p>
            Un point isolé de la carte au-dessus du seuil ne suffit pas à
            déclencher une vigilance. Selon le cadre régional, le dépassement
            prévu doit concerner au moins 25 km² du bassin d’air, ou au moins
            50&nbsp;000 de ses habitants.
            <Ref n={REF.cadre} /> Comme la grille regarde aussi le lendemain, la
            vigilance peut être annoncée dès la veille d’un dépassement prévu.
            <Ref n={REF.grille} />
          </p>
        </More>
      </Section>

      <Section
        id="couleurs"
        title="Pour la couleur d’une vigilance, la durée compte autant que le niveau"
      >
        <p>
          Le niveau de vigilance dépend du seuil dépassé, mais aussi du nombre
          de jours de dépassement.
          <Ref n={REF.atmo} /> Un jour prévu au-dessus de 50 µg/m³ donne une
          vigilance jaune. Deux jours de suite au-dessus de 50, ou un seul
          au-dessus de 80, donnent une vigilance orange. Deux jours de suite
          au-dessus de 80, ou quatre au-dessus de 50, donnent une vigilance
          rouge.
          <Ref n={REF.grille} />
        </p>
        <WeekFigure />
        <p>
          Dans la vallée, chaque couleur entraîne ses propres mesures. Voici
          celles d’un épisode de type « combustion », dû aux fumées de chauffage
          et de moteurs.
          <Ref n={REF.vallee} />
        </p>
        <Reperes
          items={[
            [
              "Jaune",
              "Pas de mesure d’urgence. Mais dès qu’il y a épisode, les appareils de chauffage au bois d’appoint peu performants et les feux d’artifice sont interdits.",
            ],
            [
              "Orange",
              "Le bois est interdit comme chauffage d’appoint ou d’agrément, et le chauffage des bâtiments est réduit à 18 °C. La vitesse baisse de 20 km/h sur les routes limitées à 90 km/h ou plus, sauf là où elle est déjà abaissée pour l’hiver. Les routes limitées à 80 km/h passent à 70. Seuls les poids lourds Crit’Air 0 à 4 circulent. L’industrie et les chantiers sont eux aussi soumis à des restrictions.",
            ],
            [
              "Rouge",
              "Les restrictions pour l’industrie et les chantiers se durcissent. Les poids lourds Crit’Air 4 ne circulent plus.",
            ],
          ]}
        />
        <p>
          Dans la vallée de l’Arve, l’arrêté ne prévoit aucune circulation
          différenciée pour les voitures. Ici, la vignette Crit’Air ne compte
          que pour les poids lourds.
          <Ref n={REF.arrete} />
        </p>
        <Visual
          need="Un panneau à messages variables de la vallée de l’Arve, sur l’autoroute ou une route départementale, affichant un message lié à un épisode de pollution (vigilance, vitesse abaissée). Cadrage qui laisse lire le message. Avec le lieu et la date de la prise de vue."
          caption="Un jour d’épisode de pollution, au bord d’une route de la vallée de l’Arve."
          from="la préfecture de la Haute-Savoie, le gestionnaire de la route, ou un appel aux habitants"
        />
      </Section>

      <Section
        id="consignes"
        title="Les consignes dépendent de qui vous êtes, et pour la plupart des gens, presque rien ne change"
      >
        <p>
          Les recommandations sanitaires distinguent deux publics.
          <Ref n={REF.cadre} /> D’un côté, il y a les personnes vulnérables :
          femmes enceintes, nourrissons et jeunes enfants, plus de 65 ans,
          personnes asthmatiques, insuffisants cardiaques ou respiratoires,
          personnes souffrant d’une maladie cardiovasculaire. S’y ajoutent les
          personnes{" "}
          <Term def="Personnes qui se reconnaissent comme sensibles lors des pics de pollution, ou dont les symptômes apparaissent ou sont amplifiés lors des pics. Par exemple : personnes diabétiques, immunodéprimées, souffrant d’affections neurologiques ou à risque cardiaque, respiratoire, infectieux.">
            sensibles
          </Term>
          , dont les symptômes apparaissent ou s’amplifient pendant les pics. De
          l’autre côté, tous les autres forment la population générale.
        </p>
        <Reperes
          items={[
            [
              "Jaune",
              <>
                Pour la population générale, rien à changer, ni les activités,
                ni les déplacements, ni l’aération. Pour les personnes
                vulnérables ou sensibles, <strong>limiter</strong> les activités
                intenses, dehors comme dedans. Limiter aussi les déplacements
                sur les grands axes routiers et à leurs abords aux heures de
                pointe.
              </>,
            ],
            [
              "Orange, rouge",
              <>
                Pour la population générale, <strong>réduire</strong> les
                activités physiques et sportives intenses. Pour les personnes
                vulnérables ou sensibles, les <strong>éviter</strong> et
                reporter ce qui demande le plus d’effort. Éviter aussi les
                grands axes et leurs abords aux heures de pointe.
              </>,
            ],
          ]}
        />
        <p>
          En cas de gêne respiratoire ou cardiaque (essoufflement, sifflements,
          palpitations), les recommandations renvoient vers le pharmacien ou le
          médecin.
          <Ref n={REF.cadre} />
        </p>
        <p>
          Selon le texte officiel, un effort est « intense » quand il oblige à
          respirer par la bouche.
          <Ref n={REF.arrete2014} /> Pendant l’effort, on inhale un plus grand
          volume d’air, donc potentiellement plus de polluants. Une activité
          modérée, comme le vélo sans forcer, reste possible, de préférence à
          l’écart des grands axes.
          <Ref n={REF.sante} />
        </p>
        <More title="et les bébés, les enfants ?">
          <p>
            Pour un épisode de particules au niveau d’information, le ministère
            de la Santé indique que les sorties des nourrissons peuvent être
            maintenues. Il recommande de les écourter près des grands axes
            routiers et aux moments les plus pollués de la journée. Ces moments
            sont souvent le début de matinée et la soirée. Pour les enfants et
            les adolescents, les activités d’intensité élevée sont à limiter,
            dedans comme dehors. Celles d’intensité faible ou modérée peuvent
            être maintenues.
            <Ref n={REF.sante} />
          </p>
        </More>
      </Section>

      <Section
        id="reflexes"
        title="Le masque, les fenêtres fermées, le canapé et la voiture sont des réflexes à oublier"
      >
        <Guess
          question="Vigilance rouge dans la vallée. Que recommandent les autorités sanitaires pour les fenêtres ?"
          options={[
            "Tout fermer jusqu’à la fin de l’épisode",
            "Aérer comme d’habitude",
            "N’aérer que la nuit",
          ]}
          answer={1}
        >
          <p>
            Aérer comme d’habitude. Pour le ministère de la Santé, un épisode de
            pollution ne justifie pas de se confiner.
            <Ref n={REF.sante} />
          </p>
        </Guess>
        <p>
          Un logement aux fenêtres fermées garde ses propres polluants, ceux des
          peintures, des produits d’entretien, du tabac ou des bougies
          parfumées. Aérer et ventiler réduit cette pollution intérieure. Sauf
          situation particulière, comme un accident industriel, le ministère
          recommande donc de ne rien changer à ses habitudes. Il conseille
          d’aérer de préférence aux moments les moins pollués de la journée.
          <Ref n={REF.sante} />
        </p>
        <p>
          L’Anses a évalué les masques dits antipollution. Selon elle, les
          données manquent pour attester un bénéfice en conditions réelles.
          L’Anses estime donc ne pas avoir de base scientifique suffisante pour
          en recommander le port à la population générale. La plupart ne visent
          que les particules, pas les gaz. Ils peuvent aussi donner un faux
          sentiment de protection.
          <Ref n={REF.anses} /> Le Haut Conseil de la santé publique ne
          conseille pas non plus le port de masques FFP1 ou FFP2 pendant un
          épisode, sauf situation particulière et sur avis d’un professionnel de
          santé.
          <Ref n={REF.hcsp} />
        </p>
        <p>
          L’habitacle d’une voiture ne protège pas, car les polluants s’y
          concentrent. Les automobilistes sont plus exposés que les piétons et
          les cyclistes. Quant à l’activité physique, ses bénéfices ne sont pas
          remis en cause par les niveaux observés en France, même pendant un
          épisode. Le ministère conseille de choisir un itinéraire à l’écart des
          grands axes, de sortir aux moments les moins pollués et d’adapter
          l’intensité de l’effort.
          <Ref n={REF.sante} />
        </p>
      </Section>

      <Section
        id="tous-les-jours"
        title="L’air respiré toute l’année pèse plus sur la santé que les pics"
      >
        <p>
          Un épisode se remarque, avec ses annonces, ses vitesses abaissées et
          ses interdictions. Pourtant, selon le ministère de la Santé, l’effet
          de la pollution sur la santé vient surtout de l’air respiré toute
          l’année.
          <Ref n={REF.effets} /> Santé publique France confirme que la part des
          pics reste bien inférieure à celle de l’exposition à long terme.
          <Ref n={REF.spf} />
        </p>
        <Guess
          question="En 2023, la station de Passy a dépassé 87 jours le repère journalier de l’OMS pour les particules fines PM2,5. Combien de jours de vigilance pollution la vallée a-t-elle connus cette année-là ?"
          options={["15 jours", "45 jours", "87 jours"]}
          answer={0}
        >
          <p>
            15 jours, dont 11 en jaune, 4 en orange et aucun en rouge.
            <Ref n={REF.bilan2023} />
          </p>
          <Reperes
            items={[
              [
                "15 jours",
                "de vigilance pollution dans le bassin de la vallée de l’Arve en 2023",
              ],
              [
                "87 jours",
                <>
                  au-dessus du repère journalier de l’OMS pour les PM2,5 à Passy
                  en 2023. Ce repère vaut 15 µg/m³ en moyenne sur 24 heures.
                  <Ref n={REF.bilan2023} /> Il ne devrait pas être dépassé plus
                  de 3 à 4 jours par an.
                  <Ref n={REF.oms} />
                </>,
              ],
            ]}
          />
          <Caption>
            Ces deux comptes ne mesurent pas la même chose. La vigilance porte
            sur les PM10, prévues sur tout le bassin. Le repère de l’OMS porte
            sur les PM2,5, mesurées à une station. Ils ne s’additionnent pas et
            ne se divisent pas l’un par l’autre. Source : Atmo
            Auvergne-Rhône-Alpes.
            <Ref n={REF.bilan2023} />
          </Caption>
        </Guess>
        <p>
          L’air peut donc dépasser un repère de santé bien plus souvent que la
          vigilance ne s’allume. Aucun niveau n’a été trouvé en dessous duquel
          l’air serait sans effet, pour une exposition courte comme pour une
          exposition longue.
          <Ref n={REF.spf} />{" "}
          <Link href={articleHref("pollution-air-sante")}>
            Ce que l’air de tous les jours fait à la santé
          </Link>
          .
        </p>
        <Piege>
          <p>
            <strong>Le piège à éviter.</strong> « Pas de vigilance, donc l’air
            est bon. » L’absence de vigilance ne signifie pas « zéro pollution
            », rappelle Atmo. La procédure ne regarde pas les PM2,5. Dans les
            textes que nous avons lus, aucun seuil d’épisode n’existe pour
            elles. L’
            <Term def="Indice de communication publié chaque jour, établi à partir de cinq polluants, dont les PM2,5. Il est distinct de la procédure d’épisode de pollution.">
              indice ATMO
            </Term>
            , lui, en tient compte. Il peut donc être « mauvais » sans qu’aucun
            épisode soit déclenché.
            <Ref n={REF.atmo} />
          </p>
        </Piege>
      </Section>

      <Limits>
        <li>
          Les règles décrites sont celles des textes lus le 12 décembre 2026.
          Une directive européenne de 2024 prévoit de nouveaux seuils
          d’information et d’alerte, dont les premiers pour les PM2,5. La France
          devait la transposer au plus tard le 11 décembre 2026, mais nous
          n’avons pas pu vérifier si ses seuils ont changé.
          <Ref n={REF.directive} />
        </li>
        <li>
          Deux versions des consignes sanitaires coexistent. Cet article
          présente celles du cadre régional, à deux niveaux.
          <Ref n={REF.cadre} /> L’arrêté national de 2014, modifié en 2018,
          donne un seul tableau de recommandations, le même au seuil
          d’information et au seuil d’alerte.
          <Ref n={REF.arrete2014} />
        </li>
        <li>
          La part exacte des pics dans les effets sur la santé n’est pas
          chiffrée pour la vallée. Santé publique France indique qu’elle peut
          représenter jusqu’à 20 % des effets à court terme dans certaines
          villes.
          <Ref n={REF.spf} />
        </li>
      </Limits>

      <Next>
        <NextCard title="Savoir s’il y a une vigilance aujourd’hui">
          Atmo Auvergne-Rhône-Alpes publie les vigilances en cours.{" "}
          <a href="https://www.atmo-auvergnerhonealpes.fr/episodes-de-pollution">
            Voir les vigilances pollution
          </a>
          . L’atlas de l’Institut affiche les mesures de la station de Passy.{" "}
          <Link href={atlasHref(ATLAS_PRESETS.air)}>Ouvrir la carte</Link>
        </NextCard>
        <NextCard title="Pendant un épisode, ne pas l’alimenter">
          Le cadre régional recommande à tous de ne plus utiliser en appoint les
          foyers ouverts ni les appareils de chauffage au bois installés avant
          2000. Il conseille de chauffer sans dépasser 19 °C.
          <Ref n={REF.cadre} /> Dans la vallée, en vigilance orange ou rouge,
          cette limite passe à 18 °C et devient obligatoire.
          <Ref n={REF.vallee} /> Pour se déplacer, le cadre régional recommande
          le vélo, les transports en commun ou le covoiturage. Brûler des
          déchets verts est interdit.
          <Ref n={REF.cadre} />
        </NextCard>
        <NextCard title="Participer">
          Les habitants aident l’Institut à repérer les sources de pollution du
          territoire.{" "}
          <Link href={ROUTES.participer}>Voir comment contribuer</Link>
        </NextCard>
      </Next>

      <Quiz
        questions={QUIZ}
        perfect="Au prochain épisode, vous saurez quoi faire, et quoi répondre à vos voisins."
      />
      <Sources items={SOURCES} />
    </>
  );
}

const article: Article = {
  meta: {
    slug: "pic-de-pollution",
    door: "sante",
    title: "Pic de pollution : que faire, et pour qui ?",
    standfirst:
      "Pour la plupart des habitants, presque rien ne change. Ils continuent d’aérer et de sortir, et réduisent les efforts intenses quand la vigilance passe à l’orange ou au rouge. Les personnes vulnérables ou sensibles, elles, limitent puis évitent ces efforts et les abords des grands axes aux heures de pointe.",
    minutes: 7,
    status: "relecture",
    checked: "2026-12-12",
  },
  Body,
};

export default article;
