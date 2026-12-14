import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { labelProps } from "@/v2/components/ui";
import { cx } from "@/v2/cx";
import { fr } from "@/v2/lib/typo";
import { ROUTES } from "@/v2/nav";
import { nextInPath } from "../registry";
import { articleHref, getDoor, type ArticleMeta } from "../types";
import { ax } from "./ax";
import { Progress } from "./Progress";

const DAY = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** The page around an article: opening, review notice, reading column, what to read next. */
export function ArticleLayout({
  meta,
  children,
}: {
  meta: ArticleMeta;
  children: ReactNode;
}) {
  const door = getDoor(meta.door);
  const next = nextInPath(meta.slug);

  return (
    <main id="contenu" tabIndex={-1} className={cx("type")} data-t={door.theme}>
      <Progress />
      <header className={ax("hero")}>
        <div className={ax("hero__in")}>
          <p className={ax("crumbs")}>
            <Link href={ROUTES.comprendre}>Comprendre</Link>
            <i aria-hidden="true">/</i>
            <Link
              href={`${ROUTES.comprendre}#${door.id}`}
              className={`${cx("lab lab--serif lab--pale")} ${ax("door")}`}
              {...labelProps(-2)}
            >
              {door.title}
            </Link>
          </p>
          <h1 className={ax("title")}>{fr(meta.title)}</h1>
          <p className={ax("dek")}>{fr(meta.standfirst)}</p>
          <ul className={ax("meta")}>
            <li>{meta.minutes} min de lecture</li>
            <li>Un quiz à la fin</li>
            <li>Chiffres vérifiés le {DAY.format(new Date(meta.checked))}</li>
          </ul>
        </div>
      </header>
      {meta.status === "relecture" && (
        <aside className={ax("draft")}>
          <p>
            <b>Brouillon en relecture</b>
            Cet article attend la relecture scientifique de l’Institut. Ses
            chiffres sont sourcés, ses conseils pratiques restent à valider.
          </p>
        </aside>
      )}
      <article className={ax("body")}>
        {children}
        <nav className={ax("after")} aria-label="À lire ensuite">
          {next && (
            <Link
              href={articleHref(next.meta.slug)}
              className={ax("after__card")}
              data-t={getDoor(next.meta.door).theme}
            >
              <span>
                <small>À lire ensuite</small>
                <b>{fr(next.meta.title)}</b>
              </span>
              <ArrowRight className={cx("ico")} size={22} aria-hidden="true" />
            </Link>
          )}
          <p className={ax("after__back")}>
            <Link href={ROUTES.comprendre}>
              Tous les articles de Comprendre
            </Link>
          </p>
        </nav>
      </article>
    </main>
  );
}
