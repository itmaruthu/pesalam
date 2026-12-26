import { GLYPH_STROKES, LETTER_SHAPES } from "./strokeData.ts";
import { letters, type Point, type Stroke } from "./writing.ts";

export type PenPath = {
  strokes: Stroke[];
  pen: number; // Line thickness.
  reach: number; // How far a finger may stray, smaller for smaller letters.
};
const STEP = 4; // Pixels between points once a letter is on screen.

function parse(path: string, x: number): Stroke {
  return path.split(" ").map((pair) => {
    const [px, py] = pair.split(",").map(Number);
    return { x: px + x, y: py };
  });
}

/** Evenly spaced points, so progress along a stroke is just an index. */
export function resample(stroke: Stroke, step = STEP): Stroke {
  if (stroke.length < 2) return stroke;
  const out: Point[] = [stroke[0]];
  let carry = 0;
  for (let i = 1; i < stroke.length; i++) {
    const a = stroke[i - 1], b = stroke[i];
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    for (let d = step - carry; d <= length; d += step)
      out.push({ x: a.x + ((b.x - a.x) * d) / length, y: a.y + ((b.y - a.y) * d) / length });
    carry = (carry + length) % step;
  }
  if (carry > 1) out.push(stroke[stroke.length - 1]);
  return out;
}

/** The pen strokes for some Tamil text, in writing order, fitted to a box. Null if a letter has no data. */
export function penPath(text: string, width: number, height: number): PenPath | null {
  let x = 0;
  const raw: Stroke[] = [];
  for (const letter of letters(text)) {
    const layout = LETTER_SHAPES[letter];
    if (!layout) return null;
    for (let i = 1; i < layout.length; i += 2)
      for (const path of GLYPH_STROKES[layout[i]]) raw.push(parse(path, x + layout[i + 1]));
    x += layout[0];
  }
  if (!raw.length || width < 80 || height < 80) return null;
  const all = raw.flat();
  const [left, right] = [Math.min(...all.map((p) => p.x)), Math.max(...all.map((p) => p.x))];
  const [top, bottom] = [Math.min(...all.map((p) => p.y)), Math.max(...all.map((p) => p.y))];
  const margin = 34;
  const scale = Math.min((width - margin * 2) / (right - left), (height - margin * 2) / (bottom - top), 1.9);
  const place = (p: Point) => ({
    x: width / 2 + (p.x - (left + right) / 2) * scale,
    y: height / 2 + (p.y - (top + bottom) / 2) * scale,
  });
  return {
    strokes: raw.map((s) => resample(s.map(place))),
    pen: Math.max(9, Math.min(24, 30 * scale)),
    reach: Math.max(18, Math.min(32, 40 * scale)),
  };
}

/**
 * Moves progress along a stroke as the finger moves from one point to the next.
 * Only the next stretch counts, so a stroke cannot be drawn backwards or skipped across.
 */
export function follow(path: Stroke, at: number, from: Point, to: Point, reach: number): { at: number; onPath: boolean } {
  const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / STEP));
  const ahead = Math.ceil((reach * 1.3) / STEP);
  let onPath = false;
  for (let k = 1; k <= steps; k++) {
    const f = { x: from.x + ((to.x - from.x) * k) / steps, y: from.y + ((to.y - from.y) * k) / steps };
    let best = at, bestDistance = Infinity;
    for (let i = at; i <= Math.min(path.length - 1, at + ahead); i++) {
      const d = Math.hypot(path[i].x - f.x, path[i].y - f.y);
      if (d < bestDistance - 0.01) { best = i; bestDistance = d; }
    }
    onPath = bestDistance <= reach;
    if (onPath) at = best;
  }
  return { at, onPath };
}

/**
 * Close enough to the end that a beginner should not have to chase the last few pixels.
 * Lifting the finger near the end counts too, since most people lift a little early.
 */
export function finished(path: Stroke, at: number, reach: number, lifted = false) {
  const left = lifted ? reach * 1.2 : reach / 2;
  return at >= path.length - 1 - Math.min(path.length / 6, left / STEP);
}
