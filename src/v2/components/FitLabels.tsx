"use client";

import { useLayoutEffect } from "react";
import { cx } from "@/v2/cx";

const LABEL = `.${cx("lab")}`;

type Line = { center: number; half: number; left: number; right: number };

/**
 * Width of the box that holds the label's longest line, or null when the label
 * holds a single line. Measured on the unrotated label: a rotated line would
 * report a taller, wider bounding box.
 */
function fittedWidth(label: HTMLElement): number | null {
  const range = document.createRange();
  range.selectNodeContents(label);
  const lines: Line[] = [];
  for (const rect of range.getClientRects()) {
    if (rect.width === 0 || rect.height === 0) continue;
    const center = rect.top + rect.height / 2;
    const half = rect.height / 2;
    // Fragments of one line share a vertical centre; the next line's centre
    // sits a full line height lower.
    const line = lines.find(
      (item) => Math.abs(item.center - center) < Math.min(item.half, half),
    );
    if (line) {
      line.left = Math.min(line.left, rect.left);
      line.right = Math.max(line.right, rect.right);
    } else {
      lines.push({ center, half, left: rect.left, right: rect.right });
    }
  }
  if (lines.length < 2) return null;

  const longest = Math.max(...lines.map((line) => line.right - line.left));
  const style = getComputedStyle(label);
  const frame =
    style.boxSizing === "border-box"
      ? parseFloat(style.paddingLeft) +
        parseFloat(style.paddingRight) +
        parseFloat(style.borderLeftWidth) +
        parseFloat(style.borderRightWidth)
      : 0;
  // One spare pixel so rounding never pushes a word to the next line.
  return Math.ceil(longest + frame) + 1;
}

function fitLabels() {
  const labels = [...document.querySelectorAll<HTMLElement>(LABEL)];
  // Writes, then reads, then writes, so the page lays out twice in all.
  for (const label of labels) {
    label.style.width = "";
    label.style.transform = "none";
  }
  const widths = labels.map(fittedWidth);
  labels.forEach((label, index) => {
    const width = widths[index];
    if (width !== null) label.style.width = `${width}px`;
    label.style.transform = "";
  });
}

/**
 * A label whose text wraps keeps the full width it was offered, with an empty
 * band to the right of its shorter lines. CSS cannot shrink it to its longest
 * line, so this measures each label and sets that width, as in the social
 * posts. It runs again when the fonts load, the window resizes or the page
 * content changes. Without JavaScript, labels keep their CSS width.
 */
export function FitLabels() {
  useLayoutEffect(() => {
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fitLabels);
    };

    fitLabels();
    document.fonts.ready.then(schedule);
    window.addEventListener("resize", schedule);
    // Menus and client-side navigation add labels after the first pass. Only
    // added labels count: the map adds tiles all the time, and our own writes
    // only touch style attributes.
    const addsLabel = (node: Node) =>
      node instanceof Element &&
      (node.matches(LABEL) || node.querySelector(LABEL) !== null);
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
  }, []);

  return null;
}
