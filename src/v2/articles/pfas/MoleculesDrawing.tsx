import { fr } from "@/v2/lib/typo";
import styles from "./drawing.module.css";

type Element = "C" | "F" | "O" | "H";
type Atom = { element: Element; x: number; y: number };
type Bond = { x1: number; y1: number; x2: number; y2: number; double?: boolean };

// All three molecules share one scale and one grid: the carbon of the acid end
// sits at X0 and every further carbon one bond to its right, so their lengths
// compare at a glance.
const BOND = 30;
const X0 = 52;
// The two oxygens of the acid end sit at 60° from the chain.
const RISE = Math.round(BOND * Math.sin(Math.PI / 3) * 10) / 10;
const O_H = 22;
const DOUBLE_GAP = 2.6;

const RADIUS: Record<Element, number> = { C: 9, F: 8.5, O: 8.5, H: 7 };
const DISC: Record<Element, string> = {
  C: styles.carbon,
  F: styles.fluorine,
  O: styles.oxygen,
  H: styles.hydrogen,
};
const LETTER: Record<Element, string> = {
  C: styles.onDark,
  F: styles.onLight,
  O: styles.onDark,
  H: styles.onLight,
};

/**
 * One perfluorinated acid, ball-and-stick, flattened: at the left the acid end
 * (a carbon with =O and –O–H), then `carbons - 1` carbons, each with a fluorine
 * above and below, the last one with a third fluorine at the end of the chain.
 */
function molecule(carbons: number, y: number) {
  const atoms: Atom[] = [];
  const bonds: Bond[] = [];
  const link = (a: Atom, b: Atom, double = false) =>
    bonds.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, double });

  const acid: Atom = { element: "C", x: X0, y };
  const oxo: Atom = { element: "O", x: X0 - BOND / 2, y: y - RISE };
  const hydroxyl: Atom = { element: "O", x: X0 - BOND / 2, y: y + RISE };
  const hydrogen: Atom = { element: "H", x: hydroxyl.x - O_H, y: hydroxyl.y };
  atoms.push(acid, oxo, hydroxyl, hydrogen);
  link(acid, oxo, true);
  link(acid, hydroxyl);
  link(hydroxyl, hydrogen);

  let previous = acid;
  for (let index = 1; index < carbons; index += 1) {
    const x = X0 + index * BOND;
    const carbon: Atom = { element: "C", x, y };
    const fluorines: Atom[] = [
      { element: "F", x, y: y - BOND },
      { element: "F", x, y: y + BOND },
    ];
    if (index === carbons - 1) fluorines.push({ element: "F", x: x + BOND, y });
    atoms.push(carbon, ...fluorines);
    link(previous, carbon);
    for (const fluorine of fluorines) link(carbon, fluorine);
    previous = carbon;
  }
  return { atoms, bonds };
}

// A double bond is drawn as two thinner parallel sticks.
function sticks({ double, ...bond }: Bond) {
  if (!double) return [bond];
  const dx = bond.x2 - bond.x1;
  const dy = bond.y2 - bond.y1;
  const length = Math.hypot(dx, dy);
  const ox = Math.round((-dy / length) * DOUBLE_GAP * 100) / 100;
  const oy = Math.round((dx / length) * DOUBLE_GAP * 100) / 100;
  return [1, -1].map((side) => ({
    x1: bond.x1 + side * ox,
    y1: bond.y1 + side * oy,
    x2: bond.x2 + side * ox,
    y2: bond.y2 + side * oy,
  }));
}

const MOLECULES = [
  { name: "PFOA", label: "chaîne longue", carbons: 8, y: 66 },
  { name: "PFBA", label: "chaîne courte", carbons: 4, y: 175 },
  { name: "TFA", label: "l’un des plus petits", carbons: 2, y: 284 },
].map((entry) => ({ ...entry, ...molecule(entry.carbons, entry.y) }));

const LEGEND: [Element, string][] = [
  ["C", "Carbone"],
  ["F", "Fluor"],
  ["O", "Oxygène"],
  ["H", "Hydrogène"],
];
const LEGEND_X = 228;
const LEGEND_Y = MOLECULES[1].y - 30;

// The arrow points at the lower carbon-fluorine bond of the TFA, from the right.
const TFA = MOLECULES[2];
const TARGET_X = X0 + BOND + 4;
const ARROW_Y = TFA.y + 15;
const LABEL_X = 146;

function AtomDisc({ element, x, y }: Atom) {
  return (
    <g>
      <circle className={DISC[element]} cx={x} cy={y} r={RADIUS[element]} />
      <text className={`${styles.letter} ${LETTER[element]}`} x={x} y={y + 4.2}>
        {element}
      </text>
    </g>
  );
}

/**
 * Three perfluorinated acids side by side at the same scale, longest on top:
 * PFOA (8 carbons), PFBA (4) and TFA (2). Carbons are dark discs, fluorines
 * yellow, oxygens coral, the hydrogen white. An arrow names one
 * carbon-fluorine bond. Static.
 */
export function MoleculesDrawing() {
  return (
    <svg
      viewBox="0 0 360 330"
      role="img"
      aria-labelledby="pfas-mol-title pfas-mol-desc"
    >
      <title id="pfas-mol-title">Trois PFAS dessinés à la même échelle</title>
      <desc id="pfas-mol-desc">
        {fr(
          "Trois molécules de PFAS à la même échelle, de la plus longue à la plus courte : le PFOA, le PFBA et le TFA. Chacune a une chaîne d’atomes de carbone entourés d’atomes de fluor. Le PFOA compte 8 atomes de carbone, le PFBA 4 et le TFA 2. Au bout de chaque chaîne, un carbone porte deux atomes d’oxygène, dont l’un porte un atome d’hydrogène. Une flèche montre une liaison entre un carbone et un fluor : elle compte parmi les plus stables de la chimie.",
        )}
      </desc>

      {MOLECULES.map(({ name, label, carbons, y, atoms, bonds }) => (
        <g key={name}>
          <text x="8" y={y - 48}>
            <tspan className={styles.name}>{name}</tspan>
            {` · ${label} · ${carbons} atomes de carbone`}
          </text>
          {bonds.flatMap((bond, index) =>
            sticks(bond).map((stick, side) => (
              <line
                key={`${index}-${side}`}
                className={bond.double ? styles.double : styles.stick}
                {...stick}
              />
            )),
          )}
          {atoms.map((atom) => (
            <AtomDisc key={`${atom.x}-${atom.y}`} {...atom} />
          ))}
        </g>
      ))}

      {/* Which colour is which atom. */}
      {LEGEND.map(([element, word], index) => {
        const y = LEGEND_Y + index * 20;
        return (
          <g key={element}>
            <AtomDisc element={element} x={LEGEND_X} y={y} />
            <text x={LEGEND_X + 15} y={y + 4.5}>
              {word}
            </text>
          </g>
        );
      })}

      {/* One carbon-fluorine bond, named. */}
      <line
        className={styles.halo}
        x1={TARGET_X + 8}
        y1={ARROW_Y}
        x2={LABEL_X - 8}
        y2={ARROW_Y}
      />
      <line
        className={styles.arrow}
        x1={TARGET_X + 8}
        y1={ARROW_Y}
        x2={LABEL_X - 8}
        y2={ARROW_Y}
      />
      <polygon
        className={styles.arrowHead}
        points={`${TARGET_X},${ARROW_Y} ${TARGET_X + 10},${ARROW_Y - 5} ${TARGET_X + 10},${ARROW_Y + 5}`}
      />
      <text className={styles.strong} x={LABEL_X} y={ARROW_Y - 12}>
        {fr("Liaison carbone-fluor :")}
      </text>
      <text x={LABEL_X} y={ARROW_Y + 4.5}>
        parmi les plus stables
      </text>
      <text x={LABEL_X} y={ARROW_Y + 21}>
        de la chimie
      </text>
    </svg>
  );
}
