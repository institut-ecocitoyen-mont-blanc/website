import {
  getDocumentBySlug,
  getDocumentPaths,
  getDocuments,
  getSingletonBySlug,
} from "outstatic/server";
import { formatFrenchDate } from "@/lib/date";
import { markdownToHtml } from "@/lib/markdown";
import { getNewsItems } from "@/lib/news";
import { postHref, projectHref, ROUTES, type Theme } from "@/v2/nav";
import { fr } from "./typo";
import {
  parisDay as iso,
  themeOf,
  toAgendaEvent,
  type EventDocument,
} from "./content";

// The CMS falls back to the logo when a document has no photo: show nothing instead.
const photo = (image?: string) =>
  image && !/logo/i.test(image) ? image : null;

// Pages of the current site that the redesign replaces, by their address there.
const REPLACED: Record<string, string> = {
  "/a-propos": ROUTES.institut,
  "/actualites": ROUTES.actualites,
  "/projets": ROUTES.projets,
  "/carte": ROUTES.carte,
  "/atlas": ROUTES.atlas,
  "/mentions-legales": ROUTES.mentions,
  "/politique-de-confidentialite": ROUTES.confidentialite,
};

/** The redesign's address for a path of the current site, if it replaces that page. */
function replacement(path: string) {
  const doc = path.match(/^\/(actualites|projets)\/([^/?#]+)(.*)$/);
  if (doc) {
    return (doc[1] === "actualites" ? postHref : projectHref)(doc[2]) + doc[3];
  }
  const page = path.match(/^(\/[^/?#]*)(.*)$/);
  return page && REPLACED[page[1]] ? REPLACED[page[1]] + page[2] : null;
}

// A link of the CMS to a page of the site, written as a full or a root address.
const SITE_LINK =
  /href="(?:https?:\/\/(?:www\.)?institut-ecocitoyen-pmb\.fr)?(\/[^"]*)"/g;

/**
 * Markdown of the CMS as HTML, without a leading title the page already shows,
 * with French spacing in its text (never inside a tag), and with links to a
 * replaced page pointing to its new version.
 */
const body = async (markdown = "") =>
  (await markdownToHtml(markdown.replace(/^\s*#\s[^\n]*\n/, "")))
    .replace(/>([^<]+)</g, (_, text: string) => `>${fr(text)}<`)
    .replace(SITE_LINK, (link, path: string) => {
      const to = replacement(path);
      return to ? `href="${to}"` : link;
    });

type Tags = { value: string }[];

export interface Post {
  slug: string;
  event: boolean;
  /** “Conférence”, “Formation”, “Rendez-vous” for an event, “Actualité” otherwise. */
  kicker: string;
  title: string;
  description: string | null;
  theme: Theme;
  /** “Mardi 1er décembre 2026” for an event, “12 mars 2026” for news. */
  date: string;
  /** YYYY-MM-DD */
  iso: string;
  time: string | null;
  place: string | null;
  address: string | null;
  series: string | null;
  /** An event whose day was before the build's. */
  past: boolean;
  image: string | null;
  html: string;
  project: { title: string; href: string } | null;
}

type PostDocument = EventDocument & {
  image?: string;
  content?: string;
  slugProjet?: string;
  adresse?: string;
};

const POST_FIELDS = [
  "title",
  "description",
  "image",
  "slug",
  "content",
  "publishedAt",
  "categories",
  "slugProjet",
  "lieu",
  "adresse",
];

/** A news item or an event, by slug. Events win, as on the current site. */
export async function getPost(slug: string): Promise<Post | null> {
  const event = getDocumentBySlug(
    "evenements",
    slug,
    POST_FIELDS,
  ) as PostDocument | null;
  const news = event
    ? null
    : (getDocumentBySlug(
        "actualites",
        slug,
        POST_FIELDS,
      ) as PostDocument | null);
  const doc = event ?? news;
  if (!doc) return null;

  // Drafts have no page, so only link to a published project.
  const project = doc.slugProjet
    ? (getDocumentBySlug("projets", doc.slugProjet, ["title", "slug"]) as {
        title: string;
        slug: string;
      } | null)
    : null;

  const common = {
    slug: doc.slug,
    description: doc.description?.trim() || null,
    image: photo(doc.image),
    html: await body(doc.content),
    project: project
      ? { title: project.title.trim(), href: projectHref(project.slug) }
      : null,
    address: doc.adresse?.trim() || null,
  };

  if (event) {
    const agenda = toAgendaEvent(event);
    return {
      ...common,
      event: true,
      kicker: agenda.kind,
      title: agenda.title,
      theme: agenda.theme,
      date: `${agenda.day} ${agenda.iso.slice(0, 4)}`,
      iso: agenda.iso,
      time: agenda.time,
      place: agenda.place,
      series: agenda.series,
      past: agenda.past,
    };
  }

  const published = new Date(doc.publishedAt);
  return {
    ...common,
    event: false,
    kicker: "Actualité",
    title: doc.title.trim(),
    theme: themeOf(doc.title, doc.categories),
    date: formatFrenchDate(published),
    iso: iso(published),
    time: null,
    place: null,
    series: null,
    past: false,
  };
}

// getDocumentSlugs also lists drafts, which getDocumentBySlug hides: exporting
// them would publish not-found pages at real URLs. Only list published ones.
export function getPostSlugs() {
  return Array.from(
    new Set(
      [
        ...getDocumentPaths("actualites"),
        ...getDocumentPaths("evenements"),
      ].map(({ params }) => params.slug as string),
    ),
  );
}

export interface ProjectCard {
  slug: string;
  href: string;
  title: string;
  description: string | null;
  /** “En cours”, “Terminé” */
  state: string;
  ongoing: boolean;
  /** Air, Eau, Sol, Santé, Science participative */
  topics: string[];
  theme: Theme;
  image: string | null;
}

type ProjectDocument = {
  title: string;
  description?: string;
  slug: string;
  image?: string;
  etat?: Tags;
  categories?: Tags;
  content?: string;
  lienScienceParticipative?: string;
  publishedAt: string;
};

const toProjectCard = (doc: ProjectDocument): ProjectCard => {
  const state = doc.etat?.[0]?.value ?? "En cours";
  return {
    slug: doc.slug,
    href: projectHref(doc.slug),
    title: doc.title.trim(),
    description: doc.description?.trim() || null,
    state,
    ongoing: state === "En cours",
    topics: (doc.categories ?? []).map((category) => category.value),
    theme: themeOf(doc.title, doc.categories),
    image: photo(doc.image),
  };
};

const PROJECT_FIELDS = [
  "title",
  "description",
  "slug",
  "image",
  "etat",
  "categories",
  "publishedAt",
];

/** Projects of the CMS, ongoing ones first, then the most recent. */
export function getProjects(): ProjectCard[] {
  return (getDocuments("projets", PROJECT_FIELDS) as ProjectDocument[])
    .map(toProjectCard)
    .sort((a, b) => Number(b.ongoing) - Number(a.ongoing));
}

export interface PostRow {
  key: string;
  date: string;
  iso: string;
  title: string;
  description: string | null;
  href: string | null;
  external: boolean;
}

export interface Project extends ProjectCard {
  html: string;
  /** Where to take part, when the project asks for help. */
  join: string | null;
  posts: PostRow[];
}

export async function getProject(slug: string): Promise<Project | null> {
  const doc = getDocumentBySlug("projets", slug, [
    ...PROJECT_FIELDS,
    "content",
    "lienScienceParticipative",
  ]) as ProjectDocument | null;
  if (!doc) return null;

  const posts = getNewsItems()
    .filter((item) => item.slugProjet === slug)
    .map((item) => ({
      key: `${item.kind}-${item.slug}`,
      date: formatFrenchDate(item.publishedAt),
      iso: iso(item.publishedAt),
      title: item.title.trim(),
      description: item.description?.trim() || null,
      href: item.kind === "presse" ? item.lien || null : postHref(item.slug),
      external: item.kind === "presse",
    }));

  return {
    ...toProjectCard(doc),
    html: await body(doc.content),
    join: doc.lienScienceParticipative?.trim() || null,
    posts,
  };
}

export function getProjectSlugs() {
  return getDocumentPaths("projets").map(({ params }) => params.slug as string);
}

/** The Institut's story and the call that closes its page, edited in the CMS. */
export async function getAbout() {
  const page = getSingletonBySlug("a-propos", ["content"]);
  const blocks = (page?.content ?? "")
    .split("---")
    .map((block) => block.trim())
    .filter(Boolean);
  return {
    history: blocks[1] ? await body(blocks[1]) : null,
    call: blocks[3] ?? null,
  };
}

/** A legal page of the CMS: its text and the date it was last updated. */
export async function getLegal(
  slug: "mentions-legales" | "politique-de-confidentialite",
) {
  const page = getSingletonBySlug(slug, ["content", "publishedAt"]);
  if (!page) return null;
  const updated = new Date(page.publishedAt as string);
  return {
    html: await body(page.content as string),
    updated: formatFrenchDate(updated),
    iso: iso(updated),
  };
}
