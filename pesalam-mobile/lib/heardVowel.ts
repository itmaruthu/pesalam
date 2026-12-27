/**
 * Works out which vowel a learner said. Speech recognition hears the kind of vowel well but writes nearly all of them long
 * (அ comes back as ஆ), and it mixes up உ and ஓ. So it tells us the kind, and the length of the recording tells us short or long.
 */
const TWINS = ["அஆ", "இஈ", "உஊ", "எஏ", "ஒஓ"];
const U_AND_O = ["உஊ", "ஒஓ"];
export const LONG_FROM_MS = 500; // Half-way between a one-beat and a two-beat vowel.

/** The kinds of vowel that a transcript could be. Empty when it is something else. */
export function vowelKinds(transcript: string): string[] {
  const t = transcript.toLowerCase().replace(/[^\p{L}\p{M}]/gu, "").replace(/^ஹ([ாிீுூெேைொோௌ])/u, (_, m: string) => "ஆஇஈஉஊஎஏஐஒஓஔ"["ாிீுூெேைொோௌ".indexOf(m)]);
  if (/^(ஔ|ஒள|[அஆ]வ[ு்])/u.test(t) || /^(ow|au|ou|aw)/.test(t)) return ["ஔ"];
  if (/^(ஐ|[அஆ]ய்?$|[அஆ]ய்)/u.test(t) || /^(ai|ay|aye|eye|i)$/.test(t)) return ["ஐ"];
  if (/^[உஊஒஓ]/u.test(t) || /^(o|u)/.test(t)) return U_AND_O;
  const twin = TWINS.find((x) => x.includes(t[0]));
  if (t && twin) return [twin];
  if (/^(aa|ah|uh)/.test(t)) return ["அஆ"];
  if (/^(ee|ea)/.test(t)) return ["இஈ"];
  if (/^e/.test(t)) return ["இஈ", "எஏ"];
  if (/^a/.test(t)) return ["அஆ", "எஏ"];
  return [];
}

export type HeardVowel = { ok: boolean; /** The letter that was heard, when it is known. */ letter?: string; say: string };
/** `transcript` is null when the service could not be reached; `ms` is null when the length could not be measured. */
export function judgeVowel(target: string, transcript: string | null, ms: number | null): HeardVowel {
  const kind = TWINS.find((x) => x.includes(target)) ?? target, wantLong = kind.length === 1 || kind[1] === target;
  const long = ms === null ? null : ms >= LONG_FROM_MS;
  const letterOf = (k: string) => (k.length === 1 ? k : long === null ? undefined : k[long ? 1 : 0]);
  const heard = transcript === null ? null : vowelKinds(transcript);
  if (heard === null && ms === null) return { ok: false, say: "I could not hear that. Try again, or skip." };
  if (heard && !heard.length) return { ok: false, say: `I could not catch a single vowel. Say only ${target}.` };
  if (heard && !heard.includes(kind)) {
    const letter = letterOf(heard[0]);
    return { ok: false, letter, say: `That sounded like ${letter ?? [...heard[0]].join(" or ")}. Listen to ${target}, then try again.` };
  }
  const letter = letterOf(kind);
  if (long !== null && long !== wantLong) return { ok: false, letter, say: wantLong ? `Right sound, but too short. Hold ${target} for 2 beats.` : `Right sound, but too long. Say ${target} in 1 quick beat.` };
  if (heard === null) return { ok: true, letter: target, say: `Good beat! I could only check the length this time.` };
  // Recognition cannot separate these two, so the learner is told, and the word that follows settles it.
  if (heard === U_AND_O) return { ok: true, letter: target, say: `Good! ${kind === "உஊ" ? "உ and ஒ" : "ஒ and உ"} sound alike to me, so the word will prove it.` };
  return { ok: true, letter: target, say: long === null ? `I heard the sound of ${target}.` : `I heard ${target}!` };
}
