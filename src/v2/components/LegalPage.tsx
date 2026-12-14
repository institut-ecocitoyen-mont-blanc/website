import { notFound } from "next/navigation";
import { cx } from "@/v2/cx";
import { getLegal } from "@/v2/lib/cms";
import { ROUTES } from "@/v2/nav";
import { DocHero, Prose } from "./ui";

/** A legal page written in the CMS. */
export async function LegalPage({
  slug,
  title,
}: {
  slug: "mentions-legales" | "politique-de-confidentialite";
  title: string;
}) {
  const page = await getLegal(slug);
  if (!page) notFound();

  return (
    <main id="contenu" tabIndex={-1} className={cx("type")}>
      <DocHero
        theme="air"
        kicker="Informations"
        title={title}
        back={{ label: "L’Institut", href: ROUTES.institut }}
      >
        <p>
          <span>
            Mise à jour le <time dateTime={page.iso}>{page.updated}</time>
          </span>
        </p>
      </DocHero>
      <section className={cx("pg")} data-t="air">
        <div className={cx("wrap")}>
          <Prose html={page.html} />
        </div>
      </section>
    </main>
  );
}
