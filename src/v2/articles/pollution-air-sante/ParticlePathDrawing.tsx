import { fr } from "@/v2/lib/typo";
import styles from "./drawings.module.css";

// A head and torso in profile, facing left, cut at the waist.
const BODY =
  "M214 12C250 10 278 32 280 64C282 88 279 104 272 116C266 125 264 138 266 152C268 168 284 178 284 204L284 372L158 372C153 330 150 284 152 244C153 212 162 188 182 174L186 152L186 146C182 142 174 141 166 140C154 138 147 135 147 129C149 126 150 123 147 120C144 118 144 114 147 112C144 110 144 107 146 105C148 103 150 101 151 99L142 98C136 98 132 94 134 90C138 82 146 74 150 64C152 58 148 54 150 46C154 26 178 13 214 12Z";
const BRAIN =
  "M182 60C176 40 194 22 216 21C240 19 266 30 268 50C270 66 258 76 242 77L198 77C188 76 183 69 182 60Z";
const GYRI = [
  "M196 42C204 35 214 37 218 43",
  "M226 31C234 28 244 32 247 39",
  "M236 54C246 49 256 53 258 61",
  "M202 62C210 57 220 59 223 66",
];
const LUNG =
  "M226 168C252 166 278 190 278 230L278 300C278 312 270 318 258 318C236 314 214 314 198 316C188 316 184 308 184 300L184 222C184 196 202 172 226 168Z";
const HEART =
  "M186 276C198 270 210 280 207 294C204 308 190 318 178 323C166 315 158 303 160 290C162 278 176 272 186 276Z";

// The air goes in by the nose, down the throat and the windpipe.
const AIRWAY =
  "M147 96C151 92 156 89.5 166 89L200 88.5C213 88.5 220 95 220 108L220 198";
const RINGS = [136, 148, 172, 184];
// The bronchi branch in the lung and end in clusters of alveoli.
const BRONCHI =
  "M220 196C216 206 205 212 203 226L196 252M203 226L214 256M220 196C224 206 238 212 243 226L238 258M243 226L258 248";
const ENDS = [
  [196, 252],
  [214, 256],
  [238, 258],
  [258, 248],
];
const CLUSTER = [
  [-4.5, 3.5],
  [4.5, 3.5],
  [0, 8],
  [-5, 11.5],
  [5, 11.5],
];

// The blood goes from the heart up the artery to the brain, comes back down
// the neck and passes along the alveoli before returning to the heart.
const ARTERY =
  "M186 278C184 254 176 236 176 214C176 190 192 176 195 152L198 110L200 77L202 62";
const VEIN =
  "M248 77L250 112L252 150C254 170 270 178 270 200L270 268C270 276 264 279 256 279L206 285";

// Where each size stops, in the still picture. The animated particles end
// their trip at the same places (drawings.module.css, @keyframes trip…).
const BIG = 4.5;
const MEDIUM = 3.2;
const FINE = 2.2;
const STILL = [
  { r: BIG, x: 172, y: 89 },
  { r: BIG, x: 220, y: 116 },
  { r: MEDIUM, x: 203, y: 224 },
  { r: MEDIUM, x: 242, y: 222 },
  { r: FINE, x: 257, y: 255 },
  { r: FINE, x: 212, y: 283 },
  { r: FINE, x: 202, y: 63 },
];
const TRIPS = [
  { r: BIG, className: styles.tripB1 },
  { r: BIG, className: styles.tripB2 },
  { r: MEDIUM, className: styles.tripM1 },
  { r: MEDIUM, className: styles.tripM2 },
  { r: FINE, className: styles.tripF1 },
  { r: FINE, className: styles.tripF2 },
  { r: FINE, className: styles.tripF3 },
];

// Labels on the left end at x 128, on the right start at x 294. Leaders stop
// at the edge of what they name, without a dot that could pass for a particle.
const LEFT = [
  { text: "Cerveau", y: 48, to: [183, 46] },
  { text: "Nez et gorge", y: 136, to: [213, 101] },
  { text: "Artère", y: 218, to: [174, 214] },
  { text: "Cœur", y: 304, to: [160, 298] },
];
const RIGHT = [
  { text: "Bronches", y: 214, to: [250, 231] },
  { text: "Alvéoles", y: 254, to: [267, 252] },
  { text: "Sang", y: 296, to: [267, 280] },
];

const LEGEND = [
  { r: BIG, text: "Grosses poussières", y: 346 },
  { r: MEDIUM, text: "Plus fines", y: 366 },
  { r: FINE, text: "Les plus fines", y: 386 },
];

/**
 * The path of particles through the body. The air goes in by the nose: the
 * big dust stops in the nose and throat, finer particles in the bronchi, the
 * finest in the alveoli, and from there into the blood, which carries them to
 * the heart and the brain. While it plays, the particles make the trip one
 * after the other. Still, each size is shown where it stops.
 */
export function ParticlePathDrawing() {
  return (
    <svg
      viewBox="0 0 360 396"
      role="img"
      aria-labelledby="pas-co-title pas-co-desc"
    >
      <title id="pas-co-title">Le trajet des particules dans le corps</title>
      <desc id="pas-co-desc">
        {fr(
          "Une tête et un buste de profil. L’air entre par le nez, descend par la gorge jusqu’aux bronches et aux alvéoles des poumons. Les grosses poussières s’arrêtent dans le nez et la gorge. Les particules plus fines s’arrêtent dans les bronches. Les plus fines atteignent les alvéoles, passent dans le sang et vont jusqu’au cœur et au cerveau.",
        )}
      </desc>

      <path className={styles.body} d={BODY} />
      <path className={styles.brain} d={BRAIN} />
      {GYRI.map((d) => (
        <path key={d} className={styles.gyrus} d={d} />
      ))}
      <path className={styles.lung} d={LUNG} />

      {/* The blood loop, under the airway where they cross. */}
      <path className={styles.vessel} d={ARTERY} />
      <path className={styles.vessel} d={VEIN} />
      <path className={styles.heart} d={HEART} />
      <polygon className={styles.vesselHead} points="197,124 192.5,133 201.5,133" />
      <polygon className={styles.vesselHead} points="251,136 246.5,127 255.5,127" />
      <polygon className={styles.vesselHead} points="226,281.6 235,277.2 235.8,286" />

      {/* The airway. */}
      <path className={styles.tubeOut} d={AIRWAY} />
      <path className={styles.bronchOut} d={BRONCHI} />
      {ENDS.flatMap(([x, y]) =>
        CLUSTER.map(([dx, dy]) => (
          <circle
            key={`${x}-${dx}-${dy}`}
            className={styles.alveolus}
            cx={x + dx}
            cy={y + dy}
            r="3.8"
          />
        )),
      )}
      <path className={styles.tubeIn} d={AIRWAY} />
      <path className={styles.bronchIn} d={BRONCHI} />
      {RINGS.map((y) => (
        <line key={y} className={styles.ring} x1="215" y1={y} x2="225" y2={y} />
      ))}
      <polygon className={styles.airHead} points="196,88.6 188,84.6 188,92.6" />
      <polygon className={styles.airHead} points="220,166 216,158 224,158" />

      {/* Each size where it stops. */}
      <g className={styles.still}>
        {STILL.map(({ r, x, y }) => (
          <circle key={`${x}-${y}`} className={styles.particle} cx={x} cy={y} r={r} />
        ))}
      </g>
      {TRIPS.map(({ r, className }) => (
        <g key={className} className={className}>
          <circle className={styles.particle} cx="0" cy="0" r={r} />
        </g>
      ))}

      {/* Air comes in by the nose. */}
      <line className={styles.air} x1="34" y1="100" x2="131" y2="100" />
      <polygon className={styles.airIn} points="141,100 130,94 130,106" />
      <text className={styles.strong} x="6" y="105">
        Air
      </text>

      {LEFT.map(({ text, y, to: [x2, y2] }) => (
        <g key={text}>
          <line className={styles.halo} x1="132" y1={y - 4} x2={x2} y2={y2} />
          <line className={styles.leader} x1="132" y1={y - 4} x2={x2} y2={y2} />
          <text x="128" y={y} textAnchor="end">
            {text}
          </text>
        </g>
      ))}
      {RIGHT.map(({ text, y, to: [x2, y2] }) => (
        <g key={text}>
          <line className={styles.halo} x1="290" y1={y - 4} x2={x2} y2={y2} />
          <line className={styles.leader} x1="290" y1={y - 4} x2={x2} y2={y2} />
          <text x="294" y={y}>
            {text}
          </text>
        </g>
      ))}

      {LEGEND.map(({ r, text, y }) => (
        <g key={text}>
          <circle className={styles.particle} cx="14" cy={y - 4.5} r={r} />
          <text x="26" y={y}>
            {text}
          </text>
        </g>
      ))}
    </svg>
  );
}
