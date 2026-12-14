"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { fr } from "@/v2/lib/typo";
import { ax } from "./ax";

/** The bubble of a `<Term>`: the definition, and a link to its glossary entry. */
export function TermTip({
  def,
  href,
  children,
}: {
  def: string;
  href: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  // Keeps the bubble inside the window when the word sits near the right edge.
  const place = (tip: HTMLSpanElement | null) => {
    if (!tip || !root.current) return;
    const overflow =
      root.current.getBoundingClientRect().left +
      tip.offsetWidth +
      20 -
      window.innerWidth;
    tip.style.setProperty("--shift", `${overflow > 0 ? -overflow : 0}px`);
  };

  return (
    <span ref={root} className={ax("term")}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {children}
      </button>
      {open && (
        <span ref={place} role="note" className={ax("tip")}>
          {fr(def)}
          <Link href={href}>Voir dans le glossaire</Link>
        </span>
      )}
    </span>
  );
}
