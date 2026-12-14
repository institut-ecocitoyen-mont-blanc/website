import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CrossLink, PageHero } from "@/v2/components/ui";
import { cx } from "@/v2/cx";
import { getProjects } from "@/v2/lib/cms";
import { fr } from "@/v2/lib/typo";
import { ROUTES } from "@/v2/nav";

export const metadata: Metadata = {
  title: "Projets",
  description:
    "Les projets de recherche et de sciences participatives de l’Institut écocitoyen sur les pollutions au Pays du Mont-Blanc.",
};

export default function V2Projets() {
  const projects = getProjects();

  return (
    <main id="contenu" tabIndex={-1} className={cx("type")}>
      <PageHero
        theme="lichen"
        title="Projets"
        subtitle="Les recherches de l’Institut"
        lead="Les études que l’Institut mène avec des chercheurs et des habitants du Pays du Mont-Blanc."
      />

      <section className={cx("pg")}>
        <div className={cx("wrap")}>
          <ul className={cx("projs")}>
            {projects.map((project) => (
              <li key={project.slug}>
                <Link
                  href={project.href}
                  className={cx("proj")}
                  data-t={project.theme}
                >
                  <span className={cx("proj__img")}>
                    {project.image && (
                      <Image
                        src={project.image}
                        alt=""
                        fill
                        sizes="(max-width: 820px) 100vw, 380px"
                      />
                    )}
                  </span>
                  <span className={cx("proj__chips")}>
                    <span className={cx("chip", !project.ongoing && "off")}>
                      {project.state}
                    </span>
                    {project.topics.map((topic) => (
                      <span key={topic} className={cx("chip")}>
                        {topic}
                      </span>
                    ))}
                  </span>
                  <h2>{fr(project.title)}</h2>
                  {project.description && <p>{fr(project.description)}</p>}
                  <span className={cx("more")}>
                    Voir le projet
                    <ArrowRight
                      className={cx("ico")}
                      size={16}
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <CrossLink
            text="Plusieurs projets ont besoin de vous : un lieu, un document, une observation."
            label="Voir comment contribuer"
            href={ROUTES.participer}
          />
        </div>
      </section>
    </main>
  );
}
