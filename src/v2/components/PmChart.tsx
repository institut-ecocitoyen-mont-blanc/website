import { cx } from "@/v2/cx";
import type { AnnualMean } from "@/v2/lib/content";

/** Annual PM2.5 references, in µg/m³. */
export const PM25_EU_2030 = 10;
export const PM25_WHO = 5;

const REFERENCES = [
  { value: PM25_EU_2030, label: `UE 2030 : ${PM25_EU_2030}`, tone: "eu" },
  { value: PM25_WHO, label: `OMS : ${PM25_WHO}`, tone: "who" },
] as const;

/** Bars for each year, with the two references a reader needs to judge them. */
function Chart({
  series,
  compact,
  label,
}: {
  series: AnnualMean[];
  compact: boolean;
  label: string;
}) {
  const width = compact ? 330 : 520;
  const height = compact ? 220 : 250;
  const left = 2;
  // Room on the right for the reference labels, clear of the bars.
  const right = compact ? 92 : 104;
  const bottom = 30;
  const top = 18;
  const gap = compact ? 2 : 4;
  const max = Math.max(
    20,
    Math.ceil(Math.max(...series.map((d) => d.value)) / 5) * 5,
  );
  const band = (width - left - right) / series.length;
  const y = (value: number) =>
    top + (height - top - bottom) * (1 - value / max);
  const round = (value: number) => Number(value.toFixed(1));

  return (
    <svg
      className={cx("pm", compact ? "pm--compact" : "pm--wide")}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
    >
      {series.map(({ year, value }, index) => {
        const edge = index === 0 || index === series.length - 1;
        const center = round(left + index * band + band / 2);
        return (
          <g key={year}>
            <rect
              className={cx(
                "pm__bar",
                index === series.length - 1 && "pm__bar--last",
              )}
              x={round(left + index * band + gap)}
              y={round(y(value))}
              width={round(band - gap * 2)}
              height={round(height - bottom - y(value))}
              rx="5"
            />
            <text className={cx("pm__v")} x={center} y={round(y(value) - 6)}>
              {value}
            </text>
            <text className={cx("pm__yr")} x={center} y={height - 9}>
              {edge ? year : compact ? "" : `’${String(year).slice(2)}`}
            </text>
          </g>
        );
      })}
      {REFERENCES.map((reference) => (
        <g key={reference.tone}>
          <line
            className={cx("pm__ref", `pm__ref--${reference.tone}`)}
            x1={left}
            x2={width - right + 6}
            y1={y(reference.value)}
            y2={y(reference.value)}
          />
          <text
            className={cx("pm__reft", `pm__reft--${reference.tone}`)}
            x={width - right + 14}
            y={y(reference.value) + 4}
          >
            {reference.label}
          </text>
        </g>
      ))}
      <line
        className={cx("pm__axis")}
        x1={left}
        x2={width - right + 6}
        y1={height - bottom}
        y2={height - bottom}
      />
    </svg>
  );
}

/**
 * Annual PM2.5 means. Two drawings are rendered and CSS shows the one that
 * fits: a narrow screen needs a different layout, not a scaled-down one.
 */
export function PmChart({ series }: { series: AnnualMean[] }) {
  const first = series[0];
  const last = series[series.length - 1];
  const label = `Moyenne annuelle de PM2,5 à Passy, de ${first.value} microgrammes par mètre cube en ${first.year} à ${last.value} en ${last.year}. Limite européenne en 2030 : ${PM25_EU_2030}. Repère de l’OMS : ${PM25_WHO}.`;

  return (
    <>
      <Chart series={series} compact={false} label={label} />
      <Chart series={series} compact label={label} />
    </>
  );
}
