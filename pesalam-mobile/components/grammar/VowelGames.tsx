import React, { useEffect, useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { playClip } from "../../lib/api";
import { recordedLevels } from "../../lib/recordedLevels";
import { judgeEcho, soundLengths, type Echo } from "../../lib/beats";
import { bucketLetters, builderRounds, earRounds, ECHO, lengthName, pairOf, twinRounds, type Vowel } from "../../lib/grammar/vowels";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { useMic } from "../../lib/useMic";
import { useSound, useT } from "../HomeLanguage";
import { Mic, p } from "../challenges/Parts";
import { BouncyButton } from "../MotionPrimitives";
import { AtHome, Beats, BEAT_TONE } from "./VowelCards";
import { b, hear, hearInTurn, Marked, TONE } from "./Bits";
import { WordPicture } from "./WordPicture";
import { PickRounds } from "./PickRounds";

type Game = { onDone: () => void };
function Next({ label, onPress }: { label: string; onPress: () => void }) {
  const t = useT();
  return <BouncyButton color={PALETTE.maroon} lipColor={PALETTE.maroonDark} onPress={onPress}><Text style={p.go}>{t(label)}</Text></BouncyButton>;
}
/** Runs one thing later, and never after the learner has left. */
function useLater() {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return (run: () => void, ms: number) => { if (timer.current) clearTimeout(timer.current); timer.current = setTimeout(run, ms); };
}

/* ---------- 1. Short or long? ---------- */

function Listen({ letter, solved }: { letter: string; solved: boolean }) {
  const t = useT(), later = useLater();
  useEffect(() => later(() => hear(letter), 350), [letter]);
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="Hear the sound again" style={[p.card, { alignItems: "center", justifyContent: "center", minHeight: 150 }, solved && p.mine]} onPress={() => hear(letter)}>
      <Text style={{ fontSize: solved ? 60 : 54, lineHeight: 88, fontWeight: "900", color: PALETTE.maroon }}>{solved ? letter : "👂"}</Text>
      <Text style={p.linkText}>{t("🔊 Hear it again")}</Text>
    </Pressable>
  );
}
export function EarDuel({ onDone }: Game) {
  const t = useT();
  const [rounds] = useState(() => earRounds());
  const later = useLater();
  return (
    <PickRounds rounds={rounds} ask="How long was that sound?" again onDone={onDone} doneLabel="Next game →" onRight={(r) => later(() => hear(r.key), 350)}
      onWrong={(r) => { const x = pairOf(r.key); later(() => (x ? hearInTurn([x.short.letter, x.long.letter]) : hear(r.key)), 450); }}
      top={(r, solved) => <Listen key={r.key} letter={r.key} solved={solved} />}
      after={(r) => <><Beats count={r.vowel.beats} color={PALETTE.leafDark} /><Text style={p.lead}>{t(`${r.key} is ${lengthName(r.vowel).toLowerCase()}.`)}</Text></>} />
  );
}

/* ---------- 2. The missing first letter ---------- */

export function WordBuilder({ run, guide, onDone }: Game & { run: number; guide: boolean }) {
  const t = useT(), sound = useSound();
  const [rounds] = useState(() => builderRounds(run));
  return (
    <PickRounds rounds={rounds} ask="Which vowel is missing?" onDone={onDone} doneLabel="Next game →" onRight={(r) => hear(r.word.ta)} onWrong={(r) => hear(r.word.ta)}
      top={(r, solved) => (
        <View style={[p.card, { alignItems: "center" }, solved && p.mine]}>
          <WordPicture ta={r.word.ta} icon={r.word.icon} size={230} />
          <Text style={[p.lead, { fontSize: 20, lineHeight: 28, fontWeight: "800" }]}>{t(r.word.en)}</Text>
          <Marked word={{ ta: r.word.ta, parts: ["", solved ? r.answer : " ? ", r.word.ta.slice(1)] }} tone={solved ? "green" : BEAT_TONE[2]} style={{ fontSize: 34, lineHeight: 52 }} />
        </View>
      )}
      after={(r) => <>{guide && <Text style={p.roman}>{sound(r.word.ta)}</Text>}<Text style={p.lead}>{r.answer}: {t(lengthName(r.vowel).toLowerCase())}</Text><AtHome word={r.word} /></>} />
  );
}

/* ---------- 3. Find the long twin ---------- */

export function TailSpotter({ onDone }: Game) {
  const t = useT();
  const [rounds] = useState(() => twinRounds());
  return (
    <PickRounds rounds={rounds} ask={(r) => r.ask} onDone={onDone} doneLabel="Next game →" onRight={(r) => { const x = pairOf(r.answer); if (x) hearInTurn([x.short.letter, x.long.letter]); else hear(r.answer); }}
      top={(r) => <View style={[p.card, { alignItems: "center", justifyContent: "center", minHeight: 120 }]}><Text style={{ fontSize: 58, lineHeight: 84, fontWeight: "900", color: TONE.red.ink }}>{r.show}</Text></View>}
      after={(r) => <Text style={[p.lead, b.center]}>{r.key === "solo" ? t(`${r.answer} is a solo hero. Always 2 beats.`) : `${r.key} ↔ ${r.answer}. ${t(r.hint)}`}</Text>} />
  );
}

/* ---------- 4. Two buckets against the clock ---------- */

export function BucketSort({ onDone }: Game) {
  const t = useT();
  const [queue, setQueue] = useState(() => bucketLetters());
  const [sorted, setSorted] = useState<Vowel[]>([]);
  const [note, setNote] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const x = queue[0];
  useEffect(() => {
    if (!started || !x) return;
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [started, !x]);
  function drop(beats: 1 | 2) {
    if (!x) return;
    setStarted(true);
    if (x.beats === beats) { playSfx("catch", sorted.length + 1); setSorted([...sorted, x]); setQueue(queue.slice(1)); setNote(""); return; }
    // It comes back at the end, so every letter is sorted correctly once.
    playSfx("wrong"); hear(x.letter); setNote(`${x.letter} is ${lengthName(x).toLowerCase()}. It will come back.`); setQueue([...queue.slice(1), x]);
  }
  const bucket = (beats: 1 | 2, ta: string, need: number) => {
    const mine = sorted.filter((s) => s.beats === beats), tone = TONE[BEAT_TONE[beats]];
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={`${ta}, ${beats === 1 ? "short, 1 beat" : "long, 2 beats"}. ${mine.length} of ${need}`} disabled={!x} onPress={() => drop(beats)}
        style={{ flex: 1, minHeight: 176, borderWidth: 3, borderTopWidth: 1, borderBottomWidth: 7, borderColor: tone.ink, borderTopLeftRadius: 8, borderTopRightRadius: 8, borderBottomLeftRadius: 30, borderBottomRightRadius: 30, backgroundColor: tone.bg, padding: 10, alignItems: "center", gap: 6 }}>
        <Text style={[b.ta, { color: tone.ink }]}>{ta}</Text>
        <Beats count={beats} color={tone.ink} />
        <Text style={[b.en, { fontWeight: "800" }]}>{t(beats === 1 ? "Short" : "Long")} · {mine.length}/{need}</Text>
        <Text style={[b.ta, b.center, { fontSize: 20, lineHeight: 30, color: tone.ink }]}>{mine.map((s) => s.letter).join(" ")}</Text>
      </Pressable>
    );
  };
  return (
    <View style={{ gap: 12 }}>
      <Text style={b.label}>{t(`${sorted.length} OF 12 SORTED  ·  ⏱️ ${seconds}s`)}</Text>
      <View style={[p.card, { alignItems: "center", justifyContent: "center", minHeight: 130 }, !x && p.mine]}>
        <Text accessibilityLiveRegion="polite" style={{ fontSize: x ? 66 : 28, lineHeight: x ? 94 : 40, fontWeight: "900", color: PALETTE.maroon }}>{x ? x.letter : t(`🪣 All 12 in ${seconds}s!`)}</Text>
      </View>
      <Text accessibilityLiveRegion="polite" style={[p.lead, b.center, { minHeight: 26 }, !!note && { color: PALETTE.maroon }]}>{t(note || (x ? "Tap the bucket it belongs in." : "5 short and 7 long."))}</Text>
      <View style={{ flexDirection: "row", gap: 12 }}>{bucket(1, "குறில்", 5)}{bucket(2, "நெடில்", 7)}</View>
      {!x && <Next label="Next game →" onPress={onDone} />}
    </View>
  );
}

/* ---------- 5. Say it back ---------- */

export function EchoMic({ onDone, onLock }: Game & { onLock?: (on: boolean) => void }) {
  const t = useT();
  const [at, setAt] = useState(0);
  const [echo, setEcho] = useState<Echo | null>(null);
  const [note, setNote] = useState("");
  const pair = ECHO[at], both = [pair.short.letter, pair.long.letter], last = at === ECHO.length - 1;
  const mic = useMic(async (uri, levels) => {
    const here = mic.currentTurn();
    const found = await recordedLevels(uri, levels).catch(() => null);
    if (!here()) return;
    if (!found) return setNote("This recording could not be read. Try again, or skip.");
    const result = judgeEcho(soundLengths(found.db, found.stepMs));
    setNote(""); setEcho(result);
    playSfx(result.ok ? "win" : "wrong");
  }, setNote, 6000, true);
  useEffect(() => onLock?.(mic.state === "recording"), [mic.state]);
  const longest = Math.max(1, ...(echo?.lengths ?? []));
  return (
    <View style={{ gap: 10 }}>
      <Text style={b.label}>{t(`PAIR ${at + 1} OF ${ECHO.length}`)}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={`Hear ${both.join(" then ")}`} disabled={mic.state !== "idle"} style={[p.card, { alignItems: "center" }]} onPress={() => hearInTurn(both)}>
        <Text style={{ fontSize: 50, lineHeight: 74, fontWeight: "900", color: PALETTE.maroon }}>{pair.short.letter}…  {pair.long.letter}……</Text>
        <Text style={p.linkText}>{t("🔊 Listen first")}</Text>
      </Pressable>
      <Text style={[p.lead, b.center]}>{t("Now say both: one short, then one long.")}</Text>
      <Mic state={mic.state} onPress={() => { setEcho(null); setNote(""); void mic.toggle(); }} />
      <Text style={p.tip}>{t(mic.state === "recording" ? "Listening… tap to stop." : mic.state === "checking" ? "Measuring your beats…" : "Kili measures how long you hold each sound. Your ear checks the vowel.")}</Text>
      {!!note && <Text accessibilityLiveRegion="polite" style={[p.tip, { color: PALETTE.maroon }]}>{t(note)}</Text>}
      {echo && <View accessibilityLiveRegion="polite" style={[p.card, echo.ok && p.mine]}>
        <Text style={[p.choiceTitle, b.center]}>{echo.ok ? "🎉 " : ""}{t(echo.say)}</Text>
        {echo.lengths.length === 2 && echo.lengths.map((ms, i) => (
          <View key={i} style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Text style={[b.ta, { width: 34 }]}>{both[i]}</Text>
            <View style={{ flex: 1 }}><View style={{ height: 14, borderRadius: 7, width: `${Math.max(8, (ms / longest) * 100)}%`, backgroundColor: TONE[i ? "blue" : "red"].ink }} /></View>
            <Text style={b.en}>{(ms / 1000).toFixed(1)}s</Text>
          </View>
        ))}
        {mic.clip && <Pressable accessibilityRole="button" style={p.link} onPress={() => void playClip(mic.clip!)}><Text style={p.linkText}>{t("▶ Hear yourself")}</Text></Pressable>}
      </View>}
      {echo?.ok ? <Next label={last ? "Finish →" : "Next pair →"} onPress={() => { mic.reset(); setEcho(null); if (last) onDone(); else setAt(at + 1); }} />
        : <Pressable accessibilityRole="button" style={p.link} onPress={() => { mic.reset(); onDone(); }}><Text style={p.linkText}>{t("🤫 Quiet mode: skip speaking")}</Text></Pressable>}
    </View>
  );
}
