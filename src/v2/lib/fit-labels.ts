/**
 * In the social posts, a label of several lines has a background that hugs
 * each line. CSS gives the label one box as wide as the space it was offered,
 * so this measures the lines of every label matching `selector`, narrows the
 * box to the longest one, and draws the background around each line. A label
 * of one line keeps its CSS box.
 *
 * The layout inlines this function as a script right after the page content,
 * so labels take their shape before the first paint. It must therefore stay
 * self-contained: nothing from outside its own body, not even a constant.
 */
export function fitLabels(selector: string): void {
  type Row = { left: number; right: number };
  const n = (value: number) => Math.round(value * 100) / 100;

  // Widths of the label's lines, top to bottom, from the browser's own layout.
  const lineWidths = (label: HTMLElement) => {
    const range = document.createRange();
    range.selectNodeContents(label);
    const lines: { center: number; half: number; left: number; right: number }[] = [];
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
  };

  // The outline of the rows, traced clockwise, with rounded outside corners
  // and a rounded inside corner at each step. Where a row is wider than the
  // next, it reaches past the line boundary by the label's padding, so a
  // descender or an accent keeps the same margin as everywhere else.
  const outline = (
    rows: Row[],
    tops: number[],
    height: number,
    radius: number,
    below: number,
    above: number,
  ) => {
    const path: string[] = [];
    const to = (x: number, y: number) => path.push(`L${n(x)} ${n(y)}`);
    // Sweep 1 turns right (an outside corner), sweep 0 turns left (inside).
    const arc = (r: number, sweep: number, x: number, y: number) =>
      path.push(`A${n(r)} ${n(r)} 0 0 ${sweep} ${n(x)} ${n(y)}`);
    const last = rows.length - 1;

    path.push(`M${n(rows[0].left + radius)} 0`);
    to(rows[0].right - radius, 0);
    arc(radius, 1, rows[0].right, radius);
    for (let i = 0; i < last; i += 1) {
      const a = rows[i].right;
      const b = rows[i + 1].right;
      if (a === b) continue;
      const y = tops[i + 1] + (b < a ? below : -above);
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
      const a = rows[i].left;
      const b = rows[i - 1].left;
      if (a === b) continue;
      const y = tops[i] + (b < a ? below : -above);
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
  };

  // The fitted width and background of a label of several lines, measured on
  // the unrotated label: a rotated line reports a taller, wider bounding box.
  const fit = (label: HTMLElement) => {
    const widths = lineWidths(label);
    if (widths.length < 2) return null;

    const style = getComputedStyle(label);
    const px = (value: string) => parseFloat(value) || 0;
    const padTop = px(style.paddingTop);
    const padBottom = px(style.paddingBottom);
    const padX = px(style.paddingLeft) + px(style.paddingRight);
    const longest = Math.max(...widths);
    // One spare pixel so rounding never pushes a word to the next line.
    const width = Math.ceil(longest + padX) + 1;
    const height = label.getBoundingClientRect().height;
    const lineHeight = (height - padTop - padBottom) / widths.length;
    const radius = Math.min(px(style.borderTopLeftRadius), lineHeight / 2);
    // A row between two wider ones still needs room for its own corners.
    const room = Math.max(0, (lineHeight - radius * 2) / 2);

    // Each line sits where the text alignment puts it in the fitted box.
    const align = style.textAlign;
    const shift = (w: number) =>
      align === "center"
        ? (longest - w) / 2
        : align === "right" || align === "end"
          ? longest - w
          : 0;
    const rows: Row[] = widths.map((w) => ({
      left: shift(w),
      right: shift(w) + w + padX,
    }));
    // Lines of almost the same width share one edge: a tiny step would only
    // draw a notch.
    for (let pass = 0; pass < rows.length; pass += 1) {
      for (let i = 0; i < rows.length - 1; i += 1) {
        const top = rows[i];
        const bottom = rows[i + 1];
        if (Math.abs(top.right - bottom.right) < radius * 2) {
          top.right = bottom.right = Math.max(top.right, bottom.right);
        }
        if (Math.abs(top.left - bottom.left) < radius * 2) {
          top.left = bottom.left = Math.min(top.left, bottom.left);
        }
      }
    }
    const tops = widths.map((_, i) => (i === 0 ? 0 : padTop + i * lineHeight));
    const d = outline(
      rows,
      tops,
      height,
      radius,
      Math.min(padBottom, room),
      Math.min(padTop, room),
    );
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${n(height)}" preserveAspectRatio="none">` +
      `<path fill="${style.backgroundColor}" d="${d}"/></svg>`;
    return {
      width,
      image: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`,
    };
  };

  const labels = Array.from(document.querySelectorAll<HTMLElement>(selector));
  // Writes, then reads, then writes, so the page lays out twice in all.
  for (const label of labels) {
    const s = label.style;
    s.width = s.backgroundColor = s.backgroundImage = "";
    s.backgroundSize = s.backgroundRepeat = "";
    s.transform = "none";
  }
  const fits = labels.map(fit);
  labels.forEach((label, index) => {
    const result = fits[index];
    const s = label.style;
    if (result) {
      s.width = `${result.width}px`;
      s.backgroundColor = "transparent";
      s.backgroundImage = result.image;
      s.backgroundSize = "100% 100%";
      s.backgroundRepeat = "no-repeat";
    }
    s.transform = "";
  });
}
