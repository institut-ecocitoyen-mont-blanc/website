"use client";

import { useState, type CSSProperties } from "react";
import { fr } from "@/v2/lib/typo";
import { ax } from "../kit/ax";
import { Figure, Ref } from "../kit/figure";
import { BOREHOLE, TFA_SERIES, type Analysis } from "./data";
import { day, french, monthYear, NBSP, ng, toNg } from "./format";
import styles from "./figures.module.css";

// One step of the slider per limit of quantification: consecutive results that
// share a limit were obtained with the same sensitivity.
const STEPS = TFA_SERIES.reduce<Analysis[][]>((steps, analysis) => {
  const last = steps[steps.length - 1];
  if (last && last[0].loq === analysis.loq) last.push(analysis);
  else steps.push([analysis]);
  return steps;
}, []);

// The only result of the series that carries a number, and the interval its
// declared uncertainty draws around it.
const MEASURED = TFA_SERIES.find((analysis) => !analysis.below)!;
const MEASURED_NG = toNg(MEASURED.result);
const SPREAD = (MEASURED.uncertainty ?? 0) / 100;
const LOW = MEASURED_NG * (1 - SPREAD);
const HIGH = MEASURED_NG * (1 + SPREAD);
const MEASURED_WHEN = monthYear(MEASURED.date);

// The axis is logarithmic: four decades, from 10 to 100 000 ng/L.
const TICKS = [10, 100, 1000, 10000, 100000];
const at = (nanogrammes: number) =>
  `${(((Math.log10(nanogrammes) - 1) / (TICKS.length - 1)) * 100).toFixed(2)}%`;

const capital = (text: string) => text[0].toUpperCase() + text.slice(1);
const list = (items: string[]) =>
  items.length === 1
    ? items[0]
    : `${items.slice(0, -1).join(", ")} et ${items[items.length - 1]}`;
const tens = (value: number) => Math.round(value / 10) * 10;

/** Small counts read better as words: « deux fois plus basse ». */
const WORDS: Record<number, string> = { 2: "deux", 3: "trois" };
const count = (value: number) => WORDS[value] ?? french(value);

const amount = (result: number) => french(result, result < 1 ? 2 : 0);
/** A result as the database prints it, in µg/L: « < 20 µg/L ». */
const published = ({ below, result }: Analysis) =>
  `${below ? `<${NBSP}` : ""}${amount(result)} µg/L`;
/** The same result, for a screen reader. */
const spoken = ({ below, result }: Analysis) =>
  `${below ? "inférieur à " : ""}${amount(result)} microgrammes par litre`;

/**
 * When a step was in use: « mai 2024 », or « novembre 2024 à novembre 2025 ».
 * `short` abbreviates the months, for the buttons.
 */
function period(rows: Analysis[], short = false) {
  const first = monthYear(rows[0].date, short);
  const last = monthYear(rows[rows.length - 1].date, short);
  return first === last ? first : `${first} à ${last}`;
}

/** What the published line of a step says, and what it leaves unknown. */
function explain(index: number) {
  const rows = STEPS[index];
  const [{ below, loq }] = rows;
  const dates = list(rows.map((row) => `le ${day(row.date)}`));
  const repeated =
    rows.length === 1 ? "" : `${count(rows.length)} fois de suite, `;
  // How many times lower the limit is than at the previous step.
  const lower =
    index === 0
      ? ""
      : count(Math.round(toNg(STEPS[index - 1][0].loq) / toNg(loq)));

  if (!below) {
    return `Soit ${ng(MEASURED_NG)}, ligne publiée ${dates}. La limite de quantification est ${lower} fois plus basse que la précédente : pour la première fois, le laboratoire peut écrire un chiffre. Avec l’incertitude qu’il déclare (${MEASURED.uncertainty} %), la « vraie » valeur peut se situer entre ${french(tens(LOW))} et ${ng(tens(HIGH))}.`;
  }
  return `Soit moins de ${ng(toNg(loq))}, ligne publiée ${repeated}${dates}. ${
    index === 0
      ? "Le laboratoire ne peut rien chiffrer en dessous."
      : `La limite est ${lower} fois plus basse, et toujours rien de chiffrable.`
  } La concentration réelle reste inconnue : une eau à ${ng(MEASURED_NG)}, le résultat de ${MEASURED_WHEN}, aurait donné la même ligne.`;
}

/**
 * The TFA series of the borehole, replayed by sensitivity: the reader lowers
 * the limit of quantification and the published line changes. `sources` are
 * the numbers of the article's sources.
 */
export function SensitivityFigure({
  sources,
}: {
  sources: { data: number; ars: number };
}) {
  const [index, setIndex] = useState(0);
  const rows = STEPS[index];
  const [{ below, loq }] = rows;
  const loqNg = toNg(loq);

  return (
    <Figure
      title="Rendez le laboratoire plus sensible"
      intro="Cette figure suit le TFA dans le forage de Sallanches. Entre 2024 et 2026, la limite de quantification a baissé deux fois. Déplacez le curseur pour rejouer la série."
      caption={
        <>
          Mesures réelles : les {TFA_SERIES.length} résultats de TFA publiés
          pour le forage {BOREHOLE.id} (nappe des alluvions de l’Arve,{" "}
          {BOREHOLE.commune}, eau non traitée), de{" "}
          {monthYear(TFA_SERIES[0].date)} à {MEASURED_WHEN}. Avant{" "}
          {MEASURED_WHEN}, la concentration est inconnue : on sait seulement
          qu’elle était sous la limite de quantification. Source :{" "}
          {BOREHOLE.producer}, base ADES, via Hub’Eau, extraction du 12 décembre
          2026.
          <Ref n={sources.data} /> Lecture de l’incertitude : ARS.
          <Ref n={sources.ars} />
        </>
      }
    >
      <div
        className={styles.plot}
        style={
          {
            "--loq": at(loqNg),
            "--x": at(MEASURED_NG),
            "--lo": at(LOW),
            "--hi": at(HIGH),
          } as CSSProperties
        }
        role="img"
        aria-label={`Échelle logarithmique de ${french(TICKS[0])} à ${french(TICKS[TICKS.length - 1])} nanogrammes de TFA par litre. Limite de quantification : ${french(loqNg)}. En dessous, le laboratoire ne peut rien chiffrer. ${
          below
            ? `Aucun résultat chiffré. Le résultat de ${MEASURED_WHEN}, ${french(MEASURED_NG)}, tombe dans cette zone.`
            : `Résultat chiffré : ${french(MEASURED_NG)}, au-dessus de la limite.`
        }`}
      >
        <div className={styles.band}>
          <div className={styles.blind} />
          <div
            className={styles.limit}
            data-side={loqNg > 1000 ? "left" : "right"}
          >
            <span className={styles.flag}>
              limite de quantification
              <b>{ng(loqNg)}</b>
            </span>
          </div>
          {!below && <div className={styles.whisker} />}
          <div className={styles.reading} data-ghost={below}>
            <span>
              {below ? `résultat de ${MEASURED_WHEN}` : ng(MEASURED_NG)}
            </span>
            <i />
          </div>
        </div>
        <div className={styles.axis}>
          {TICKS.map((tick) => (
            <span key={tick} style={{ "--x": at(tick) } as CSSProperties}>
              {french(tick)}
            </span>
          ))}
        </div>
        <div className={styles.axisTitle}>
          {fr(
            "ng/L de TFA, échelle logarithmique : chaque graduation vaut dix fois la précédente",
          )}
        </div>
      </div>
      <ul className={ax("legend")}>
        <li>
          <i className={styles.blindSwatch} />
          ce que l’analyse ne peut pas chiffrer
        </li>
        <li>
          <i style={{ background: "var(--td)" }} />
          résultat chiffré, avec son incertitude
        </li>
        <li>
          <i className={styles.ghostSwatch} />
          {fr(
            `repère : le résultat de ${MEASURED_WHEN}, reporté sur les analyses précédentes`,
          )}
        </li>
      </ul>

      <label className={ax("tag label")} htmlFor="sensibilite-laboratoire">
        Sensibilité du laboratoire
      </label>
      <input
        id="sensibilite-laboratoire"
        className={ax("range")}
        type="range"
        min={0}
        max={STEPS.length - 1}
        step={1}
        value={index}
        aria-valuetext={`${capital(period(rows))} : limite de quantification à ${french(loqNg)} nanogrammes par litre, résultat publié ${spoken(rows[0])}`}
        onChange={(event) => setIndex(Number(event.target.value))}
      />
      <div className={ax("ends")}>
        <span>Moins sensible</span>
        <span>Plus sensible</span>
      </div>
      <div className={ax("presets")}>
        {STEPS.map((step, position) => (
          <button
            key={step[0].date}
            type="button"
            className={ax("preset")}
            aria-pressed={position === index}
            onClick={() => setIndex(position)}
          >
            {capital(period(step, true))}
          </button>
        ))}
      </div>
      <div className={styles.explain}>
        <output
          className={ax("readout")}
          htmlFor="sensibilite-laboratoire"
          aria-live="polite"
        >
          <b className={ax("big")}>{fr(published(rows[0]))}</b>
          {fr(explain(index))}
        </output>
      </div>
    </Figure>
  );
}
