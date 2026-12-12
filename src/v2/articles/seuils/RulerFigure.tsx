"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { fr } from "@/v2/lib/typo";
import { ax } from "../kit/ax";
import { Figure, Ref } from "../kit/figure";
import {
  POLLUTANTS,
  type Mark,
  type Pollutant,
  type PollutantId,
} from "./data";
import styles from "./figures.module.css";
import { S } from "./sources";

type Mode = "passy" | "si";
type MarkId = "who" | "eu2030" | "euNow";

/** A number the way French writes it: 13, 1,09. */
const num = (value: number, digits = 0) =>
  value.toFixed(digits).replace(".", ",");

/** « 2,6 fois », but « 2 fois » rather than « 2,0 fois ». */
const times = (ratio: number) => num(ratio, 1).replace(/,0$/, "");

const at = (value: number) => ({ "--at": value }) as CSSProperties;

/** A mark planted on the ruler, with the two lengths of its label. */
interface Flag extends Mark {
  id: MarkId;
  /** On a phone: the three labels must fit on 280 px. */
  short: string;
  long: string;
}

function flagsOf(pollutant: Pollutant): Flag[] {
  const { who, eu2030, euNow, nowKind } = pollutant;
  return [
    ...(who
      ? [{ ...who, id: "who" as const, short: "OMS", long: "OMS 2021" }]
      : []),
    { ...eu2030, id: "eu2030", short: "en 2030", long: "limite en 2030" },
    {
      ...euNow,
      id: "euNow",
      short: "en vigueur",
      long: `${nowKind} en vigueur`,
    },
  ];
}

/** What one mark says about the value on the ruler. */
interface Verdict {
  mark: MarkId;
  /** Who sets the mark, and what it is. */
  title: string;
  /** The mark in a few words, for screen readers. */
  short: string;
  /** The mark with its unit. Null when there is none. */
  level: string | null;
  state: string;
  /** The value is past the mark: the state is drawn filled. */
  over: boolean;
  text: ReactNode;
}

/** A sentence of the panel, with the number of the source that says it. */
const cite = (text: string, source: number) => (
  <>
    {fr(text)}
    <Ref n={source} />
  </>
);

/** The WHO level: no legal force, so being above it triggers nothing in law. */
function whoVerdict(pollutant: Pollutant, published: number): Verdict {
  const { who, unit } = pollutant;
  if (!who)
    return {
      mark: "who",
      title: "OMS",
      short: "OMS",
      level: null,
      state: "Pas de repère",
      over: false,
      text: cite(
        "Les lignes directrices de 2021 ne donnent pas de niveau recommandé pour ce polluant.",
        S.whoReport,
      ),
    };

  const head = {
    mark: "who",
    title: "OMS · niveau recommandé",
    short: "OMS",
    level: `${who.text} ${unit}`,
  } as const;
  if (published > who.value)
    return {
      ...head,
      state: "Au-dessus",
      over: true,
      text: cite(
        `${times(published / who.value)} fois le niveau recommandé. Rien ne se déclenche en droit. La valeur est au-dessus du plus bas niveau pour lequel des effets sur la santé sont prouvés.`,
        S.whoSummary,
      ),
    };
  if (published === who.value)
    return {
      ...head,
      state: "Au niveau",
      over: false,
      text: cite(
        "La moyenne publiée, arrondie à l’unité, est égale au niveau recommandé, le plus bas pour lequel des effets sur la santé sont prouvés. Non arrondie, elle peut être un peu au-dessus.",
        S.whoSummary,
      ),
    };
  return {
    ...head,
    state: "En dessous",
    over: false,
    text: cite(
      "Sous le plus bas niveau pour lequel des effets sont prouvés. L’OMS précise que ce n’est pas un seuil sans effet.",
      S.whoReport,
    ),
  };
}

/** The limit value of 2030: not binding yet, but a roadmap is due if levels stay above it in 2026-2029. */
function eu2030Verdict(
  pollutant: Pollutant,
  value: number,
  published: number,
): Verdict {
  const { eu2030, unit } = pollutant;
  const head = {
    mark: "eu2030",
    title: "Europe · limite au 1er janvier 2030",
    short: "limite de 2030",
    level: `${eu2030.text} ${unit}`,
  } as const;
  if (value <= eu2030.value)
    return {
      ...head,
      state: "Respectée d’avance",
      over: false,
      text: cite(
        `La valeur ne dépasse pas ${eu2030.text} ${unit}, le niveau qui deviendra obligatoire le 1er janvier 2030. Si la moyenne publiée, arrondie à l’unité, est égale à ce repère, elle peut être un peu au-dessus avant l’arrondi.`,
        S.directive2024,
      ),
    };
  if (published > eu2030.value)
    return {
      ...head,
      state: "Au-dessus",
      over: true,
      text: cite(
        "Cette valeur n’est pas encore obligatoire. Si le niveau reste au-dessus entre 2026 et 2029, la directive demande à l’État une feuille de route.",
        S.directive2024,
      ),
    };
  // Benzo(a)pyrene only: the raw value is above 1,0 and the published one
  // still reads 1. No source says how the 2030 limit will be rounded.
  return {
    ...head,
    state: "Selon l’arrondi",
    over: false,
    text: (
      <>
        {cite(
          `Entre ${eu2030.text} et 1,5 ${unit}, le verdict dépendra de la façon d’arrondir la moyenne.`,
          S.atmoPlan,
        )}{" "}
        {fr(
          "Nous n’avons pas trouvé la règle qui s’appliquera à cette future valeur limite.",
        )}
      </>
    ),
  };
}

/** The value in force: the only one of the three that binds the State today. */
function euNowVerdict(
  pollutant: Pollutant,
  value: number,
  published: number,
): Verdict {
  const { euNow, unit } = pollutant;
  const level = `${euNow.text} ${unit}`;
  const over = published > euNow.value;

  if (pollutant.nowKind === "limite")
    return {
      mark: "euNow",
      title: "Europe · limite en vigueur",
      short: "limite en vigueur",
      level,
      state: over ? "Dépassée" : "Respectée",
      over,
      text: over ? (
        <>
          {cite(
            "L’État manque à son obligation. Il doit établir un plan pour que la période de dépassement soit « la plus courte possible ».",
            S.directive2024,
          )}{" "}
          {cite(
            "En 2019, la Cour de justice de l’Union européenne a jugé que la France y manquait pour le dioxyde d’azote, dans douze zones dont la vallée de l’Arve.",
            S.court2019,
          )}
        </>
      ) : (
        cite(
          "C’est la seule des trois valeurs qui oblige aujourd’hui. L’État doit veiller à ce qu’elle ne soit pas dépassée.",
          S.directive2024,
        )
      ),
    };

  // A target value, judged on the mean rounded to the unit.
  const rounding = `${num(value, pollutant.digits)} s’arrondit à ${published}.`;
  return {
    mark: "euNow",
    title: "Europe · valeur cible en vigueur",
    short: "valeur cible en vigueur",
    level,
    state: over ? "Dépassée" : "Non dépassée",
    over,
    text: over
      ? cite(
          `${rounding} Une valeur cible est à atteindre « dans la mesure du possible ». L’État doit prendre les mesures qui n’entraînent pas de coûts disproportionnés.`,
          S.directive2024,
        )
      : value > euNow.value
        ? cite(
            `${rounding} Selon la règle d’arrondi que rappelle Atmo, la valeur cible n’est dépassée qu’à partir de 1,5.`,
            S.atmoPlan,
          )
        : cite(
            "La valeur ne dépasse pas la valeur cible, à atteindre « dans la mesure du possible ».",
            S.directive2024,
          ),
  };
}

/**
 * Reads a value against the three marks of a pollutant, in the order of the
 * ruler. `published` is the value as the regulation counts it: rounded to the
 * unit for benzo(a)pyrene, where everything hangs on the rounding.
 */
const judge = (pollutant: Pollutant, value: number, published: number) => [
  whoVerdict(pollutant, published),
  eu2030Verdict(pollutant, value, published),
  euNowVerdict(pollutant, value, published),
];

const MODES: [mode: Mode, label: string][] = [
  ["passy", "Passy, année par année"],
  ["si", "Et si…"],
];

// The kit's preset buttons, kept at the small caps their stylesheet declares:
// six of them have to fit on a phone.
const PICKER = `${ax("presets")} ${styles.picker}`;
const PICK = `${ax("preset")} ${styles.pick}`;

export function RulerFigure() {
  const [id, setId] = useState<PollutantId>("pm25");
  const [mode, setMode] = useState<Mode>("passy");
  const [year, setYear] = useState(2025);
  // The reader's own value in « Et si… » mode. Null until the slider moves:
  // the ruler then starts from the latest measurement.
  const [own, setOwn] = useState<number | null>(null);

  const pollutant = POLLUTANTS.find((item) => item.id === id) ?? POLLUTANTS[0];
  const { readings, unit, digits, max } = pollutant;
  const first = readings[0];
  const latest = readings[readings.length - 1];
  // PM2,5 starts in 2016: an earlier year falls back on the first one measured.
  const reading = readings.find((item) => item.year === year) ?? first;

  const measured = mode === "passy";
  const value = measured
    ? (reading.raw ?? reading.value)
    : (own ?? latest.raw ?? latest.value);
  const published = measured ? reading.value : Math.round(value);
  const verdicts = judge(pollutant, value, published);

  const flags = flagsOf(pollutant);

  const valueText = `${measured ? `${reading.year} : ` : ""}${num(value, digits)} ${pollutant.spoken}. ${verdicts
    .map((verdict) => `${verdict.short} : ${verdict.state.toLowerCase()}`)
    .join(", ")}.`;

  return (
    <Figure
      title="Déplacez la mesure sur la règle des seuils"
      intro="Sur cette règle, les repères sont fixes et vous déplacez la mesure."
      caption={
        <>
          Mesures : moyennes annuelles de la station de Passy (Atmo
          Auvergne-Rhône-Alpes, base Geod’air, extraites le 1er décembre 2026 et
          susceptibles de révision).
          <Ref n={S.passy} /> Repères : OMS
          <Ref n={S.whoSummary} />, directive européenne de 2024
          <Ref n={S.directive2024} /> et, pour la valeur cible du
          benzo(a)pyrène, directive de 2004.
          <Ref n={S.directive2004} /> En mode « Et si… », c’est vous qui
          choisissez la valeur placée sur la règle. L’ozone n’y figure pas, car
          ses seuils portent sur des jours ou sur une saison.
        </>
      }
    >
      <div className={PICKER} role="group" aria-label="Polluant">
        {POLLUTANTS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={PICK}
            aria-pressed={item.id === id}
            onClick={() => {
              setId(item.id);
              setOwn(null);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        className={styles.ruler}
        style={{ "--max": max } as CSSProperties}
        role="img"
        aria-label={`Règle graduée de 0 à ${num(max)} ${pollutant.spoken}, en moyenne sur l’année. Valeur placée : ${num(value, digits)}. Repères : ${flags
          .map((flag) => `${flag.text} ${flag.long}`)
          .join(", ")}.`}
      >
        <div className={styles.track}>
          <i className={styles.fill} style={at(value)} />
        </div>
        {flags.map((flag) => (
          <div
            key={flag.id}
            className={styles.mark}
            data-mark={flag.id}
            style={at(flag.value)}
          >
            <span className={styles.flag}>
              <b>{flag.text}</b>{" "}
              <span className={styles.short}>{flag.short}</span>
              <span className={styles.long}>· {flag.long}</span>
            </span>
          </div>
        ))}
        <i
          className={styles.dot}
          data-own={measured ? undefined : ""}
          style={at(value)}
        />
        {pollutant.ticks.map((tick) => (
          <span
            key={tick}
            className={styles.tick}
            data-edge={tick === 0 ? "start" : tick === max ? "end" : undefined}
            style={at(tick)}
          >
            {num(tick, Number.isInteger(tick) ? 0 : 1)}
          </span>
        ))}
      </div>
      <div className={styles.unit}>{fr(`en ${unit}, moyenne sur l’année`)}</div>

      <div className={PICKER} role="group" aria-label="Ce que vous déplacez">
        {MODES.map(([item, label]) => (
          <button
            key={item}
            type="button"
            className={PICK}
            aria-pressed={item === mode}
            onClick={() => setMode(item)}
          >
            {label}
          </button>
        ))}
      </div>
      <label className={ax("tag label")} htmlFor="regle-seuils">
        {measured ? "Année de mesure à Passy" : "Votre valeur"}
      </label>
      {/* One slider per mode and pollutant: its bounds never change under it. */}
      <input
        key={`${mode}-${id}`}
        id="regle-seuils"
        className={ax("range")}
        type="range"
        min={measured ? first.year : 0}
        max={measured ? latest.year : max}
        step={measured ? 1 : pollutant.step}
        value={measured ? reading.year : value}
        aria-valuetext={valueText}
        onChange={(event) => {
          const next = Number(event.target.value);
          if (measured) setYear(next);
          else setOwn(next);
        }}
      />
      <div className={ax("ends")}>
        <span>{measured ? first.year : fr(`0 ${unit}`)}</span>
        <span>{measured ? latest.year : fr(`${num(max)} ${unit}`)}</span>
      </div>

      <output
        className={ax("readout")}
        htmlFor="regle-seuils"
        aria-live="polite"
      >
        <b className={ax("big")}>{fr(`${num(value, digits)} ${unit}`)}</b>
        {fr(
          measured
            ? `Moyenne ${pollutant.of} à Passy sur l’année ${reading.year}.`
            : `Et si la moyenne annuelle ${pollutant.of} valait ${num(value, digits)} ${unit} ? Ce n’est pas une mesure.`,
        )}
        {digits > 0 &&
          fr(
            measured
              ? ` C’est la valeur brute. La moyenne publiée est arrondie à l’unité : ${published} ${unit}.`
              : ` Arrondie à l’unité, elle donnerait ${published} ${unit}.`,
          )}
      </output>

      <ul
        className={styles.verdicts}
        aria-label="Ce que cette valeur respecte, et ce que chaque dépassement déclenche"
      >
        {verdicts.map((verdict) => (
          <li key={verdict.mark}>
            <div className={styles.head}>
              {/* The line of the mark on the ruler. None when there is no mark. */}
              {verdict.level && (
                <i
                  className={styles.swatch}
                  data-mark={verdict.mark}
                  aria-hidden="true"
                />
              )}
              <span>{fr(verdict.title)}</span>
              {verdict.level && <b>{fr(verdict.level)}</b>}
            </div>
            <div className={styles.why}>
              <b
                className={styles.state}
                data-over={verdict.over ? "" : undefined}
              >
                {verdict.state}
              </b>{" "}
              {verdict.text}
            </div>
          </li>
        ))}
      </ul>
    </Figure>
  );
}
