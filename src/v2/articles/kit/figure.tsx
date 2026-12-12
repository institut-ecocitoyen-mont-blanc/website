import type { ReactNode } from "react";
import { cx } from "@/v2/cx";
import { ax } from "./ax";
import { typeset } from "./typeset";

/**
 * The frame of a figure the reader manipulates. It holds no state, so both
 * server and client components can render it.
 */
export function Figure({
  title,
  intro,
  caption,
  kicker = "À vous de jouer",
  children,
}: {
  /** What the reader does, as an instruction: « Faites rétrécir la particule ». */
  title: string;
  intro?: ReactNode;
  /** What the figure is, and whether it shows measurements or a model. */
  caption: ReactNode;
  kicker?: string;
  children: ReactNode;
}) {
  return (
    <figure className={ax("card figure")}>
      <div className={ax("figure__head")}>
        <span className={cx("chip")}>{kicker}</span>
        <strong>{typeset(title)}</strong>
      </div>
      {intro && <p className={ax("figure__intro")}>{typeset(intro)}</p>}
      {children}
      <figcaption className={ax("cap")}>{typeset(caption)}</figcaption>
    </figure>
  );
}

/** A numbered reference to an entry of the article's Sources. */
export function Ref({ n }: { n: number }) {
  return (
    <sup className={ax("ref")}>
      <a href={`#source-${n}`} aria-label={`Source ${n}`}>
        {n}
      </a>
    </sup>
  );
}
