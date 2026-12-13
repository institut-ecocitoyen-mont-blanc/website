"use client";

import { useLayoutEffect } from "react";
import { cx } from "@/v2/cx";

const LABEL = `.${cx("lab")}`;

type Fragment = { center: number; half: number; left: number; right: number };
type Row = { left: number; right: number };
type Fit = { width: number; image: string };

const n = (value: number) => Math.round(value * 100) / 100;

/** Widths of the label's lines, top to bottom, from the browser's own layout. */
function lineWidths(label: HTMLElement): number[] {
  const range = document.createRange();
  range.selectNodeContents(label);
  const lines: Fragment[] = [];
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
  return lines
    .sort((a, b) => a.center - b.center)
    .map((line) => line.right - line.left);
}

/**
 * The outline of rows stacked edge to edge, traced clockwise: rounded outside
 * corners, and a rounded inside corner wherever a row is narrower than the
 * next. `tops` holds the top of each row; the last row ends at `height`.
 */
function outline(rows: Row[], tops: number[], height: number, radius: number) {
  const path: string[] = [];
  const to = (x: number, y: number) => path.push(`L${n(x)} ${n(y)}`);
  // Sweep 1 turns right (an outside corner), sweep 0 turns left (inside).
  const arc = (r: number, sweep: 0 | 1, x: number, y: number) =>
    path.push(`A${n(r)} ${n(r)} 0 0 ${sweep} ${n(x)} ${n(y)}`);
  const last = rows.length - 1;

  path.push(`M${n(rows[0].left + radius)} 0`);
  to(rows[0].right - radius, 0);
  arc(radius, 1, rows[0].right, radius);
  for (let i = 0; i < last; i += 1) {
    const [a, b, y] = [rows[i].right, rows[i + 1].right, tops[i + 1]];
    if (a === b) continue;
    const r = Math.min(radius, Math.abs(a - b) / 2);
    const d = b < a ? -r : r;
    to(a, y - r);
    arc(r, b < a ? 1 : 0, a + d, y);
    to(b - d, y);
    arc(r, b < a ? 0 : 1, b, y + r);
  }
  to(rows[last].right, height - radius);
  arc(radius, 1, rows[last].right - radius, height);
  to(rows[last].left + radius, height);
  arc(radius, 1, rows[last].left, height - radius);
  for (let i = last; i > 0; i -= 1) {
    const [a, b, y] = [rows[i].left, rows[i - 1].left, tops[i]];
    if (a === b) continue;
    const r = Math.min(radius, Math.abs(a - b) / 2);
    const d = b > a ? r : -r;
    to(a, y + r);
    arc(r, b > a ? 1 : 0, a + d, y);
    to(b - d, y);
    arc(r, b > a ? 0 : 1, b, y - r);
  }
  to(rows[0].left, radius);
  arc(radius, 1, rows[0].left + radius, 0);
  return `${path.join("")}Z`;
}

/**
 * For a label of several lines: the width of its longest line, and a
 * background that hugs each line, as in the social posts. Null for a label of
 * one line, which keeps its CSS box. Measured on the unrotated label: a
 * rotated line would report a taller, wider bounding box.
 */
function fit(label: HTMLElement): Fit | null {
  const widths = lineWidths(label);
  if (widths.length < 2) return null;

  const style = getComputedStyle(label);
  const px = (value: string) => parseFloat(value) || 0;
  const [padTop, padRight, padBottom, padLeft] = [
    px(style.paddingTop),
    px(style.paddingRight),
    px(style.paddingBottom),
    px(style.paddingLeft),
  ];
  const longest = Math.max(...widths);
  // One spare pixel so rounding never pushes a word to the next line.
  const width = Math.ceil(longest + padLeft + padRight) + 1;
  const height = label.getBoundingClientRect().height;
  const lineHeight = (height - padTop - padBottom) / widths.length;
  const radius = Math.min(px(style.borderTopLeftRadius), lineHeight / 2);

  // Each line sits where the text alignment puts it in the fitted box.
  const free = (w: number) => longest - w;
  const shift =
    style.textAlign === "center"
      ? (w: number) => free(w) / 2
      : style.textAlign === "right" || style.textAlign === "end"
        ? free
        : () => 0;
  const rows: Row[] = widths.map((w) => ({
    left: shift(w),
    right: shift(w) + w + padLeft + padRight,
  }));
  // Lines of almost the same width share one edge: a tiny step would only
  // draw a notch.
  for (let pass = 0; pass < rows.length; pass += 1) {
    for (let i = 0; i < rows.length - 1; i += 1) {
      const [above, below] = [rows[i], rows[i + 1]];
      if (Math.abs(above.right - below.right) < radius * 2) {
        above.right = below.right = Math.max(above.right, below.right);
      }
      if (Math.abs(above.left - below.left) < radius * 2) {
        above.left = below.left = Math.min(above.left, below.left);
      }
    }
  }
  const tops = widths.map((_, i) => (i === 0 ? 0 : padTop + i * lineHeight));

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${n(height)}" preserveAspectRatio="none">` +
    `<path fill="${style.backgroundColor}" d="${outline(rows, tops, height, radius)}"/></svg>`;
  return { width, image: `url("data:image/svg+xml,${encodeURIComponent(svg)}")` };
}

function fitLabels() {
  const labels = [...document.querySelectorAll<HTMLElement>(LABEL)];
  // Writes, then reads, then writes, so the page lays out twice in all.
  for (const label of labels) {
    Object.assign(label.style, {
      width: "",
      transform: "none",
      backgroundColor: "",
      backgroundImage: "",
      backgroundSize: "",
      backgroundRepeat: "",
    });
  }
  const fits = labels.map(fit);
  labels.forEach((label, index) => {
    const result = fits[index];
    if (result) {
      Object.assign(label.style, {
        width: `${result.width}px`,
        backgroundColor: "transparent",
        backgroundImage: result.image,
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
      });
    }
    label.style.transform = "";
  });
}

/**
 * In the social posts, a label of several lines has a background that hugs
 * each line. CSS gives the label one box as wide as the space it was offered,
 * so this measures the lines of each label, narrows the box to the longest
 * one, and draws the background around each line. It runs again when the
 * fonts load, the window resizes or labels are added. Without JavaScript,
 * labels keep their plain CSS box.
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
