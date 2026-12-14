import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Map } from "lucide-react";
import { CrossLink, PageHero, labelProps } from "@/v2/components/ui";
import { cx } from "@/v2/cx";
import { getMappedSiteCount } from "@/v2/lib/content";
import { getContributions } from "@/v2/lib/contributions";
import { ATLAS_PRESETS, atlasHref, ROUTES } from "@/v2/nav";

export const metadata: Metadata = {
  title: "Sciences participatives",
  description:
    "Proposer un lieu, transmettre un document, poser une question : comment contribuer aux recherches de l’Institut écocitoyen du Pays du Mont-Blanc.",
};

// Priorities set with residents at the Passy workshop of 18 April 2026.
const PRIORITIES = [
  "La santé",
  "La qualité de l’air, dont les particules ultrafines",
  "Les sols et l’alimentation",
  "L’eau, dont le lac de Passy",
];

export default async function V2SciencesParticipatives() {
  const mappedSites = await getMappedSiteCount();
  const contributions = getContributions(mappedSites);

  return (
    <main id="contenu" tabIndex={-1} className={cx("type")}>
      <PageHero
        theme="lichen"
        photo="workshop"
        title="Sciences participatives"
        subtitle="Ce que vous savez compte"
        lead="Un lieu, une observation, un document, une question : la recherche de l’Institut se construit avec les habitants."
      />

      <section className={cx("pg pg--tint")} data-t="lichen">
        <div className={cx("wrap")}>
          <div className={cx("pg__h")}>
            <h2 className={cx("lab lab--serif")} {...labelProps(-1.6)}>
              En ce moment
            </h2>
            <p>Les contributions ouvertes d’abord.</p>
          </div>
          {contributions.map((contribution) => (
            <div
              key={contribution.id}
              id={contribution.id}
              className={cx("crow anchor")}
            >
              <div>
                <span className={cx("chip", !contribution.open && "off")}>
                  {contribution.state}
                </span>
                <h3>{contribution.title}</h3>
              </div>
              <div>
                <p>{contribution.ask}</p>
                <small>{contribution.meta}</small>
              </div>
              <p className={cx("crow__a")}>
                {contribution.secondary && (
                  <Link
                    href={contribution.secondary.href}
                    className={cx("btn btn--line")}
                  >
                    {contribution.secondary.label}
                  </Link>
                )}
                {contribution.action && (
                  <Link
                    href={contribution.action.href}
                    className={cx("btn", !contribution.open && "btn--line")}
                  >
                    {contribution.action.label}
                    <ArrowRight
                      className={cx("ico")}
                      size={18}
                      aria-hidden="true"
                    />
                  </Link>
                )}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="resultats" className={cx("pg anchor")} data-t="lichen">
        <div className={cx("wrap")}>
          <div className={cx("pg__h")}>
            <h2 className={cx("lab lab--serif lab--pale")} {...labelProps(1.2)}>
              Ce que deviennent vos contributions
            </h2>
          </div>
          <div className={cx("res")}>
            <div className={cx("res__card")}>
              <h3>La carte de l’inventaire</h3>
              <p>
                {mappedSites
                  ? `Les ${mappedSites} lieux localisés`
                  : "Les lieux localisés"}{" "}
                sont consultables dans l’atlas, avec ce que l’on sait de chacun.
              </p>
              <Link href={atlasHref(ATLAS_PRESETS.sources)}>
                <Map className={cx("ico")} size={17} aria-hidden="true" />
                Voir la carte
              </Link>
            </div>
            <div className={cx("res__card")}>
              <h3>Quatre priorités de recherche</h3>
              <p>Définies avec les habitants le 18 avril 2026.</p>
              <ol>
                {PRIORITIES.map((priority) => (
                  <li key={priority}>{priority}</li>
                ))}
              </ol>
            </div>
          </div>
          <CrossLink
            text="Vous préférez adhérer, donner ou aider ?"
            label="Soutenir l’Institut"
            href={ROUTES.soutenir}
          />
        </div>
      </section>
    </main>
  );
}
