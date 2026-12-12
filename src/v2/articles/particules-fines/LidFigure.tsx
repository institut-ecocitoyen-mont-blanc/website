"use client";

import { useEffect, useRef, useState } from "react";
import { fr } from "@/v2/lib/typo";
import { ax } from "../kit/ax";
import { Figure } from "../kit/figure";
import styles from "./figures.module.css";

// The valley is a trapezoid, 200 px wide at the floor and widening upwards.
const FLOOR = 330;
const TOP = 270; // height of the slopes, in px, drawn as 1 000 m
const WIDEN = 220 / TOP;
/** Cross-section of the valley below a height, in px². */
const area = (height: number) => 200 * height + WIDEN * height * height;
const heightFor = (section: number) =>
  (-200 + Math.sqrt(40000 + 4 * WIDEN * section)) / (2 * WIDEN);
const leftAt = (height: number) => 220 * (1 - height / TOP);
const widthAt = (height: number) => 200 + 2 * WIDEN * height;

// The same 84 particles every time: a seeded generator, so the server and the
// browser draw the same picture.
const PARTICLES = (() => {
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 84 }, () => ({
    a: random(),
    b: random(),
    phase: random() * 6.28,
    speed: 0.5 + random(),
  }));
})();

// A particle keeps its share of the air below the lid, so the cloud tightens
// evenly when the lid comes down. `time` adds a slow drift.
function position(
  particle: (typeof PARTICLES)[number],
  lid: number,
  time: number | null,
) {
  const height = Math.max(4, heightFor(particle.a * area(lid)));
  let x = leftAt(height) + 7 + particle.b * (widthAt(height) - 14);
  let y = FLOOR - height;
  if (time !== null) {
    x += Math.sin((time / 900) * particle.speed + particle.phase) * 3.2;
    y += Math.cos((time / 1100) * particle.speed + particle.phase) * 2.2;
    y = Math.min(FLOOR - 3, Math.max(FLOOR - lid + 4, y));
  }
  return { x: x.toFixed(1), y: y.toFixed(1) };
}

const PRESETS: [label: string, value: number][] = [
  ["Après-midi venteux", 0],
  ["Nuit d’hiver sans vent", 100],
];

const number = (value: number, digits = 0) =>
  value.toLocaleString("fr-FR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });

export function LidFigure() {
  const [strength, setStrength] = useState(0);
  const metres = 1000 - 8 * strength;
  const lid = (metres * TOP) / 1000;
  const lidY = FLOOR - lid;
  const x1 = leftAt(lid);
  const x2 = x1 + widthAt(lid);
  const factor = area(TOP) / area(lid);
  const times = number(factor, factor < 9.95 ? 1 : 0);
  const layers = 0.2 * Math.min(1, strength / 40);
  const lidOpacity = Math.min(1, strength / 12);

  // The drift is drawn outside React: 84 circles, sixty times a second.
  const dots = useRef<(SVGCircleElement | null)[]>([]);
  const currentLid = useRef(lid);
  useEffect(() => {
    currentLid.current = lid;
  }, [lid]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const draw = (time: number) => {
      PARTICLES.forEach((particle, index) => {
        const dot = dots.current[index];
        if (!dot) return;
        const { x, y } = position(particle, currentLid.current, time);
        dot.setAttribute("cx", x);
        dot.setAttribute("cy", y);
      });
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <Figure
      title="Abaissez le couvercle"
      intro="Les cheminées émettent exactement la même quantité de particules. Seule change la place dont elles disposent."
      caption="Schéma de principe. Les chiffres décrivent ce dessin, pas une mesure faite dans la vallée."
    >
      <svg
        className={styles.valley}
        viewBox="0 0 640 360"
        role="img"
        aria-label="Coupe d’une vallée : les particules se resserrent quand le couvercle d’air doux descend"
      >
        <polygon
          className={styles.warmair}
          points={`0,0 640,0 640,60 ${x2},${lidY} ${x1},${lidY} 0,60`}
          opacity={layers}
        />
        <polygon
          className={styles.coldair}
          points={`${x1},${lidY} ${x2},${lidY} 420,${FLOOR} 220,${FLOOR}`}
          opacity={layers}
        />
        <g>
          {PARTICLES.map((particle, index) => {
            const { x, y } = position(particle, lid, null);
            return (
              <circle
                key={index}
                ref={(node) => {
                  dots.current[index] = node;
                }}
                className={styles.pt}
                r="3.6"
                cx={x}
                cy={y}
              />
            );
          })}
        </g>
        <polygon className={styles.slope} points="0,60 220,330 0,330" />
        <polygon className={styles.slope} points="640,60 420,330 640,330" />
        <rect className={styles.ground} x="0" y="330" width="640" height="30" />
        <g className={styles.house}>
          <path d="M245 330v-20h-4l17-14 17 14h-4v20z" />
          <rect x="264" y="296" width="5" height="11" />
          <path d="M307 330v-20h-4l17-14 17 14h-4v20z" />
          <rect x="326" y="296" width="5" height="11" />
          <path d="M369 330v-20h-4l17-14 17 14h-4v20z" />
          <rect x="388" y="296" width="5" height="11" />
        </g>
        <line
          className={styles.lid}
          x1={x1}
          x2={x2}
          y1={lidY}
          y2={lidY}
          opacity={lidOpacity}
        />
        <text
          className={styles.lidtxt}
          x="320"
          y={lidY - 14}
          opacity={lidOpacity}
        >
          couvercle d’air plus doux
        </text>
      </svg>
      <ul className={ax("legend")}>
        <li>
          <i style={{ background: "#6b472b" }} />
          particules
        </li>
        <li>
          <i style={{ background: "var(--skyd)", opacity: 0.5 }} />
          air froid, bloqué au fond
        </li>
        <li>
          <i style={{ background: "var(--coral)", opacity: 0.6 }} />
          air plus doux, au-dessus
        </li>
      </ul>
      <label className={ax("tag label")} htmlFor="force-inversion">
        Force de l’inversion
      </label>
      <input
        id="force-inversion"
        className={ax("range")}
        type="range"
        min={0}
        max={100}
        step={1}
        value={strength}
        aria-valuetext={
          strength === 0
            ? "Pas de couvercle"
            : `Couvercle à ${metres} mètres, concentration multipliée par ${times}`
        }
        onChange={(event) => setStrength(Number(event.target.value))}
      />
      <div className={ax("ends")}>
        <span>Air brassé</span>
        <span>Forte inversion</span>
      </div>
      <div className={ax("presets")}>
        {PRESETS.map(([label, value]) => (
          <button
            key={label}
            type="button"
            className={ax("preset")}
            aria-pressed={value === strength}
            onClick={() => setStrength(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <output
        className={ax("readout")}
        htmlFor="force-inversion"
        aria-live="polite"
      >
        <b className={ax("big")}>× {strength === 0 ? "1" : times}</b>
        {fr(
          strength === 0
            ? "Pas de couvercle : l’air se mélange jusqu’en haut des versants. C’est le point de départ."
            : `Couvercle à ${number(metres)} m du sol. Les mêmes particules disposent de ${times} fois moins d’air : la concentration est multipliée par ${times}.`,
        )}
      </output>
    </Figure>
  );
}
