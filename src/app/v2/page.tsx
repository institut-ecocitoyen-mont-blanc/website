import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { getArticle, isReadable, PATHS } from "@/v2/articles/registry";
import { articleHref } from "@/v2/articles/types";
import { PmChart } from "@/v2/components/PmChart";
import { eventPoster, Poster } from "@/v2/components/Poster";
import { Rows } from "@/v2/components/Rows";
import { Backdrop, PHOTOS, labelProps } from "@/v2/components/ui";
import { cx } from "@/v2/cx";
import {
  getAgenda,
  getHomeLead,
  getMappedSiteCount,
  getNews,
  getPassyPm25,
} from "@/v2/lib/content";
import { getContributions } from "@/v2/lib/contributions";
import { PERMANENCE_POSTER } from "@/v2/lib/recurring";
import { ATLAS_PRESETS, atlasHref, ROUTES, TABS } from "@/v2/nav";

const DOOR_TILTS = [-2.4, 1.6, -1.4, 2.2];
const POSTER_TILTS = [-1.2, 0.8, -0.6];

/** The article behind « La question du moment ». */
const MOMENT = "particules-fines";

/** Where a reading path starts: its first readable article, else the list of paths. */
function pathStart(steps: string[]) {
  const first = steps
    .map((slug) => getArticle(slug))
    .find((article) => article && isReadable(article));
  return first
    ? articleHref(first.meta.slug)
    : `${ROUTES.comprendre}#parcours`;
}

export default async function V2Home() {
  const [mappedSites, pm25] = await Promise.all([
    getMappedSiteCount(),
    getPassyPm25(),
  ]);
  const { upcoming, past } = getAgenda();
  // What comes next leads; recent events fill the row when the agenda is short.
  const events = [...upcoming, ...past].slice(0, 3);
  const lead = getHomeLead();
  const news = getNews(3);
  const contributions = getContributions(mappedSites).slice(0, 3);
  const airOnMap = atlasHref(ATLAS_PRESETS.air);
  const moment = getArticle(MOMENT);
  const momentReadable = moment !== undefined && isReadable(moment);

  return (
    <main id="contenu" tabIndex={-1} className={cx("type")}>
      <section className={cx("hero")} data-t="air">
        <Backdrop src={PHOTOS.air} tone="hero" sizes="100vw" preload />
        <div className={cx("hero__in")}>
          <div>
            <h1 className={cx("stack hero__title")}>
              <span className={cx("lab lab--serif up")} {...labelProps(-3)}>
                Avec les citoyens
              </span>
              <span
                className={cx("lab lab--serif lab--pale")}
                {...labelProps(1.4)}
              >
                pour leur santé
              </span>
              <span className={cx("lab lab--caps")} {...labelProps(-2)}>
                Science indépendante
                <br />
                au Pays du Mont-Blanc
              </span>
            </h1>
            {lead && <p className={cx("hero__lead")}>{lead}</p>}
            <p className={cx("hero__cta")}>
              <Link href={ROUTES.atlas} className={cx("btn btn--white")}>
                <MapPin className={cx("ico")} size={18} aria-hidden="true" />
                Explorer la carte
              </Link>
              <Link href={ROUTES.comprendre} className={cx("btn btn--ghost")}>
                Comprendre les pollutions
                <ArrowRight
                  className={cx("ico")}
                  size={18}
                  aria-hidden="true"
                />
              </Link>
            </p>
          </div>
          {/* A past event never leads: without a dated one, the weekly permanence does. */}
          <aside className={cx("hero__aside")} aria-label="Rendez-vous">
            <p className={cx("hero__next")}>
              <Calendar className={cx("ico")} size={16} aria-hidden="true" />
              {upcoming[0] ? "Prochain rendez-vous" : "Chaque semaine"}
            </p>
            <Poster
              poster={
                upcoming[0] ? eventPoster(upcoming[0]) : PERMANENCE_POSTER
              }
            />
          </aside>
        </div>
      </section>

      <section className={cx("doors")} aria-label="Les quatre rubriques">
        <div className={cx("wrap doors__grid")}>
          {TABS.map((tab, index) => (
            <Link
              key={tab.id}
              href={tab.href}
              className={cx("door")}
              data-t={tab.theme}
            >
              <span
                className={cx("lab lab--serif door__lab")}
                {...labelProps(DOOR_TILTS[index])}
              >
                {tab.label}
              </span>
              <span className={cx("door__q")}>{tab.question}</span>
              <span className={cx("door__go")}>
                {tab.cta}
                <ArrowRight
                  className={cx("ico")}
                  size={16}
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className={cx("band moment")} data-t="air">
        <div className={cx("wrap moment__grid")}>
          <div>
            <p className={cx("eyebrow")}>
              <span className={cx("lab lab--caps")} {...labelProps(-2)}>
                La question du moment
              </span>
            </p>
            <hr className={cx("dots")} />
            <h2 className={cx("qlab")}>
              Les particules fines, c’est quoi au juste&nbsp;?
            </h2>
            <p className={cx("moment__lead")}>
              On ne les voit pas, on les respire tout l’hiver, et le relief de
              la vallée les retient. D’où elles viennent, ce qu’elles font dans
              le corps, et ce que disent les mesures de Passy
              {pm25 ? ` depuis ${pm25[0].year}` : ""}.
            </p>
            <p className={cx("moment__go")}>
              {momentReadable && (
                <Link href={articleHref(MOMENT)} className={cx("btn")}>
                  Lire l’article
                  <ArrowRight
                    className={cx("ico")}
                    size={18}
                    aria-hidden="true"
                  />
                </Link>
              )}
              <Link
                href={airOnMap}
                className={cx("btn", momentReadable && "btn--line")}
              >
                <MapPin className={cx("ico")} size={18} aria-hidden="true" />
                Voir les mesures sur la carte
              </Link>
              {!momentReadable && (
                <small>L’article est en cours d’écriture.</small>
              )}
            </p>
            <hr className={cx("dots")} />
            {/* Each path opens on its first article, whose ending leads to the next one. */}
            <p className={cx("paths")}>
              <b>Par où commencer&nbsp;?</b>
              {PATHS.map((path) => (
                <Link
                  key={path.title}
                  href={pathStart(path.steps)}
                  className={cx("chip")}
                >
                  {path.title}
                </Link>
              ))}
            </p>
          </div>
          {pm25 && (
            <figure className={cx("chart")}>
              <h3>
                PM2,5 à Passy · moyenne annuelle en{" "}
                <span className={cx("u")}>µg/m³</span>
              </h3>
              <p className={cx("chart__big")}>
                De {pm25[0].value} en {pm25[0].year} à{" "}
                {pm25[pm25.length - 1].value} en {pm25[pm25.length - 1].year}
              </p>
              <PmChart series={pm25} />
              <figcaption>
                En pointillés&nbsp;: la limite européenne qui s’appliquera en
                2030 et le repère de l’OMS. Source&nbsp;: Geod’air, station de
                Passy. À explorer dans <Link href={airOnMap}>l’atlas</Link>.
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      <section className={cx("band join")} data-t="lichen">
        <Backdrop src={PHOTOS.lichen} tone="join" sizes="100vw" />
        <div className={cx("wrap")}>
          <h2 className={cx("stack")}>
            <span className={cx("lab lab--serif")} {...labelProps(-2)}>
              Sciences participatives
            </span>
            <span
              className={cx("lab lab--caps lab--pale")}
              {...labelProps(1.4)}
            >
              Ce que vous savez compte
            </span>
          </h2>
          <p className={cx("join__lead")}>
            Un lieu, une observation, un document, une question&nbsp;: la
            recherche de l’Institut se construit avec les habitants.
          </p>
          <ul className={cx("join__list")}>
            {contributions.map((contribution) => (
              <li key={contribution.id}>
                <span className={cx("chip", !contribution.open && "off")}>
                  {contribution.state}
                </span>
                <h3>{contribution.title}</h3>
                <p>{contribution.ask}</p>
                <p className={cx("meta")}>{contribution.meta}</p>
                {contribution.action && (
                  <Link href={contribution.action.href}>
                    {contribution.action.label}
                    <ArrowRight
                      className={cx("ico")}
                      size={16}
                      aria-hidden="true"
                    />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={cx("band")}>
        <div className={cx("wrap")}>
          <div className={cx("sec-h")}>
            <h2
              className={cx("lab lab--serif")}
              data-t="air"
              {...labelProps(-1.6)}
            >
              Rendez-vous
            </h2>
            <Link href={ROUTES.agenda}>
              Tout l’agenda
              <ArrowRight className={cx("ico")} size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className={cx("posters")}>
            {events.map((event, index) => (
              <Poster
                key={event.slug}
                poster={eventPoster(event)}
                rotation={POSTER_TILTS[index]}
              />
            ))}
          </div>
          <div className={cx("news")}>
            <div className={cx("sec-h")}>
              <h2
                className={cx("lab lab--serif lab--pale")}
                data-t="air"
                {...labelProps(1.2)}
              >
                Actualités
              </h2>
              <Link href={ROUTES.actualites}>
                Toutes les actualités
                <ArrowRight
                  className={cx("ico")}
                  size={16}
                  aria-hidden="true"
                />
              </Link>
            </div>
            <Rows items={news.map((item) => ({ ...item, key: item.slug }))} />
          </div>
        </div>
      </section>

      <section className={cx("band give")} data-t="air">
        <Backdrop src={PHOTOS.valley} tone="give" sizes="100vw" />
        <div className={cx("wrap")}>
          <h2 className={cx("stack")}>
            <span className={cx("lab lab--caps")} {...labelProps(-2)}>
              Une association, des membres
            </span>
            <span
              className={cx("lab lab--serif lab--pale")}
              {...labelProps(1.2)}
            >
              Soutenir l’Institut
            </span>
          </h2>
          <p className={cx("give__lead")}>
            L’Institut est une association. Adhérer, donner ou aider lui donne
            les moyens de chercher.
          </p>
          <p className={cx("give__btns")}>
            <Link href={`${ROUTES.soutenir}#adherer`}>Adhérer</Link>
            <Link href={`${ROUTES.soutenir}#don`}>Faire un don</Link>
            <Link href={`${ROUTES.soutenir}#benevole`}>Devenir bénévole</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
