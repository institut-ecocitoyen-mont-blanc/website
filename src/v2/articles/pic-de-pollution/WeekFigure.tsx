"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { fr } from "@/v2/lib/typo";
import { ax } from "../kit/ax";
import { Figure, Ref } from "../kit/figure";
import { PASSY_DECEMBER_2024 } from "./data";
import styles from "./figure.module.css";
import { REF } from "./sources";

// A day's mean goes from 10 to 120 µg/m³. Bars are drawn on a scale from 0.
const MIN = 10;
const MAX = 120;
const INFO = 50;
const ALERT = 80;

/** 0: no vigilance. 1: yellow, information. 2: orange, alert N1. 3: red, alert N2. */
type Level = 0 | 1 | 2 | 3;

// The site has no orange or red for a vigilance: those two are set here.
const LEVELS = [
  {
    letter: "V",
    name: "Pas de vigilance",
    colour: "verte",
    legend: "pas de vigilance",
    fill: "var(--greend)",
    ink: false,
  },
  {
    letter: "J",
    name: "Vigilance jaune",
    colour: "jaune",
    legend: "jaune, information",
    fill: "var(--sun)",
    ink: true,
  },
  {
    letter: "O",
    name: "Vigilance orange",
    colour: "orange",
    legend: "orange, alerte de niveau 1",
    fill: "#e9852c",
    ink: true,
  },
  {
    letter: "R",
    name: "Vigilance rouge",
    colour: "rouge",
    legend: "rouge, alerte de niveau 2",
    fill: "#c4352b",
    ink: false,
  },
];

interface Day {
  day: string;
  short: string;
  /** Day of December 2024, for the measured week only. */
  date?: number;
}

const WEEK: Day[] = [
  "lundi",
  "mardi",
  "mercredi",
  "jeudi",
  "vendredi",
  "samedi",
  "dimanche",
].map((day) => ({ day, short: `${day.slice(0, 3)}.` }));

// One measured week, then three invented ones that each show one rule.
const PRESETS: {
  label: string;
  measured: boolean;
  days: readonly Day[];
  values: number[];
}[] = [
  {
    label: "Passy, du 25 au 31 décembre 2024",
    measured: true,
    days: PASSY_DECEMBER_2024,
    values: PASSY_DECEMBER_2024.map((day) => day.pm10),
  },
  {
    label: "Fictif : air calme",
    measured: false,
    days: WEEK,
    values: [22, 28, 31, 26, 35, 30, 24],
  },
  {
    label: "Fictif : cinq jours à 55",
    measured: false,
    days: WEEK,
    values: [30, 55, 55, 55, 55, 55, 30],
  },
  {
    label: "Fictif : un seul jour à 90",
    measured: false,
    days: WEEK,
    values: [30, 35, 90, 40, 30, 25, 30],
  },
];

const AUDIENCES = [
  { button: "Population générale", lead: "Population générale" },
  {
    button: "Personne vulnérable ou sensible",
    lead: "Personnes vulnérables ou sensibles",
  },
];

// Health advice of the regional framework (annex 7), quoted. For each audience:
// no procedure, information level, alert level.
const ADVICE: { text: string; source: number }[][] = [
  [
    {
      text: "Aucune procédure en cours, donc pas de consigne d’épisode. Atmo rappelle que l’absence de vigilance ne signifie pas « zéro pollution ».",
      source: REF.atmo,
    },
    {
      text: "« Il n’est pas nécessaire de modifier les activités habituelles, les déplacements habituels ni les pratiques habituelles d’aération et de ventilation, la situation lors d’un épisode de pollution ne justifiant pas des mesures de confinement. »",
      source: REF.cadre,
    },
    {
      text: "« Réduire les activités physiques et sportives intenses (dont les compétitions). En cas de gêne respiratoire ou cardiaque (par exemple : essoufflement, sifflements, palpitations), il est recommandé de : prendre conseil auprès de votre pharmacien ou consulter votre médecin. »",
      source: REF.cadre,
    },
  ],
  [
    {
      text: "Aucune procédure en cours, donc pas de consigne d’épisode. Le Haut Conseil de la santé publique rappelle que les seuils ne garantissent pas une absence de risque. Des personnes peuvent être affectées en dessous.",
      source: REF.hcsp,
    },
    {
      text: "« Limiter les déplacements sur les grands axes routiers et à leurs abords, aux périodes de pointe […]. Limiter les activités intenses (physiques et sportives dont les compétitions), autant en plein air qu’à l’intérieur. » En cas de symptômes ou d’inquiétude, « prenez conseil auprès de votre pharmacien ».",
      source: REF.cadre,
    },
    {
      text: "« Éviter les déplacements sur les grands axes routiers et à leurs abords, aux périodes de pointe […]. Éviter les activités physiques et sportives intenses (dont les compétitions), autant en plein air qu’à l’intérieur. Reportez les activités qui demandent le plus d’effort. » En cas de gêne respiratoire ou cardiaque : « Prendre conseil auprès de votre pharmacien ou consulter votre médecin. Privilégier des sorties plus brèves et celles qui demandent le moins d’effort. Prendre conseil auprès de votre médecin pour savoir si votre traitement médical doit être adapté le cas échéant. »",
      source: REF.cadre,
    },
  ],
];

const over = (value: number | undefined, threshold: number) =>
  value !== undefined && value > threshold;

/**
 * The PM10 grid of the prefecture of Haute-Savoie, applied to day `j`. A day
 * the figure does not show, before the first or after the last, counts as
 * under 50.
 */
function grid(values: number[], j: number): Level {
  const day = (offset: number): number | undefined => values[j + offset];
  const today = day(0);
  const tomorrow = day(1);
  if (
    (over(today, ALERT) && over(tomorrow, ALERT)) ||
    [-2, -1, 0, 1].every((offset) => over(day(offset), INFO))
  )
    return 3;
  if (
    over(today, ALERT) ||
    over(tomorrow, ALERT) ||
    (over(today, INFO) && over(tomorrow, INFO))
  )
    return 2;
  if (over(today, INFO) || over(tomorrow, INFO)) return 1;
  return 0;
}

/**
 * The seven days. During an episode the grid alone can step down a level,
 * while the prefect's order keeps the measures in force until the end of the
 * episode is certain. `kept` is the level of those measures: the figure then
 * hatches the day instead of choosing a colour.
 */
function readWeek(values: number[]) {
  let running: Level = 0;
  return values.map((_, j) => {
    const level = grid(values, j);
    const kept = level > 0 && running > level ? running : null;
    running = level === 0 ? 0 : (kept ?? level);
    return { level, kept };
  });
}

/** Why the grid gives this level to day `j`, in the reader's words. */
function explain(values: number[], j: number, level: Level) {
  const today = values[j];
  const tomorrow: number | undefined = values[j + 1];
  if (level === 3)
    return over(today, ALERT) && over(tomorrow, ALERT)
      ? `${today} aujourd’hui et ${tomorrow} demain : deux jours de suite au-dessus de 80.`
      : `${values[j - 2]} avant-hier, ${values[j - 1]} hier, ${today} aujourd’hui et ${tomorrow} demain : quatre jours de suite au-dessus de 50. Cette durée suffit à déclencher la vigilance rouge.`;
  if (level === 2) {
    if (over(today, ALERT))
      return `${today} aujourd’hui : le seuil d’alerte de 80 est dépassé.`;
    if (over(tomorrow, ALERT))
      return `${today} aujourd’hui, mais ${tomorrow} prévus demain, au-dessus du seuil d’alerte de 80 : l’alerte commence dès la veille.`;
    return `${today} aujourd’hui et ${tomorrow} demain : deux jours de suite au-dessus de 50. Cette durée déclenche l’alerte par persistance, même si le niveau ne dépasse pas 80.`;
  }
  if (level === 1) {
    if (!over(today, INFO))
      return `${today} aujourd’hui, mais ${tomorrow} prévus demain : la vigilance est annoncée dès la veille.`;
    return tomorrow === undefined
      ? `${today} aujourd’hui : le seuil de 50 est dépassé. La figure ne connaît pas le lendemain et le suppose sous 50.`
      : `${today} aujourd’hui et ${tomorrow} demain : le seuil de 50 est dépassé un seul jour.`;
  }
  return tomorrow === undefined
    ? `${today} aujourd’hui : le seuil de 50 n’est pas dépassé.`
    : `${today} aujourd’hui et ${tomorrow} demain : le seuil de 50 n’est pas dépassé.`;
}

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const id = (index: number) => `pm10-jour-${index + 1}`;

function Dot({ level, kept }: { level: Level; kept: boolean }) {
  const { letter, fill, ink } = LEVELS[level];
  return (
    <span
      className={styles.dot}
      style={{ "--c": fill } as CSSProperties}
      data-ink={ink ? "" : undefined}
      data-kept={kept ? "" : undefined}
      aria-hidden="true"
    >
      {kept ? "M" : letter}
    </span>
  );
}

export function WeekFigure() {
  const [preset, setPreset] = useState(0);
  const [values, setValues] = useState(PRESETS[0].values);
  // Friday 27 December opens the figure: an alert that never reaches 80.
  const [selected, setSelected] = useState(2);
  const [audience, setAudience] = useState(0);

  const base = PRESETS[preset];
  const untouched = values.every(
    (value, index) => value === base.values[index],
  );
  // Dates belong to the measurements: they go once a value has been changed.
  const dated = base.measured && untouched;
  const week = readWeek(values);

  const name = (index: number) => {
    const { day, date } = base.days[index];
    return dated && date ? `${day} ${date} décembre` : day;
  };
  const status = (index: number) =>
    week[index].kept
      ? "mesures maintenues"
      : LEVELS[week[index].level].name.toLowerCase();

  const setValue = (index: number, value: number) =>
    setValues((current) =>
      current.map((old, at) => (at === index ? value : old)),
    );

  // With a mouse, the top of a bar follows the pointer. A finger only selects
  // the day, so the page keeps scrolling; the slider below sets the value.
  const held = useRef<number | null>(null);
  const release = () => {
    held.current = null;
  };
  const drag = (index: number) => (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType !== "mouse") return;
    const grip = event.currentTarget;
    if (event.type === "pointerdown") {
      event.preventDefault();
      grip.setPointerCapture(event.pointerId);
      held.current = index;
      setSelected(index);
    } else if (held.current !== index || event.buttons !== 1) {
      return;
    }
    const track = grip.parentElement;
    if (!track) return;
    const box = track.getBoundingClientRect();
    const value = Math.round(((box.bottom - event.clientY) / box.height) * MAX);
    setValue(index, Math.min(MAX, Math.max(MIN, value)));
  };

  const { level, kept } = week[selected];
  const advice = ADVICE[audience][kept ? 2 : Math.min(level, 2)];
  const reason = explain(values, selected, level);

  return (
    <Figure
      title="Composez une semaine d’hiver dans la vallée"
      intro="La figure s’ouvre sur les moyennes de PM10 mesurées à Passy du 25 au 31 décembre 2024. Choisissez un jour, puis déplacez le curseur. Les pointillés marquent les seuils de 50 et 80 µg/m³. La couleur d’un jour dépend aussi de la veille et du lendemain."
      caption={
        <>
          Cette figure est un modèle de la règle. Elle applique à sept valeurs
          la grille PM10 de la préfecture de la Haute-Savoie, sans rejouer les
          décisions réelles.
          <Ref n={REF.grille} /> La vraie décision porte sur une prévision
          calculée pour tout le bassin d’air, où le dépassement doit toucher une
          surface ou une population suffisante.
          <Ref n={REF.cadre} /> La vigilance est annoncée dès la veille d’un
          dépassement prévu. Un jour hachuré est un jour où la grille seule
          ferait redescendre la couleur, alors que l’arrêté maintient les
          mesures tant que la météo reste propice à l’épisode.
          <Ref n={REF.arrete} /> Avant le premier jour et après le dernier, la
          figure suppose l’air sous 50 µg/m³. Pour la semaine de Passy,
          l’Institut a calculé les moyennes journalières à partir des mesures
          horaires de la station, publiées par Geod’air. Ces moyennes portent
          sur des jours en temps universel.
          <Ref n={REF.passy} /> Leur maximum, 96 µg/m³, est celui du bulletin
          d’Atmo.
          <Ref n={REF.bilan2024} /> Les semaines « fictives » sont inventées.
        </>
      }
    >
      {/* The chart repeats what the seven sliders below say to a screen reader. */}
      <div className={styles.chart} aria-hidden="true">
        <div className={styles.axis}>
          <span style={{ "--v": ALERT } as CSSProperties}>{ALERT}</span>
          <span style={{ "--v": INFO } as CSSProperties}>{INFO}</span>
        </div>
        {values.map((value, index) => {
          const { short, date } = base.days[index];
          return (
            <label
              key={index}
              htmlFor={id(index)}
              className={styles.col}
              data-on={index === selected ? "" : undefined}
              onClick={() => setSelected(index)}
            >
              <span
                className={styles.track}
                style={{ "--v": value } as CSSProperties}
              >
                <span className={styles.val}>{value}</span>
                <span className={styles.bar} />
                <span
                  className={styles.grip}
                  onPointerDown={drag(index)}
                  onPointerMove={drag(index)}
                  onPointerUp={release}
                  onLostPointerCapture={release}
                />
              </span>
              <Dot level={week[index].level} kept={week[index].kept !== null} />
              <span className={styles.day}>
                {short}
                {dated && date && (
                  <>
                    <br />
                    {date}
                  </>
                )}
              </span>
            </label>
          );
        })}
      </div>
      <ul className={`${ax("legend")} ${styles.key}`}>
        {LEVELS.map(({ letter, legend, fill }) => (
          <li key={letter}>
            <i style={{ background: fill }} />
            {fr(`${letter} : ${legend}`)}
          </li>
        ))}
        <li>
          <i data-kept="" />
          {fr("M : mesures maintenues")}
        </li>
      </ul>

      <div className={styles.slider}>
        <label className={ax("tag label")} htmlFor={id(selected)}>
          {fr(`Moyenne de PM10, ${name(selected)}`)}
        </label>
        {values.map((value, index) => (
          <input
            key={index}
            id={id(index)}
            className={index === selected ? ax("range") : styles.sr}
            type="range"
            min={MIN}
            max={MAX}
            step={1}
            value={value}
            aria-label={`Moyenne de PM10, ${name(index)}`}
            aria-valuetext={`${value} microgrammes par mètre cube, ${status(index)}`}
            onFocus={() => setSelected(index)}
            onChange={(event) => setValue(index, Number(event.target.value))}
          />
        ))}
        <div className={ax("ends")}>
          <span>{fr(`${MIN} µg/m³`)}</span>
          <span>{fr(`${MAX} µg/m³`)}</span>
        </div>
      </div>

      <output
        className={styles.readout}
        htmlFor={values.map((_, index) => id(index)).join(" ")}
        aria-live="polite"
      >
        <span className={styles.head}>
          <Dot level={level} kept={kept !== null} />
          {kept ? "Mesures maintenues" : LEVELS[level].name}
        </span>
        <span className={styles.sub}>
          {fr(`${capital(name(selected))} : ${values[selected]} µg/m³ de PM10`)}
        </span>
        <span className={styles.why}>
          {fr(
            kept
              ? `${reason} La grille seule donnerait donc une vigilance ${LEVELS[level].colour}. Mais l’arrêté préfectoral maintient les mesures engagées, ici celles de la vigilance ${LEVELS[kept].colour}, tant que la météo reste propice à l’épisode. La figure ne colorie pas ce jour.`
              : reason,
          )}
        </span>
      </output>

      <span className={ax("tag label")} id="pm10-public">
        La consigne pour
      </span>
      <div
        className={`${ax("presets")} ${styles.choices}`}
        role="group"
        aria-labelledby="pm10-public"
      >
        {AUDIENCES.map(({ button }, index) => (
          <button
            key={button}
            type="button"
            className={ax("preset")}
            aria-pressed={index === audience}
            onClick={() => setAudience(index)}
          >
            {button}
          </button>
        ))}
      </div>

      <div className={styles.advice} aria-live="polite">
        <strong>
          {fr(
            `${AUDIENCES[audience].lead}${kept ? ", si l’alerte est maintenue" : ""} :`,
          )}
        </strong>{" "}
        {fr(advice.text)}
        <Ref n={advice.source} />
      </div>

      <span className={ax("tag label")} id="pm10-semaine">
        Essayer une autre semaine
      </span>
      <div
        className={`${ax("presets")} ${styles.choices}`}
        role="group"
        aria-labelledby="pm10-semaine"
      >
        {PRESETS.map((item, index) => (
          <button
            key={item.label}
            type="button"
            className={ax("preset")}
            aria-pressed={index === preset && untouched}
            onClick={() => {
              setPreset(index);
              setValues(item.values);
            }}
          >
            {fr(item.label)}
          </button>
        ))}
      </div>
      <div className={styles.note}>
        {fr(
          !base.measured
            ? "Semaine fictive, pour essayer la règle."
            : untouched
              ? "Ce sont les mesures d’une station. La vigilance, elle, se décide sur une prévision pour tout le bassin. La couleur calculée ici peut donc différer de celle qui a été déclenchée."
              : "Valeurs modifiées : ce ne sont plus les mesures de Passy.",
        )}
      </div>
    </Figure>
  );
}
