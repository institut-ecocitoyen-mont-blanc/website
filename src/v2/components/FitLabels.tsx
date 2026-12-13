"use client";

import { useLayoutEffect } from "react";
import { fitLabels } from "@/v2/lib/fit-labels";

/**
 * Keeps the labels' line-hugging backgrounds right after the first paint. The
 * layout's inline script shapes them before the page shows; this reshapes
 * them as soon as the fonts arrive, when the window resizes, and when menus or
 * client-side navigation add labels.
 */
export function FitLabels({ selector }: { selector: string }) {
  useLayoutEffect(() => {
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => fitLabels(selector));
    };

    fitLabels(selector);
    // At once rather than on the next frame, so the new font never shows
    // with the old shapes.
    document.fonts.ready.then(() => fitLabels(selector));
    window.addEventListener("resize", schedule);
    // Only added labels count: the map adds tiles all the time, and the
    // fitting itself only touches style attributes.
    const addsLabel = (node: Node) =>
      node instanceof Element &&
      (node.matches(selector) || node.querySelector(selector) !== null);
    const observer = new MutationObserver((records) => {
      if (records.some((record) => [...record.addedNodes].some(addsLabel))) {
        schedule();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
    };
  }, [selector]);

  return null;
}
