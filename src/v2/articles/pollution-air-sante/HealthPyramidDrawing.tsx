import { fr } from "@/v2/lib/typo";
import styles from "./drawings.module.css";

// The pyramid stands on a 348-unit base, its point at the top.
const TOP = 8;
const BASE = 250;
const HALF = 174;
const GAP = 3;
const half = (y: number) => (HALF * (y - TOP)) / (BASE - TOP);

// From the point down, as in figure 9 of the Santé publique France guide,
// keeping only the floors the article names. Darker means rarer.
const FLOORS = [
  { top: TOP, bottom: 78, className: styles.floor1 },
  { top: 78, bottom: 134, className: styles.floor2 },
  { top: 134, bottom: 186, className: styles.floor3 },
  { top: 186, bottom: BASE, className: styles.floor4 },
];

const floor = (top: number, bottom: number) => {
  const y = top === TOP ? TOP : top + GAP;
  const points = [
    [180 - half(y), y],
    [180 + half(y), y],
    [180 + half(bottom), bottom],
    [180 - half(bottom), bottom],
  ];
  return points.map(([x, py]) => `${x.toFixed(1)},${py}`).join(" ");
};

/**
 * The pyramid of the health effects of air pollution, redrawn without figures
 * after Santé publique France: deaths at the point, then hospital stays, then
 * emergency visits, and at the wide base the milder effects, which reach far
 * more people. Static.
 */
export function HealthPyramidDrawing() {
  return (
    <svg
      viewBox="0 0 360 294"
      role="img"
      aria-labelledby="pas-py-title pas-py-desc"
    >
      <title id="pas-py-title">La pyramide des effets de la pollution de l’air</title>
      <desc id="pas-py-desc">
        {fr(
          "Une pyramide à quatre étages. À la pointe, la plus étroite, les décès. En dessous, les hospitalisations, puis les passages aux urgences. À la base, la plus large, les effets plus légers : irritation des yeux et des voies respiratoires. Plus l’étage est large, plus il concerne de personnes.",
        )}
      </desc>

      {FLOORS.map(({ top, bottom, className }) => (
        <polygon key={top} className={className} points={floor(top, bottom)} />
      ))}

      <text className={styles.onDark} x="180" y="64" textAnchor="middle">
        Décès
      </text>
      <text x="180" y="114" textAnchor="middle">
        Hospitalisations
      </text>
      <text x="180" y="166" textAnchor="middle">
        Passages aux urgences
      </text>
      <text className={styles.strong} x="180" y="208" textAnchor="middle">
        {fr("Effets plus légers :")}
      </text>
      <text x="180" y="224" textAnchor="middle">
        irritation des yeux
      </text>
      <text x="180" y="240" textAnchor="middle">
        et des voies respiratoires
      </text>

      {/* The width of a floor is how many people it reaches. */}
      <line className={styles.axis} x1="22" y1="266" x2="338" y2="266" />
      <polygon className={styles.axisHead} points="12,266 24,260 24,272" />
      <polygon className={styles.axisHead} points="348,266 336,260 336,272" />
      <text x="180" y="288" textAnchor="middle">
        Plus l’étage est large, plus il concerne de personnes
      </text>
    </svg>
  );
}
