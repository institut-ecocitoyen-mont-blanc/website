import type { CSSProperties } from "react";
import { fr } from "@/v2/lib/typo";
import styles from "./figures.module.css";

/**
 * Quantities side by side as horizontal bars. Each bar carries its value as
 * written text (« 2 906 décès par an », « 13,8 µg/m³ »), which the kit's
 * `HBars` (percentages only) and `BarChart` (bare numbers) cannot do.
 */
export function ValueBars({
  label,
  items,
}: {
  /** What the bars show, read out to screen readers before the values. */
  label: string;
  items: { label: string; value: number; text: string; strong?: boolean }[];
}) {
  const max = Math.max(...items.map((item) => item.value));
  const summary = `${label} : ${items
    .map((item) => `${item.label}, ${item.text}`)
    .join(" ; ")}.`;
  return (
    <div className={styles.vbars} role="img" aria-label={fr(summary)}>
      {items.map((item) => (
        <div
          key={item.label}
          className={
            item.strong ? `${styles.vbar} ${styles.strong}` : styles.vbar
          }
          style={
            {
              "--w": `${((item.value / max) * 100).toFixed(1)}%`,
            } as CSSProperties
          }
        >
          <span>{fr(item.label)}</span>
          <b>{fr(item.text)}</b>
          <i />
        </div>
      ))}
    </div>
  );
}
