/** Finds separate sounds in a recording and how long each one was held. Only loudness is used, so nothing has to be sent anywhere. */
export function soundLengths(db: number[], stepMs: number): number[] {
  const real = db.filter(Number.isFinite);
  if (!real.length) return [];
  const sorted = [...real].sort((a, b) => a - b), top = sorted[sorted.length - 1], quiet = sorted[Math.floor(sorted.length * 0.1)];
  if (top < -50 || top - quiet < 10) return []; // Silence, or one steady noise.
  const line = Math.max(top - 22, quiet + 6);
  const found: { from: number; to: number }[] = [];
  db.forEach((v, i) => {
    if (!(v > line)) return;
    const last = found[found.length - 1];
    // A dip shorter than this is still the same sound.
    if (last && (i - last.to) * stepMs <= 110) last.to = i; else found.push({ from: i, to: i });
  });
  return found.map((x) => (x.to - x.from + 1) * stepMs).filter((ms) => ms >= 90);
}
export type Echo = { ok: boolean; lengths: number[]; say: string };
/** Was the first sound short and the second one held? It cannot tell which vowel was said. */
export function judgeEcho(lengths: number[]): Echo {
  if (!lengths.length) return { ok: false, lengths, say: "I did not hear you. Move closer and try again." };
  if (lengths.length === 1) return { ok: false, lengths, say: "I heard one sound. Leave a small gap between the two." };
  const two = lengths.length === 2 ? lengths : lengths.map((ms, i) => ({ ms, i })).sort((a, b) => b.ms - a.ms).slice(0, 2).sort((a, b) => a.i - b.i).map((x) => x.ms);
  if (two[1] >= two[0] * 1.3) return { ok: true, lengths: two, say: "Short, then long. You have the beat!" };
  return { ok: false, lengths: two, say: "Hold the second one longer: two full beats." };
}
/** Loudness in dB for every `stepMs` of a clip. */
export function levelsOf(samples: Float32Array, rate: number, stepMs = 20): number[] {
  const size = Math.max(1, Math.round((rate * stepMs) / 1000)), out: number[] = [];
  for (let i = 0; i + size <= samples.length; i += size) {
    let sum = 0;
    for (let j = i; j < i + size; j++) sum += samples[j] * samples[j];
    out.push(10 * Math.log10(sum / size + 1e-10));
  }
  return out;
}
