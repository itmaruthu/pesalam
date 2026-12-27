import test from "node:test";
import assert from "node:assert/strict";
import { ankleAt, crouch, cycleLength, hipDrop, legAt, LONG_CLOTH, MOVES, planWalk, SHIN, THIGH, track, TROUSERS } from "../lib/motion.ts";

const rad = (d: number) => (d * Math.PI) / 180;

test("a foot on the ground does not slide", () => {
  for (const g of [TROUSERS, LONG_CLOTH]) {
    const ground = (p: number) => ankleAt(p, g).x + p * cycleLength(g);
    for (let p = 0; p < 0.6; p += 0.02) assert.ok(Math.abs(ground(p) - ground(0)) < 1e-9, `phase ${p}`);
  }
});

test("the leg angles put the ankle where the step needs it, with the knee bending the right way", () => {
  for (let p = 0; p < 1; p += 0.01) {
    const leg = legAt(p, TROUSERS), want = ankleAt(p, TROUSERS);
    const a = rad(leg.thigh), b = rad(leg.thigh + leg.knee);
    assert.ok(Math.abs(-Math.sin(a) * THIGH - Math.sin(b) * SHIN - want.x) < 0.05, `forward at ${p}`);
    assert.ok(Math.abs(Math.cos(a) * THIGH + Math.cos(b) * SHIN - (THIGH + SHIN - hipDrop(p) - want.up)) < 0.05, `height at ${p}`);
    assert.ok(leg.knee >= 0 && leg.knee < 80, `knee ${leg.knee} at ${p}`);
  }
});

test("one foot is always down and the cycle closes without a jump", () => {
  for (let p = 0; p < 1; p += 0.01) assert.ok(Math.min(ankleAt(p, TROUSERS).up, ankleAt(p + 0.5, TROUSERS).up) < 3.01);
  for (const key of ["thigh", "knee", "shoe"] as const) {
    const { outputRange: o } = track((p) => legAt(p, TROUSERS)[key]);
    assert.ok(Math.abs(o[0] - o[o.length - 1]) < 1e-6);
    for (let i = 1; i < o.length; i++) assert.ok(Math.abs(o[i] - o[i - 1]) < 22, `${key} jumps at ${i}: ${o[i - 1]} to ${o[i]}`);
  }
});

test("every burst of movement comes back to rest", () => {
  for (const [name, m] of Object.entries(MOVES)) if (m) assert.equal(m.swing.at(-1), 0, name);
});

test("a walk is whole steps, no longer than natural, and still without sliding", () => {
  for (const g of [TROUSERS, LONG_CLOTH]) for (const distance of [20, 76, 107, 174, 178, 260]) {
    const { cycle, cycles, gait } = planWalk(distance, g, 0.8);
    assert.equal((cycles * 2) % 1, 0);
    assert.ok(Math.abs(cycle * cycles - distance) < 1e-9);
    assert.ok(gait.half <= g.half);
    assert.ok(Math.abs(cycleLength(gait) * 0.8 - cycle) / cycle < 0.06, `${distance}: ${cycleLength(gait) * 0.8} for ${cycle}`);
  }
});

test("sinking the hips keeps the foot flat and in place", () => {
  for (const down of [0, 0.4, 2, 5, 9]) {
    const c = crouch(down), a = rad(c.thigh), b = rad(c.thigh + c.knee);
    assert.ok(Math.abs(Math.sin(a) * THIGH + Math.sin(b) * SHIN) < 1e-6);
    assert.ok(Math.abs(Math.cos(a) * THIGH + Math.cos(b) * SHIN - (THIGH + SHIN - down)) < 1e-6);
    assert.ok(Math.abs(c.thigh + c.knee + c.shoe) < 1e-6);
  }
});
