"use client";

import { useState, type CSSProperties } from "react";
import { fr } from "@/v2/lib/typo";
import { ax } from "../kit/ax";
import { Figure, Ref } from "../kit/figure";
import { SCENARIOS, VALLEY } from "./data";
import styles from "./figures.module.css";

// One point per adult: 100 rows of 100. A cell is 10 units of the drawing.
const SIDE = 100;
const CELL = 10;
const SIZE = SIDE * CELL;
const CROWD = SIDE * SIDE;
const TILE = "sante-dix-mille-adultes";

// The published death rate, brought from 100 000 residents to 10 000: 103.
const DEATHS = VALLEY.deathsPer100k / 10;

// The axis of the valley panel, in deaths per year. It holds every interval.
const AXIS = 140;

// Which of the 10 000 points stand for the deaths of the year. They are drawn
// once from a seeded generator, so the server and the browser place them
// alike, and kept apart so that enlarged points never touch. They single
// nobody out: a scenario colours the first ones of the list.
const SPOTS = (() => {
  let seed: number = VALLEY.adults;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const spots: { col: number; row: number }[] = [];
  for (let tries = 0; tries < 20000 && spots.length < DEATHS; tries++) {
    const col = 3 + Math.floor(random() * (SIDE - 6));
    const row = 3 + Math.floor(random() * (SIDE - 6));
    // Whole numbers only: at least 6 cells apart, compared as squares.
    const free = spots.every(
      (spot) => (spot.col - col) ** 2 + (spot.row - row) ** 2 >= 36,
    );
    if (free) spots.push({ col, row });
  }
  return spots;
})();

// French figures written by hand rather than by Intl, so that the server and
// the browser print exactly the same characters.
const NBSP = String.fromCharCode(160);
const number = (value: number, digits = 0) => {
  const [whole, decimals] = value.toFixed(digits).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+$)/g, NBSP);
  return decimals ? `${grouped},${decimals}` : grouped;
};
const percent = (value: number) => `${((value / AXIS) * 100).toFixed(2)}%`;

export function ScenarioFigure() {
  const [picked, setPicked] = useState(0);
  const scenario = SCENARIOS[picked];

  // The second scale is a plain division of two published numbers.
  const share = (scenario.deaths / VALLEY.adults) * CROWD;
  // Halfway between two whole numbers, say both and leave the last point open.
  const between = Math.abs(share - Math.floor(share) - 0.5) < 0.05;
  const points = between ? Math.ceil(share) : Math.round(share);
  const about = between
    ? `${Math.floor(share)} ou ${Math.ceil(share)}`
    : `environ ${points}`;
  const months = scenario.months
    ? `${scenario.months[0]} mois`
    : "Moins de 1 mois";

  return (
    <Figure
      title="Choisissez un air plus propre"
      intro="Santé publique France a calculé ce que quatre scénarios changeraient dans la vallée, avec l’air et les décès de 2012-2013. Chaque résultat se lit à deux échelles."
      caption={
        <>
          Estimations de Santé publique France pour 41 communes de la vallée de
          l’Arve, 2012-2013 (étude de 2017, tableau 2).
          <Ref n={1} /> Ces nombres sortent d’un calcul. Personne n’a compté ces
          décès un par un. Les mois d’espérance de vie sont les valeurs médianes
          du tableau. Les 10 µg/m³ étaient alors la valeur recommandée par
          l’OMS. Ce sera la limite européenne en 2030.
          <Ref n={14} /> L’échelle « pour 10&nbsp;000 adultes » est un calcul
          fait pour cet article à partir de ces chiffres. Elle donne une moyenne
          sur une population, qu’on ne peut pas lire comme le risque d’une
          personne. Les points foncés sont placés au hasard, une fois pour
          toutes, et grossis pour rester visibles. Ils ne désignent personne.
        </>
      }
    >
      <div
        className={`${ax("presets")} ${styles.choices}`}
        role="group"
        aria-label="Scénario"
      >
        {SCENARIOS.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={ax("preset")}
            aria-pressed={index === picked}
            onClick={() => setPicked(index)}
          >
            {fr(item.label)}
          </button>
        ))}
      </div>
      <output className={ax("readout")} aria-live="polite">
        {fr(
          `${scenario.what} Résultat estimé : ${scenario.deaths} décès évités par an dans la vallée, soit ${about} pour ${number(CROWD)} adultes.`,
        )}
      </output>

      <div className={styles.scales}>
        <div className={styles.scale}>
          <p className={`${ax("tag")} ${styles.head}`}>Pour la vallée</p>
          <p className={styles.scope}>
            {fr(
              `${VALLEY.communes} communes, ${number(VALLEY.adults)} adultes de 30 ans et plus`,
            )}
          </p>
          <p className={styles.num}>
            <b className={ax("big")}>{scenario.deaths}</b>
            décès évités par an
          </p>
          <div
            className={styles.span}
            aria-hidden="true"
            style={
              {
                "--lo": percent(scenario.low),
                "--hi": percent(scenario.high),
                "--mid": percent(scenario.deaths),
              } as CSSProperties
            }
          >
            <i className={styles.band} />
            <i className={styles.mid} />
          </div>
          <div className={ax("ends")} aria-hidden="true">
            <span>0</span>
            <span>{AXIS} décès par an</span>
          </div>
          <p className={styles.note}>
            {fr(
              `Fourchette : ${scenario.low} à ${scenario.high}. C’est ${number(scenario.share, 1)} % des ${number(VALLEY.deaths)} décès annuels des 30 ans et plus.`,
            )}
          </p>
          <p className={styles.months}>
            <b>{months}</b>{" "}
            {scenario.months
              ? fr(
                  `d’espérance de vie gagnés à 30 ans (fourchette : ${scenario.months[1]} à ${scenario.months[2]})`,
                )
              : "d’espérance de vie gagné à 30 ans"}
          </p>
          {scenario.monthsNote && (
            <p className={styles.note}>{fr(scenario.monthsNote)}</p>
          )}
        </div>

        <div className={styles.scale}>
          <p className={`${ax("tag")} ${styles.head}`}>
            Pour {number(CROWD)} adultes, pendant un an
          </p>
          <p className={styles.scope}>Un point par adulte de 30 ans et plus</p>
          <p className={styles.num}>
            <b className={ax("big")}>{about}</b>
            décès évités, sur les {DEATHS} de l’année
          </p>
          <svg
            className={styles.crowd}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            role="img"
            aria-label={fr(
              `${number(CROWD)} points, un par adulte de 30 ans et plus. ${DEATHS} points foncés : les décès d’une année. Parmi eux, ${points} points colorés : les décès évités dans ce scénario.`,
            )}
          >
            <defs>
              <pattern
                id={TILE}
                width={CELL}
                height={CELL}
                patternUnits="userSpaceOnUse"
              >
                <circle
                  className={styles.adult}
                  cx={CELL / 2}
                  cy={CELL / 2}
                  r="2.9"
                />
              </pattern>
            </defs>
            <rect width={SIZE} height={SIZE} fill={`url(#${TILE})`} />
            {SPOTS.map((spot, index) => {
              const avoided = index < points;
              const open = avoided && between && index === points - 1;
              return (
                <circle
                  key={index}
                  className={[
                    styles.spot,
                    avoided && !open && styles.avoided,
                    open && styles.maybe,
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  cx={spot.col * CELL + CELL / 2}
                  cy={spot.row * CELL + CELL / 2}
                  r={avoided ? 16 : 7.5}
                />
              );
            })}
          </svg>
          <ul className={ax("legend")}>
            <li>
              <i style={{ background: "var(--ink)" }} />
              {DEATHS} décès dans l’année
            </li>
            <li>
              <i style={{ background: "var(--t)" }} />
              dont {about} évités dans ce scénario
            </li>
          </ul>
          <p className={`${styles.note} ${styles.calc}`}>
            {`${scenario.deaths} ÷ ${number(VALLEY.adults)} × ${number(CROWD)} = ${number(share, 1)}. `}
            {`${number(VALLEY.deathsPer100k)} décès pour ${number(100000)} adultes = ${DEATHS} pour ${number(CROWD)}.`}
            {between &&
              fr(
                ` Le résultat tombe entre ${Math.floor(share)} et ${Math.ceil(share)} : le dernier point coloré est dessiné en creux.`,
              )}
          </p>
        </div>
      </div>
    </Figure>
  );
}
