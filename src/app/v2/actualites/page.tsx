import type { Metadata } from "next";
import { Rows } from "@/v2/components/Rows";
import { CrossLink, PageHero, labelProps } from "@/v2/components/ui";
import { cx } from "@/v2/cx";
import { getNews, type NewsEntry } from "@/v2/lib/content";
import { ROUTES } from "@/v2/nav";

export const metadata: Metadata = {
  title: "Actualités",
  description:
    "Les nouvelles de l’Institut écocitoyen du Pays du Mont-Blanc, ses publications et ce que la presse en dit.",
};

const toRow = (item: NewsEntry) => ({ ...item, key: item.slug });

export default function V2Actualites() {
  const news = getNews();
  const posts = news.filter((item) => item.kind === "actualite");
  const press = news.filter((item) => item.kind === "presse");

  return (
    <main id="contenu" tabIndex={-1} className={cx("type")}>
      <PageHero
        theme="air"
        title="Actualités"
        subtitle="La vie de l’Institut"
        lead="Les nouvelles de l’association, ses rapports et ce que la presse en dit."
      />

      <section className={cx("pg")}>
        <div className={cx("wrap")}>
          <div className={cx("pg__h")}>
            <h2
              className={cx("lab lab--serif")}
              data-t="air"
              {...labelProps(-1.6)}
            >
              Nouvelles
            </h2>
          </div>
          <div className={cx("news news--flush")}>
            <Rows items={posts.map(toRow)} />
          </div>

          {press.length > 0 && (
            <div className={cx("old")}>
              <h2 className={cx("old__h")}>Dans la presse</h2>
              <div className={cx("news news--flush")}>
                <Rows items={press.map(toRow)} />
              </div>
            </div>
          )}

          <CrossLink
            text="Les conférences, les formations et la permanence sont dans l’agenda."
            label="Voir l’agenda"
            href={ROUTES.agenda}
          />
        </div>
      </section>
    </main>
  );
}
