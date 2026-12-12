"use client";

import { useState, type ReactNode } from "react";
import { fr } from "@/v2/lib/typo";
import { ax } from "./ax";

/** The reader's answer: an option index, or "skipped" to see the answer directly. */
type Picked = number | "skipped" | null;

export function GuessClient({
  tag,
  question,
  options,
  answer,
  children,
}: {
  tag: string;
  question: string;
  options: string[];
  answer: number;
  children: ReactNode;
}) {
  const [picked, setPicked] = useState<Picked>(null);
  const done = picked !== null;
  const verdict =
    picked === "skipped"
      ? "Réponse."
      : picked === answer
        ? "Bien vu."
        : "Pas tout à fait.";

  return (
    <div className={ax("card")}>
      <p className={ax("tag")}>{fr(tag)}</p>
      <p className={ax("q")}>{fr(question)}</p>
      <div className={ax("opts")}>
        {options.map((option, index) => {
          const right = done && index === answer;
          const wrong = done && index === picked && index !== answer;
          return (
            <button
              key={option}
              type="button"
              className={ax(
                "opt",
                right && "opt--right",
                wrong && "opt--wrong",
              )}
              disabled={done}
              onClick={() => setPicked(index)}
            >
              {fr(option)}
              {right && <span className={ax("mark")}>Bonne réponse</span>}
              {wrong && <span className={ax("mark")}>Votre réponse</span>}
            </button>
          );
        })}
      </div>
      {!done && (
        <button
          type="button"
          className={ax("skip")}
          onClick={() => setPicked("skipped")}
        >
          Voir la réponse sans deviner
        </button>
      )}
      <div className={ax("fb")} aria-live="polite" hidden={!done}>
        <p className={ax("verdict")}>{verdict}</p>
        {children}
      </div>
    </div>
  );
}
