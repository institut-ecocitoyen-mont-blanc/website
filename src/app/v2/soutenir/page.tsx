import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CrossLink, PageHero, tilt } from "@/v2/components/ui";
import { cx } from "@/v2/cx";
import { EXTERNAL, ROUTES, SITE, SOCIALS } from "@/v2/nav";

export const metadata: Metadata = {
  title: "Soutenir l’Institut",
  description:
    "Adhérer, faire un don, devenir bénévole ou rejoindre un collège : comment soutenir l’Institut écocitoyen du Pays du Mont-Blanc.",
};

const ACTIONS = [
  {
    id: "adherer",
    title: "Adhérer",
    text: "Devenir membre de l’association.",
    how: "Sur HelloAsso",
    label: "Adhérer",
    href: EXTERNAL.adherer,
  },
  {
    id: "don",
    title: "Faire un don",
    text: "Soutenir une recherche indépendante.",
    how: "Sur HelloAsso",
    label: "Faire un don",
    href: EXTERNAL.don,
  },
  {
    id: "benevole",
    title: "Devenir bénévole",
    text: "Donner du temps, selon vos envies.",
    how: "Par e-mail",
    label: "Écrire à l’Institut",
    href: EXTERNAL.benevole,
  },
];

const ACTION_TILTS = [-2.4, 1.6, -1.4];

// The seven colleges of the Institut's governance, described on the “À propos” page.
const COLLEGES = [
  "Habitants",
  "Scientifiques",
  "Jeunes",
  "Praticiens de santé",
  "Experts",
  "Entreprises",
  "Associations",
];

export default function V2Soutenir() {
  return (
    <main className={cx("type")}>
      <PageHero
        theme="soutenir"
        title="Soutenir l’Institut"
        subtitle="Une association, des membres"
        lead="L’Institut est une association. Adhérer, donner ou aider lui donne les moyens de chercher."
      />

      <section className={cx("pg pg--tint")} data-t="soutenir">
        <div className={cx("wrap")}>
          <div className={cx("acts")}>
            {ACTIONS.map((action, index) => (
              <div key={action.id} id={action.id} className={cx("act anchor")}>
                <h2
                  className={cx("lab lab--serif")}
                  style={tilt(ACTION_TILTS[index])}
                >
                  {action.title}
                </h2>
                <p>{action.text}</p>
                <small>{action.how}</small>
                <a href={action.href} className={cx("btn")}>
                  {action.label}
                  <ArrowRight
                    className={cx("ico")}
                    size={18}
                    aria-hidden="true"
                  />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={cx("pg")}>
        <div className={cx("wrap")}>
          <div className={cx("two")}>
            <div id="colleges" className={cx("anchor")}>
              <h2>Rejoindre un collège</h2>
              <p>
                L’Institut repose sur une gouvernance horizontale, composée de
                sept collèges.
              </p>
              <p className={cx("tags")}>
                {COLLEGES.map((college) => (
                  <span key={college}>{college}</span>
                ))}
              </p>
              <Link href={SITE.institut} className={cx("more")}>
                Le rôle de chaque collège
                <ArrowRight
                  className={cx("ico")}
                  size={16}
                  aria-hidden="true"
                />
              </Link>
            </div>
            <div id="relayer" className={cx("anchor")}>
              <h2>Relayer nos informations</h2>
              <p>
                Partager nos publications aide à faire connaître les rendez-vous
                et les résultats.
              </p>
              <p className={cx("tags")}>
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.label}
                  </a>
                ))}
              </p>
              <a href={EXTERNAL.lettre} className={cx("more")}>
                Recevoir la lettre d’information
                <ArrowRight
                  className={cx("ico")}
                  size={16}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
          <CrossLink
            text="Vous connaissez un lieu, vous avez un document ou une question ?"
            label="Sciences participatives"
            href={ROUTES.participer}
          />
        </div>
      </section>
    </main>
  );
}
