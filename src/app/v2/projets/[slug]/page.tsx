import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Rows } from "@/v2/components/Rows";
import { DocHero, Prose } from "@/v2/components/ui";
import { cx } from "@/v2/cx";
import { getProject, getProjectSlugs } from "@/v2/lib/cms";
import { ROUTES } from "@/v2/nav";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject((await params).slug);
  if (!project) return { title: "Page introuvable" };
  return {
    title: project.title,
    description: project.description ?? undefined,
  };
}

export default async function V2Project({ params }: Props) {
  const project = await getProject((await params).slug);
  if (!project) notFound();

  return (
    <main id="contenu" tabIndex={-1} className={cx("type")}>
      <DocHero
        theme={project.theme}
        kicker={`Projet · ${project.state}`}
        title={project.title}
        back={{ label: "Tous les projets", href: ROUTES.projets }}
      >
        {project.topics.map((topic) => (
          <span key={topic} className={cx("chip")}>
            {topic}
          </span>
        ))}
      </DocHero>

      <section className={cx("pg")} data-t={project.theme}>
        <div className={cx("wrap doc")}>
          {project.join && (
            <aside className={cx("doc__side")}>
              <div className={cx("info")}>
                <h2>Contribuer</h2>
                <p>Ce projet a besoin de la participation des habitants.</p>
                <a
                  href={project.join}
                  className={cx("btn")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Participer
                  <ArrowUpRight
                    className={cx("ico")}
                    size={18}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </aside>
          )}
          <div className={cx("doc__body")}>
            <Prose html={project.html} />
            {project.posts.length > 0 && (
              <div className={cx("old")}>
                <h2 className={cx("old__h")}>Les nouvelles du projet</h2>
                <div className={cx("news news--flush")}>
                  <Rows items={project.posts} />
                </div>
              </div>
            )}
          </div>
          {project.image && (
            <Image
              src={project.image}
              alt=""
              width={800}
              height={600}
              sizes="(max-width: 820px) 100vw, 340px"
              className={cx("doc__img")}
            />
          )}
        </div>
      </section>
    </main>
  );
}

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}
