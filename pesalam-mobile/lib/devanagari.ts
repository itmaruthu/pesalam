import { romanise } from "./roman.ts";

/**
 * Tamil sounds in Hindi letters, made from the same sound rules as the Tanglish spelling, so the two can never disagree.
 * Hindi readers drop an “a” at the end of a word (राम is “Rām”), so a final Tamil a is written ा (a letter on its own, க, stays क) and a bare last letter means no vowel.
 * Hindi has no short e and o (ऎ ऒ) and no ழ (ऴ); those letters are the ones a learner has to notice.
 */
export const HINDI_KEY = "ऎ ऒ = छोटा ए, ओ · ऴ = ழ (जीभ पीछे मोड़ें) · ळ = ள · बीच का “अ” भी पूरा बोलें";

const VOWELS: Record<string, [alone: string, sign: string]> = {
  a: ["अ", ""], ā: ["आ", "ा"], i: ["इ", "ि"], ī: ["ई", "ी"], u: ["उ", "ु"], ū: ["ऊ", "ू"], e: ["ऎ", "ॆ"], ē: ["ए", "े"], o: ["ऒ", "ॊ"], ō: ["ओ", "ो"],
  ai: ["अइ", "इ"], au: ["अउ", "उ"], // Hindi ऐ and औ are said “eh” and “aw”, so the two sounds are written out, as in चेन्नई.
};
const LETTERS: Record<string, string> = {
  k: "क", g: "ग", c: "च", ch: "च", j: "ज", s: "स", sh: "श", T: "ट", D: "ड", N: "ण", t: "त", th: "त", d: "द", dh: "द", n: "न", ny: "ञ", ng: "ङ",
  p: "प", b: "ब", f: "फ़", m: "म", y: "य", r: "र", R: "र", l: "ल", L: "ळ", zh: "ऴ", v: "व", h: "ह",
};
const SOUND = /ch|sh|th|dh|zh|ny|ng|ai|au|[āīūēōaiueo]|[kgcjsTDNtdnpbfmyrRlLvh]/gu;

function word(ta: string): string {
  const sounds = romanise(ta).match(SOUND) ?? [];
  let out = "", open = false; // `open`: the last letter still waits for its vowel.
  sounds.forEach((x, i) => {
    const vowel = VOWELS[x], next = sounds[i + 1], last = i === sounds.length - 1;
    if (vowel) {
      out += !open ? vowel[0] : x === "a" && last && sounds.length > 2 ? "ा" : vowel[1];
      open = false;
      return;
    }
    if (open) out += "्";
    // A nasal before its own family is the dot Hindi readers know: वांगा, कॊंजम.
    if (x === "ng" && next && !VOWELS[next] || x === "n" && (next === "g" || next === "j")) { out += "ं"; open = false; return; }
    if (x === "ng" && next) { out += "ंग"; open = true; return; }
    // ற்ற is “tr” and ன்ற is “ndr”, said near ट and ड to a Hindi ear.
    if (x === "t" && next === "r") out += "ट";
    // Between vowels ட is the quick flap of ड़.
    else if (x === "D" && VOWELS[sounds[i - 1]]) out += "ड़";
    else out += LETTERS[x];
    open = true;
  });
  return out;
}
/** Words from English whose sound the Tamil script hides. */
const KNOWN: Record<string, string> = { காபி: "कापि", பஸ்: "बस" };
/** Tamil writes b, g, d and j with the letters for p, k, t and ch. When the hand-made spelling says a word starts soft, so does this. */
const SOFT: Record<string, [string, string]> = { b: ["प", "ब"], g: ["क", "ग"], d: ["त", "द"], D: ["ट", "ड"], j: ["स", "ज"] };
/** A dotted letter on its own takes the Hindi halant: the dot of க் does the same job. */
const ALONE: Record<string, string> = {
  "க்": "क्", "ங்": "ङ्", "ச்": "च् / स", "ஞ்": "ञ्", "ட்": "ट्", "ண்": "ण्", "த்": "त्", "ந்": "न्", "ப்": "प्", "ம்": "म्",
  "ய்": "य्", "ர்": "र्", "ல்": "ल्", "வ்": "व्", "ழ்": "ऴ्", "ள்": "ळ्", "ற்": "र् / ट्र", "ன்": "न्", "ஃ": "आय्दम",
};
/** “பாட்டி, வாங்க” → “पाट्टि, वांगा” */
export function devanagari(ta: string, roman = ""): string {
  const alone = ALONE[ta.normalize("NFC").trim()];
  if (alone) return alone;
  const tamil = ta.normalize("NFC").trim().split(/\s+/), given = roman.trim().split(/\s+/), paired = tamil.length === given.length;
  return tamil.map((t, i) => t.replace(/[\u0B80-\u0BFF]+/gu, (w) => {
    const made = KNOWN[w] ?? word(w), soft = paired ? SOFT[given[i][0] === "D" && /^ட/u.test(w) ? "D" : given[i][0]?.toLowerCase()] : undefined;
    return soft && made.startsWith(soft[0]) ? soft[1] + made.slice(1) : made;
  })).join(" ");
}
