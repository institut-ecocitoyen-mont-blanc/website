import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ChartLine,
  Droplet,
  Layers,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { PageHero, tilt } from "@/v2/components/ui";
import { cx } from "@/v2/cx";
import { fr } from "@/v2/lib/typo";
import { SITE, type Theme } from "@/v2/nav";

export const metadata: Metadata = {
  title: "Comprendre",
  description:
    "Les pollutions de l’air, de l’eau et des sols expliquées simplement, avec ce que l’on sait de leurs effets sur la santé au Pays du Mont-Blanc.",
};

// The eight articles that open the section. None is published yet: they are
// listed without links until their pages exist.
const ARTICLES = {
  particules: fr("Les particules fines, c’est quoi au juste ?"),
  chauffage: fr("Le chauffage au bois : pourquoi pollue-t-il autant ici ?"),
  eaux: fr("Rivière, lac, robinet : parle-t-on de la même eau ?"),
  pfas: fr("Les PFAS, c’est quoi, et y en a-t-il dans notre eau ?"),
  atelier: fr("Un ancien atelier près de chez moi : le sol est-il pollué ?"),
  risques: fr("Pollution de l’air : que risque-t-on vraiment ?"),
  pic: fr("Pic de pollution : que faire, et pour qui ?"),
  seuils: fr("Limite, valeur cible, repère de l’OMS : qui fixe les seuils ?"),
} as const;

const DOORS: {
  id: string;
  title: string;
  theme: Theme;
  icon: LucideIcon;
  articles: string[];
}[] = [
  {
    id: "air",
    title: "Air",
    theme: "air",
    icon: Wind,
    articles: [ARTICLES.particules, ARTICLES.chauffage],
  },
  {
    id: "eau",
    title: "Eau",
    theme: "eau",
    icon: Droplet,
    articles: [ARTICLES.eaux, ARTICLES.pfas],
  },
  {
    id: "sols",
    title: "Sols",
    theme: "sols",
    icon: Layers,
    articles: [ARTICLES.atelier],
  },
  {
    id: "sante",
    title: "Santé",
    theme: "sante",
    icon: Activity,
    articles: [ARTICLES.risques, ARTICLES.pic],
  },
  {
    id: "lire-une-mesure",
    title: "Lire une mesure",
    theme: "mesure",
    icon: ChartLine,
    articles: [ARTICLES.seuils],
  },
];

const PATHS: {
  title: string;
  theme: Theme;
  description: string;
  steps: string[];
}[] = [
  {
    title: "Je débute",
    theme: "air",
    description: "Trois articles pour poser les bases.",
    steps: [ARTICLES.particules, ARTICLES.risques, ARTICLES.seuils],
  },
  {
    title: "L’hiver dans la vallée",
    theme: "sante",
    description: fr(
      "Chauffage au bois, pics de pollution : la saison des particules.",
    ),
    steps: [ARTICLES.chauffage, ARTICLES.pic, ARTICLES.particules],
  },
  {
    title: "Mon eau",
    theme: "eau",
    description: "De la rivière au robinet.",
    steps: [ARTICLES.eaux, ARTICLES.pfas, ARTICLES.seuils],
  },
];

const PATH_TILTS = [-2.4, 1.6, -1.4];

export default function V2Comprendre() {
  return (
    <main className={cx("type")}>
      <PageHero
        theme="air"
        title="Comprendre"
        subtitle="Les pollutions, expliquées simplement"
        lead="Chaque article répondra à une question d’habitant, avec des schémas à manipuler et un quiz à la fin pour vérifier ce qu’on a retenu."
      />

      <section id="parcours" className={cx("pg pg--tint anchor")} data-t="air">
        <div className={cx("wrap")}>
          <div className={cx("pg__h")}>
            <h2 className={cx("lab lab--serif")} style={tilt(-1.6)}>
              Par où commencer
            </h2>
            <p>Trois parcours de trois articles, à lire dans l’ordre.</p>
          </div>
          <div className={cx("paths3")}>
            {PATHS.map((path, index) => (
              <div key={path.title} className={cx("path")} data-t={path.theme}>
                <h3
                  className={cx("lab lab--serif")}
                  style={tilt(PATH_TILTS[index])}
                >
                  {path.title}
                </h3>
                <p>{path.description}</p>
                <ol>
                  {path.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={cx("pg")}>
        <div className={cx("wrap")}>
          <div className={cx("pg__h")}>
            <h2
              className={cx("lab lab--serif lab--pale")}
              data-t="air"
              style={tilt(1.2)}
            >
              Cinq portes
            </h2>
            <p>
              Huit articles ouvriront la rubrique. Ils sont en cours d’écriture.
            </p>
          </div>
          {DOORS.map((door) => (
            <div
              key={door.id}
              id={door.id}
              className={cx("pdoor anchor")}
              data-t={door.theme}
            >
              <div className={cx("pdoor__n")}>
                <span className={cx("pdoor__i")}>
                  <door.icon size={26} aria-hidden="true" />
                </span>
                <h3>
                  <b>{door.title}</b>
                  <small>
                    {door.articles.length > 1
                      ? `${door.articles.length} articles à venir`
                      : "1 article à venir"}
                  </small>
                </h3>
              </div>
              <ul>
                {door.articles.map((article) => (
                  <li key={article}>
                    <div className={cx("qcard")}>
                      <span>{article}</span>
                      <span className={cx("chip")}>À venir</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className={cx("duo")}>
            <div className={cx("duo__card")}>
              <b>Glossaire</b>
              <span>Les mots des pollutions, en une phrase chacun.</span>
              <em>À venir</em>
            </div>
            <Link href={SITE.livreBlanc} className={cx("duo__card")}>
              <b>Le Livre blanc</b>
              <span>
                L’état des connaissances sur les pollutions au Pays du
                Mont-Blanc. Première publication prévue courant 2027.
              </span>
              <em>
                Suivre le projet
                <ArrowRight
                  className={cx("ico")}
                  size={16}
                  aria-hidden="true"
                />
              </em>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
