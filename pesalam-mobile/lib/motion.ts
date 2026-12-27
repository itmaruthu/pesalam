import type { Gesture } from "./cast.ts";

/**
 * How bodies move. Pure numbers, so the walk can be tested.
 * Angles are screen degrees for a person facing right: a hanging limb swings forward when its angle is negative.
 */

/* ---- walking ---- */
export const THIGH = 34, SHIN = 34; // Hip to knee, knee to ankle.
const STANCE = 0.6; // The part of each step cycle a foot spends on the ground.
export type Gait = { half: number; lift: number };
export const TROUSERS: Gait = { half: 22, lift: 9 };
export const LONG_CLOTH: Gait = { half: 18, lift: 4 }; // A saree or veshti allows shorter, flatter steps.

/** How far the body travels in one full cycle (two steps). Tying the cycle to this distance keeps the feet from sliding. */
export const cycleLength = (g: Gait) => (2 * g.half) / STANCE;

/** The moment the feet pass each other. Walks start and end here, so nobody stops with a foot in front. */
export const TOGETHER = 0.3;
/** Fits whole steps into a walk, never longer than a natural step: the cycle's distance, how many, and the gait that suits. */
export function planWalk(distance: number, g: Gait, scale: number) {
  const natural = cycleLength(g) * scale;
  const cycles = Math.max(1, Math.ceil((2 * distance) / natural - 0.1)) / 2;
  const cycle = distance / cycles;
  return { cycle, cycles, gait: { ...g, half: Math.min(g.half, (g.half * cycle) / natural) } };
}

const wrap = (p: number) => ((p % 1) + 1) % 1;
const smooth = (u: number) => u * u * (3 - 2 * u);
const degrees = (r: number) => (r * 180) / Math.PI;

/** The ankle relative to the hip: x forward, up from the ground, and the tilt of the shoe. The heel lands at phase 0. */
export function ankleAt(phase: number, g: Gait) {
  const p = wrap(phase);
  if (p < STANCE) {
    const heel = Math.max(0, 1 - p / 0.1), push = Math.max(0, (p - 0.44) / (STANCE - 0.44));
    return { x: g.half - (2 * g.half * p) / STANCE, up: 3 * push * push, tilt: -14 * heel + 24 * push };
  }
  const u = (p - STANCE) / (1 - STANCE);
  return { x: -g.half + 2 * g.half * smooth(u), up: 3 * (1 - u) ** 2 + g.lift * Math.sin(Math.PI * u), tilt: 24 * (1 - u) ** 2 - 14 * u * u };
}

/** The hips ride highest as the legs pass and lowest when both feet are down. */
export const hipDrop = (phase: number) => 2.8 - 1.6 * Math.cos(4 * Math.PI * (wrap(phase) - 0.3));

/** Hip, knee and shoe angles that put the ankle exactly where the step needs it. */
export function legAt(phase: number, g: Gait) {
  const foot = ankleAt(phase, g);
  const down = THIGH + SHIN - hipDrop(phase) - foot.up;
  const reach = Math.min(THIGH + SHIN - 0.001, Math.hypot(foot.x, down));
  const ahead = Math.acos((THIGH ** 2 + reach ** 2 - SHIN ** 2) / (2 * THIGH * reach));
  const knee = Math.PI - Math.acos((THIGH ** 2 + SHIN ** 2 - reach ** 2) / (2 * THIGH * SHIN));
  const thigh = -(Math.atan2(foot.x, down) + ahead);
  return { thigh: degrees(thigh), knee: degrees(knee), shoe: foot.tilt - degrees(thigh + knee) };
}

const SAMPLES = 24;
/** A whole cycle as a table an animation can run through. */
export function track(at: (phase: number) => number, offset = 0) {
  const inputRange = Array.from({ length: SAMPLES + 1 }, (_, i) => i / SAMPLES);
  return { inputRange, outputRange: inputRange.map((p) => at(p + offset)) };
}

/* ---- acting ---- */

/** A gesture repeats in short bursts with rests between them, as people do. Values run between -1 and 1; every burst ends at 0. */
export type Move = { swing: number[]; ms: number; rest: number; shoulder?: number; elbow?: number; both?: boolean; head?: number; body?: number; dip?: number; wrist?: number };
export const MOVES: Record<Gesture, Move | null> = {
  rest: null,
  listen: { swing: [1, 0, 0.6, 0], ms: 230, rest: 1360, head: 7, dip: 0.8 },
  wave: { swing: [1, -1, 1, -1, 1, 0], ms: 170, rest: 650, shoulder: 5, elbow: 24, head: 2, dip: 0.8, wrist: 22 },
  welcome: { swing: [1, 0], ms: 620, rest: 780, shoulder: -15, elbow: -28, both: true, body: 2, dip: 1.5, wrist: -14 },
  pray: { swing: [1, 0], ms: 760, rest: 1240, head: 7, body: 6, dip: 2 },
  offer: { swing: [1, 0], ms: 640, rest: 980, shoulder: -13, elbow: 9, body: 2, dip: 2, wrist: 8 },
  take: { swing: [1, 0], ms: 640, rest: 980, shoulder: -13, elbow: 9, body: 2, dip: 2, wrist: 8 },
  sip: { swing: [1, 0], ms: 820, rest: 840, elbow: -7, head: -8 },
  eat: { swing: [1, 0], ms: 720, rest: 580, shoulder: 16, elbow: 66, head: 6, wrist: -22 }, // Starts at the mouth, dips to the leaf, comes back.
  point: { swing: [1, 0, 1, 0], ms: 190, rest: 1100, shoulder: -7, elbow: -16, body: 1, wrist: -8 },
  think: { swing: [1, 0], ms: 1300, rest: 460, head: 7, elbow: -3 },
  tired: { swing: [1, 0], ms: 1500, rest: 390, head: 6, body: 2, dip: 3 },
  phone: { swing: [1, 0, 0.6, 0], ms: 260, rest: 1100, head: 6 },
  laugh: { swing: [1, 0, 1, 0, 1, 0, 0.6, 0], ms: 120, rest: 490, shoulder: -10, both: true, head: -5, body: -2.5, dip: 3.5, wrist: -10, elbow: -12 },
  count: { swing: [1, 0, 1, 0, 1, 0], ms: 240, rest: 580, elbow: 20, head: 3, wrist: 14, shoulder: 3 },
  write: { swing: [1, -0.7, 0.8, -1, 0.6, 0], ms: 140, rest: 270, elbow: 7, shoulder: 2, wrist: 10 },
  heart: { swing: [1, 0, 1, 0], ms: 230, rest: 980, elbow: -13, head: 3, dip: 0.6, shoulder: 3 },
  ache: { swing: [1, -1, 0.8, 0], ms: 340, rest: 580, head: 7, body: 1 },
  show: { swing: [1, 0], ms: 620, rest: 980, shoulder: -9, elbow: -18, dip: 1, wrist: -14 },
  search: { swing: [1, -1, 0], ms: 780, rest: 230, head: 11, elbow: 18, both: true, body: 2, wrist: 14, shoulder: 8 },
  bless: { swing: [1, 0, 1, 0], ms: 360, rest: 720, shoulder: 10, elbow: 16, head: 2, wrist: 12 },
};

/** The lean of the back in each gesture: towards the other person when giving, bowed in greeting, thrown back in a laugh. */
export const LEAN: Partial<Record<Gesture, number>> = {
  listen: 1, welcome: 3, pray: 7, offer: 5, take: 5, sip: -2, eat: 5, point: 2, think: -2, tired: 6, laugh: -4, write: 5, ache: 5, search: 8, bless: 4,
};

/** Where the eyes rest, away from the other person's face: x forward, y down. */
export const GAZE: Partial<Record<Gesture, [x: number, y: number]>> = {
  think: [0.2, -1.5], tired: [-0.4, 1.3], write: [0.4, 1.5], search: [0.4, 1.4], count: [0.6, 0.8], pray: [0, 1.2], eat: [0.3, 1.2], ache: [-0.3, 1], take: [0.5, 0.8],
};

/** How far the hips move towards (or away from) the other person in each gesture. The feet stay where they are. */
export const REACH: Partial<Record<Gesture, number>> = {
  offer: 6, take: 6, welcome: 5, pray: -3, point: 4, laugh: -4, think: -3, listen: 2, bless: 5, show: 3, search: 4, tired: -2, ache: -2, wave: 2, eat: 2,
};

/* ---- standing on two feet ---- */

/** Leg angles that keep a planted foot on the ground while the hips sink by `down`. */
export function crouch(down: number) {
  const bend = degrees(Math.acos(Math.max(0, 1 - down / (THIGH + SHIN))));
  return { thigh: -bend, knee: 2 * bend, shoe: -bend };
}
/** Degrees a straight leg turns for each unit the hips move forward over a planted foot. */
export const LEG_PER_HIP = degrees(1 / (THIGH + SHIN));
const DEPTHS = [0, 0.1, 0.3, 0.6, 1, 1.6, 2.4, 3.5, 5, 7, 10];
export const crouchTrack = (part: "thigh" | "knee" | "shoe") => ({ inputRange: DEPTHS, outputRange: DEPTHS.map((d) => crouch(d)[part]), extrapolate: "clamp" as const });
