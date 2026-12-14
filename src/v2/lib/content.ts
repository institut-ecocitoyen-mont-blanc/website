import { getDocuments, getSingletonBySlug, load } from "outstatic/server";
import type { GeodairHistory } from "@/atlas/lib/geodair";
import { ATLAS_DATA_URL, expandSnapshot } from "@/atlas/lib/published-data";
import { formatFrenchDate } from "@/lib/date";
import { fetchAllPollutionSites } from "@/lib/google-sheets";
import { getNewsItems } from "@/lib/news";
import { postHref, type Theme } from "@/v2/nav";

const PARIS = "Europe/Paris";
const dayParts = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: PARIS,
});
const timeParts = new Intl.DateTimeFormat("fr-FR", {
  hour: "numeric",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: PARIS,
});
// en-CA formats as YYYY-MM-DD, which sorts as text.
const dayKey = new Intl.DateTimeFormat("en-CA", { timeZone: PARIS });

/** YYYY-MM-DD, in Paris time. */
export const parisDay = (date: Date) => dayKey.format(date);

const part = (parts: Intl.DateTimeFormatPart[], type: string) =>
  parts.find((item) => item.type === type)?.value ?? "";

/** “Mardi 1er décembre”, in Paris time. */
function formatDay(date: Date) {
  const parts = dayParts.formatToParts(date);
  const weekday = part(parts, "weekday");
  const day = part(parts, "day");
  return `${weekday.charAt(0).toUpperCase()}${weekday.slice(1)} ${day === "1" ? "1er" : day} ${part(parts, "month")}`;
}

/** “18h45”, or null when the CMS date carries no time (midnight in Paris). */
function formatTime(date: Date) {
  const parts = timeParts.formatToParts(date);
  const hour = Number(part(parts, "hour"));
  const minute = part(parts, "minute");
  if (hour === 0 && minute === "00") return null;
  return minute === "00" ? `${hour}h` : `${hour}h${minute}`;
}

export type EventDocument = {
  title: string;
  description?: string;
  slug: string;
  publishedAt: string;
  categories?: { value: string }[];
  lieu?: string;
};

export interface AgendaEvent {
  slug: string;
  href: string;
  /** “Conférence”, “Formation”… read from the “Kind : title” convention of the CMS. */
  kind: string;
  title: string;
  series: string | null;
  theme: Theme;
  /** “Mardi 1er décembre” */
  day: string;
  /** “1 décembre 2026” */
  date: string;
  /** YYYY-MM-DD, in Paris time. */
  iso: string;
  time: string | null;
  place: string | null;
  /** Its day was before the build's. */
  past: boolean;
}

const CATEGORY_THEMES: Record<string, Theme> = {
  air: "air",
  eau: "eau",
  sol: "sols",
  sante: "sante",
};

const plain = (value: string) =>
  value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** The colour of a CMS document: lichen, else its first topic, else air. */
export function themeOf(
  title: string,
  categories: { value: string }[] = [],
): Theme {
  // Lichens have their own colour in the Institut's posts.
  if (plain(title).includes("lichen")) return "lichen";
  for (const category of categories) {
    const theme = CATEGORY_THEMES[plain(category.value)];
    if (theme) return theme;
  }
  return "air";
}

export function toAgendaEvent(
  event: EventDocument,
  now = new Date(),
): AgendaEvent {
  const startsAt = new Date(event.publishedAt);
  const iso = dayKey.format(startsAt);
  const split = event.title.match(/^\s*([^:]{3,30}?)\s*:\s*(\S.*)$/);
  const isMardi = /mardis de l.institut/i.test(
    `${event.title} ${event.description ?? ""}`,
  );

  return {
    slug: event.slug,
    href: postHref(event.slug),
    kind: split ? split[1] : "Rendez-vous",
    title: (split ? split[2] : event.title).trim(),
    series: isMardi ? "Les Mardis de l’Institut" : null,
    theme: themeOf(event.title, event.categories),
    day: formatDay(startsAt),
    date: formatFrenchDate(startsAt),
    iso,
    time: formatTime(startsAt),
    place: event.lieu?.trim() || null,
    // An event stays upcoming for its whole day.
    past: iso < dayKey.format(now),
  };
}

/**
 * Events of the CMS, split around the build date: `upcoming` soonest first,
 * `past` most recent first. An event stays upcoming for its whole day. The
 * split is computed when the site is built, not when the page is viewed.
 */
export function getAgenda(now = new Date()) {
  const events = (
    getDocuments("evenements", [
      "title",
      "description",
      "slug",
      "publishedAt",
      "categories",
      "lieu",
    ]) as EventDocument[]
  )
    .map((event) => ({ event, startsAt: new Date(event.publishedAt) }))
    .sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime())
    .map(({ event }) => toAgendaEvent(event, now));

  const upcoming = events.filter((event) => !event.past);
  const past = events.filter((event) => event.past).reverse();

  return { upcoming, past };
}

export interface NewsEntry {
  slug: string;
  kind: "actualite" | "presse";
  title: string;
  description: string | null;
  date: string;
  /** YYYY-MM-DD, in Paris time. */
  iso: string;
  /** Press items link to the publication; one without a link has no page. */
  href: string | null;
  external: boolean;
}

/** News and press items, latest first. Events have their own lists. */
export function getNews(limit?: number): NewsEntry[] {
  return getNewsItems()
    .filter((item) => item.kind !== "evenement")
    .slice(0, limit)
    .map((item) => ({
      slug: item.slug,
      kind: item.kind === "presse" ? "presse" : "actualite",
      title: item.title,
      description: item.description?.trim() || null,
      date: formatFrenchDate(item.publishedAt),
      iso: dayKey.format(item.publishedAt),
      href: item.kind === "presse" ? item.lien || null : postHref(item.slug),
      external: item.kind === "presse",
    }));
}

/** The sentence under the tagline, edited in the CMS with the current home page. */
export function getHomeLead(): string | null {
  const page = getSingletonBySlug("page-d-accueil", ["content"]);
  const blocks = (page?.content ?? "")
    .split("---")
    .map((block) => block.trim())
    .filter(Boolean);
  return blocks[1] ?? null;
}

/**
 * Number of inventory sites placed on the map, or null when the spreadsheet
 * can't be read: pages then leave the figure out rather than fail the build.
 */
export async function getMappedSiteCount(): Promise<number | null> {
  try {
    const { sites } = await fetchAllPollutionSites();
    return sites.length > 0 ? sites.length : null;
  } catch (error) {
    console.warn("[v2] Inventory count unavailable", error);
    return null;
  }
}

export interface AnnualMean {
  year: number;
  value: number;
}

/**
 * Valid annual PM2.5 means at the Passy station (µg/m³), from the Geod’air
 * snapshot the atlas publishes. Invalidated years are left out, never read as
 * zero. Null when the snapshot can't be read: the chart is then not shown.
 */
export async function getPassyPm25(): Promise<AnnualMean[] | null> {
  const key = "geodair-history";
  try {
    // Same reason as the inventory fetch: don't reuse a build cache for a year.
    const response = await fetch(`${ATLAS_DATA_URL}/data/${key}.json`, {
      next: { revalidate: 1 },
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const history = await expandSnapshot<GeodairHistory>(
      await response.json(),
      key,
    );
    const series = history.annual
      .filter((reading) => reading.pollutant === "pm25")
      .filter(
        (reading): reading is typeof reading & { value: number } =>
          reading.value != null && reading.unit === "µg/m³",
      )
      .map((reading) => ({
        year: new Date(reading.time).getUTCFullYear(),
        value: reading.value,
      }))
      .sort((a, b) => a.year - b.year);
    return series.length >= 2 ? series : null;
  } catch (error) {
    console.warn("[v2] Passy PM2.5 history unavailable", error);
    return null;
  }
}

export interface Partner {
  title: string;
  lien: string;
  image: string;
}

export async function getPartners(): Promise<Partner[]> {
  const db = await load();
  return (
    (await db
      .find({ collection: "partenaires", status: "published" }, [
        "title",
        "lien",
        "image",
      ])
      .sort({ publishedAt: 1 })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .toArray()) as any[] as Partner[]
  );
}
