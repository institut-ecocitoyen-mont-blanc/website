import type { Metadata } from "next";
import Link from "next/link";
import { CrossLink, labelProps, PageHero } from "@/v2/components/ui";
import { cx } from "@/v2/cx";
import { fr } from "@/v2/lib/typo";
import { GLOSSARY, type GlossaryId } from "@/v2/articles/glossary";
import { glossaryUsage } from "@/v2/articles/glossary-usage";
import { articleHref, getDoor, type Article } from "@/v2/articles/types";
import { ROUTES } from "@/v2/nav";

export const metadata: Metadata = {
  title: "Glossaire",
  description:
    "Les mots techniques des articles de Comprendre, expliqués en quelques phrases : unités de mesure, sigles, santé et réglementation.",
};

const collator = new Intl.Collator("fr", {
  sensitivity: "base",
  numeric: true,
});

/** The letter an entry files under: « Décès » under D. */
const letterOf = (term: string) =>
  term.normalize("NFD").replace(/\p{M}/gu, "").charAt(0).toUpperCase();

const letterId = (letter: string) => `lettre-${letter.toLowerCase()}`;

const LETTER_TILTS = [-2.2, 1.6, -1.2, 2, -1.6, 1.2];

interface Entry {
  id: GlossaryId;
  term: string;
  def: string;
  articles: Article[];
}

export default function V2Glossaire() {
  const usage = glossaryUsage();
  const entries: Entry[] = (Object.keys(GLOSSARY) as GlossaryId[])
    .map((id) => ({
      id,
      term: GLOSSARY[id].term,
      def: GLOSSARY[id].def,
      articles: usage[id],
    }))
    .sort((a, b) => collator.compare(a.term, b.term));

  const groups: [string, Entry[]][] = [];
  for (const entry of entries) {
    const letter = letterOf(entry.term);
    const last = groups.at(-1);
    if (last?.[0] === letter) last[1].push(entry);
    else groups.push([letter, [entry]]);
  }

  return (
    <main id="contenu" tabIndex={-1} className={cx("type")}>
      <PageHero
        theme="air"
        title="Glossaire"
        subtitle="Les mots des pollutions"
        lead="Les mots techniques des articles, expliqués en quelques phrases. Chaque mot renvoie aux articles qui l’emploient."
      />

      <section className={cx("pg")} data-t="air">
        <div className={cx("wrap")}>
          <nav aria-label="Lettres du glossaire" className={cx("az")}>
            <ul>
              {groups.map(([letter]) => (
                <li key={letter}>
                  <a href={`#${letterId(letter)}`}>{letter}</a>
                </li>
              ))}
            </ul>
          </nav>

          {groups.map(([letter, items], index) => (
            <section
              key={letter}
              id={letterId(letter)}
              aria-labelledby={`${letterId(letter)}-h`}
              className={cx("gl anchor")}
            >
              <h2
                id={`${letterId(letter)}-h`}
                className={cx("lab lab--serif")}
                {...labelProps(LETTER_TILTS[index % LETTER_TILTS.length])}
              >
                {letter}
              </h2>
              <dl>
                {items.map((entry) => (
                  <div
                    key={entry.id}
                    id={entry.id}
                    className={cx("gl__e anchor")}
                  >
                    <dt>{fr(entry.term)}</dt>
                    <dd>{fr(entry.def)}</dd>
                    {entry.articles.length > 0 && (
                      <dd className={cx("gl__in")}>
                        <span>
                          {entry.articles.length > 1
                            ? "Dans les articles"
                            : "Dans l’article"}
                        </span>
                        <ul>
                          {entry.articles.map(({ meta }) => (
                            <li
                              key={meta.slug}
                              data-t={getDoor(meta.door).theme}
                            >
                              <Link href={articleHref(meta.slug)}>
                                {fr(meta.title)}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </dd>
                    )}
                  </div>
                ))}
              </dl>
            </section>
          ))}

          <CrossLink
            text="Pour lire ces mots dans leur contexte, suivez l’un des trois parcours de Comprendre."
            label="Voir les parcours"
            href={`${ROUTES.comprendre}#parcours`}
          />
        </div>
      </section>
    </main>
  );
}
