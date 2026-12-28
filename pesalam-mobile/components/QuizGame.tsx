import React, { useEffect, useRef, useState } from "react";
import { Animated, Easing, Pressable, StyleSheet, Text, View } from "react-native";
import { speakTamil, stopSpeaking } from "../lib/api";
import { KILI_RETRY_LINES, KILI_WIN_LINES, pickQuip } from "../lib/kiliQuips";
import { makeRound, type Topic } from "../lib/quizMaker";
import { playSfx } from "../lib/sfx";
import { PALETTE } from "../lib/theme";
import { Frame, p } from "./challenges/Parts";
import { useSound, useT } from "./HomeLanguage";
import { BouncyButton, ConfettiBurst, WiggleShake } from "./MotionPrimitives";

const FAST_MS = 9000;
const say = (ta: string) => void speakTamil(ta).catch(() => {});

/** Ten new questions each time, made from everything the app teaches. */
export function QuizGame({ topic, recent, best, onFinish, onExit }: {
  topic: Topic; /** Asked lately, so not asked now. */ recent: string[]; best: number;
  onFinish: (result: { keys: string[]; right: number; xp: number }) => void; onExit: () => void;
}) {
  const t = useT(), sound = useSound();
  const make = (skip: string[]) => makeRound(topic, skip, { t, sound });
  const [round, setRound] = useState(() => make(recent));
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState("");
  const [right, setRight] = useState<number[]>([]);
  const [fast, setFast] = useState(0);
  const [combo, setCombo] = useState(0);
  const [shake, setShake] = useState(0);
  const [oldBest] = useState(best);
  const clock = useRef(new Animated.Value(1)).current, since = useRef(0);
  const q = round[at], good = !!q && pick === q.answer;

  useEffect(() => {
    if (!q) return;
    since.current = Date.now();
    clock.setValue(1);
    const run = Animated.timing(clock, { toValue: 0, duration: FAST_MS, easing: Easing.linear, useNativeDriver: true });
    run.start();
    if (q.listen) say(q.listen);
    return () => { run.stop(); void stopSpeaking(); };
  }, [round, at]);

  function choose(option: string) {
    if (pick) return;
    setPick(option);
    clock.stopAnimation();
    if (option === q.answer) {
      setRight([...right, at]);
      if (Date.now() - since.current < FAST_MS) setFast(fast + 1);
      setCombo(combo + 1);
      playSfx("win", combo + 1);
    } else { setCombo(0); setShake(shake + 1); playSfx("wrong"); }
  }
  function forward() {
    if (at + 1 === round.length) {
      playSfx("fanfare");
      onFinish({ keys: round.map((x) => x.key), right: right.length, xp: right.length * 2 + fast });
    }
    setAt(at + 1); setPick("");
  }

  if (!q) {
    const missed = round.filter((_, i) => !right.includes(i));
    return (
      <Frame title={t("Quiz")} onExit={onExit}
        foot={<BouncyButton onPress={() => { setRound(make([...recent, ...round.map((x) => x.key)])); setAt(0); setRight([]); setFast(0); setCombo(0); }}><Text style={p.go}>{t("Play ten new questions")}</Text></BouncyButton>}>
        <ConfettiBurst triggerKey={right.length >= 7 ? 1 : 0} />
        <Text style={{ fontSize: 60, textAlign: "center" }}>{right.length === round.length ? "🏆" : right.length >= 7 ? "🎉" : "🌱"}</Text>
        <Text style={p.big}>{t(`${right.length} of ${round.length} right`)}</Text>
        <Text style={p.tip}>{t(right.length > oldBest ? "Your best round so far!" : `+${right.length * 2 + fast} XP`)}</Text>
        {missed.length > 0 && <Text style={[p.choiceTitle, { marginTop: 10 }]}>{t("Look at these once more")}</Text>}
        {missed.map((x) => (
          <Pressable key={x.key} accessibilityRole="button" accessibilityLabel={`🔊 ${x.ta}`} style={p.hear} onPress={() => say(x.ta)}>
            <Text style={{ fontSize: 20 }}>🔊</Text>
            <View style={{ flex: 1 }}><Text style={p.ta}>{x.ta}</Text><Text style={p.roman}>{sound(x.ta)}</Text>{!!(x.en ?? x.why) && <Text style={p.en}>{t((x.en ?? x.why)!)}</Text>}</View>
          </Pressable>
        ))}
      </Frame>
    );
  }

  const shown = q.options.map(t), short = shown.every((x) => [...x].length <= 9), tiny = shown.every((x) => [...x].length <= 4);
  return (
    <Frame key={at} title={t("Quiz")} note={combo > 1 ? `🔥 ${combo}` : undefined} onExit={onExit}
      stage={<View accessible accessibilityLabel={`${at + 1} / ${round.length}`} style={{ flexDirection: "row", gap: 4, paddingHorizontal: 6 }}>
        {round.map((x, i) => <View key={x.key} style={[s.dot, i < at && { backgroundColor: right.includes(i) ? PALETTE.leafGreen : PALETTE.coral }, i === at && { backgroundColor: PALETTE.gold }]} />)}
      </View>}
      foot={pick ? (
        <View style={[s.result, { backgroundColor: good ? PALETTE.leafBg : PALETTE.errorBg, borderColor: good ? PALETTE.leafGreen : PALETTE.coral }]}>
          <Text accessibilityLiveRegion="polite" style={s.quip}>{t(pickQuip(good ? KILI_WIN_LINES : KILI_RETRY_LINES, at + right.length))}</Text>
          <Pressable accessibilityRole="button" accessibilityLabel={`🔊 ${q.ta}`} style={s.word} onPress={() => say(q.ta)}>
            <Text style={{ fontSize: 22 }}>🔊</Text>
            <View style={{ flex: 1 }}><Text style={p.ta}>{q.ta}</Text><Text style={p.en}>{sound(q.ta)}{q.en ? ` = ${t(q.en)}` : ""}</Text></View>
          </Pressable>
          {!!q.why && <Text style={p.en}>{t(q.why)}</Text>}
          <BouncyButton onPress={forward} color={good ? PALETTE.leafGreen : PALETTE.maroon} lipColor={good ? PALETTE.leafDark : PALETTE.maroonDark}><Text style={p.go}>{t(at + 1 === round.length ? "See your score" : "Next question")}</Text></BouncyButton>
        </View>
      ) : null}>
      <View accessible accessibilityLabel={t("Answer before the bar runs out for a bonus")} style={s.track}><Animated.View style={[s.bar, { transform: [{ scaleX: clock }] }]} /></View>
      <Text accessibilityRole="header" style={s.ask}>{t(q.ask)}</Text>
      {!!q.show && <Text style={[s.show, [...q.show].length > 14 && s.long]}>{q.show}</Text>}
      {!!q.hint && <Text style={q.show ? s.hint : s.meaning}>{t(q.hint)}</Text>}
      {!!q.listen && <Pressable accessibilityRole="button" accessibilityLabel={t("Listen again")} onPress={() => say(q.listen!)} style={({ pressed }) => [s.speaker, pressed && { transform: [{ scale: 0.95 }] }]}><Text style={{ fontSize: 46 }}>🔊</Text></Pressable>}
      <WiggleShake triggerKey={shake}>
        <View style={s.options}>
          {q.options.map((o, i) => {
            const answer = !!pick && o === q.answer, bad = pick === o && !answer;
            return (
              <Pressable key={o} accessibilityRole="button" disabled={!!pick} onPress={() => choose(o)}
                style={({ pressed }) => [s.option, short ? s.half : s.full, answer && s.good, bad && s.bad, !!pick && !answer && !bad && { opacity: 0.5 }, pressed && { transform: [{ translateY: 3 }] }]}>
                <Text style={[s.text, tiny && s.tiny]}>{answer ? "✓ " : bad ? "✕ " : ""}{shown[i]}</Text>
              </Pressable>
            );
          })}
        </View>
      </WiggleShake>
    </Frame>
  );
}

const s = StyleSheet.create({
  dot: { flex: 1, height: 8, borderRadius: 4, backgroundColor: PALETTE.disabled },
  track: { height: 6, borderRadius: 3, overflow: "hidden", backgroundColor: PALETTE.ivorySoft },
  bar: { width: "100%", height: "100%", borderRadius: 3, backgroundColor: PALETTE.gold, transformOrigin: "left" },
  ask: { fontSize: 20, lineHeight: 31, fontWeight: "800", color: PALETTE.ink, textAlign: "center", marginTop: 8 },
  show: { fontSize: 42, lineHeight: 64, fontWeight: "900", color: PALETTE.maroon, textAlign: "center" },
  long: { fontSize: 26, lineHeight: 42 },
  hint: { fontSize: 17, lineHeight: 27, color: PALETTE.inkMuted, textAlign: "center" },
  meaning: { fontSize: 26, lineHeight: 40, fontWeight: "900", color: PALETTE.maroon, textAlign: "center" },
  speaker: { alignSelf: "center", width: 104, height: 104, borderRadius: 52, alignItems: "center", justifyContent: "center", backgroundColor: PALETTE.indigoBg, borderWidth: 3, borderBottomWidth: 6, borderColor: PALETTE.indigo, marginVertical: 6 },
  options: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 10 },
  option: { minHeight: 62, justifyContent: "center", borderRadius: 18, borderWidth: 2, borderBottomWidth: 5, borderColor: PALETTE.goldBorder, backgroundColor: PALETTE.white, paddingHorizontal: 14, paddingVertical: 10 },
  half: { flexGrow: 1, flexBasis: "45%", alignItems: "center", minHeight: 76 },
  full: { width: "100%" },
  good: { backgroundColor: PALETTE.leafBg, borderColor: PALETTE.leafGreen },
  bad: { backgroundColor: PALETTE.errorBg, borderColor: PALETTE.error },
  text: { fontSize: 18, lineHeight: 28, fontWeight: "800", color: PALETTE.ink },
  tiny: { fontSize: 30, lineHeight: 46 },
  result: { borderRadius: 20, borderWidth: 2, padding: 14, gap: 8 },
  quip: { fontSize: 14, lineHeight: 22, fontWeight: "800", color: PALETTE.ink },
  word: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 48 },
});
