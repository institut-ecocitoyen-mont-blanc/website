"use client";

import { useState } from "react";
import { fr } from "@/v2/lib/typo";
import { ax } from "../kit/ax";
import { Figure, Ref } from "../kit/figure";
import styles from "./figures.module.css";

// A hair is about 70 µm thick. It fills the drawing, so the scale follows.
const HAIR = 70;
const PX_PER_UM = 98 / (HAIR / 2);

// The slider is logarithmic: 50 µm on the left, 0.05 µm on the right.
const toDiameter = (value: number) => 50 * Math.pow(10, (-3 * value) / 1000);
const toValue = (diameter: number) =>
  Math.round((1000 * Math.log10(50 / diameter)) / 3);

const PRESETS: [name: string, diameter: number][] = [
  ["Poussière visible", 50],
  ["PM10", 10],
  ["PM2,5", 2.5],
  ["Ultrafine", 0.1],
];

const STOPS = [
  ["Nez et gorge", "Le premier filtre"],
  ["Bronches", "Les conduits qui mènent aux poumons"],
  ["Alvéoles", "Les petits sacs où l’air rencontre le sang"],
  ["Sang", "Vers le cœur et les autres organes"],
];

// Where a particle of this size stops, in a simplified picture after Anses.
const describe = (
  diameter: number,
): [stop: number, name: string, text: string] =>
  diameter > 10
    ? [0, "Grosse poussière", "Le nez et la gorge l’arrêtent."]
    : diameter > 2.5
      ? [
          1,
          "PM10",
          "Le nez et la gorge en retiennent la plupart. Certaines atteignent les bronches.",
        ]
      : diameter > 0.1
        ? [
            2,
            "PM2,5",
            "Elle descend jusqu’aux alvéoles, tout au fond des poumons.",
          ]
        : [
            3,
            "Particule ultrafine",
            "Elle peut traverser la paroi des alvéoles et passer dans le sang.",
          ];

const trim = (value: number, digits: number) =>
  value.toLocaleString("fr-FR", { maximumFractionDigits: digits });
const size = (diameter: number) =>
  diameter >= 10
    ? trim(diameter, 0)
    : diameter >= 1
      ? trim(diameter, 1)
      : trim(diameter, 2);

export function SizeFigure() {
  const [value, setValue] = useState(0);
  const preset = PRESETS.find(([, diameter]) => toValue(diameter) === value);
  const diameter = preset ? preset[1] : toDiameter(value);
  const radius = (diameter / 2) * PX_PER_UM;
  const tiny = radius < 1.3;
  const [stop, name, text] = describe(diameter);
  const ratio = HAIR / diameter;

  return (
    <Figure
      title="Faites rétrécir la particule"
      caption={
        <>
          Le cheveu et la particule sont dessinés à la même échelle. Le trajet
          dans le corps est un schéma simplifié, d’après l’Anses.
          <Ref n={3} />
        </>
      }
    >
      <div className={styles.grid}>
        <svg
          viewBox="0 0 300 232"
          role="img"
          aria-label="Une particule dessinée à la même échelle qu’un cheveu vu en coupe"
        >
          <circle className={styles.hair} cx="150" cy="122" r="98" />
          <text className={styles.svgtxt} x="150" y="14" textAnchor="middle">
            Un cheveu vu en coupe (70 µm)
          </text>
          {tiny && <circle className={styles.ring} cx="150" cy="122" r="10" />}
          <circle
            className={styles.dot}
            cx="150"
            cy="122"
            r={Math.max(radius, 1.3).toFixed(2)}
          />
        </svg>
        <ol
          className={styles.route}
          aria-label="Jusqu’où la particule descend dans le corps"
        >
          {STOPS.map(([place, detail], index) => (
            <li
              key={place}
              className={[
                index <= stop && styles.on,
                index === stop && styles.stop,
                index === stop && stop === 3 && styles.last,
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <b>{place}</b>
              <span>{detail}</span>
            </li>
          ))}
        </ol>
      </div>
      <label className={ax("tag label")} htmlFor="taille-particule">
        Taille de la particule
      </label>
      <input
        id="taille-particule"
        className={ax("range")}
        type="range"
        min={0}
        max={1000}
        step={1}
        value={value}
        aria-valuetext={`${size(diameter)} micromètres, ${name}`}
        onChange={(event) => setValue(Number(event.target.value))}
      />
      <div className={ax("ends")}>
        <span>{fr("50 µm")}</span>
        <span>{fr("0,05 µm")}</span>
      </div>
      <div className={ax("presets")}>
        {PRESETS.map(([label, presetDiameter]) => (
          <button
            key={label}
            type="button"
            className={ax("preset")}
            aria-pressed={toValue(presetDiameter) === value}
            onClick={() => setValue(toValue(presetDiameter))}
          >
            {label}
          </button>
        ))}
      </div>
      <output
        className={ax("readout")}
        htmlFor="taille-particule"
        aria-live="polite"
      >
        <b className={ax("big")}>{fr(`${size(diameter)} µm`)}</b>
        <strong>{name}</strong>.{" "}
        {fr(
          `${trim(ratio, ratio >= 10 ? 0 : 1)} fois plus fine qu’un cheveu. ${text}`,
        )}
        {tiny && " À cette échelle, elle est plus petite que le point dessiné."}
      </output>
    </Figure>
  );
}
