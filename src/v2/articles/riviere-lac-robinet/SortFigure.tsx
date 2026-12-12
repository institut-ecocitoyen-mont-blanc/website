"use client";

import { useEffect, useId, useRef, useState } from "react";
import { fr } from "@/v2/lib/typo";
import { ax } from "../kit/ax";
import { Figure, Ref } from "../kit/figure";
import { REGIMES, SORT_CARDS, type RegimeId, type SortCard } from "./data";
import styles from "./figures.module.css";

type Picks = Record<RegimeId, boolean>;

const NONE: Picks = { baignade: false, riviere: false, robinet: false };
const TOTAL = SORT_CARDS.length;

const isRight = (card: SortCard, picks: Picks) =>
  REGIMES.every((regime) => picks[regime.id] === card.rules[regime.id].counts);

const Name = ({ card }: { card: SortCard }) =>
  card.latin ? <i lang="la">{card.name}</i> : card.name;

/** Nine measurements to sort into the controls that take them into account. */
export function SortFigure() {
  // `step` is the card on screen. Past the last card, the summary shows.
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<Picks>(NONE);
  // One entry per checked card: was it sorted right?
  const [results, setResults] = useState<boolean[]>([]);
  const nameId = useId();
  const hintId = useId();

  const finished = step >= TOTAL;
  const checked = results.length > step;
  const good = results.filter(Boolean).length;
  const card = SORT_CARDS[Math.min(step, TOTAL - 1)];

  // A new card puts the focus on its first toggle, and the summary takes it
  // when the game ends, so a keyboard or screen-reader user follows the move.
  const firstToggle = useRef<HTMLButtonElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    (finished ? summary.current : firstToggle.current)?.focus();
  }, [step, finished]);

  const toggle = (id: RegimeId) => {
    if (checked) return;
    setPicks((current) => ({ ...current, [id]: !current[id] }));
  };
  const check = () =>
    setResults((current) => [...current, isRight(card, picks)]);
  const go = (to: number) => {
    moved.current = true;
    setStep(to);
    setPicks(NONE);
    if (to === 0) setResults([]);
  };

  const dots = (
    <ol className={styles.dots} aria-hidden="true">
      {SORT_CARDS.map((item, index) => (
        <li
          key={item.id}
          data-s={
            index < results.length
              ? results[index]
                ? "ok"
                : "ko"
              : index === step
                ? "now"
                : undefined
          }
        />
      ))}
    </ol>
  );

  return (
    <Figure
      title="Rangez chaque mesure dans le bon contrôle"
      intro="Pour chacune des neuf cartes, activez le ou les contrôles qui en tiennent compte dans leur verdict, puis vérifiez. Une carte peut aller dans deux contrôles."
      caption="Les seuils viennent des textes cités en sources. Les exemples sont des mesures publiées pour le territoire, datées dans chaque réponse. Ce n’est pas un schéma."
    >
      <div className={styles.sort}>
        {finished ? (
          <div ref={summary} tabIndex={-1} className={styles.item}>
            <div className={styles.top}>
              <p className={ax("tag")}>Bilan</p>
            </div>
            {dots}
            <p className={styles.name}>
              {good} {good > 1 ? "bonnes réponses" : "bonne réponse"} sur{" "}
              {TOTAL}
            </p>
            <p className={styles.lesson}>
              {fr(
                "Aucune de ces neuf mesures ne compte dans les trois verdicts à la fois. Le pH est la seule que l’on croise dans les trois contrôles, et il ne compte pas pour la baignade.",
              )}
            </p>
            <ul className={styles.recap}>
              {SORT_CARDS.map((item, index) => (
                <li key={item.id} data-ok={results[index]}>
                  <b>
                    <Name card={item} />
                  </b>
                  <span>
                    {REGIMES.filter((regime) => item.rules[regime.id].counts)
                      .map((regime) => regime.label.toLowerCase())
                      .join(" et ")}
                  </span>
                  <small>{results[index] ? "Bien vu" : "À revoir"}</small>
                </li>
              ))}
            </ul>
            <button type="button" className={styles.go} onClick={() => go(0)}>
              Recommencer
            </button>
          </div>
        ) : (
          <div className={styles.item}>
            <div className={styles.top}>
              <p className={ax("tag")}>
                Carte {step + 1} sur {TOTAL}
              </p>
              <p className={styles.score}>
                {fr("Bonnes réponses :")} <b>{good}</b> sur {TOTAL}
              </p>
            </div>
            {dots}
            <p id={nameId} className={styles.name}>
              <Name card={card} />
            </p>
            <p className={styles.what}>{fr(card.what)}</p>
            <p id={hintId} className={styles.ask}>
              {fr("Quels contrôles en tiennent compte dans leur verdict ?")}
            </p>
            <div
              className={styles.toggles}
              role="group"
              aria-labelledby={nameId}
              aria-describedby={hintId}
            >
              {REGIMES.map((regime, index) => (
                <button
                  key={regime.id}
                  ref={index === 0 ? firstToggle : undefined}
                  type="button"
                  className={styles.toggle}
                  aria-pressed={picks[regime.id]}
                  // A checked card keeps its toggles readable and focusable,
                  // but they no longer change.
                  aria-disabled={checked}
                  onClick={() => toggle(regime.id)}
                >
                  <span>
                    <b>{regime.label}</b>
                    <small>{regime.verdict}</small>
                  </span>
                  <i aria-hidden="true" />
                </button>
              ))}
            </div>
            <div aria-live="polite">
              {checked && (
                <>
                  <p className={styles.verdict}>
                    {results[step] ? "Bien vu." : "Pas tout à fait."}
                  </p>
                  <ul className={styles.results}>
                    {REGIMES.map((regime) => {
                      const rule = card.rules[regime.id];
                      const ok = picks[regime.id] === rule.counts;
                      return (
                        <li key={regime.id} data-ok={ok}>
                          <span className={styles.head}>
                            <b>
                              {fr(
                                `${regime.label} : ${rule.counts ? "compte" : "ne compte pas"}`,
                              )}
                            </b>
                            <small>{ok ? "Bien vu" : "À revoir"}</small>
                          </span>
                          {fr(rule.text)}
                          {rule.refs?.map((n) => (
                            <Ref key={n} n={n} />
                          ))}
                        </li>
                      );
                    })}
                  </ul>
                  <p className={styles.local}>
                    <b>Près de chez vous.</b> {fr(card.local.text)}
                    {card.local.refs.map((n) => (
                      <Ref key={n} n={n} />
                    ))}
                  </p>
                </>
              )}
            </div>
            <button
              type="button"
              className={styles.go}
              onClick={checked ? () => go(step + 1) : check}
            >
              {!checked
                ? "Vérifier"
                : step === TOTAL - 1
                  ? "Voir le bilan"
                  : "Carte suivante"}
            </button>
          </div>
        )}
      </div>
    </Figure>
  );
}
