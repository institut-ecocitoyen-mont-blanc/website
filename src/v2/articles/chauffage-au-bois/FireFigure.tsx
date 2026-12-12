"use client";

import { useState } from "react";
import { fr } from "@/v2/lib/typo";
import { ax } from "../kit/ax";
import { Figure, Ref } from "../kit/figure";
import { APPLIANCES, HABITS, type Appliance } from "./data";
import styles from "./figure.module.css";

// Every appliance delivers the same heat to the home: 100 kWh, or 0.36 GJ.
const HEAT_GJ = 0.36;

/** Grams of particles emitted to deliver that heat: factor ÷ efficiency. */
const emitted = (appliance: Appliance) =>
  (appliance.factor / appliance.efficiency) * HEAT_GJ;

const byId = (id: string) => APPLIANCES.find((item) => item.id === id)!;
const OPEN = emitted(byId("ouverte"));
const LOG_STOVE = emitted(byId("performant"));
const PELLET_STOVE = emitted(byId("poele-granules"));

// One dot is 10 g, on a linear scale. The frame holds the largest quantity
// drawn: the open fireplace, or a log appliance at the top of its widest
// « jusqu’à » range.
const GRAMS_PER_DOT = 10;
const COLUMNS = 30;
const WIDEST = Math.max(...HABITS.map((habit) => habit.upTo));
const LARGEST = Math.max(
  ...APPLIANCES.map(
    (item) => emitted(item) * (item.kind === "buches" ? WIDEST : 1),
  ),
);
const ROWS = Math.ceil(LARGEST / GRAMS_PER_DOT / COLUMNS);
const CELLS = COLUMNS * ROWS;
const STEP = 10;
const RADIUS = 3.7;

// The frame fills from the bottom row up, left to right.
const DOTS = Array.from({ length: CELLS }, (_, index) => ({
  cx: (index % COLUMNS) * STEP + STEP / 2,
  cy: (ROWS - 1 - Math.floor(index / COLUMNS)) * STEP + STEP / 2,
}));

// Numbers are grouped by hand, so the server and every browser write the
// same string.
const NBSP = String.fromCharCode(160);
const group = (value: number) =>
  String(value).replace(/\B(?=(\d{3})+$)/g, NBSP);

/** Two significant figures: these are inventory means, not measurements. */
function rounded(value: number) {
  const unit = Math.pow(10, Math.max(0, Math.floor(Math.log10(value)) - 1));
  return group(Math.round(value / unit) * unit);
}

/** A ratio the way it is said aloud: « 250 », « 47 », « 1,7 ». */
function times(ratio: number) {
  if (ratio >= 100) return group(Math.round(ratio / 10) * 10);
  if (ratio >= 3) return String(Math.round(ratio));
  return ratio.toFixed(1).replace(".", ",");
}

function compare(appliance: Appliance, grams: number) {
  if (appliance.kind === "ouvert")
    return `${times(grams / LOG_STOVE)} fois plus qu’un poêle à bûches performant et ${times(grams / PELLET_STOVE)} fois plus qu’un poêle à granulés`;
  const less = `${times(OPEN / grams)} fois moins qu’une cheminée ouverte`;
  return appliance.kind === "buches"
    ? `${less} et ${times(grams / PELLET_STOVE)} fois plus qu’un poêle à granulés`
    : less;
}

export function FireFigure({
  refs,
}: {
  /** Numbers of the article's sources the caption points to. */
  refs: { factors: number; efficiency: number; old: number; habits: number };
}) {
  const [at, setAt] = useState(1);
  const [habitId, setHabitId] = useState<string | null>(null);
  const appliance = APPLIANCES[at];
  const grams = emitted(appliance);
  const habit = HABITS.find((item) => item.id === habitId) ?? null;
  const applied = habit && appliance.kind === "buches" ? habit : null;

  // Solid dots, to a tenth of a dot: the last one shrinks to the remainder.
  const dots = Math.round((grams / GRAMS_PER_DOT) * 10) / 10;
  const full = Math.floor(dots);
  const part = dots - full;
  const solid = part > 0.04 ? full + 1 : full;
  // Hollow dots: how far the range of the chosen habit can reach.
  const reach = applied
    ? Math.min(CELLS, Math.round(dots * applied.upTo))
    : solid;

  const amount = rounded(grams);
  const count = Math.max(1, Math.round(dots));
  const label = `${appliance.name} : environ ${amount} grammes de particules, soit ${count} ${count > 1 ? "points" : "point"} de 10 grammes dans un cadre de ${CELLS}.${
    applied
      ? ` Des points creux vont jusqu’à ${applied.upTo} fois plus : ${applied.label.toLowerCase()}.`
      : ""
  }`;

  return (
    <Figure
      title="Votre feu, vos fumées"
      intro={`Choisissez un appareil, puis une façon de faire. Chaque point représente 10 g de particules émises pour apporter la même chaleur au logement, soit 100${NBSP}kWh. C’est ce que fournit un radiateur électrique de 1${NBSP}000 watts en 100 heures.`}
      caption={
        <>
          Calcul fait pour cet article à partir de deux valeurs publiées. On
          divise les particules émises par unité d’énergie du bois brûlé, selon
          le CITEPA,
          <Ref n={refs.factors} /> par le rendement moyen de l’appareil, selon
          l’ADEME.
          <Ref n={refs.efficiency} /> Pour les appareils anciens, le calcul
          prend par hypothèse le rendement moyen des appareils remplacés dans la
          vallée, selon le rapport DECOMBIO.
          <Ref n={refs.old} /> Les valeurs du CITEPA sont des moyennes
          nationales d’inventaire. Elles comptent déjà un usage pour moitié au
          ralenti et ignorent l’allumage et l’extinction du feu. Un appareil
          réel peut donc s’en écarter nettement. Les points creux reportent sur
          ces moyennes des maxima publiés par l’ADEME,
          <Ref n={refs.habits} /> issus d’études différentes. Ces maxima ne se
          multiplient pas entre eux.
        </>
      }
    >
      <svg
        className={styles.grid}
        viewBox={`0 0 ${COLUMNS * STEP} ${ROWS * STEP}`}
        role="img"
        aria-label={label}
      >
        {DOTS.map((dot, index) => {
          const isFull = index < full;
          const isPart = index === full && solid > full;
          const isRange = !isFull && !isPart && index < reach;
          const radius = isFull
            ? RADIUS
            : isPart
              ? RADIUS * Math.sqrt(part)
              : isRange
                ? RADIUS - 0.6
                : 1.3;
          return (
            <circle
              key={index}
              className={[
                styles.cell,
                (isFull || isPart) && styles.on,
                isRange && styles.upto,
              ]
                .filter(Boolean)
                .join(" ")}
              cx={dot.cx}
              cy={dot.cy}
              r={radius.toFixed(2)}
            />
          );
        })}
      </svg>
      <ul className={ax("legend")}>
        <li>
          <i className={styles.swatch} />
          {fr("un point : 10 g de particules")}
        </li>
        <li>
          <i className={styles.ring} />
          {fr("« jusqu’à » : un maximum publié, pas une moyenne")}
        </li>
      </ul>

      <label className={ax("tag label")} htmlFor="appareil-bois">
        Votre appareil
      </label>
      <span className={styles.name}>
        {appliance.name} <small>{appliance.detail}</small>
      </span>
      <input
        id="appareil-bois"
        className={ax("range")}
        type="range"
        min={0}
        max={APPLIANCES.length - 1}
        step={1}
        value={at}
        aria-valuetext={`${appliance.name}, environ ${amount} grammes de particules pour 100 kilowattheures de chaleur`}
        onChange={(event) => setAt(Number(event.target.value))}
      />
      <div className={ax("ends")}>
        <span>{APPLIANCES[0].name}</span>
        <span>{APPLIANCES[APPLIANCES.length - 1].name}</span>
      </div>

      <div className={ax("tag label")} id="facon-de-faire">
        Votre façon de faire
      </div>
      <div
        className={ax("presets")}
        role="group"
        aria-labelledby="facon-de-faire"
      >
        <button
          type="button"
          className={ax("preset")}
          aria-pressed={habit === null}
          onClick={() => setHabitId(null)}
        >
          Usage moyen
        </button>
        {HABITS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={ax("preset")}
            aria-pressed={item === habit}
            onClick={() => setHabitId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <output
        className={`${ax("readout")} ${styles.readout}`}
        htmlFor="appareil-bois"
        aria-live="polite"
      >
        <b className={ax("big")}>{fr(`environ ${amount} g`)}</b>
        {fr(
          `de particules pour 100${NBSP}kWh de chaleur. Soit ${compare(appliance, grams)}.`,
        )}
        <span className={styles.calc}>
          {fr(
            `Calcul : ${appliance.factor} g de particules par gigajoule de bois brûlé selon le CITEPA, rendement de ${Math.round(appliance.efficiency * 100)} % selon ${appliance.efficiencyFrom}.`,
          )}
        </span>
        {habit && (
          <span className={styles.habit}>
            {fr(
              applied
                ? `${applied.text} Les points creux montrent jusqu’où cela peut aller.`
                : appliance.kind === "granules"
                  ? "Ce réglage concerne les appareils à bûches : il n’est pas appliqué aux granulés."
                  : "Ce réglage n’est pas appliqué à la cheminée ouverte : son usage est interdit dans la vallée depuis le 1er janvier 2022.",
            )}
          </span>
        )}
      </output>
    </Figure>
  );
}
