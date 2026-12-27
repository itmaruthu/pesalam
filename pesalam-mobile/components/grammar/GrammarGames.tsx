import React, { useEffect, useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { stopSpeaking } from "../../lib/api";
import { fillRounds, fixRounds, listenRounds, oddRounds, practiceOf, sayLines, solved, sortWords, type Gap } from "../../lib/grammar/practice";
import type { Tone } from "../../lib/grammar/lessons";
import { useSound, useT } from "../HomeLanguage";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { Frame, p } from "../challenges/Parts";
import { BouncyButton, ConfettiBurst } from "../MotionPrimitives";
import { b, hear, RuleBox, TONE } from "./Bits";
import { PickRounds } from "./PickRounds";
import { Speak } from "./Speak";
import { WordPicture } from "./WordPicture";

type Game = { id: string; guide: boolean; onDone: () => void };
const NEXT = "Next game →";
const GAMES = [
  { icon: "👂", name: "Listen and Pick" }, { icon: "🪣", name: "Sort It" }, { icon: "🔎", name: "Odd One Out" },
  { icon: "🧱", name: "Fill the Gap" }, { icon: "🩹", name: "Fix the Mistake" }, { icon: "🎙️", name: "Say It" },
];

function Listen({ id, guide, onDone }: Game) {
  const t = useT();
  const [rounds] = useState(() => listenRounds(id));
  return (
    <PickRounds rounds={rounds} ask="What does it mean?" stack doneLabel={NEXT} onDone={onDone} onRight={() => {}} onWrong={(r) => hear(r.key)}
      top={(r, done) => <HearCard key={r.key} ta={r.key} icon={r.line.icon} guide={guide} open={done} />}
      after={(r) => <Text style={[p.lead, b.center]}>{r.line.ta} = {t(r.line.en)}</Text>} />
  );
}
function HearCard({ ta, icon, guide, open }: { ta: string; icon: string; guide: boolean; open: boolean }) {
  const sound = useSound(), t = useT();
  useEffect(() => { const timer = setTimeout(() => hear(ta), 350); return () => clearTimeout(timer); }, [ta]);
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="Hear it again" onPress={() => hear(ta)} style={[p.card, { alignItems: "center", justifyContent: "center", minHeight: 170 }, open && p.mine]}>
      {open ? <><WordPicture ta={ta} icon={icon} size={160} /><Text style={[b.ta, b.center]}>{ta}</Text>{guide && <Text style={[p.roman, b.center]}>{sound(ta)}</Text>}</> : <Text style={{ fontSize: 76, lineHeight: 100 }}>👂</Text>}
      <Text style={p.linkText}>{t("🔊 Hear it again")}</Text>
    </Pressable>
  );
}

const TONES: Tone[] = ["red", "blue", "green", "gold"];
function Sort({ id, guide, onDone }: Game) {
  const sound = useSound(), t = useT();
  const buckets = practiceOf(id).sort;
  const [queue, setQueue] = useState(() => sortWords(id));
  const [sorted, setSorted] = useState<{ ta: string; bucket: number }[]>([]);
  const [note, setNote] = useState("");
  const x = queue[0], total = queue.length + sorted.length;
  function drop(bucket: number) {
    if (!x) return;
    if (x.bucket === bucket) { playSfx("catch", sorted.length + 1); setSorted([...sorted, x]); setQueue(queue.slice(1)); setNote(""); return; }
    playSfx("wrong"); hear(x.ta); setNote(`${x.ta} goes in ${buckets[x.bucket].ta}. It will come back.`); setQueue([...queue.slice(1), x]);
  }
  return (
    <View style={{ gap: 12 }}>
      <Text style={b.label}>{t(`${sorted.length} OF ${total} SORTED`)}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={x ? `Hear ${x.ta}` : "All sorted"} disabled={!x} onPress={() => x && hear(x.ta)} style={[p.card, { alignItems: "center", justifyContent: "center", minHeight: 112 }, !x && p.mine]}>
        <Text accessibilityLiveRegion="polite" style={[b.center, { fontSize: 32, lineHeight: 50, fontWeight: "900", color: PALETTE.maroon }]}>{x ? x.ta : t("🪣 All sorted!")}</Text>
        {x && guide && <Text style={[p.roman, b.center]}>{sound(x.ta)}</Text>}
        {x && <Text style={p.linkText}>{t("🔊 Hear it")}</Text>}
      </Pressable>
      <Text accessibilityLiveRegion="polite" style={[p.lead, b.center, { minHeight: 26 }, !!note && { color: PALETTE.maroon }]}>{t(note || (x ? "Tap the bucket it belongs in." : "Great sorting."))}</Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
        {buckets.map((bucket, i) => {
          const tone = TONE[TONES[i]], mine = sorted.filter((s) => s.bucket === i);
          return (
            <Pressable key={bucket.ta} accessibilityRole="button" accessibilityLabel={`${bucket.ta}. ${bucket.en}. ${mine.length} of ${bucket.words.length}`} disabled={!x} onPress={() => drop(i)}
              style={{ flexGrow: 1, flexBasis: buckets.length === 3 ? "30%" : "45%", minHeight: 130, borderWidth: 3, borderTopWidth: 1, borderBottomWidth: 7, borderColor: tone.ink, borderTopLeftRadius: 8, borderTopRightRadius: 8, borderBottomLeftRadius: 26, borderBottomRightRadius: 26, backgroundColor: tone.bg, paddingHorizontal: 6, paddingVertical: 10, alignItems: "center", gap: 4 }}>
              <Text style={[b.ta, b.center, { fontSize: buckets.length === 3 ? 16 : 19, lineHeight: 28, color: tone.ink }]}>{bucket.ta}</Text>
              <Text style={[b.en, b.center, { fontWeight: "800" }]}>{t(bucket.en)}</Text>
              {mine.map((s) => <Text key={s.ta} style={[b.en, b.center, { fontSize: 15, lineHeight: 22, fontWeight: "700", color: tone.ink }]}>{s.ta}</Text>)}
            </Pressable>
          );
        })}
      </View>
      {!x && <BouncyButton color={PALETTE.maroon} lipColor={PALETTE.maroonDark} onPress={onDone}><Text style={p.go}>{t(NEXT)}</Text></BouncyButton>}
    </View>
  );
}

function OddOne({ id, onDone }: Game) {
  const t = useT();
  const [rounds] = useState(() => oddRounds(id));
  return (
    <PickRounds rounds={rounds} ask="Tap the one that does not belong." half doneLabel={NEXT} onDone={onDone} onRight={(r) => hear(r.answer)}
      top={() => <Text style={{ fontSize: 60, lineHeight: 78, textAlign: "center" }}>🔎</Text>} after={(r) => <Text style={[p.lead, b.center]}>{t(r.why)}</Text>} />
  );
}

function GapCard({ gap: g, done, guide }: { gap: Gap; done: boolean; guide: boolean }) {
  const sound = useSound(), t = useT();
  return (
    <View style={[p.card, { alignItems: "center", minHeight: 130, justifyContent: "center" }, done && p.mine]}>
      <Text style={[p.lead, b.center, { fontWeight: "800" }]}>{t(g.en)}</Text>
      <Text style={[b.ta, b.center, { fontSize: 25, lineHeight: 42 }]}>{g.before}
        {done ? <Text style={{ color: PALETTE.leafDark }}>{g.answer}</Text> : g.wrong ? <Text style={{ color: PALETTE.error, textDecorationLine: "line-through" }}>{g.wrong}</Text> : <Text style={{ color: TONE.blue.ink, backgroundColor: TONE.blue.bg }}> ? </Text>}
        {g.after}</Text>
      {done && guide && <Text style={[p.roman, b.center]}>{sound(solved(g))}</Text>}
    </View>
  );
}
function Gaps({ id, guide, onDone, fix }: Game & { fix: boolean }) {
  const t = useT();
  const [rounds] = useState(() => (fix ? fixRounds(id) : fillRounds(id)));
  return (
    <PickRounds rounds={rounds} ask={fix ? "The red word is wrong. Which word fixes it?" : "Which one fits?"} stack doneLabel={NEXT} onDone={onDone} onRight={(r) => hear(solved(r))}
      top={(r, done) => <GapCard gap={r} done={done} guide={guide} />} after={(r) => <Text style={[p.lead, b.center]}>{t(r.why)}</Text>} />
  );
}

/** Six short games for one lesson, then a reward. The quiz comes after it. */
export function GrammarGames({ id, title, guide, onFinish, onExit }: { id: string; title: string; guide: boolean; onFinish: () => void; onExit: () => void }) {
  const [at, setAt] = useState(0);
  const [lock, setLock] = useState(false);
  const [round, setRound] = useState(0);
  const t = useT();
  const said = useRef(sayLines(id));
  useEffect(() => () => void stopSpeaking(), [at]);
  const forward = () => { setLock(false); if (at + 1 === GAMES.length) playSfx("fanfare"); setAt(at + 1); };
  const go = { id, guide, onDone: forward };
  const done = at === GAMES.length;
  return (
    <Frame key={`${round}:${at}`} title={done ? title : `${GAMES[at].icon} ${t(GAMES[at].name)}`} onExit={onExit} lock={lock}
      stage={<View accessible accessibilityLabel={`Game ${Math.min(at + 1, GAMES.length)} of ${GAMES.length}`} style={{ flexDirection: "row", gap: 4 }}>{GAMES.map((g, i) => <View key={g.name} style={{ flex: 1, height: 8, borderRadius: 4, backgroundColor: i <= at ? PALETTE.leafGreen : PALETTE.disabled }} />)}</View>}>
      {at === 0 && <Listen {...go} />}
      {at === 1 && <Sort {...go} />}
      {at === 2 && <OddOne {...go} />}
      {at === 3 && <Gaps key="fill" {...go} fix={false} />}
      {at === 4 && <Gaps key="fix" {...go} fix />}
      {at === 5 && <Speak turns={said.current.map((x) => ({ kind: "line", ...x }))} guide={guide} doneLabel="Finish →" onDone={forward} onLock={setLock} />}
      {done && <>
        <ConfettiBurst triggerKey={1} />
        <Text style={{ fontSize: 72, lineHeight: 92, textAlign: "center" }}>🏅</Text>
        <Text style={p.big}>{t("அருமை! All 6 games done!")}</Text>
        <RuleBox title="YOU PRACTISED">{GAMES.map((g) => `${g.icon} ${t(g.name)}`).join("\n")}</RuleBox>
        <BouncyButton onPress={onFinish} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}><Text style={p.go}>{t("Take the quiz →")}</Text></BouncyButton>
        <Pressable accessibilityRole="button" style={p.link} onPress={() => { said.current = sayLines(id); setRound(round + 1); setAt(0); }}><Text style={p.linkText}>{t("🔁 Play the games again")}</Text></Pressable>
      </>}
    </Frame>
  );
}
