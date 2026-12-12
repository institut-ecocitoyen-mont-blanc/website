"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { ax } from "./ax";

const REDUCED = "(prefers-reduced-motion: reduce)";

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/**
 * Runs the animation of a drawn diagram while it is on screen, with a button
 * to stop it. The drawing animates only under `[data-anim="on"]`. Otherwise it
 * shows its complete still state: before the script loads, once stopped, and
 * for readers who prefer reduced motion, who get no button at all.
 */
export function Animated({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [stopped, setStopped] = useState(false);
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED).matches,
    () => true,
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const on = visible && !stopped && !reduced;
  return (
    <div ref={ref} className={ax("anim")} data-anim={on ? "on" : "off"}>
      {children}
      {!reduced && (
        <button
          type="button"
          className={ax("anim__btn")}
          onClick={() => setStopped((value) => !value)}
        >
          {stopped ? (
            <Play size={15} aria-hidden="true" />
          ) : (
            <Pause size={15} aria-hidden="true" />
          )}
          {stopped ? "Lancer l’animation" : "Arrêter l’animation"}
        </button>
      )}
    </div>
  );
}
