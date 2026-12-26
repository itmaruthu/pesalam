/** Small helpers for the 16-bit WAV clips Sarvam returns, and for the game sounds on phones. */
export function toBytes(base64: string) {
  const raw = atob(base64);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

export function toBase64(bytes: Uint8Array) {
  let raw = "";
  for (let i = 0; i < bytes.length; i += 8192) raw += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(raw);
}

/** Wraps 16-bit mono samples as a WAV file. */
function wavFile(samples: ArrayLike<number>, rate: number) {
  const count = samples.length;
  const bytes = new Uint8Array(44 + count * 2);
  const view = new DataView(bytes.buffer);
  const text = (at: number, s: string) => [...s].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  text(0, "RIFF"); view.setUint32(4, 36 + count * 2, true); text(8, "WAVEfmt ");
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, rate, true); view.setUint32(28, rate * 2, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true);
  text(36, "data"); view.setUint32(40, count * 2, true);
  for (let i = 0; i < count; i++) view.setInt16(44 + i * 2, samples[i], true);
  return bytes;
}

/**
 * Plays a clip faster and so higher, like a smaller person speaking. Ask for slower speech to keep the timing.
 * The clip keeps its usual sample rate, because phones are only sure to play the common ones.
 */
export function raiseVoice(base64: string, by: number) {
  const bytes = toBytes(base64);
  const view = new DataView(bytes.buffer);
  const tag = (at: number) => String.fromCharCode(...bytes.subarray(at, at + 4));
  let rate = 0;
  for (let at = 12; at + 8 <= bytes.length;) {
    const name = tag(at), size = view.getUint32(at + 4, true), body = at + 8;
    if (name === "fmt ") {
      if (view.getUint16(body + 2, true) !== 1 || view.getUint16(body + 14, true) !== 16) return base64; // Only 16-bit mono.
      rate = view.getUint32(body + 4, true);
    }
    if (name === "data" && rate) {
      const count = Math.floor(Math.min(size, bytes.length - body) / 2);
      const sample = (i: number) => view.getInt16(body + Math.min(count - 1, i) * 2, true);
      const out = new Int16Array(Math.floor(count / by));
      for (let i = 0; i < out.length; i++) {
        const from = i * by, whole = Math.floor(from);
        out[i] = Math.round(sample(whole) + (sample(whole + 1) - sample(whole)) * (from - whole));
      }
      return toBase64(wavFile(out, rate));
    }
    at = body + size + (size % 2);
  }
  return base64;
}

export type Tone = { from: number; to: number; at: number; length: number; loud: number };

/** Draws a few soft notes into one WAV clip. */
export function tonesToWav(tones: Tone[], rate = 22050) {
  const seconds = Math.max(...tones.map((t) => t.at + t.length)) + 0.03;
  const count = Math.ceil(seconds * rate);
  const mix = new Float32Array(count);
  for (const t of tones) {
    let phase = 0;
    const start = Math.round(t.at * rate), n = Math.round(t.length * rate);
    for (let i = 0; i < n; i++) {
      const k = i / n;
      phase += (2 * Math.PI * t.from * (t.to / t.from) ** k) / rate;
      const fade = Math.min(1, i / (rate * 0.012)) * (1 - k) ** 1.6;
      mix[start + i] += (Math.sin(phase) + 0.25 * Math.sin(phase * 2)) * t.loud * fade;
    }
  }
  return wavFile(mix.map((v) => Math.max(-1, Math.min(1, v)) * 32767), rate);
}
