import { EXAMPLES } from "./examples.ts";
import { UNITS } from "./lessons.ts";
import { BEATS, CHAPTERS } from "./story.ts";

export type Lands = Record<string, [name: string, land: string, arrival: string, scroll: string]>;
export type JourneyText = { stops: string; sentences: string; lands: Lands };
export const readStops = (stops: string) => stops.trim().split("\n").map((l) => l.split(" | "));
const readRows = (text: string) => text.split("\n").filter((l) => l.includes("|")).map((l) => { const i = l.indexOf("|"); return [l.slice(0, i), l.slice(i + 1)] as const; });

/** English line of the Journey → the learner’s language. */
function journeyOf({ stops, sentences, lands }: JourneyText): Record<string, string> {
  const out: Record<string, string> = {}, rows = readStops(stops);
  UNITS.flatMap((u) => u.phrases.map((ph, i) => ({ ph, beat: BEATS[u.id][i] }))).forEach(({ ph, beat }, n) => {
    const [, meaning, note, next] = rows[n];
    out[ph.en] = meaning;
    if (ph.note) out[ph.note] = note;
    out[beat] = next;
  });
  const spoken = new Map(sentences.trim().split("\n").map((l) => l.split(" | ") as [string, string]));
  for (const x of Object.values(EXAMPLES).flat(2)) if (spoken.has(x.ta)) out[x.en] ??= spoken.get(x.ta)!;
  for (const c of CHAPTERS) {
    const [name, land, arrival, scroll] = lands[c.id];
    Object.assign(out, { [c.name]: name, [c.land]: land, [c.arrival]: arrival, [c.scroll.title]: scroll });
  }
  return out;
}

/**
 * Turns the app’s English into one language. `text` has one line each, “English|translation”; {0} and {1} stand for anything.
 * Built on first use, so a learner only pays for the language they chose. Text without a translation stays as it was.
 */
export function translator(text: string, journey: JourneyText): (en: string) => string {
  let ready: ((en: string) => string) | undefined;
  const build = () => {
    const rows = readRows(text);
    const known: Record<string, string> = { ...journeyOf(journey), ...Object.fromEntries(rows.filter(([en]) => !en.includes("{"))) };
    const shapes = rows.filter(([en]) => en.includes("{"))
      .sort((a, b) => b[0].replace(/\{\d\}/g, "").length - a[0].replace(/\{\d\}/g, "").length) // The most exact sentence first.
      .map(([en, home]) => ({ like: new RegExp(`^${en.replace(/[.*+?^$()[\]\\|]/g, "\\$&").replace(/\{0\}/g, /^\{0\} (is|or) \{1\}/.test(en) ? "([^A-Za-z]+?)" : "([\\s\\S]+?)").replace(/\{\d\}/g, en === "{0} or {1}" ? "([^A-Za-z]+)" : "([\\s\\S]+?)")}$`, "u"), home, joined: en.includes(" · ") })); // “or” joins two Tamil letters, never two English phrases.
    const seen = new Map<string, string>();
    /** “🐿️ Squirrel” and “வல்லினம் · Hard” are translated part by part. */
    const pieces = (key: string): string | undefined => {
      if (key.includes(" · ")) return key.split(" · ").map(say).join(" · ");
      const icon = /^((?:\d\uFE0F?\u20E3|[^\p{L}\p{N}“{])+)(.+)$/u.exec(key);
      return icon ? icon[1] + say(icon[2]) : undefined;
    };
    const say = (en: string): string => {
      const key = en.trim();
      if (Object.hasOwn(known, key)) return known[key];
      if (!/[A-Za-z]/.test(key)) return en;
      const before = seen.get(key);
      if (before !== undefined) return before;
      let out = pieces(key) ?? en;
      const bare = key.replace(/^[^\p{L}\p{N}“{]+/u, "");
      if (bare !== key && Object.hasOwn(known, bare)) return key.slice(0, key.length - bare.length) + known[bare]; // “📅 Tamil month (Oct–Nov)” is one entry with an icon.
      for (const { like, home, joined } of shapes) {
        if (!joined && key.includes(" · ")) continue; // Its parts are translated one by one.
        const m = like.exec(key);
        if (!m) continue;
        out = home.replace(/\{(\d)\}/g, (_, n: string) => say(m[+n + 1]));
        break;
      }
      if (seen.size > 400) seen.clear();
      seen.set(key, out);
      return out;
    };
    return say;
  };
  return (en) => (ready ??= build())(en);
}
