import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cx } from "@/v2/cx";
import { fr } from "@/v2/lib/typo";
import { ROUTES, type Theme } from "@/v2/nav";

/** Photos behind heroes, posters and bands. Each section opens on its own. */
export const PHOTOS = {
  air: "/images/Varan.jpg",
  valley: "/images/v2/valley.jpg",
  lichen: "/images/v2/lichen.jpg",
  /** The lac d’Anterne. */
  water: "/images/v2/water.jpg",
  smog: "/images/v2/smog.jpg",
  meeting: "/images/v2/meeting.jpg",
  workshop: "/images/v2/workshop.jpg",
} as const;

export type Photo = keyof typeof PHOTOS;

const THEME_PHOTOS: Partial<Record<Theme, Photo>> = {
  air: "air",
  mesure: "air",
  lichen: "lichen",
  eau: "water",
  sante: "smog",
};

export const themePhoto = (theme: Theme) =>
  PHOTOS[THEME_PHOTOS[theme] ?? "valley"];

/**
 * Props of a label, spread on its element: its tilt in degrees, if any.
 *
 * The layout's inline script shapes wrapped labels before React hydrates, by
 * writing their style. React would report that as a hydration mismatch on
 * every page, so a label tells React not to check its own attributes.
 */
export const labelProps = (degrees?: number) => ({
  style:
    degrees === undefined
      ? undefined
      : ({ "--r": `${degrees}deg` } as CSSProperties),
  suppressHydrationWarning: true,
});

type BackdropTone =
  "hero" | "join" | "give" | "menu" | "poster" | "feat" | "phero";

/** A decorative photo under a tint, filling its parent. */
export function Backdrop({
  src,
  tone,
  sizes,
  preload = false,
}: {
  src: string;
  tone: BackdropTone;
  sizes: string;
  preload?: boolean;
}) {
  return (
    <span className={cx("bg", `bg--${tone}`)} aria-hidden="true">
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
      />
    </span>
  );
}

export function Logo({
  white = false,
  onClick,
}: {
  white?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={ROUTES.home}
      className={cx("logo", white && "logo--w")}
      aria-label="Institut écocitoyen du Pays du Mont-Blanc, accueil"
      onClick={onClick}
    >
      <Image
        src="/logo.png"
        alt=""
        width={112}
        height={26}
        className={cx("logo__line")}
      />
      <span className={cx("logo__a")}>
        Institut
        <br />
        écocitoyen
      </span>
      <span className={cx("logo__b")}>Pays du Mont-Blanc</span>
    </Link>
  );
}

/** The curved underline of the posts. */
export function Smile() {
  return (
    <svg className={cx("smile")} viewBox="0 0 120 34" aria-hidden="true">
      <path
        d="M7 6c20 26 82 28 106-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Opening of an inner page: the page name and its promise, as two labels. */
export function PageHero({
  theme,
  photo,
  title,
  subtitle,
  lead,
}: {
  theme: Theme;
  /** The section's own photo, instead of its theme's. */
  photo?: Photo;
  title: string;
  subtitle: string;
  lead: string;
}) {
  return (
    <section className={cx("phero")} data-t={theme}>
      <Backdrop
        src={photo ? PHOTOS[photo] : themePhoto(theme)}
        tone="phero"
        sizes="100vw"
        preload
      />
      <div className={cx("wrap")}>
        <h1 className={cx("stack")}>
          <span className={cx("lab lab--serif")} {...labelProps(-2.5)}>
            {title}
          </span>
          <span className={cx("lab lab--caps lab--pale")} {...labelProps(1.4)}>
            {subtitle}
          </span>
        </h1>
        <p className={cx("phero__lead")}>{fr(lead)}</p>
      </div>
    </section>
  );
}

/**
 * Opening of a page read from the CMS (news, event, project, legal page): the
 * way back, what the page is, its title, and a line of details.
 */
export function DocHero({
  theme,
  kicker,
  title,
  back,
  children,
}: {
  theme: Theme;
  kicker: string;
  title: string;
  back: { label: string; href: string };
  /** Details under the title: date, place… */
  children?: ReactNode;
}) {
  return (
    <section className={cx("phero phero--doc")} data-t={theme}>
      <Backdrop src={themePhoto(theme)} tone="phero" sizes="100vw" preload />
      <div className={cx("wrap")}>
        <Link href={back.href} className={cx("back")}>
          <ArrowLeft className={cx("ico")} size={16} aria-hidden="true" />
          {back.label}
        </Link>
        <div className={cx("stack")}>
          <p className={cx("lab lab--caps lab--pale")} {...labelProps(-2)}>
            {kicker}
          </p>
          <h1 className={cx("lab lab--serif")} {...labelProps(0.8)}>
            {fr(title)}
          </h1>
        </div>
        {children && <div className={cx("phero__meta")}>{children}</div>}
      </div>
    </section>
  );
}

/** Text written in the CMS, already turned into HTML at build time. */
export function Prose({ html }: { html: string }) {
  return (
    <div className={cx("prose")} dangerouslySetInnerHTML={{ __html: html }} />
  );
}

/** Closing pointer to a neighbouring page. */
export function CrossLink({
  text,
  label,
  href,
}: {
  text: string;
  label: string;
  href: string;
}) {
  return (
    <p className={cx("cross")}>
      <span>{fr(text)}</span>
      <Link href={href} className={cx("btn")}>
        {label}{" "}
        <ArrowRight className={cx("ico")} size={18} aria-hidden="true" />
      </Link>
    </p>
  );
}
