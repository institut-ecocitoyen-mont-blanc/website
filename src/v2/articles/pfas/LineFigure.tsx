"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { fr } from "@/v2/lib/typo";
import { ax } from "../kit/ax";
import { Figure, Ref } from "../kit/figure";
import { BOREHOLE, PFOA_LINE } from "./data";
import { day, french, ng, toNg } from "./format";
import styles from "./figures.module.css";

const { short: NAME, unit: UNIT, searched: SEARCHED } = PFOA_LINE;
const LOQ = toNg(PFOA_LINE.loq);
const LOD = toNg(PFOA_LINE.lod);
// The line as the database prints it, in µg/L.
const RESULT = french(PFOA_LINE.result, 3);
const LOQ_PUBLISHED = `${french(PFOA_LINE.loq, 3)} ${UNIT}`;
const LOD_PUBLISHED = `${french(PFOA_LINE.lod, 4)} ${UNIT}`;

// The strip under the line is linear, from 0 to 1.5 ng/L.
const STRIP_MAX = 1.5;
const at = (value: number) => `${((value / STRIP_MAX) * 100).toFixed(2)}%`;

type PieceId = "substance" | "sign" | "value" | "unit" | "loq" | "lod";

/** What the strip underlines for a piece: the span below the limit, or a limit. */
type Focus = "none" | "span" | "loq" | "lod";

const PIECES: Record<
  PieceId,
  { label: string; big: string; text: string; focus: Focus }
> = {
  substance: {
    label: `La substance : ${PFOA_LINE.parameter}, ${NAME}`,
    big: `1 molécule sur ${SEARCHED}`,
    text: `Cette ligne ne parle que du ${NAME}, un seul membre de la famille. Le même jour, le laboratoire a recherché ${SEARCHED} PFAS dans cette eau : il existe ${SEARCHED - 1} autres lignes.`,
    focus: "none",
  },
  sign: {
    label: "Le signe : inférieur à",
    big: "Inférieur à",
    text: `Le laboratoire a cherché le ${NAME} et n’a pas pu lui donner de chiffre. Il écrit donc « moins de ». Ce signe ne veut pas dire « zéro ».`,
    focus: "span",
  },
  value: {
    label: `La valeur : ${RESULT}`,
    big: "Pas une mesure",
    text: `${RESULT} est la limite de la méthode, recopiée après le signe « < ». La concentration réelle se situe quelque part entre zéro et cette limite.`,
    focus: "span",
  },
  unit: {
    label: "L’unité : microgramme par litre",
    big: `${RESULT} ${UNIT} = ${ng(toNg(PFOA_LINE.result))}`,
    text: `${UNIT} se lit « microgramme par litre » : un millionième de gramme dans un litre d’eau. Le nanogramme (ng) est mille fois plus petit. 1 ng/L, c’est un gramme dans un million de mètres cubes d’eau.`,
    focus: "none",
  },
  loq: {
    label: `La limite de quantification : ${LOQ_PUBLISHED}`,
    big: ng(LOQ),
    text: "C’est la limite de quantification. En dessous, le laboratoire ne peut pas donner un chiffre fiable. Elle dépend de l’appareil, de la préparation de l’échantillon et de ce qu’exige celui qui commande l’analyse.",
    focus: "loq",
  },
  lod: {
    label: `La limite de détection : ${LOD_PUBLISHED}`,
    big: ng(LOD, 1),
    text: `C’est la limite de détection. En dessous, l’appareil ne distingue pas cette eau d’une eau témoin sans ${NAME}. Entre ${french(LOD, 1)} et ${ng(LOQ)}, il peut voir un signal sans pouvoir le chiffrer. La ligne publiée ne dit pas si c’est le cas ici.`,
    focus: "lod",
  },
};

/**
 * One published line of results, taken apart: the reader touches a piece and
 * reads what it says. `sources` are the numbers of the article's sources.
 */
export function LineFigure({
  sources,
}: {
  sources: { data: number; definitions: number; ars: number };
}) {
  const [selected, setSelected] = useState<PieceId>("substance");
  const piece = PIECES[selected];

  const pick = (id: PieceId, children: ReactNode) => (
    <button
      type="button"
      className={styles.piece}
      aria-pressed={selected === id}
      aria-label={PIECES[id].label}
      onClick={() => setSelected(id)}
    >
      {children}
    </button>
  );

  return (
    <Figure
      title="Dépliez une ligne de résultat"
      intro="Voici la ligne telle qu’elle est publiée. Touchez chaque morceau pour savoir ce qu’il dit."
      caption={
        <>
          Mesure réelle, telle que publiée : {NAME}, forage {BOREHOLE.id} (nappe
          des alluvions de l’Arve, {BOREHOLE.commune}), {day(PFOA_LINE.date)}.
          C’est l’eau d’une nappe avant tout traitement, pas une eau du robinet.
          Source : {BOREHOLE.producer}, base ADES, via Hub’Eau, extraction du 12
          décembre 2026.
          <Ref n={sources.data} /> Définitions des deux limites : directive
          2009/90/CE
          <Ref n={sources.definitions} /> et ARS.
          <Ref n={sources.ars} />
        </>
      }
    >
      <div
        className={styles.slip}
        role="group"
        aria-label="La ligne de résultat, morceau par morceau"
      >
        <div className={styles.head}>
          {fr(
            `Nappe de l’Arve · forage de ${BOREHOLE.commune} · ${day(PFOA_LINE.date)}`,
          )}
        </div>
        <div className={styles.row}>
          <span className={styles.field}>Substance</span>
          {pick("substance", `${PFOA_LINE.parameter} (${NAME})`)}
        </div>
        <div className={styles.row}>
          <span className={styles.field}>Résultat</span>
          <span className={styles.result}>
            {pick("sign", "<")}
            {pick("value", RESULT)}
            {pick("unit", UNIT)}
          </span>
        </div>
        <div className={styles.row}>
          <span className={styles.field}>Limite de quantification</span>
          {pick("loq", LOQ_PUBLISHED)}
        </div>
        <div className={styles.row}>
          <span className={styles.field}>Limite de détection</span>
          {pick("lod", LOD_PUBLISHED)}
        </div>
      </div>

      <div className={styles.explain}>
        <output className={ax("readout")} aria-live="polite">
          <b className={ax("big")}>{fr(piece.big)}</b>
          {fr(piece.text)}
        </output>
      </div>

      <div
        className={styles.strip}
        data-focus={piece.focus}
        style={{ "--lod": at(LOD), "--loq": at(LOQ) } as CSSProperties}
        role="img"
        aria-label={`Échelle de 0 à ${french(STRIP_MAX, 1)} nanogramme par litre. Sous ${french(LOD, 1)}, rien n’est distinguable. Entre ${french(LOD, 1)} et ${french(LOQ)}, un signal est possible, sans chiffre. Au-dessus de ${french(LOQ)}, le laboratoire donne un chiffre. Le ${NAME} de cette eau se situe quelque part entre 0 et ${french(LOQ)}.`}
      >
        <div className={styles.where}>
          {fr(`Le ${NAME} de cette eau est quelque part ici`)}
        </div>
        <div className={styles.bracket} />
        <div className={styles.zones}>
          <i />
          <i />
          <i />
        </div>
        <div className={styles.ticks}>
          <span style={{ "--x": "0%" } as CSSProperties}>0</span>
          <span
            className={styles.lod}
            style={{ "--x": at(LOD) } as CSSProperties}
          >
            {french(LOD, 1)}
          </span>
          <span
            className={styles.loq}
            style={{ "--x": at(LOQ) } as CSSProperties}
          >
            {ng(LOQ)}
          </span>
        </div>
      </div>
      <ul className={ax("legend")}>
        <li>
          <i className={styles.blindSwatch} />
          {fr("sous la limite de détection : rien de distinguable")}
        </li>
        <li>
          <i style={{ background: "var(--tl)" }} />
          {fr("entre les deux limites : un signal possible, sans chiffre")}
        </li>
        <li>
          <i style={{ background: "var(--t)" }} />
          {fr("au-dessus de la limite de quantification : un chiffre")}
        </li>
      </ul>
    </Figure>
  );
}
