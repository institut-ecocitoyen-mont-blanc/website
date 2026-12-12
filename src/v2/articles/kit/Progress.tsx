"use client";

import { useSyncExternalStore } from "react";
import { ax } from "./ax";

const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
};

const readProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0;
};

/** A thin bar showing how far down the article the reader is. */
export function Progress() {
  const percent = useSyncExternalStore(subscribe, readProgress, () => 0);
  return (
    <div className={ax("progress")} aria-hidden="true">
      <i style={{ width: `${percent}%` }} />
    </div>
  );
}
