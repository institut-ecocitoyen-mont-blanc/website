import { fr } from "@/v2/lib/typo";
import styles from "./drawing.module.css";

// A flame drawn upward from its base at (0, 0), 44 units tall.
const FLAME =
  "M0 0C-13 0-17-12-10-22C-6-28-3-34 0-44C5-35 15-26 13-12C12-4 7 0 0 0Z";

// Split logs lie flat side down on the floor of the firebox.
const FLOOR = 256;
const BIG = [148, 186, 224];
const BIG_R = 19;
// Smaller logs rest in the hollows between two split logs.
const SMALL = [167, 205];
const SMALL_R = 10;
const SMALL_Y = FLOOR - Math.sqrt((BIG_R + SMALL_R) ** 2 - 19 ** 2);
const TWIGS = Array.from({ length: 9 }, (_, index) => 152 + index * 8.5);

const half = (cx: number, r: number) =>
  `M${cx - r} ${FLOOR}A${r} ${r} 0 0 1 ${cx + r} ${FLOOR}`;

// Labels on the left, each with a leader to what it names.
const LABELS = [
  { text: "Allume-feu", y: 186, to: [177, 206] },
  { text: "Petit bois", y: 208, to: [149, 220] },
  { text: "Petites bûches", y: 230, to: [157, 234] },
  { text: "Grosses bûches", y: 252, to: [134, 248] },
];

/**
 * A log stove in section, laid for lighting from the top. While it plays, the
 * fire takes in the kindling, then in the small logs, then in the big ones,
 * and the arrow on the right draws itself downward. Still, it shows the stove
 * just lit at the top, with the arrow complete.
 */
export function TopDownDrawing() {
  return (
    <svg
      viewBox="0 0 360 330"
      role="img"
      aria-labelledby="cab-td-title cab-td-desc"
    >
      <title id="cab-td-title">Allumer un poêle par le haut</title>
      <desc id="cab-td-desc">
        {fr(
          "Un poêle à bûches vu en coupe, prêt à être allumé. En bas, trois grosses bûches fendues. Au-dessus, deux bûches plus petites, puis le petit bois et l’allume-feu tout en haut. Les arrivées d’air sont ouvertes. Une flèche montre que le feu descend du sommet vers le bas. En encart, l’allumage par le bas est barré : il fait plus de fumée.",
        )}
      </desc>
      <defs>
        <linearGradient id="cab-td-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1622" />
          <stop offset="1" stopColor="#1e2d3c" />
        </linearGradient>
        <radialGradient id="cab-td-glow">
          <stop offset="0" stopColor="#fff1b8" stopOpacity=".95" />
          <stop offset=".45" stopColor="#f6a03c" stopOpacity=".7" />
          <stop offset="1" stopColor="#d9654f" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Smoke above the flue, light once the fire burns well. */}
      <g className={styles.smoke}>
        <circle className={styles.puff} cx="186" cy="20" r="6" />
        <circle className={styles.puff} cx="192" cy="11" r="7" />
        <circle className={styles.puff} cx="184" cy="4" r="5" />
      </g>

      {/* The stove. */}
      <rect className={styles.metal} x="172" y="30" width="28" height="66" />
      <rect className={styles.metal} x="120" y="288" width="12" height="14" />
      <rect className={styles.metal} x="240" y="288" width="12" height="14" />
      <rect className={styles.metal} x="110" y="96" width="152" height="192" rx="12" />
      <rect className={styles.dark} x="104" y="90" width="164" height="12" rx="4" />
      <rect className={styles.dark} x="120" y="112" width="132" height="160" rx="8" />
      <rect x="126" y="118" width="120" height="146" rx="5" fill="url(#cab-td-glass)" />
      <rect className={styles.hearth} x="126" y={FLOOR} width="120" height="8" />
      <line className={styles.floor} x1="100" y1="302" x2="276" y2="302" />

      {/* The fire, laid from the biggest logs up. */}
      {BIG.map((cx) => (
        <g key={cx}>
          <path className={styles.log} d={`${half(cx, BIG_R)}Z`} />
          <path className={styles.ring} d={half(cx, 12)} />
          <path className={styles.ring} d={half(cx, 6)} />
        </g>
      ))}
      {SMALL.map((cx) => (
        <g key={cx}>
          <circle className={styles.log} cx={cx} cy={SMALL_Y} r={SMALL_R} />
          <circle className={styles.ring} cx={cx} cy={SMALL_Y} r="5.5" />
        </g>
      ))}
      {TWIGS.map((cx) => (
        <circle key={cx} className={styles.twig} cx={cx} cy="220.5" r="3.5" />
      ))}
      <rect className={styles.twig} x="158" y="212" width="56" height="5" rx="2.5" />
      <rect className={styles.lighter} x="178" y="200" width="16" height="12" rx="2" />

      {/* Embers spreading down, one layer after the other. */}
      <ellipse className={styles.glow1} cx="186" cy="212" rx="44" ry="12" fill="url(#cab-td-glow)" />
      <ellipse className={styles.glow2} cx="186" cy="232" rx="48" ry="14" fill="url(#cab-td-glow)" />
      <ellipse className={styles.glow3} cx="186" cy="248" rx="58" ry="16" fill="url(#cab-td-glow)" />
      <g transform="translate(186 200)">
        <g className={styles.flame}>
          <g className={styles.flicker}>
            <path className={styles.flameOut} d={FLAME} />
            <path className={styles.flameMid} d={FLAME} transform="scale(.68)" />
            <path className={styles.flameIn} d={FLAME} transform="scale(.38)" />
          </g>
        </g>
      </g>

      {/* Air comes in under the door. */}
      <rect className={styles.channel} x="110" y="276" width="120" height="8" />
      <line className={styles.air} x1="14" y1="280" x2="138" y2="280" />
      <polygon className={styles.airHead} points="148,280 136,273.5 136,286.5" />
      <text x="14" y="304">
        {fr("Arrivées d’air")}
      </text>
      <text x="14" y="320">
        ouvertes
      </text>

      {LABELS.map(({ text, y, to: [x2, y2] }) => (
        <g key={text}>
          <line className={styles.halo} x1="108" y1={y - 4} x2={x2} y2={y2} />
          <line className={styles.leader} x1="108" y1={y - 4} x2={x2} y2={y2} />
          <circle className={styles.dot} cx={x2} cy={y2} r="2.4" />
          <text x="104" y={y} textAnchor="end">
            {text}
          </text>
        </g>
      ))}

      {/* The fire goes down. */}
      <g className={styles.descend}>
        <line className={styles.descendLine} x1="284" y1="176" x2="284" y2="244" />
        <polygon className={styles.descendHead} points="284,254 276.5,240 291.5,240" />
      </g>
      <text className={styles.strong} x="296" y="210">
        Le feu
      </text>
      <text className={styles.strong} x="296" y="226">
        descend
      </text>

      {/* In the corner, lighting from the bottom, struck out. */}
      <g>
        <circle className={styles.smokeDark} cx="309" cy="22" r="6.5" />
        <circle className={styles.smokeDark} cx="317" cy="13" r="8" />
        <circle className={styles.smokeDark} cx="304" cy="9" r="6.5" />
        <circle className={styles.smokeDark} cx="313" cy="2" r="6" />
        <rect className={styles.metal} x="303" y="28" width="12" height="20" />
        <rect className={styles.metal} x="286" y="48" width="46" height="54" rx="5" />
        <rect x="292" y="55" width="34" height="40" rx="3" fill="url(#cab-td-glass)" />
        <circle className={styles.log} cx="302" cy="73" r="6.5" />
        <circle className={styles.log} cx="316" cy="73" r="6.5" />
        {[299, 305, 311, 317].map((cx) => (
          <circle key={cx} className={styles.twig} cx={cx} cy="83.5" r="2.2" />
        ))}
        <g transform="translate(309 94)">
          <path className={styles.flameOut} d={FLAME} transform="scale(.2)" />
        </g>
        <line className={styles.strikeHalo} x1="280" y1="26" x2="340" y2="108" />
        <line className={styles.strike} x1="280" y1="26" x2="340" y2="108" />
        <text className={styles.strong} x="309" y="126" textAnchor="middle">
          {fr("Par le bas :")}
        </text>
        <text x="309" y="142" textAnchor="middle">
          {fr("plus de fumée")}
        </text>
      </g>
    </svg>
  );
}
