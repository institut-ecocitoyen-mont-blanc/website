import type { CSSProperties } from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { cx } from "@/v2/cx";
import type { AgendaEvent } from "@/v2/lib/content";
import type { Theme } from "@/v2/nav";
import {
  Backdrop,
  labelProps,
  PHOTOS,
  Smile,
  themePhoto,
  type Photo,
} from "./ui";

/** What a poster shows: a dated event of the CMS, or a recurring meeting. */
export interface PosterContent {
  href: string;
  kind: string;
  title: string;
  series: string | null;
  theme: Theme;
  /** The photo, when the theme's own would not suit. */
  photo?: Photo;
  /** Lines of the date block, in capitals under the labels. */
  when: string[];
  place: string | null;
  /** A past event: greyed, and dated in the past tense. */
  past: boolean;
}

const lowerFirst = (text: string) =>
  `${text.charAt(0).toLowerCase()}${text.slice(1)}`;

export const eventPoster = (event: AgendaEvent): PosterContent => ({
  href: event.href,
  kind: event.kind,
  title: event.title,
  series: event.series,
  theme: event.theme,
  when: event.past
    ? ["C’était le", lowerFirst(event.day)]
    : [event.day, ...(event.time ? [`à ${event.time}`] : [])],
  place: event.place,
  past: event.past,
});

// Longer titles step down in size so they stay inside the poster.
const titleSize = (title: string) =>
  title.length > 32 ? "is-xlong" : title.length > 18 ? "is-long" : null;

/** A poster like the Institut's posts: photo, stacked labels, date, place. */
export function Poster({
  poster,
  rotation = 0,
  sizes = "(max-width: 820px) 82vw, 400px",
}: {
  poster: PosterContent;
  /** Tilt of the whole poster, in degrees. */
  rotation?: number;
  sizes?: string;
}) {
  return (
    <Link
      href={poster.href}
      className={cx("poster", poster.past && "poster--past")}
      data-t={poster.theme}
      style={{ "--pr": `${rotation}deg` } as CSSProperties}
    >
      <Backdrop
        src={poster.photo ? PHOTOS[poster.photo] : themePhoto(poster.theme)}
        tone="poster"
        sizes={sizes}
      />
      <span className={cx("poster__in")}>
        <span className={cx("stack")}>
          <span
            className={cx("lab lab--serif up poster__kind")}
            {...labelProps(-3)}
          >
            {poster.kind}
          </span>
          <span
            className={cx(
              "lab lab--serif lab--pale poster__title",
              titleSize(poster.title),
            )}
            {...labelProps(1.6)}
          >
            {poster.title}
          </span>
          {poster.series && (
            <span
              className={cx("lab lab--caps poster__series")}
              {...labelProps(-2)}
            >
              «&nbsp;{poster.series}&nbsp;»
            </span>
          )}
        </span>
        {/* A grid: each line is a row. */}
        <span className={cx("poster__when")}>
          {poster.when.map((line) => (
            <span key={line}>{line}</span>
          ))}
          <Smile />
        </span>
        {poster.place && (
          <span className={cx("poster__place")}>
            <MapPin className={cx("ico")} size={18} aria-hidden="true" />
            {poster.place}
          </span>
        )}
      </span>
    </Link>
  );
}
