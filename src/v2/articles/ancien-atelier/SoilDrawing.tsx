import { fr } from "@/v2/lib/typo";
import styles from "./drawing.module.css";

// Depths of the section, top to bottom.
const GROUND = 104;
const SLAB = 116;
const WATER = 240;
const CLAY = 352;
const BOTTOM = 408;
const LEFT = 6;
const RIGHT = 354;

// Where each liquid soaks into the ground, below its puddle.
const HEAVY_X = 186;
const LIGHT_X = 328;

// A drum lying on the ground, 34 by 20, from `x` rightward.
const drum = (x: number) => ({ x, y: GROUND - 20, width: 34, height: 20 });

// Metals: small solid grains in the soil near the surface.
const GRAINS = [
  [214, 118],
  [227, 129],
  [240, 115],
  [249, 133],
  [261, 121],
  [273, 131],
  [285, 117],
  [296, 128],
  [233, 139],
  [268, 141],
];
const grain = ([x, y]: number[]) =>
  `${x},${y - 3.6} ${x + 3.6},${y} ${x},${y + 3.6} ${x - 3.6},${y}`;

// Vapours rise from the soaked soil and drift under the slab, along three
// curves that do not cross. Each ends with an arrowhead: `tip` lies 10 units
// past the end of the curve, along its last tangent, turned by `angle`.
const VAPOURS = [
  { d: "M178 166C162 162 152 156 150 148", tip: [147.6, 138.3], angle: -104 },
  { d: "M178 196C150 188 124 172 120 148", tip: [118.4, 138.1], angle: -99.5 },
  { d: "M178 228C140 220 104 194 96 148", tip: [94.3, 138.2], angle: -99.9 },
];
// Bubbles already gathered under the slab.
const GATHERED = [
  [28, 124],
  [56, 126],
  [84, 123],
  [112, 126],
  [140, 123],
];

// An arrowhead pointing right from its tip, turned to `angle` degrees.
const HEAD = "0,0 -10,-5.5 -10,5.5";

/**
 * A section of ground under an old workshop, from its slab down to a layer
 * that water hardly crosses. While it plays, two spilled liquids soak in; the
 * lighter one spreads over the groundwater, the heavier one sinks and pools,
 * then vapours rise and gather under the slab. The metals stay put. Still, it
 * shows every final state, with arrows for the movements.
 */
export function SoilDrawing() {
  return (
    <svg
      viewBox="0 0 360 414"
      role="img"
      aria-labelledby="aat-sol-title aat-sol-desc"
    >
      <title id="aat-sol-title">Ce que devient un polluant dans le sol</title>
      <desc id="aat-sol-desc">
        {fr(
          "Coupe d’un terrain, de la dalle d’un ancien atelier jusqu’à une couche peu perméable, sous la nappe d’eau souterraine. Dans la cour, deux liquides renversés s’infiltrent dans la terre. Près de la surface, des métaux restent en général dans la terre. Le liquide plus léger que l’eau s’étale sur la nappe. Le liquide plus lourd que l’eau descend jusqu’à la couche peu perméable. Des vapeurs remontent et s’accumulent sous la dalle de l’atelier.",
        )}
      </desc>

      {/* The layers of the section. */}
      <rect className={styles.soil} x={LEFT} y={GROUND} width={RIGHT - LEFT} height={WATER - GROUND} />
      <rect className={styles.water} x={LEFT} y={WATER} width={RIGHT - LEFT} height={CLAY - WATER} />
      <rect className={styles.clay} x={LEFT} y={CLAY} width={RIGHT - LEFT} height={BOTTOM - CLAY} />
      <path
        className={styles.waterTop}
        d={`M${LEFT} ${WATER}q11 -3 22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0`}
      />
      {[
        [40, 318],
        [118, 304],
        [70, 338],
      ].map(([x, y]) => (
        <path key={x} className={styles.wave} d={`M${x} ${y}q5 -3 10 0t10 0`} />
      ))}
      {[
        [196, 372],
        [246, 386],
        [300, 368],
        [326, 394],
        [218, 398],
      ].map(([x, y]) => (
        <line key={x} className={styles.clayLine} x1={x} y1={y} x2={x + 22} y2={y} />
      ))}
      {[
        [120, 222],
        [150, 200],
        [262, 218],
        [300, 196],
        [230, 206],
      ].map(([x, y]) => (
        <ellipse key={x} className={styles.pebble} cx={x} cy={y} rx="4" ry="2.6" />
      ))}
      <line className={styles.ground} x1={LEFT} y1={GROUND} x2={RIGHT} y2={GROUND} />

      {/* The old workshop on its concrete slab. */}
      <path
        className={styles.roof}
        d={`M10 54V30L62 48V30L114 48V30L166 48V54Z`}
      />
      <line className={styles.glass} x1="62" y1="31" x2="62" y2="47" />
      <line className={styles.glass} x1="114" y1="31" x2="114" y2="47" />
      <rect className={styles.wall} x="10" y="54" width="156" height={GROUND - 54} />
      <rect className={styles.slab} x={LEFT} y={GROUND} width="164" height={SLAB - GROUND} />
      <text className={styles.strong} x="88" y="80" textAnchor="middle">
        Ancien atelier
      </text>
      <text x="18" y="99">
        Dalle
      </text>

      {/* Two liquids spilled in the yard. */}
      <text x="256" y="40" textAnchor="middle">
        Produits renversés
      </text>
      <text className={styles.strong} x="215" y="62" textAnchor="middle">
        Plus lourd
      </text>
      <text className={styles.strong} x="215" y="76" textAnchor="middle">
        que l’eau
      </text>
      <text className={styles.strong} x="297" y="62" textAnchor="middle">
        Plus léger
      </text>
      <text className={styles.strong} x="297" y="76" textAnchor="middle">
        que l’eau
      </text>
      <rect className={styles.drumHeavy} {...drum(198)} rx="3" />
      <line className={styles.hoopHeavy} x1="209" y1="85" x2="209" y2="103" />
      <line className={styles.hoopHeavy} x1="221" y1="85" x2="221" y2="103" />
      <ellipse className={styles.mouth} cx="198" cy="94" rx="3" ry="9" />
      <path className={styles.heavy} d="M172 104C177 99.5 194 99.5 199 103L199 104Z" />
      <rect className={styles.drumLight} {...drum(280)} rx="3" />
      <line className={styles.hoopLight} x1="291" y1="85" x2="291" y2="103" />
      <line className={styles.hoopLight} x1="303" y1="85" x2="303" y2="103" />
      <ellipse className={styles.mouth} cx="314" cy="94" rx="3" ry="9" />
      <path className={styles.light} d="M313 103C318 99.5 337 99.5 342 104L313 104Z" />

      {/* Metals stay in the soil near the surface. */}
      {GRAINS.map((point) => (
        <polygon key={point.join()} className={styles.metal} points={grain(point)} />
      ))}
      <text className={styles.strong} x="256" y="162" textAnchor="middle">
        Métaux
      </text>
      <text x="256" y="178" textAnchor="middle">
        restent en général
      </text>
      <text x="256" y="194" textAnchor="middle">
        dans la terre
      </text>

      {/* Both liquids soak down through the soil. */}
      <g className={styles.seep}>
        <path
          className={styles.stainHeavy}
          d={`M176 ${GROUND}C172 150 170 200 177 ${WATER - 4}Q${HEAVY_X} ${WATER + 4} 195 ${WATER - 4}C201 200 199 150 196 ${GROUND}Z`}
        />
        <path className={styles.dropsHeavy} d={`M${HEAVY_X} 109V${WATER - 4}`} />
      </g>
      <g className={styles.seep}>
        <path
          className={styles.stainLight}
          d={`M318 ${GROUND}C314 150 313 196 319 ${WATER - 12}Q${LIGHT_X} ${WATER - 4} 337 ${WATER - 12}C343 196 342 150 338 ${GROUND}Z`}
        />
        <path className={styles.dropsLight} d={`M${LIGHT_X} 109V214`} />
        <polygon className={styles.headLight} points={`${LIGHT_X},230 ${LIGHT_X - 6},219 ${LIGHT_X + 6},219`} />
      </g>

      {/* The lighter liquid spreads over the groundwater. */}
      <path
        className={styles.lens}
        d={`M238 ${WATER}C262 233 300 231.5 ${RIGHT} 232L${RIGHT} 248C300 248.5 262 247 238 ${WATER}Z`}
      />
      <polygon className={styles.lensArrow} points={`222,${WATER} 233,${WATER - 6} 233,${WATER + 6}`} />
      <text x="350" y="268" textAnchor="end">
        s’étale sur la nappe
      </text>

      {/* The heavier liquid sinks through it and pools on the layer below. */}
      <g className={styles.sink}>
        <path className={styles.dropsHeavy} d={`M${HEAVY_X} ${WATER + 6}V322`} />
        <polygon className={styles.headHeavy} points={`${HEAVY_X},337 ${HEAVY_X - 6},326 ${HEAVY_X + 6},326`} />
      </g>
      <path
        className={styles.pool}
        d={`M138 ${CLAY}C142 342 160 339.5 ${HEAVY_X} 339.5C212 339.5 230 342 234 ${CLAY}Z`}
      />
      <text x="198" y="302">
        descend jusqu’à la
      </text>
      <text x="198" y="318">
        couche peu perméable
      </text>

      {/* Vapours rise and gather under the slab. */}
      <g className={styles.cloud}>
        <path
          className={styles.gas}
          d={`M12 ${SLAB + 1}H166V129C152 133 138 129 124 132C110 135 96 129 82 132C68 135 54 129 40 132C30 134 20 131 12 131Z`}
        />
        {GATHERED.map(([x, y]) => (
          <circle key={x} className={styles.bubble} cx={x} cy={y} r="2.6" />
        ))}
      </g>
      <g className={styles.vapour}>
        {VAPOURS.map(({ d, tip: [x, y], angle }) => (
          <g key={d}>
            <path className={styles.bubbleOut} d={d} />
            <path className={styles.bubbleIn} d={d} />
            <polygon
              className={styles.headVapour}
              points={HEAD}
              transform={`translate(${x} ${y}) rotate(${angle})`}
            />
          </g>
        ))}
      </g>
      <text className={styles.strong} x="14" y="160">
        Vapeurs
      </text>
      <text x="14" y="176">
        remontent et
      </text>
      <text x="14" y="192">
        s’accumulent
      </text>
      <text x="14" y="208">
        sous la dalle
      </text>

      {/* The names of the layers. */}
      <text className={styles.layer} x="14" y="232">
        Terre
      </text>
      <text className={styles.layer} x="14" y="268">
        Nappe d’eau souterraine
      </text>
      <text className={styles.layer} x="14" y="374">
        Couche peu perméable
      </text>
      <text className={styles.layer} x="14" y="390">
        (l’eau la traverse mal)
      </text>
    </svg>
  );
}
