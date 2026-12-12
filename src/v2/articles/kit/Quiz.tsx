"use client";

import { useRef, useState } from "react";
import { fr } from "@/v2/lib/typo";
import type { QuizQuestion } from "../types";
import { ax } from "./ax";

const DEFAULT_MESSAGES = {
  perfect: "Sans faute.",
  good: "Bien joué. Un coup d’œil aux passages signalés, et c’est acquis.",
  low: "Le sujet est piégeux. Les liens « Relire ce passage » vous ramènent au bon endroit.",
};

/**
 * Five questions at the end of an article. Each answer is explained on the
 * spot and points back to its passage. Nothing is stored or sent.
 */
export function Quiz({
  questions,
  perfect,
}: {
  questions: QuizQuestion[];
  /** Said after a perfect score, e.g. « Vous pouvez l’expliquer à vos voisins. » */
  perfect?: string;
}) {
  const [picks, setPicks] = useState<(number | null)[]>(() =>
    questions.map(() => null),
  );
  const top = useRef<HTMLElement>(null);
  const finished = picks.every((pick) => pick !== null);
  const good = picks.filter(
    (pick, index) => pick === questions[index].answer,
  ).length;
  const message =
    good === questions.length
      ? `${DEFAULT_MESSAGES.perfect}${perfect ? ` ${perfect}` : ""}`
      : good >= Math.ceil(questions.length * 0.6)
        ? DEFAULT_MESSAGES.good
        : DEFAULT_MESSAGES.low;

  const restart = () => {
    setPicks(questions.map(() => null));
    top.current?.scrollIntoView({ block: "start" });
  };

  return (
    <section
      ref={top}
      id="quiz"
      className={ax("card quiz")}
      aria-labelledby="quiz-title"
    >
      <p className={ax("tag")}>Quiz · {questions.length} questions</p>
      <h2 id="quiz-title">{fr("Avez-vous retenu l’essentiel ?")}</h2>
      <p className={ax("quiz__note")}>
        Chaque réponse est expliquée. Rien n’est enregistré.
      </p>
      {questions.map((item, number) => {
        const pick = picks[number];
        const answered = pick !== null;
        return (
          <fieldset key={item.question} className={ax("qq")}>
            <legend>
              <small>
                Question {number + 1} sur {questions.length}
              </small>
              <span>{fr(item.question)}</span>
            </legend>
            <div className={ax("opts")}>
              {item.options.map((option, index) => {
                const right = answered && index === item.answer;
                const wrong = answered && index === pick && !right;
                return (
                  <button
                    key={option}
                    type="button"
                    className={ax(
                      "opt",
                      right && "opt--right",
                      wrong && "opt--wrong",
                    )}
                    disabled={answered}
                    onClick={() =>
                      setPicks((current) =>
                        current.map((value, at) =>
                          at === number ? index : value,
                        ),
                      )
                    }
                  >
                    {fr(option)}
                    {right && <span className={ax("mark")}>Bonne réponse</span>}
                    {wrong && <span className={ax("mark")}>Votre réponse</span>}
                  </button>
                );
              })}
            </div>
            <div className={ax("why")} aria-live="polite" hidden={!answered}>
              <strong>
                {pick === item.answer ? "Exact." : "Pas tout à fait."}
              </strong>{" "}
              {fr(item.why)}{" "}
              {item.back && <a href={`#${item.back}`}>Relire ce passage</a>}
            </div>
          </fieldset>
        );
      })}
      {finished && (
        <div className={ax("score")} role="status">
          <b>
            {good} / {questions.length}
          </b>
          <span>{fr(message)}</span>
          <br />
          <button type="button" onClick={restart}>
            Recommencer le quiz
          </button>
        </div>
      )}
    </section>
  );
}
