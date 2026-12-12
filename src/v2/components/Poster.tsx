import type { CSSProperties } from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { cx } from "@/v2/cx";
import type { AgendaEvent } from "@/v2/lib/content";
import { Backdrop, Smile, themePhoto, tilt } from "./ui";

// Longer titles step down in size so they stay inside the poster.
const titleSize = (title: string) =>
  title.length > 32 ? "is-xlong" : title.length > 18 ? "is-long" : null;

/** An event drawn like one of the Institut's posts: photo, stacked labels, date, place. */
export function Poster({
  event,
  rotation = 0,
  sizes = "(max-width: 820px) 82vw, 400px",
}: {
  event: AgendaEvent;
  /** Tilt of the whole poster, in degrees. */
  rotation?: number;
  sizes?: string;
}) {
  return (
    <Link
      href={event.href}
      className={cx("poster")}
      data-t={event.theme}
      style={{ "--pr": `${rotation}deg` } as CSSProperties}
    >
      <Backdrop src={themePhoto(event.theme)} tone="poster" sizes={sizes} />
      <span className={cx("poster__in")}>
        <span className={cx("stack")}>
          <span
            className={cx("lab lab--serif up poster__kind")}
            style={tilt(-3)}
          >
            {event.kind}
          </span>
          <span
            className={cx(
              "lab lab--serif lab--pale poster__title",
              titleSize(event.title),
            )}
            style={tilt(1.6)}
          >
            {event.title}
          </span>
          {event.series && (
            <span
              className={cx("lab lab--caps poster__series")}
              style={tilt(-2)}
            >
              «&nbsp;{event.series}&nbsp;»
            </span>
          )}
        </span>
        <span className={cx("poster__when")}>
          {event.day}
          {event.time && (
            <>
              <br />à {event.time}
            </>
          )}
          <Smile />
        </span>
        {event.place && (
          <span className={cx("poster__place")}>
            <MapPin className={cx("ico")} size={18} aria-hidden="true" />
            {event.place}
          </span>
        )}
      </span>
    </Link>
  );
}
