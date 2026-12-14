import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, History, MapPin } from "lucide-react";
import { DocHero, Prose } from "@/v2/components/ui";
import { cx } from "@/v2/cx";
import { getPost, getPostSlugs } from "@/v2/lib/cms";
import { ROUTES } from "@/v2/nav";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return { title: "Page introuvable" };
  return {
    title: post.title,
    description: post.description ?? undefined,
  };
}

export default async function V2Post({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  const when = post.time ? `${post.date} à ${post.time}` : post.date;

  return (
    <main id="contenu" tabIndex={-1} className={cx("type")}>
      <DocHero
        theme={post.theme}
        kicker={post.kicker}
        title={post.title}
        back={
          post.event
            ? { label: "Tout l’agenda", href: ROUTES.agenda }
            : { label: "Toutes les actualités", href: ROUTES.actualites }
        }
      >
        <span>
          <Calendar className={cx("ico")} size={18} aria-hidden="true" />
          <time dateTime={post.iso}>{when}</time>
        </span>
        {post.place && (
          <span>
            <MapPin className={cx("ico")} size={18} aria-hidden="true" />
            {post.place}
          </span>
        )}
        {/* The text below was written before the event and speaks of it in the future. */}
        {post.past && (
          <span className={cx("phero__past")}>
            <History className={cx("ico")} size={18} aria-hidden="true" />
            Événement passé
          </span>
        )}
      </DocHero>

      <section className={cx("pg")} data-t={post.theme}>
        <div className={cx("wrap doc")}>
          {(post.event || post.project) && (
            <aside className={cx("doc__side")}>
              {post.event && (
                <div className={cx("info")}>
                  <h2>Infos pratiques</h2>
                  <dl>
                    <dt>Quand</dt>
                    <dd>{when}</dd>
                    {post.place && (
                      <>
                        <dt>Où</dt>
                        <dd>
                          {post.place}
                          {post.address && (
                            <>
                              <br />
                              {post.address}
                            </>
                          )}
                        </dd>
                      </>
                    )}
                    {post.series && (
                      <>
                        <dt>Cycle</dt>
                        <dd>{post.series}</dd>
                      </>
                    )}
                  </dl>
                </div>
              )}
              {post.project && (
                <Link
                  href={post.project.href}
                  className={cx("info info--link")}
                >
                  <h2>Le projet</h2>
                  <span>{post.project.title}</span>
                  <ArrowRight
                    className={cx("ico")}
                    size={18}
                    aria-hidden="true"
                  />
                </Link>
              )}
            </aside>
          )}
          <div className={cx("doc__body")}>
            <Prose html={post.html} />
          </div>
          {post.image && (
            <Image
              src={post.image}
              alt={post.event ? `Affiche : ${post.title}` : ""}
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
  return getPostSlugs().map((slug) => ({ slug }));
}
