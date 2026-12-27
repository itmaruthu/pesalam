import { romanise } from "./roman.ts";

/**
 * Tamil sounds in Telugu, Kannada or Malayalam letters, made from the same sound rules as the Tanglish spelling.
 * These scripts have short e and o, so nothing is lost there. Telugu and Kannada have no everyday letter for ழ:
 * it is written with their ள and a star, ళ* ಳ*. Malayalam has its own, ഴ.
 */
export type Script = {
  alone: Record<string, string>; sign: Record<string, string>; letters: Record<string, string>;
  /** Shows that a letter has no vowel. */ halt: string;
  /** The dot that stands for a nasal. */ dot: string;
  /** Nasals written as the dot before their own family. */ dotted: RegExp;
  /** Letters with a shape of their own at the end of a word. */ last: Record<string, string>;
  known: Record<string, string>;
};
const ORDER = ["a", "ā", "i", "ī", "u", "ū", "e", "ē", "ai", "o", "ō", "au"];
const SOUNDS = ["k", "g", "ch", "j", "s", "sh", "T", "D", "N", "th", "dh", "n", "ny", "ng", "p", "b", "f", "m", "y", "r", "R", "l", "L", "zh", "v", "h"];
const table = (keys: string[], values: string) => { const v = values.split(" "); return Object.fromEntries(keys.map((k, i) => [k, v[i] === "_" ? "" : v[i]])); };
const script = (alone: string, sign: string, letters: string, rest: Omit<Script, "alone" | "sign" | "letters">): Script => {
  const l = table(SOUNDS, letters);
  return { alone: table(ORDER, alone), sign: table(ORDER, sign), letters: { ...l, c: l.ch, t: l.th, d: l.dh }, ...rest };
};
export const TELUGU = script("అ ఆ ఇ ఈ ఉ ఊ ఎ ఏ ఐ ఒ ఓ ఔ", "_ ా ి ీ ు ూ ె ే ై ొ ో ౌ", "క గ చ జ స ష ట డ ణ త ద న ఞ ఙ ప బ ఫ మ య ర ర ల ళ ళ* వ హ",
  { halt: "్", dot: "ం", dotted: /^(n(g|j|d|dh|t|th)|N[TD]|m[pb])$/, last: { m: "ం" }, known: { காபி: "కాపి", பஸ்: "బస్" } });
export const KANNADA = script("ಅ ಆ ಇ ಈ ಉ ಊ ಎ ಏ ಐ ಒ ಓ ಔ", "_ ಾ ಿ ೀ ು ೂ ೆ ೇ ೈ ೊ ೋ ೌ", "ಕ ಗ ಚ ಜ ಸ ಷ ಟ ಡ ಣ ತ ದ ನ ಞ ಙ ಪ ಬ ಫ ಮ ಯ ರ ರ ಲ ಳ ಳ* ವ ಹ",
  { halt: "್", dot: "ಂ", dotted: /^(n(g|j|d|dh|t|th)|N[TD]|m[pb])$/, last: { m: "ಂ" }, known: { காபி: "ಕಾಪಿ", பஸ்: "ಬಸ್" } });
export const MALAYALAM = script("അ ആ ഇ ഈ ഉ ഊ എ ഏ ഐ ഒ ഓ ഔ", "_ ാ ി ീ ു ൂ െ േ ൈ ൊ ോ ൗ", "ക ഗ ച ജ സ ഷ ട ഡ ണ ത ദ ന ഞ ങ പ ബ ഫ മ യ ര റ ല ള ഴ വ ഹ",
  { halt: "്", dot: "ം", dotted: /^ng$/, last: { m: "ം", N: "ൺ", n: "ൻ", r: "ർ", R: "ർ", l: "ൽ", L: "ൾ" }, known: { காபி: "കാപ്പി", பஸ்: "ബസ്" } });

const SOUND = /ch|sh|th|dh|zh|ny|ng|ai|au|[āīūēōaiueo]|[kgcjsTDNtdnpbfmyrRlLvh]/gu;
function word(sounds: string[], s: Script): string {
  let out = "", open = false, star = false; // `open`: the last letter still waits for its vowel.
  const flush = () => { if (star) { out += "*"; star = false; } };
  sounds.forEach((x, i) => {
    const next = sounds[i + 1];
    if (s.alone[x]) { out += open ? s.sign[x] : s.alone[x]; open = false; return; }
    if (open) out += s.halt;
    if (x === "ng" || (next && s.dotted.test(x + next))) { out += s.dot; flush(); open = false; if (x === "ng" && next) { out += s.letters.g; open = true; } return; }
    if (!next && s.last[x]) { out += s.last[x]; open = false; return; }
    // The star waits until the whole syllable is written.
    flush();
    // ற்ற is “tr” and is said near ట.
    const letter = x === "t" && next === "r" ? s.letters.T : s.letters[x];
    out += letter.replace("*", "");
    star = letter.endsWith("*");
    open = true;
  });
  if (open) out += s.halt;
  flush();
  return out;
}
const DOTTED: Record<string, string> = { க: "k", ங: "ng", ச: "ch", ஞ: "ny", ட: "T", ண: "N", த: "th", ந: "n", ப: "p", ம: "m", ய: "y", ர: "r", ல: "l", வ: "v", ழ: "zh", ள: "L", ற: "R", ன: "n" };
/** Tamil writes b, g, d and j with the letters for p, k, t and ch. When the hand-made spelling says a word starts soft, so does this. */
const SOFT: Record<string, [sharp: string, soft: string]> = { b: ["p", "b"], g: ["k", "g"], d: ["th", "dh"], D: ["T", "D"], j: ["s", "j"] };

/** “பாட்டி, வாங்க” → “పాట్టి, వాంగ”, “ಪಾಟ್ಟಿ, ವಾಂಗ”, “പാട്ടി, വാംഗ” */
export function writeIn(s: Script): (ta: string, roman?: string) => string {
  return (ta, roman = "") => {
    const text = ta.normalize("NFC").trim();
    if (text === "ஃ") return ["ఆయ్దం", "ಆಯ್ದಂ", "ആയ്തം"][[TELUGU, KANNADA, MALAYALAM].indexOf(s)];
    // A dotted letter on its own shows its own dot: க் is క్.
    if (/^[க-ஹ]்$/u.test(text) && DOTTED[text[0]]) { const l = s.letters[DOTTED[text[0]]]; return l.replace("*", "") + s.halt + (l.endsWith("*") ? "*" : ""); }
    const tamil = text.split(/\s+/), given = roman.trim().split(/\s+/), paired = tamil.length === given.length;
    return tamil.map((t, i) => t.replace(/[\u0B80-\u0BFF]+/gu, (w) => {
      if (s.known[w]) return s.known[w];
      const sounds = romanise(w).match(SOUND) ?? [], soft = paired ? SOFT[given[i][0] === "D" && /^ட/u.test(w) ? "D" : given[i][0]?.toLowerCase()] : undefined;
      if (soft && sounds[0] === soft[0]) sounds[0] = soft[1];
      return word(sounds, s);
    })).join(" ");
  };
}
