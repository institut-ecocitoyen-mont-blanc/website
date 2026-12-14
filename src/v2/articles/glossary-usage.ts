import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { GLOSSARY, type GlossaryId } from "./glossary";
import { ARTICLES, isReadable } from "./registry";
import type { Article } from "./types";

// Reads the sources at build time: an article folder is named after its slug,
// and a `<Term id="…">` in it is a use of that entry. Server only.
const ARTICLES_DIR = path.join(process.cwd(), "src/v2/articles");
const TERM = /<Term\s+id="([^"]+)"/g;

function termsIn(slug: string): Set<string> {
  const dir = path.join(ARTICLES_DIR, slug);
  const ids = new Set<string>();
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".tsx")) continue;
    const source = readFileSync(path.join(dir, file), "utf8");
    for (const [, id] of source.matchAll(TERM)) ids.add(id);
  }
  return ids;
}

/** The readable articles that use each glossary entry, in Comprendre order. */
export function glossaryUsage(): Record<GlossaryId, Article[]> {
  const readable = ARTICLES.filter(isReadable);
  const terms = new Map(
    readable.map((article) => [article.meta.slug, termsIn(article.meta.slug)]),
  );
  const usage = {} as Record<GlossaryId, Article[]>;
  for (const id of Object.keys(GLOSSARY) as GlossaryId[]) {
    const explained = new Set(GLOSSARY[id].articles ?? []);
    usage[id] = readable.filter(
      ({ meta }) => terms.get(meta.slug)?.has(id) || explained.has(meta.slug),
    );
  }
  return usage;
}
