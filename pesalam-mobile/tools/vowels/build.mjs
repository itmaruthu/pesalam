// Rebuilds lib/grammar/vowelClips.ts: twelve vowels cut or stretched to exactly one or two beats.
// The live voice gives single vowels random lengths (a short இ came out three times longer than ஈ), which would teach the rule backwards.
// Each short vowel comes from its long twin's recording, so length is the only thing a learner hears change.
// Usage: node tools/vowels/build.mjs <folder with ஆ.wav ஈ.wav ஊ.wav ஏ.wav ஓ.wav ஐ.wav ஔ.wav>   (16-bit mono, one clear take of each)
import fs from "node:fs";
import path from "node:path";
const RATE = 16000, SHORT = 0.35, LONG = 0.8;
const TWINS = { அ: "ஆ", இ: "ஈ", உ: "ஊ", எ: "ஏ", ஒ: "ஓ" };
const dir = process.argv[2], out = new URL("../../lib/grammar/vowelClips.ts", import.meta.url);

function read(file) {
  const b = fs.readFileSync(file); let rate = 0;
  for (let at = 12; at + 8 <= b.length;) {
    const name = b.toString("latin1", at, at + 4), size = b.readUInt32LE(at + 4);
    if (name === "fmt ") rate = b.readUInt32LE(at + 12);
    if (name === "data") return { rate, x: Float64Array.from({ length: Math.floor(Math.min(size, b.length - at - 8) / 2) }, (_, i) => b.readInt16LE(at + 8 + 2 * i) / 32768) };
    at += 8 + size + (size % 2);
  }
}
/** Keeps the part that is voiced. */
function trim(x, rate) {
  const s = Math.floor(rate * 0.01), loud = [];
  for (let i = 0; i + s < x.length; i += s) loud.push(Math.sqrt(x.subarray(i, i + s).reduce((t, v) => t + v * v, 0) / s));
  const on = loud.map((v, i) => (v > Math.max(...loud) * 0.12 ? i : -1)).filter((i) => i >= 0);
  return x.subarray(on[0] * s, (on.at(-1) + 1) * s);
}
/** Band-limited change of sample rate. */
function resample(x, from, to) {
  const r = from / to, wide = Math.max(1, r), half = Math.ceil(wide * 10);
  return Float64Array.from({ length: Math.floor(x.length / r) }, (_, i) => {
    let sum = 0, all = 0;
    for (let j = Math.max(0, Math.ceil(i * r - half)); j <= Math.min(x.length - 1, i * r + half); j++) {
      const t = (j - i * r) / wide * 0.95, k = (t ? Math.sin(Math.PI * t) / (Math.PI * t) : 1) * (0.5 + 0.5 * Math.cos((Math.PI * (j - i * r)) / (half + 1)));
      sum += x[j] * k; all += k;
    }
    return sum / all;
  });
}
/** Changes the length and keeps the pitch: overlaps short pieces where their waves line up (WSOLA). */
function stretch(x, count) {
  const win = Math.round(RATE * 0.04), hop = win / 2, reach = Math.round(RATE * 0.008);
  const y = new Float64Array(count + win), all = new Float64Array(count + win), last = x.length - win - 1;
  let before = -1;
  for (let o = 0; o < count; o += hop) {
    const want = Math.min(last, Math.round((o / Math.max(1, count - win)) * last));
    let from = Math.max(0, want);
    if (before >= 0) {
      let best = -Infinity;
      const next = Math.min(last, before + hop);
      for (let k = Math.max(0, want - reach); k <= Math.min(last, want + reach); k++) {
        let dot = 0, size = 1e-9;
        for (let i = 0; i < win; i += 2) { dot += x[k + i] * x[next + i]; size += x[k + i] ** 2; }
        if (dot / Math.sqrt(size) > best) { best = dot / Math.sqrt(size); from = k; }
      }
    }
    for (let i = 0; i < win; i++) { const w = 0.5 - 0.5 * Math.cos((2 * Math.PI * (i + 0.5)) / win); y[o + i] += x[from + i] * w; all[o + i] += w; }
    before = from;
  }
  return y.subarray(0, count).map((v, i) => v / Math.max(all[i], 0.1));
}
/** Same loudness for every clip, with soft edges and a little silence so that phones do not cut the ends. */
function finish(x) {
  const size = Math.sqrt(x.reduce((t, v) => t + v * v, 0) / x.length), top = Math.max(...x.map(Math.abs)), gain = Math.min(0.16 / size, 0.9 / top);
  const rise = RATE * 0.012, fall = RATE * 0.06, pad = Math.round(RATE * 0.05);
  const y = new Int16Array(x.length + pad * 2);
  x.forEach((v, i) => { y[pad + i] = Math.round(v * gain * Math.min(1, i / rise, (x.length - i) / fall) * 32767); });
  return y;
}
function wav(y) {
  const b = Buffer.alloc(44 + y.length * 2);
  b.write("RIFF", 0); b.writeUInt32LE(36 + y.length * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(RATE, 24); b.writeUInt32LE(RATE * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(y.length * 2, 40);
  y.forEach((v, i) => b.writeInt16LE(v, 44 + i * 2));
  return b;
}
const take = (letter) => { const { x, rate } = read(path.join(dir, `${letter}.wav`)); return resample(trim(x, rate), rate, RATE); };
const clips = {};
for (const [short, long] of Object.entries(TWINS)) {
  const x = take(long);
  clips[short] = wav(finish(stretch(x.subarray(0, Math.min(x.length, Math.round(RATE * 0.34))), RATE * SHORT)));
  clips[long] = wav(finish(stretch(x, RATE * LONG)));
}
for (const hero of ["ஐ", "ஔ"]) clips[hero] = wav(finish(stretch(take(hero), RATE * LONG)));
fs.writeFileSync(out, `/** Made by tools/vowels/build.mjs. Sarvam's voice, held for exactly one beat (${SHORT} s) or two (${LONG} s). WAV as base64. */\nexport const VOWEL_CLIPS: Record<string, string> = {\n${Object.entries(clips).map(([k, v]) => `  ${k}: "${v.toString("base64")}",`).join("\n")}\n};\n`);
if (process.argv[3]) for (const [k, v] of Object.entries(clips)) fs.writeFileSync(path.join(process.argv[3], `${k}.wav`), v);
