/**
 * One spelling key for the whole app, made from the Tamil itself so it can never disagree with it.
 * ā ī ū ē ō are long. T D N L R need a curled-back or firm tongue: ட ண ள ற. th/dh is த, zh is ழ, ற்ற is tr.
 */
export const ROMAN_KEY = "ā ī ū ē ō are long · T D = ட · N = ண · L = ள · R = ற · zh = ழ · th/dh = த";

const VOWELS: Record<string, string> = { அ: "a", ஆ: "ā", இ: "i", ஈ: "ī", உ: "u", ஊ: "ū", எ: "e", ஏ: "ē", ஐ: "ai", ஒ: "o", ஓ: "ō", ஔ: "au", ஃ: "h" };
const SIGNS: Record<string, string> = { "ா": "ā", "ி": "i", "ீ": "ī", "ு": "u", "ூ": "ū", "ெ": "e", "ே": "ē", "ை": "ai", "ொ": "o", "ோ": "ō", "ௌ": "au" };
const PLAIN: Record<string, string> = { ங: "ng", ஞ: "ny", ண: "N", ந: "n", ன: "n", ம: "m", ய: "y", ர: "r", ல: "l", வ: "v", ழ: "zh", ள: "L", ஜ: "j", ஷ: "sh", ஸ: "s", ஹ: "h", ஶ: "sh" };
/** A hard letter is sharp at the start or beside another hard letter, and soft after a vowel or a nasal. */
const HARD: Record<string, [sharp: string, soft: string]> = { க: ["k", "g"], ச: ["s", "s"], ட: ["T", "D"], த: ["th", "dh"], ப: ["p", "b"], ற: ["R", "R"] };
const DOT = "்";
/** Sounds the script cannot show: these words begin with a soft letter. */
const SOFT_START: Record<string, string> = { கோவிந்த: "gōvindh", புத்தக: "putthag" };

function word(ta: string): string {
  const c = [...ta];
  let out = "";
  for (let i = 0; i < c.length; i++) {
    const x = c[i], dot = c[i + 1] === DOT, sign = SIGNS[c[i + 1]];
    if (x === "ஃ" && c[i + 1] === "ப") { out += "f" + (c[i + 2] === DOT ? "" : SIGNS[c[i + 2]] ?? "a"); i += c[i + 2] === DOT || SIGNS[c[i + 2]] ? 2 : 1; continue; }
    if (VOWELS[x]) { out += VOWELS[x]; continue; }
    if (!PLAIN[x] && !HARD[x]) { out += x; continue; }
    const before = c[i - 1] === DOT ? c[i - 2] : "", after = dot ? c[i + 2] : "";
    let s: string;
    if (x === "ற" && dot && after === "ற") { out += "t"; i++; continue; }
    if (x === "ற" && before === "ற") s = "r";
    else if (x === "ற" && before === "ன") s = "dr";
    else if (x === "ச" && dot && after === "ச") { out += "c"; i++; continue; }
    else if (x === "ச" && (before === "ச" || before === "ட")) s = "ch";
    else if (x === "ச" && before === "ஞ") s = "j";
    else if (x === "ங" && dot && after === "க") { out += "n"; i++; continue; }
    else if (x === "ஞ" && dot && after === "ச") { out += "n"; i++; continue; }
    else if (x === "த" && dot && after === "த") { out += "t"; i++; continue; }
    else if (HARD[x]) s = HARD[x][i === 0 || dot || (before && (HARD[before] || "ஸஷ".includes(before))) ? 0 : 1];
    else s = PLAIN[x];
    out += s + (dot ? "" : sign ?? "a");
    if (dot || sign) i++;
  }
  return out;
}
/** “பாட்டி, உள்ள வாங்க” → “pāTTi, uLLa vānga” */
export function romanise(ta: string): string {
  return ta.normalize("NFC").replace(/[\u0B80-\u0BFF]+/gu, (w) => {
    const known = Object.keys(SOFT_START).find((k) => w.startsWith(k));
    return known ? SOFT_START[known] + (word("அ" + w.slice(known.length)).replace(/^a(?=[āiīuūeēoō])/, "")) : word(w);
  });
}

const bones = (s: string) => s.toLowerCase().normalize("NFD").replace(/[^a-z]/g, "").replace(/th|dh/g, "t").replace(/zh/g, "l").replace(/ch|sh/g, "s")
  .replace(/[bd]/g, (x) => (x === "b" ? "p" : "t")).replace(/g/g, "k").replace(/[jc]/g, "s").replace(/w/g, "v").replace(/[aeiouhy]/g, "").replace(/(.)\1+/g, "$1");
/** English words said inside Tamil sentences, and names people already know. They keep the spelling everyone knows. */
const KEEP = new Set(["tamil", "airport", "auto", "bajji", "bandage", "bathroom", "bill", "bus", "busla", "busyaa", "bye", "call", "car", "card", "class", "colour", "dance", "doctor", "dress", "flight", "free", "fresh", "friends", "gate", "glass", "hello", "kilo", "late", "leave", "market", "meter", "miss", "packet", "parcel", "phone", "photo", "railway", "school", "schoolla", "schoolukku", "seat", "size", "stand", "station", "stop", "super", "tea", "teacher", "ticket", "train"]);
/** The hand-written spelling, brought to the shared key word by word. */
export function guide(ta: string, roman: string): string {
  const tamil = ta.trim().split(/\s+/), given = roman.trim().split(/\s+/);
  if (tamil.length !== given.length) return roman;
  return tamil.map((t, i) => {
    const g = given[i], made = romanise(t), plain = g.toLowerCase().replace(/[^a-z-]/g, "");
    if (!/[\u0B80-\u0BFF]/u.test(t) || KEEP.has(plain) || plain.includes("-") || bones(romanise(t.replace(/[கசதப]்(?=[^\u0B80-\u0BFF]*$)/u, ""))) !== bones(g)) return g;
    // Script cannot show that a word starts soft (Bayam, Govindan). The hand-written spelling can.
    const soft = /^(b|g|j|dh?)/i.exec(plain)?.[0], sharp = /^(p|k|s|th|T)/.exec(made)?.[0];
    return soft && sharp ? (soft === "d" && sharp === "th" ? "dh" : soft === "d" ? "D" : soft) + made.slice(sharp.length) : made;
  }).join(" ");
}
/** Brings every spelling inside a piece of content (roman, formalRoman) to the shared key. */
export function guided<T>(x: T): T {
  if (Array.isArray(x)) return x.map(guided) as T;
  if (!x || typeof x !== "object") return x;
  const out = Object.fromEntries(Object.entries(x).map(([k, v]) => [k, guided(v)])) as Record<string, unknown>;
  if (typeof out.ta === "string" && typeof out.roman === "string") out.roman = guide(out.ta, out.roman);
  if (typeof out.formalTa === "string" && typeof out.formalRoman === "string") out.formalRoman = guide(out.formalTa, out.formalRoman);
  return out as T;
}
