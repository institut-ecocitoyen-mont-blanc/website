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
import { labelProps, PageHero } from "@/v2/components/ui";
import { cx } from "@/v2/cx";
import { fr } from "@/v2/lib/typo";
import {
  ARTICLES,
  articlesOfDoor,
  getArticle,
  isReadable,
  PATHS,
} from "@/v2/articles/registry";
import {
  articleHref,
  DOORS,
  getDoor,
  type Article,
  type DoorId,
} from "@/v2/articles/types";
import { PAGES, ROUTES } from "@/v2/nav";

export const metadata: Metadata = {
  title: "Comprendre",
  description:
    "Les pollutions de l’air, de l’eau et des sols expliquées simplement, avec ce que l’on sait de leurs effets sur la santé au Pays du Mont-Blanc.",
};

const DOOR_ICONS: Record<DoorId, LucideIcon> = {
  air: Wind,
  eau: Droplet,
  sols: Layers,
  sante: Activity,
  mesure: ChartLine,
};

const plural = (count: number, word: string) =>
  `${count} ${word}${count > 1 ? "s" : ""}`;

/** « 2 articles », « 1 article, 1 à venir » or « 2 articles à venir ». */
function doorCount(articles: Article[]) {
  const readable = articles.filter(isReadable).length;
  const pending = articles.length - readable;
  if (readable === 0) return `${plural(pending, "article")} à venir`;
  return pending === 0
    ? plural(readable, "article")
    : `${plural(readable, "article")}, ${pending} à venir`;
}

const PATH_TILTS = [-2.4, 1.6, -1.4];

export default function V2Comprendre() {
  const readable = ARTICLES.filter(isReadable).length;
  const pending = ARTICLES.length - readable;
  const intro =
    readable === 0
      ? `${plural(pending, "article")} ouvriront la rubrique. Ils sont en cours d’écriture.`
      : pending === 0
        ? `${plural(readable, "article")} pour commencer. Chacun se termine par un quiz.`
        : `${plural(readable, "article")} à lire, ${pending} en cours d’écriture.`;
  // While every article waits for review, one sentence says so instead of a
  // chip on each card.
  const inReview = ARTICLES.filter(
    (article) => isReadable(article) && article.meta.status === "relecture",
  ).length;
  const allInReview = readable > 0 && inReview === readable;

  return (
    <main id="contenu" tabIndex={-1} className={cx("type")}>
      <PageHero
        theme="air"
        photo="smog"
        title="Comprendre"
        subtitle="Les pollutions, expliquées simplement"
        lead="Chaque article répond à une question d’habitant, avec des schémas à manipuler et un quiz à la fin pour vérifier ce qu’on a retenu."
      />

      <section id="parcours" className={cx("pg pg--tint anchor")} data-t="air">
        <div className={cx("wrap")}>
          <div className={cx("pg__h")}>
            <h2 className={cx("lab lab--serif")} {...labelProps(-1.6)}>
              Par où commencer
            </h2>
            <p>Trois parcours de trois articles, à lire dans l’ordre.</p>
          </div>
          <div className={cx("paths3")}>
            {PATHS.map((path, index) => (
              <div
                key={path.title}
                className={cx("path")}
                data-t={getDoor(path.door).theme}
              >
                <h3
                  className={cx("lab lab--serif")}
                  {...labelProps(PATH_TILTS[index])}
                >
                  {path.title}
                </h3>
                <p>{fr(path.description)}</p>
                <ol>
                  {path.steps.map((slug) => {
                    const article = getArticle(slug);
                    if (!article) return null;
                    return (
                      <li key={slug}>
                        {isReadable(article) ? (
                          <Link href={articleHref(slug)}>
                            {fr(article.meta.title)}
                          </Link>
                        ) : (
                          fr(article.meta.title)
                        )}
                      </li>
                    );
                  })}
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
              {...labelProps(1.2)}
            >
              Par thème
            </h2>
            <p>
              {intro}
              {allInReview &&
                " Ils attendent encore la relecture scientifique de l’Institut."}
            </p>
          </div>
          {DOORS.map((door) => {
            const Icon = DOOR_ICONS[door.id];
            const articles = articlesOfDoor(door.id);
            return (
              <div
                key={door.id}
                id={door.id}
                className={cx("pdoor anchor")}
                data-t={door.theme}
              >
                <div className={cx("pdoor__n")}>
                  <span className={cx("pdoor__i")}>
                    <Icon size={26} aria-hidden="true" />
                  </span>
                  <h3>
                    <b>{door.title}</b>
                    <small>{doorCount(articles)}</small>
                  </h3>
                </div>
                <ul>
                  {articles.map(({ meta, ...article }) => (
                    <li key={meta.slug}>
                      {isReadable({ meta, ...article }) ? (
                        <Link
                          href={articleHref(meta.slug)}
                          className={cx("qcard")}
                        >
                          <span>{fr(meta.title)}</span>
                          <span className={cx("qcard__chips")}>
                            <span className={cx("chip")}>
                              {meta.minutes} min · quiz
                            </span>
                            {meta.status === "relecture" && !allInReview && (
                              <span className={cx("chip off")}>
                                En relecture
                              </span>
                            )}
                          </span>
                        </Link>
                      ) : (
                        <div className={cx("qcard")}>
                          <span>{fr(meta.title)}</span>
                          <span className={cx("chip")}>À venir</span>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          <div className={cx("duo")}>
            <Link href={ROUTES.glossaire} className={cx("duo__card")}>
              <b>Glossaire</b>
              <span>
                Les mots techniques des articles, expliqués en quelques phrases.
              </span>
              <em>
                Ouvrir le glossaire
                <ArrowRight
                  className={cx("ico")}
                  size={16}
                  aria-hidden="true"
                />
              </em>
            </Link>
            <Link href={PAGES.livreBlanc} className={cx("duo__card")}>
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
