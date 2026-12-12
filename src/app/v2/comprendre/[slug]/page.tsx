import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/v2/articles/kit/ArticleLayout";
import { ARTICLES, getArticle, isReadable } from "@/v2/articles/registry";

// Only written articles get a page. The others stay announced on Comprendre.
export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.filter(isReadable).map((article) => ({
    slug: article.meta.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return {
    title: article.meta.title,
    description: article.meta.standfirst,
  };
}

export default async function V2Article({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const article = getArticle((await params).slug);
  if (!article || !isReadable(article) || !article.Body) notFound();

  return (
    <ArticleLayout meta={article.meta}>
      <article.Body />
    </ArticleLayout>
  );
}
