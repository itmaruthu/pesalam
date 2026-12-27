import React, { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { playClip, transcribeDetailed } from "../../lib/api";
import { soundLengths } from "../../lib/beats";
import { spokenOf } from "../../lib/grammar/spoken";
import { lengthName, type Vowel } from "../../lib/grammar/vowels";
import { judgeVowel } from "../../lib/heardVowel";
import { recordedLevels } from "../../lib/recordedLevels";
import { romanise } from "../../lib/roman";
import { playSfx } from "../../lib/sfx";
import { evaluateSpeech } from "../../lib/speechEval";
import { PALETTE } from "../../lib/theme";
import { useMic } from "../../lib/useMic";
import { useSound, useT } from "../HomeLanguage";
import { Mic, p } from "../challenges/Parts";
import { BouncyButton } from "../MotionPrimitives";
import { b, hear, TONE } from "./Bits";
import { WordPicture } from "./WordPicture";

export type Turn = { kind: "vowel"; vowel: Vowel } | { kind: "line"; ta: string; en: string; icon: string; /** Coloured at the start of the word. */ first?: string };
type Result = { ok: boolean; say: string; heard?: string; ms?: number };
/** Numbers come back as digits. */
const DIGITS: Record<string, string> = { ஒன்று: "1", ஐந்து: "5" };

/** Says a list of sounds, words or sentences one at a time. The learner can always try again or move on. */
export function Speak({ turns, guide, doneLabel, onDone, onLock }: { turns: Turn[]; guide: boolean; doneLabel: string; onDone: () => void; onLock?: (on: boolean) => void }) {
  const t = useT(), sound = useSound();
  const [at, setAt] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [note, setNote] = useState("");
  const [stars, setStars] = useState(0);
  const turn = turns[at], last = at === turns.length - 1, target = turn.kind === "vowel" ? turn.vowel.letter : turn.ta;

  const mic = useMic(async (uri, levels) => {
    const here = mic.currentTurn();
    const [heard, measured] = await Promise.all([transcribeDetailed(uri), turn.kind === "vowel" ? recordedLevels(uri, levels).catch(() => null) : null]);
    if (!here()) return;
    let next: Result;
    if (turn.kind === "vowel") {
      const ms = measured ? soundLengths(measured.db, measured.stepMs) : [], length = ms.length ? Math.max(...ms) : null;
      const judged = judgeVowel(target, heard.ok ? heard.transcript : null, length);
      next = { ok: judged.ok, say: judged.say, heard: judged.letter, ms: length ?? undefined };
    } else if (!heard.ok) return setNote(heard.message);
    else {
      const home = spokenOf(turn.ta), digit = DIGITS[turn.ta];
      const match = evaluateSpeech(heard.transcript, { ta: turn.ta, roman: romanise(turn.ta), variants: home ? [home] : [] });
      const ok = match.passed || (!!digit && heard.transcript.replace(/\D/g, "") === digit);
      next = { ok, heard: heard.transcript, say: ok ? (turn.first ? `It starts with ${turn.first}.` : "Well said!") : "Not quite. Listen once more, then try again." };
    }
    setNote(""); setResult(next); playSfx(next.ok ? "win" : "wrong");
    if (next.ok && !result?.ok) setStars((s) => s + 1);
  }, setNote, 7000, true);
  useEffect(() => onLock?.(mic.state === "recording"), [mic.state]);

  const go = () => { mic.reset(); setResult(null); setNote(""); if (last) onDone(); else setAt(at + 1); };
  const tone = turn.kind === "vowel" ? TONE[turn.vowel.beats === 1 ? "red" : "blue"] : null;
  return (
    <View style={{ gap: 10 }}>
      <Text style={b.label}>{t(`SAY ${at + 1} OF ${turns.length}  ·  ⭐ ${stars}`)}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={`Hear ${target}`} disabled={mic.state !== "idle"} onPress={() => hear(target)} style={[p.card, { alignItems: "center", gap: 6 }, tone && { backgroundColor: tone.bg, borderColor: tone.ink }]}>
        {turn.kind === "vowel" ? <>
          <Text style={{ fontSize: 88, lineHeight: 124, fontWeight: "900", color: tone!.ink }}>{target}</Text>
          <Text style={[p.lead, { fontWeight: "800", color: tone!.ink }]}>{t(lengthName(turn.vowel))}</Text>
        </> : <>
          <WordPicture ta={turn.ta} icon={turn.icon} size={turn.first ? 210 : 170} />
          <Text style={[b.ta, b.center, { fontSize: turn.first ? 34 : 24, lineHeight: turn.first ? 52 : 38 }]}>{turn.first ? <><Text style={{ color: PALETTE.maroon }}>{turn.first}</Text>{turn.ta.slice(turn.first.length)}</> : turn.ta}</Text>
          {guide && <Text style={[p.roman, b.center]}>{sound(turn.ta)}</Text>}
          <Text style={[p.lead, b.center]}>{t(turn.en)}</Text>
        </>}
        <Text style={p.linkText}>{t("🔊 Listen first")}</Text>
      </Pressable>
      <Mic state={mic.state} onPress={() => { setResult(null); setNote(""); void mic.toggle(); }} />
      <Text style={p.tip}>{t(mic.state === "recording" ? "Listening… tap to stop." : mic.state === "checking" ? "Working out what you said…" : turn.kind === "vowel" ? `Tap the mic and say only ${target}.` : "Tap the mic and say it.")}</Text>
      {!!note && <Text accessibilityLiveRegion="polite" style={[p.tip, { color: PALETTE.maroon }]}>{t(note)}</Text>}
      {result && <View accessibilityLiveRegion="polite" style={[p.card, { alignItems: "center" }, result.ok && p.mine]}>
        <Text style={[p.choiceTitle, b.center]}>{result.ok ? "🎉 " : "👂 "}{t(result.heard ? `Kili heard: ${result.heard}` : "Kili listened")}{result.ms ? ` · ${(result.ms / 1000).toFixed(1)}s` : ""}</Text>
        <Text style={[p.lead, b.center]}>{t(result.say)}</Text>
        {mic.clip && <Pressable accessibilityRole="button" style={p.link} onPress={() => void playClip(mic.clip!)}><Text style={p.linkText}>{t("▶ Hear yourself")}</Text></Pressable>}
      </View>}
      {result?.ok ? <BouncyButton color={PALETTE.maroon} lipColor={PALETTE.maroonDark} onPress={go}><Text style={p.go}>{t(last ? doneLabel : "Next →")}</Text></BouncyButton>
        : <View style={p.row}>
          {!!(result || note) && <Pressable accessibilityRole="button" style={p.link} onPress={go}><Text style={p.linkText}>{t("Skip this one")}</Text></Pressable>}
          <Pressable accessibilityRole="button" style={p.link} onPress={() => { mic.reset(); onDone(); }}><Text style={p.linkText}>{t("🤫 Quiet mode")}</Text></Pressable>
        </View>}
    </View>
  );
}

/** Each vowel alone, then in a word. ஈ is a word by itself, so it borrows ஈரம். */
export const vowelTurns = (vowels: Vowel[]): Turn[] => vowels.flatMap((vowel): Turn[] => {
  const word = vowel.words.find((w) => w.ta !== vowel.letter && w.ta !== "ஈட்டி")!;
  return [{ kind: "vowel", vowel }, { kind: "line", ta: word.ta, en: word.en, icon: word.icon, first: vowel.letter }];
});
