import { useSound } from "../HomeLanguage";
import React, { useEffect, useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { transcribeTimed } from "../../lib/api";
import { goldTime, judgeRun, TWISTERS, type Run, type Timed, type Twister } from "../../lib/challenges";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { useMic } from "../../lib/useMic";
import { BouncyButton, ConfettiBurst } from "../MotionPrimitives";
import { Journey } from "../stage/Stage";
import { useVoice } from "../stage/useVoice";
import { Choice, Frame, Mic, p } from "./Parts";

type Props = { best: Record<string, number>; showRoman: boolean; onRun: (id: string, seconds: number | null) => void; onExit: () => void };
const MEDAL = { gold: "🥇", silver: "🥈", bronze: "🥉" } as const;

/** Say it fast and clear. Your own word timings make your character run. */
export function TwisterRace(props: Props) {
  const [pick, setPick] = useState<Twister | null>(null);
  if (pick) return <Race key={pick.id} t={pick} {...props} onExit={() => setPick(null)} />;
  return (
    <Frame title="நாபிறழ் · Tongue-twister race" onExit={props.onExit}>
      <Text style={p.lead}>Every word you say makes you run. Say it clearly first, then faster.</Text>
      {TWISTERS.map((t) => (
        <Choice key={t.id} icon={t.icon} title={t.ta} text={t.en} right={props.best[t.id] ? `Best ${props.best[t.id]}s` : `🥇 ${goldTime(t)}s`} onPress={() => { playSfx("tap"); setPick(t); }} />
      ))}
    </Frame>
  );
}

function Race({ t, best, showRoman, onRun, onExit }: Props & { t: Twister }) {
  const sound = useSound();
  const voice = useVoice();
  const words = t.ta.split(/\s+/), roman = t.roman.split(/\s+/);
  const [run, setRun] = useState<Run | null>(null);
  const [before, setBefore] = useState<number | undefined>(best[t.id]);
  const [at, setAt] = useState(0);
  const [go, setGo] = useState(0); // A new number puts the runner back at the start.
  const [note, setNote] = useState("");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const last = useRef<Timed[]>([]);
  const stop = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => stop, []);

  /** The learner's own recording, with a step on every word at the moment it was said. */
  function replay(uri: string) {
    stop();
    setAt(0);
    setGo((n) => n + 1);
    void voice.own(uri);
    const heard = last.current.filter((w) => w.end !== null);
    heard.forEach((w, i) => timers.current.push(setTimeout(() => setAt(Math.round(((i + 1) / heard.length) * words.length)), w.end! * 1000)));
  }

  const mic = useMic(async (uri) => {
    const stillHere = mic.currentTurn();
    setNote("Timing every word with Sarvam…");
    const res = await transcribeTimed(uri);
    if (!stillHere()) return;
    if (!res.ok) return setNote(res.message);
    const transcript = (res.data.transcript ?? "").trim();
    if (!transcript) return setNote("Did not catch any speech. Try speaking closer to the mic.");
    last.current = res.data.words ?? [];
    const r = judgeRun(t, transcript, last.current);
    setBefore(best[t.id]);
    setRun(r);
    setNote(r.seconds === null ? "The words were heard, but the timer is not switched on yet. The voice server needs its update." : "");
    playSfx(r.medal ? "win" : "wrong");
    if (r.medal) onRun(t.id, r.seconds);
    replay(uri);
  }, setNote, 15_000);
  const recording = mic.state === "recording";
  const lit = voice.speaking === "them" ? voice.word : -1;
  const record = !!run?.medal && !!run.seconds && (!before || run.seconds < before);

  return (
    <Frame title={`${t.icon} Race`} note={best[t.id] ? `Best ${best[t.id]}s` : undefined} onExit={onExit}
      stage={<Journey key={go} land="Neythal" steps={words.length} step={at} wins={record && at === words.length ? 1 : 0} misses={0} pace={280}
        doing={{ gesture: recording ? "heart" : "rest", mood: "happy" }} speaking={voice.speaking === "me" ? "me" : null} mouth={voice.mouth} />}>
      {run?.medal === "gold" && <ConfettiBurst triggerKey={go} />}
      <View style={p.card}>
        <View style={p.words}>
          {words.map((w, i) => {
            const missed = !!run && roman.length === words.length && run.ev.missedWords.includes(roman[i]);
            return (
              <View key={i} style={[p.word, i === lit && p.now, missed && { backgroundColor: PALETTE.errorBg }]} accessible accessibilityLabel={`${w}${missed ? ", missed" : ""}`}>
                <Text style={p.ta}>{w}</Text>{showRoman && <Text style={p.roman}>{sound(w, roman[i])}</Text>}
              </View>
            );
          })}
        </View>
        <Text style={[p.en, { textAlign: "center" }]}>{t.en}</Text>
        <View style={p.row}>
          <Pressable accessibilityRole="button" disabled={recording} style={p.link} onPress={() => { stop(); void voice.say(t.ta, "them", "akka"); }}><Text style={p.linkText}>🔊 Hear it</Text></Pressable>
          <Pressable accessibilityRole="button" disabled={recording} style={p.link} onPress={() => { stop(); void voice.say(t.ta, "them", "akka", { slow: true }); }}><Text style={p.linkText}>🐢 Slowly</Text></Pressable>
        </View>
      </View>
      {run ? (
        <View style={[p.card, run.medal ? p.mine : null]} accessibilityLiveRegion="polite">
          <Text style={p.big}>{run.medal ? `${MEDAL[run.medal]} ${run.seconds ? `${run.seconds} seconds` : "Clear!"}` : "Clear words first, then speed"}</Text>
          {record && before !== undefined && <Text style={[p.lead, { textAlign: "center" }]}>New best! It was {before}s.</Text>}
          {run.speed !== null && <Text style={[p.en, { textAlign: "center" }]}>{run.speed} beats a second  ·  gold is {goldTime(t)}s with every word clear</Text>}
          {!!run.pauseAfter && <Text style={[p.en, { textAlign: "center" }]}>Longest pause: after “{run.pauseAfter}”. Join it to the next word.</Text>}
          {run.ev.missedWords.length > 0 && <Text style={[p.en, { textAlign: "center" }]}>Say again: {run.ev.missedWords.join(", ")}</Text>}
          <Text style={[p.en, { textAlign: "center" }]}>Heard: “{run.ev.heard}”</Text>
        </View>
      ) : <Text style={p.tip}>👅 {t.tip}</Text>}
      <Mic state={mic.state} onPress={() => { stop(); voice.hush(); if (!recording) { setRun(null); setNote(""); setAt(0); setGo((n) => n + 1); } void mic.toggle(); }} />
      <Text accessibilityLiveRegion="polite" style={p.tip}>{recording ? "Go! Tap as soon as you finish." : note || (run ? "Tap the mic to race again." : "Tap the mic and race.")}</Text>
      {mic.clip && run && !recording && <Pressable accessibilityRole="button" style={p.link} onPress={() => replay(mic.clip!)}><Text style={p.linkText}>🏃 Watch my run again</Text></Pressable>}
      {run && !recording && <BouncyButton onPress={onExit} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}><Text style={p.go}>Choose another race →</Text></BouncyButton>}
    </Frame>
  );
}
