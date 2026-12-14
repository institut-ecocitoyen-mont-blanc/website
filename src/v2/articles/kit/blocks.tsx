import type { CSSProperties, ReactNode } from "react";
import { labelProps } from "@/v2/components/ui";
import { cx } from "@/v2/cx";
import { fr } from "@/v2/lib/typo";
import type { SourceEntry } from "../types";
import { ax } from "./ax";
import { GuessClient } from "./Guess";
import { typeset } from "./typeset";

/** A number as French writes it: a comma for decimals, a thin space for thousands. */
const number = (value: number) => value.toLocaleString("fr-FR");

/** Three bullets, one idea each: what a reader who stops here takes away. */
export function Essentiel({ children }: { children: ReactNode }) {
  return (
    <section
      className={ax("card card--tint essentiel")}
      aria-labelledby="essentiel"
    >
      <h2
        id="essentiel"
        className={`${cx("lab lab--caps")} ${ax("card__title")}`}
        {...labelProps(-1.5)}
      >
        L’essentiel en 30 secondes
      </h2>
      <ul>{typeset(children)}</ul>
    </section>
  );
}

/**
 * A question to guess before reading the answer. `children` is the answer:
 * the figure, where it comes from, a chart if it helps.
 */
export function Guess({
  tag = "Votre intuition",
  question,
  options,
  answer,
  children,
}: {
  tag?: string;
  question: string;
  options: string[];
  /** Index of the right option. */
  answer: number;
  children: ReactNode;
}) {
  return (
    <GuessClient
      tag={tag}
      question={question}
      options={options}
      answer={answer}
    >
      {typeset(children)}
    </GuessClient>
  );
}

/** One idea. The title states it, so the article can be skimmed by its headings. */
export function Section({
  id,
  title,
  children,
}: {
  /** Anchor, also the target of a quiz question's `back`. */
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id}>
      <h2>{fr(title)}</h2>
      {typeset(children)}
    </section>
  );
}

/** The small print under a chart or a table: what it shows, and its source. */
export function Caption({ children }: { children: ReactNode }) {
  return <p className={ax("cap")}>{typeset(children)}</p>;
}

/** The one misreading worth warning about in a section. */
export function Piege({ children }: { children: ReactNode }) {
  return <aside className={ax("piege")}>{typeset(children)}</aside>;
}

/** Depth for those who want it, folded so it doesn't slow the others. */
export function More({
  title,
  children,
}: {
  /** Completes « Pour aller plus loin : … ». */
  title: string;
  children: ReactNode;
}) {
  return (
    <details className={ax("more")}>
      <summary>{fr(`Pour aller plus loin : ${title}`)}</summary>
      <div className={ax("more__in")}>{typeset(children)}</div>
    </details>
  );
}

/** The limits of the article, said once, at the end. Three `<li>` at most. */
export function Limits({ children }: { children: ReactNode }) {
  return (
    <section
      className={ax("card card--cream limits")}
      aria-labelledby="limites"
    >
      <h2
        id="limites"
        className={`${cx("lab lab--caps lab--pale")} ${ax("card__title")}`}
        {...labelProps(1.2)}
      >
        Ce que cet article ne dit pas
      </h2>
      <ul>{typeset(children)}</ul>
    </section>
  );
}

/** « Et maintenant ? » : see the local data, one practical step, one way to take part. */
export function Next({ children }: { children: ReactNode }) {
  return (
    <section aria-labelledby="et-maintenant">
      <h2 id="et-maintenant">{fr("Et maintenant ?")}</h2>
      <div className={ax("next")}>{children}</div>
    </section>
  );
}

export function NextCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <b>{fr(title)}</b>
      <p>{typeset(children)}</p>
    </div>
  );
}

export function Sources({ items }: { items: SourceEntry[] }) {
  return (
    <section className={ax("sources")} aria-labelledby="sources">
      <h2 id="sources">Sources</h2>
      <ol>
        {items.map((source, index) => (
          <li key={source.href + source.title} id={`source-${index + 1}`}>
            {source.publisher}, <a href={source.href}>{fr(source.title)}</a>
            {source.date && `, ${source.date}`}.
            {source.note && ` ${fr(source.note)}`}
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Reference values side by side: the figure, then what it is. */
export function Reperes({
  items,
}: {
  items: [value: string, label: ReactNode][];
}) {
  return (
    <ul className={ax("reperes")}>
      {items.map(([value, label]) => (
        <li key={value}>
          <b>{fr(value)}</b>
          <span>{typeset(label)}</span>
        </li>
      ))}
    </ul>
  );
}

/** Shares of a whole, as horizontal bars. Values are percentages. */
export function HBars({
  items,
}: {
  items: { label: string; detail?: string; value: number }[];
}) {
  const summary = items
    .map((item) => `${item.label} ${item.value} %`)
    .join(", ");
  return (
    <div className={ax("hbars")} role="img" aria-label={summary}>
      {items.map((item) => (
        <div
          key={item.label}
          className={ax("hb")}
          style={{ "--v": item.value } as CSSProperties}
        >
          <span>
            {item.label}
            {item.detail && <small>{item.detail}</small>}
          </span>
          <i />
          <b>{fr(`${item.value} %`)}</b>
        </div>
      ))}
    </div>
  );
}

/** A series as vertical bars, with dashed reference levels across it. */
export function BarChart({
  label,
  data,
  refs = [],
  max,
}: {
  /** What the chart shows, with its unit, read out to screen readers. */
  label: string;
  data: { label: string; value: number }[];
  refs?: { value: number; label: string; short: string }[];
  /** Top of the scale. Leave headroom above the highest bar and reference. */
  max: number;
}) {
  const summary = `${label} : ${data
    .map((point) => `${point.label} : ${number(point.value)}`)
    .join(", ")}.${
    refs.length
      ? ` Repères : ${refs.map((ref) => `${number(ref.value)} ${ref.label}`).join(", ")}.`
      : ""
  }`;
  return (
    <div
      className={ax("chart", refs.length === 0 && "chart--plain")}
      role="img"
      aria-label={summary}
      style={{ "--max": max } as CSSProperties}
    >
      <div className={ax("plot")}>
        <div className={ax("bars")}>
          {data.map((point, index) => (
            <div
              key={point.label}
              className={ax("bar", index === data.length - 1 && "bar--last")}
              style={{ "--v": point.value } as CSSProperties}
            >
              <span className={ax("bar__val")}>{number(point.value)}</span>
              <span className={ax("bar__label")}>
                {/^\d{4}$/.test(point.label) ? (
                  <>
                    <i>{point.label.slice(0, 2)}</i>
                    {point.label.slice(2)}
                  </>
                ) : (
                  point.label
                )}
              </span>
            </div>
          ))}
        </div>
        {refs.map((ref) => (
          <div
            key={ref.value}
            className={ax("refline")}
            style={{ "--v": ref.value } as CSSProperties}
          >
            <span>
              <b>{number(ref.value)}</b>{" "}
              <span className={ax("full")}>{ref.label}</span>
              <span className={ax("short")}>{ref.short}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
