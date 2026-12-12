"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { fr } from "@/v2/lib/typo";
import { ax } from "../kit/ax";
import { Figure, Ref } from "../kit/figure";
import styles from "./figures.module.css";

type Point = { x: number; y: number };
type Box = { x: number; y: number; w: number; h: number };

// The plot is 30 m by 20 m (600 m²), drawn at 10 units per metre. It is cut
// into 2 m cells: a sample is taken at the centre of a cell.
const WIDTH = 30;
const HEIGHT = 20;
const CELL = 2;
const COLS = WIDTH / CELL;
const ROWS = HEIGHT / CELL;
const UNIT = 10;
const SAMPLES = 3;

const WORKSHOP: Box = { x: 2, y: 2, w: 14, h: 8 };
const GARDEN_FROM = 12;
// What the archive plan shows: a buried tank and a pit.
const TANK: Box = { x: 19.2, y: 12.7, w: 3.6, h: 1.8 };
const PIT: Box = { x: 6, y: 4, w: 4, h: 2 };

// The old leak: a disc of 3 m radius around the tank. Its place is fixed, so
// the server and the browser draw the same plot. Seven cell centres fall
// inside it, which is its area: 28 m², 4.7 % of the plot.
const STAIN = { x: 21, y: 13.6, r: 3 };

// Square sampling grids, with the spacings the national methodology gives as
// markers. `chance` is geometry: the share of a grid square lying within 3 m
// of a node, that is, how often a stain of that radius, anywhere, holds one.
const GRIDS = [
  { pitch: 20, chance: 7 },
  { pitch: 10, chance: 28 },
  { pitch: 5, chance: 95 },
];

const MODES = [
  ["aveugle", "À l’aveugle"],
  ["archive", "Lire l’enquête historique"],
  ["grille", "Quadriller"],
] as const;
type Mode = (typeof MODES)[number][0];

const STEPS = new Map<string, [columns: number, rows: number]>([
  ["ArrowLeft", [-1, 0]],
  ["ArrowRight", [1, 0]],
  ["ArrowUp", [0, -1]],
  ["ArrowDown", [0, 1]],
]);

const centre = (cell: number): Point => ({
  x: (cell % COLS) * CELL + CELL / 2,
  y: Math.floor(cell / COLS) * CELL + CELL / 2,
});
/** Metres between a sample and the edge of the stain. Negative inside it. */
const gap = (point: Point) =>
  Math.hypot(point.x - STAIN.x, point.y - STAIN.y) - STAIN.r;
const inStain = (point: Point) => gap(point) <= 0;
const within = (point: Point, box: Box, margin = 0) =>
  point.x > box.x - margin &&
  point.x < box.x + box.w + margin &&
  point.y > box.y - margin &&
  point.y < box.y + box.h + margin;
const zone = (point: Point) =>
  within(point, WORKSHOP)
    ? "Atelier"
    : point.y > GARDEN_FROM
      ? "Jardin"
      : "Cour";

/** Positions of the grid nodes along one side of the plot, centred on it. */
const along = (size: number, pitch: number) => {
  const first = (size % pitch || pitch) / 2;
  return Array.from(
    { length: Math.ceil((size - first) / pitch) },
    (_, index) => first + index * pitch,
  );
};

const px = (metres: number) => metres * UNIT;
const metres = (value: number) =>
  value.toLocaleString("fr-FR", {
    minimumFractionDigits: value < 10 ? 1 : 0,
    maximumFractionDigits: value < 10 ? 1 : 0,
  });
const COUNT = ["Aucun", "Un", "Deux", "Trois"];

export function SamplingFigure() {
  const [mode, setMode] = useState<Mode>("aveugle");
  const [picks, setPicks] = useState<number[]>([]);
  const [revealed, setRevealed] = useState(false);
  // The two other ways to play are offered once the stain has been seen.
  const [played, setPlayed] = useState(false);
  const [mesh, setMesh] = useState(0);
  const [cursor, setCursor] = useState(0);
  const cells = useRef<(HTMLButtonElement | null)[]>([]);

  const grid = GRIDS[mesh];
  const columns = along(WIDTH, grid.pitch);
  const rows = along(HEIGHT, grid.pitch);
  const samples =
    mode === "grille"
      ? rows.flatMap((y) => columns.map((x) => ({ x, y })))
      : picks.map(centre);
  const hits = samples.filter(inStain).length;
  const placing = mode !== "grille" && !revealed;
  const shown = mode === "grille" || revealed;
  const ready = picks.length === SAMPLES;

  const start = (next: Mode) => {
    setMode(next);
    setPicks([]);
    setRevealed(false);
  };
  const toggle = (cell: number) =>
    setPicks((current) =>
      current.includes(cell)
        ? current.filter((pick) => pick !== cell)
        : current.length < SAMPLES
          ? [...current, cell]
          : current,
    );
  const act = () => {
    if (revealed) start(mode);
    else if (ready) {
      setRevealed(true);
      setPlayed(true);
    }
  };
  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = STEPS.get(event.key);
    if (!step) return;
    event.preventDefault();
    const column = Math.min(COLS - 1, Math.max(0, (cursor % COLS) + step[0]));
    const row = Math.min(
      ROWS - 1,
      Math.max(0, Math.floor(cursor / COLS) + step[1]),
    );
    const next = row * COLS + column;
    setCursor(next);
    cells.current[next]?.focus();
  };

  let big: string;
  let text: string;
  if (mode === "grille") {
    big = `${grid.chance} %`;
    text =
      `Maille de ${grid.pitch} m : ${samples.length} prélèvements sur cette parcelle, ` +
      `${hits === 0 ? "aucun dans la tache" : hits === 1 ? "dont un dans la tache" : `dont ${hits} dans la tache`}. ` +
      `Sur un grand terrain quadrillé tous les ${grid.pitch} m, une tache de 3 m de rayon est touchée ${grid.chance} fois sur 100.` +
      (grid.pitch === 5
        ? " Il a fallu 24 sondages pour trouver ce que le plan d’archive désignait d’emblée."
        : "");
  } else if (!revealed) {
    big = `${picks.length} / ${SAMPLES}`;
    text =
      picks.length === SAMPLES
        ? "Trois prélèvements posés. Révélez la tache, ou touchez un prélèvement pour le retirer."
        : picks.length > 0
          ? `Encore ${SAMPLES - picks.length} à poser.`
          : mode === "archive"
            ? "Le plan d’archive situe une ancienne cuve enterrée, en bordure du jardin, et une fosse dans l’atelier. Replacez vos trois prélèvements."
            : "Touchez la parcelle pour poser un prélèvement. Au clavier : les flèches, puis Entrée.";
  } else if (mode === "archive") {
    big = hits > 0 ? "Touché" : "Manqué";
    text =
      hits > 0
        ? "La cuve a fui, et vous l’avez trouvée." +
          (picks.some((pick) => within(centre(pick), PIT, CELL))
            ? " Près de la fosse, rien : une source possible n’est pas toujours une pollution."
            : "") +
          " Un diagnostic procède ainsi : il prélève là où l’histoire du lieu désigne un risque, et vérifie le reste du terrain."
        : "Le plan désignait deux endroits à vérifier, la cuve et la fosse. C’est la cuve qui a fui : recommencez en posant un prélèvement dessus.";
  } else {
    const odds =
      "La tache couvre 28 m², soit 4,7 % de la parcelle : trois prélèvements posés au hasard";
    big = hits > 0 ? "Touché" : "Manqué";
    text =
      hits > 0
        ? `${COUNT[hits]} de vos prélèvements ${hits > 1 ? "sont tombés" : "est tombé"} dans la tache. Le hasard vous a servi. ${odds} ne la touchent qu’environ 1 fois sur 7.`
        : `Vos trois prélèvements sont passés à côté, le plus proche à ${metres(Math.min(...samples.map(gap)))} m de la tache. Le laboratoire ne trouverait rien, et l’on pourrait croire le terrain sain. ${odds} la manquent environ 6 fois sur 7.`;
  }

  return (
    <Figure
      title="Placez trois prélèvements"
      intro="Une fuite ancienne a imprégné le sol de cette parcelle de 600 m². Vous ne savez pas où. Posez trois prélèvements, puis révélez la tache."
      caption={
        <>
          Modèle simplifié. La parcelle, la fuite et les chiffres sont inventés
          pour montrer un principe. Une vraie tache n’est pas ronde et s’étend
          aussi en profondeur. Pour chercher une tache, un diagnostic ne s’en
          remet pas au hasard. Les chances affichées sont un calcul de géométrie
          : la part du terrain située à moins de 3 m d’un prélèvement. Pour le
          quadrillage : la part d’un carré de maille située à moins de 3 m d’un
          point. Les mailles de 20, 10 et 5 m sont les repères de la
          méthodologie nationale.
          <Ref n={5} />
        </>
      }
    >
      <div className={styles.plot}>
        <svg
          viewBox={`0 0 ${px(WIDTH)} ${px(HEIGHT)}`}
          role="img"
          aria-label={
            "Plan d’une parcelle de 30 mètres sur 20 : un atelier, une cour et un jardin." +
            (mode === "archive"
              ? " Le plan d’archive montre une ancienne cuve enterrée en bordure du jardin, à droite, et une fosse dans l’atelier."
              : "") +
            (shown
              ? " La tache apparaît en bordure du jardin, à droite, autour de l’ancienne cuve."
              : "")
          }
        >
          <rect className={styles.yard} width={px(WIDTH)} height={px(HEIGHT)} />
          <rect
            className={styles.garden}
            y={px(GARDEN_FROM)}
            width={px(WIDTH)}
            height={px(HEIGHT - GARDEN_FROM)}
          />
          <rect
            className={styles.workshop}
            x={px(WORKSHOP.x)}
            y={px(WORKSHOP.y)}
            width={px(WORKSHOP.w)}
            height={px(WORKSHOP.h)}
            rx="3"
          />
          <text className={styles.place} x="90" y="86">
            Atelier
          </text>
          <text className={styles.place} x="232" y="62">
            Cour
          </text>
          <text className={styles.place} x="72" y="170">
            Jardin
          </text>
          <path className={styles.scale} d="M236 196v-5m0 2.5h50m0 -2.5v5" />
          <text className={styles.scaletxt} x="261" y="188">
            5 m
          </text>

          {placing && (
            <path
              className={styles.lattice}
              d={
                Array.from(
                  { length: COLS - 1 },
                  (_, index) => `M${px((index + 1) * CELL)} 0V${px(HEIGHT)}`,
                ).join("") +
                Array.from(
                  { length: ROWS - 1 },
                  (_, index) => `M0 ${px((index + 1) * CELL)}H${px(WIDTH)}`,
                ).join("")
              }
            />
          )}

          {mode === "archive" && (
            <g className={styles.archive}>
              <rect
                x={px(PIT.x)}
                y={px(PIT.y)}
                width={px(PIT.w)}
                height={px(PIT.h)}
              />
              <text x={px(PIT.x + PIT.w) + 6} y={px(PIT.y + PIT.h / 2) + 4}>
                fosse
              </text>
              <rect
                x={px(TANK.x)}
                y={px(TANK.y)}
                width={px(TANK.w)}
                height={px(TANK.h)}
                rx="7"
              />
              <text
                x={px(TANK.x + TANK.w / 2)}
                y={px(TANK.y + TANK.h) + 16}
                textAnchor="middle"
              >
                cuve enterrée
              </text>
              <text x={px(WIDTH) - 8} y="16" textAnchor="end">
                plan d’archive
              </text>
            </g>
          )}

          {mode === "grille" && (
            <path
              className={styles.mesh}
              d={
                columns
                  .slice(1)
                  .map((x) => `M${px(x - grid.pitch / 2)} 0V${px(HEIGHT)}`)
                  .join("") +
                rows
                  .slice(1)
                  .map((y) => `M0 ${px(y - grid.pitch / 2)}H${px(WIDTH)}`)
                  .join("")
              }
            />
          )}

          {shown && (
            <circle
              className={styles.stain}
              cx={px(STAIN.x)}
              cy={px(STAIN.y)}
              r={px(STAIN.r)}
            />
          )}

          {samples.map((sample) => (
            <circle
              key={`${sample.x}-${sample.y}`}
              className={
                !shown
                  ? styles.sample
                  : inStain(sample)
                    ? styles.hit
                    : styles.miss
              }
              cx={px(sample.x)}
              cy={px(sample.y)}
              r={shown && inStain(sample) ? 5.5 : 4.5}
            />
          ))}
          <rect
            className={styles.edge}
            x="1"
            y="1"
            width={px(WIDTH) - 2}
            height={px(HEIGHT) - 2}
            rx="11"
          />
        </svg>

        {placing && (
          <div
            className={styles.cells}
            style={{
              gridTemplateColumns: `repeat(${COLS}, 1fr)`,
              gridTemplateRows: `repeat(${ROWS}, 1fr)`,
            }}
            role="group"
            aria-label="Parcelle découpée en cases de 2 mètres. Les flèches déplacent la case, Entrée ou Espace pose ou retire un prélèvement."
            onKeyDown={move}
          >
            {Array.from({ length: COLS * ROWS }, (_, cell) => {
              const point = centre(cell);
              const mark =
                mode !== "archive"
                  ? ""
                  : within(point, TANK, CELL / 2)
                    ? ", ancienne cuve enterrée"
                    : within(point, PIT, CELL / 2)
                      ? ", fosse"
                      : "";
              return (
                <button
                  key={cell}
                  ref={(node) => {
                    cells.current[cell] = node;
                  }}
                  type="button"
                  className={styles.cell}
                  tabIndex={cell === cursor ? 0 : -1}
                  aria-pressed={picks.includes(cell)}
                  aria-label={`${zone(point)}${mark}, colonne ${(cell % COLS) + 1}, rangée ${Math.floor(cell / COLS) + 1}`}
                  onFocus={() => setCursor(cell)}
                  onClick={() => toggle(cell)}
                />
              );
            })}
          </div>
        )}
      </div>

      <ul className={ax("legend")}>
        {!shown && (
          <li>
            <i style={{ background: "var(--ink)" }} />
            prélèvement
          </li>
        )}
        {shown && (
          <>
            <li>
              <i style={{ background: "var(--coral)" }} />
              prélèvement dans la tache
            </li>
            <li>
              <i
                style={{
                  background: "#fff",
                  boxShadow: "inset 0 0 0 2px var(--ink)",
                }}
              />
              prélèvement à côté
            </li>
            <li>
              <i style={{ background: "var(--coral)", opacity: 0.4 }} />
              sol imprégné par la fuite
            </li>
          </>
        )}
        {mode === "archive" && (
          <li>
            <i style={{ background: "var(--td)", opacity: 0.6 }} />
            plan d’archive
          </li>
        )}
      </ul>

      {mode === "grille" ? (
        <>
          <label className={ax("tag label")} htmlFor="maille-quadrillage">
            Maille du quadrillage
          </label>
          <input
            id="maille-quadrillage"
            className={ax("range")}
            type="range"
            min={0}
            max={GRIDS.length - 1}
            step={1}
            value={mesh}
            aria-valuetext={`Maille de ${grid.pitch} mètres, ${samples.length} prélèvements sur cette parcelle, ${grid.chance} % de chances de toucher la tache sur un grand terrain`}
            onChange={(event) => setMesh(Number(event.target.value))}
          />
          <div className={ax("ends")}>
            {GRIDS.map(({ pitch }) => (
              <span key={pitch}>{fr(`${pitch} m`)}</span>
            ))}
          </div>
        </>
      ) : (
        <button
          type="button"
          className={styles.go}
          aria-disabled={!revealed && !ready}
          onClick={act}
        >
          {revealed ? "Recommencer" : "Révéler la tache"}
        </button>
      )}

      <output className={ax("readout")} aria-live="polite">
        <b className={ax("big")}>{fr(big)}</b>
        {fr(text)}
      </output>

      {played && (
        <>
          <div className={ax("tag label")}>Rejouez autrement</div>
          <div className={ax("presets")}>
            {MODES.map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={ax("preset")}
                aria-pressed={mode === id}
                onClick={() => start(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </>
      )}
    </Figure>
  );
}
