import React, { useEffect, useMemo, useRef, useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Audio } from "expo-av";
import { UNITS, type Phrase, type Unit } from "./lib/lessons";
import { speakTamil, transcribe } from "./lib/api";
import { MYSTERY, EZHUTHU } from "./lib/mystery";

type Exercise = { type: "learn" | "meaning" | "listen" | "speak"; ph: Phrase; options?: Phrase[] };
type Progress = { xp: number; hearts: number; done: string[] };

function buildExercises(unit: Unit): Exercise[] {
  const ex: Exercise[] = [];
  unit.phrases.forEach((ph, i) => {
    ex.push({ type: "learn", ph });
    const others = unit.phrases.filter((_, j) => j !== i).slice(0, 2);
    ex.push({ type: i % 2 ? "listen" : "meaning", ph, options: [ph, ...others].sort(() => 0.5 - Math.random()) });
    if (i % 2 === 0) ex.push({ type: "speak", ph });
  });
  return ex;
}

function Kili({ line, size = 84 }: { line: string; size?: number }) {
  return (
    <View style={s.kiliRow}>
      <Image source={require("./assets/kili.webp")} style={{ width: size, height: size, borderRadius: size / 2 }} />
      <View style={s.bubble}><Text style={s.bubbleText}>{line}</Text></View>
    </View>
  );
}

export default function App() {
  const [progress, setProgress] = useState<Progress>({ xp: 0, hearts: 5, done: [] });
  const [roman, setRoman] = useState(true);
  const [unit, setUnit] = useState<Unit | null>(null);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<Phrase | null>(null);
  const [checked, setChecked] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [heard, setHeard] = useState("");
  const [finished, setFinished] = useState(false);
  const recording = useRef<Audio.Recording | null>(null);
  const [ezStep, setEzStep] = useState(0);
  const [ezPick, setEzPick] = useState("");
  const [ezScore, setEzScore] = useState(0);

  useEffect(() => {
    AsyncStorage.getItem("pesalam-progress").then((s) => { if (s) setProgress(JSON.parse(s)); });
  }, []);
  useEffect(() => { AsyncStorage.setItem("pesalam-progress", JSON.stringify(progress)); }, [progress]);

  const exercises = useMemo(() => (unit ? buildExercises(unit) : []), [unit]);
  const ex = exercises[step];

  async function record(ph: Phrase) {
    if (recording.current) {
      const rec = recording.current; recording.current = null;
      await rec.stopAndUnloadAsync();
      const uri = rec.getURI();
      setHeard("Listening with Sarvam…");
      try { setHeard(`Sarvam heard: ${uri ? await transcribe(uri) : "—"} · Target: ${ph.ta}`); }
      catch { setHeard("Demo mode: start the backend with your Sarvam key for the live transcript."); }
      return;
    }
    try {
      const perm = await Audio.requestPermissionsAsync();
      if (!perm.granted) { setHeard("Microphone permission needed for speaking practice."); return; }
      await Audio.setAudioModeAsync({ allowsRecordingIOS: true, playsInSilentModeIOS: true });
      const { recording: rec } = await Audio.Recording.createAsync(Audio.RecordingOptionsPresets.HIGH_QUALITY);
      recording.current = rec;
      setHeard("Recording… tap the mic again to stop.");
    } catch { setHeard("Microphone unavailable. Say it out loud, then continue."); }
  }

  function start(u: Unit) { setUnit(u); setStep(0); setFinished(false); setSelected(null); setChecked(false); setFeedback(""); setHeard(""); }
  function check() {
    if (!ex || !unit) return;
    if (checked) {
      if (step + 1 >= exercises.length) {
        setProgress((p) => ({ ...p, xp: p.xp + 20, done: Array.from(new Set([...p.done, unit.id])) }));
        setFinished(true);
      } else { setStep(step + 1); setSelected(null); setChecked(false); setFeedback(""); setHeard(""); }
      return;
    }
    let ok = true; let msg = "Nalla try! +10 XP";
    if (ex.type === "meaning" || ex.type === "listen") {
      ok = selected === ex.ph;
      msg = ok ? "Correct! +10 XP" : `Not yet — it means “${ex.ph.en}”.`;
    }
    if (ex.type === "speak") { ok = heard.length > 0; msg = ok ? "You spoke Tamil. That is the win. +10 XP" : "Try once more, slowly."; }
    setProgress((p) => ({ ...p, xp: p.xp + (ok ? 10 : 0), hearts: Math.max(0, p.hearts - (ok ? 0 : 1)) }));
    setFeedback(msg); setChecked(true);
  }
  const canCheck = ex?.type === "learn" || !!selected || heard.length > 0;

  if (finished && unit) return (
    <View style={s.page}><StatusBar style="dark" /><View style={s.celebrate}>
      <Image source={require("./assets/kili.webp")} style={{ width: 150, height: 150, borderRadius: 75 }} /><Text style={s.h2}>Lesson complete!</Text>
      <Text style={s.body}>Tamil confidence is built one family sentence at a time.</Text>
      <View style={s.mission}><Text style={s.missionTitle}>Your Paatti lines are ready</Text>
        {unit.phrases.slice(0, 3).map((p) => <Text key={p.ta} style={s.body}>{p.ta} ({p.roman})</Text>)}
      </View>
      <Pressable style={s.primary} onPress={() => { setUnit(null); setFinished(false); }}><Text style={s.primaryText}>Back to path</Text></Pressable>
    </View></View>
  );

  if (unit && ex) return (
    <View style={s.page}><StatusBar style="dark" />
      <View style={s.top}><Pressable style={s.pill} onPress={() => setUnit(null)}><Text style={s.pillText}>✕</Text></Pressable>
        <Text style={s.pillText}>❤️ {progress.hearts}</Text></View>
      <View style={s.progress}><View style={[s.bar, { width: `${(step / exercises.length) * 100}%` }]} /></View>
      <ScrollView contentContainerStyle={{ paddingBottom: 130 }}>
        <View style={s.card}>
          <Kili size={64} line={ex.type === "speak" ? "Your turn! I will listen slowly." : "Listen first, then say it with me."} />
          <Text style={s.kicker}>{ex.type === "learn" ? "New phrase" : ex.type === "speak" ? "Your turn to speak" : ex.type === "listen" ? "What did you hear?" : "What does this mean?"}</Text>
          {ex.type !== "listen" && <><Text style={s.phrase}>{ex.ph.ta}</Text>{roman && <Text style={s.roman}>{ex.ph.roman}</Text>}</>}
          {(ex.type === "learn" || ex.type === "speak") && <Text style={s.meaning}>{ex.ph.en}</Text>}
          <Pressable style={s.listen} onPress={() => speakTamil(ex.ph.ta)}><Text style={s.listenText}>🔊 {ex.type === "listen" ? "Play Tamil" : "Listen"}</Text></Pressable>
          {ex.options?.map((o) => (
            <Pressable key={o.en} onPress={() => setSelected(o)}
              style={[s.choice, selected === o && s.choiceSelected, checked && o === ex.ph && s.choiceCorrect, checked && selected === o && o !== ex.ph && s.choiceWrong]}>
              <Text style={s.choiceText}>{o.en}</Text>
            </Pressable>
          ))}
          {ex.type === "speak" && <>
            <Pressable style={s.mic} onPress={() => record(ex.ph)}><Text style={{ fontSize: 42 }}>🎙️</Text></Pressable>
            <Text style={s.body}>{heard || "Tap the mic and repeat the phrase. Sarvam will transcribe what it hears."}</Text>
          </>}
          {ex.type === "learn" && <Text style={s.body}>Say it out loud once. Mixing English is okay — we start where you are.</Text>}
        </View>
      </ScrollView>
      <View style={s.footer}>
        {!!feedback && <Text style={[s.feedback, feedback.startsWith("Not") || feedback.startsWith("Try") ? s.bad : s.good]}>{feedback}</Text>}
        <Pressable style={[s.primary, !checked && !canCheck && s.primaryDisabled]} disabled={!checked && !canCheck} onPress={check}>
          <Text style={s.primaryText}>{checked ? "Continue" : ex.type === "learn" ? "Got it" : "Check"}</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <View style={s.page}><StatusBar style="dark" />
      <ScrollView contentContainerStyle={{ paddingBottom: 90 }}>
        <View style={s.top}><Text style={s.logo}>Pesalam<Text style={{ color: "#E9A319" }}> பேசலாம்</Text></Text>
          <Text style={s.pillText}>🪔 1  ⭐ {progress.xp}  ❤️ {progress.hearts}</Text></View>
        <View style={s.hero}><Text style={s.heroTitle}>Understand Amma.{"\n"}Answer in Tamil. 🪔</Text>
          <Text style={s.heroBody}>Olai to voice: five minutes a day for Tamil diaspora learners who understand family Tamil but reply in English.</Text></View>
        <Kili line="Vanakkam! Naan Kili. Listen, repeat with me — mistakes are welcome here. 🦜" />
        <View style={s.mission}><Text style={s.missionTitle}>📞 Sunday family mission</Text>
          <Text style={s.body}>Call Paatti and use your 3 ready lines. No perfect Tamil needed — just start.</Text></View>
        <View style={s.toggle}><Switch value={roman} onValueChange={setRoman} /><Text style={s.choiceText}>Show romanised Tamil (Tanglish)</Text></View>
        <View style={s.mystery}><Text style={s.mysteryTitle}>🗺️ Kili & the Broken Olai Map</Text>
          <Text style={s.body}>A mystery journey through ancient Tamil history. Every lesson earns a clue — learning is the key!</Text>
          {MYSTERY.map((m, i) => { const open = i <= progress.done.length; return (
            <View key={m.id} style={[s.stop, !open && s.stopLocked]}>
              <Text style={{ fontSize: 30 }}>{open ? m.icon : "🔒"}</Text>
              <View style={{ flex: 1 }}><Text style={s.stopTitle}>{i + 1}. {m.place} · {m.era}</Text>
              <Text style={s.body}>{open ? m.clue : "Locked — finish a lesson to reveal this clue."}</Text>
              {open && <Text style={s.stopLearn}>🔑 {m.learn}</Text>}</View>
            </View>); })}
        </View>
        <View style={s.mystery}><Text style={s.mysteryTitle}>✍️ Ezhuthu · Write & Grammar Rescue</Text>
          <Text style={s.body}>For students: letters, spelling and grammar — as a treasure hunt, not a test. Score: {ezScore}/{EZHUTHU.length}</Text>
          {ezStep < EZHUTHU.length ? (() => { const q = EZHUTHU[ezStep]; return (<View>
            <Text style={s.kicker}>{q.kind} · {ezStep + 1}/{EZHUTHU.length}</Text>
            <Text style={s.meaning}>{q.prompt}</Text>
            {q.options.map((o) => (
              <Pressable key={o} onPress={() => { if (!ezPick) { setEzPick(o); if (o === q.answer) { setEzScore(ezScore + 1); setProgress((p) => ({ ...p, xp: p.xp + 10 })); } } }}
                style={[s.choice, ezPick === o && (o === q.answer ? s.choiceCorrect : s.choiceWrong), !!ezPick && o === q.answer && s.choiceCorrect]}>
                <Text style={s.choiceText}>{o}</Text></Pressable>))}
            {!!ezPick && <><Text style={s.body}>{ezPick === q.answer ? "🎉 " : "🦜 Kili giggles — try the next clue! "}{q.why}</Text>
            <Pressable style={[s.primary, { marginTop: 12 }]} onPress={() => { setEzStep(ezStep + 1); setEzPick(""); }}>
              <Text style={s.primaryText}>{ezStep + 1 >= EZHUTHU.length ? "Finish clue hunt" : "Next clue →"}</Text></Pressable></>}
          </View>); })() : (<View><Text style={s.meaning}>🏆 Clue hunt complete! You earned the Keezhadi potsherd.</Text>
            <Pressable style={[s.primary, { marginTop: 12 }]} onPress={() => { setEzStep(0); setEzScore(0); setEzPick(""); }}>
            <Text style={s.primaryText}>Play again</Text></Pressable></View>)}
        </View>
        {UNITS.map((u) => (
          <View key={u.id}>
            <View style={s.unit}><Text style={s.unitTitle}>{u.title}</Text><Text style={s.unitSub}>{u.sub}</Text></View>
            <View style={s.path}>
              {u.phrases.map((ph, j) => (
                <Pressable key={ph.ta} onPress={() => start(u)}
                  style={[s.node, progress.done.includes(u.id) && s.nodeDone, { marginLeft: j % 3 === 0 ? -110 : j % 3 === 1 ? 110 : -50 }]}>
                  <Text style={{ fontSize: 34 }}>{progress.done.includes(u.id) ? "✓" : u.icon}</Text>
                  <Text style={s.nodeLabel}>{ph.roman.split(" ")[0]}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
      <View style={s.nav}><Text style={s.navActive}>🏠 Learn</Text><Text style={s.navItem}>🎙️ Speak</Text><Text style={s.navItem}>📞 Family</Text><Text style={s.navItem}>👤 Profile</Text></View>
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#FFF6E3", paddingHorizontal: 18, paddingTop: 54 },
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 10 },
  logo: { fontSize: 30, fontWeight: "900", color: "#8E2434" },
  pill: { backgroundColor: "#fff", borderWidth: 2, borderColor: "#EBD9B4", borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  pillText: { fontWeight: "800", color: "#3B2A20" },
  hero: { backgroundColor: "#8E2434", borderRadius: 28, padding: 24 },
  heroTitle: { color: "#fff", fontSize: 31, fontWeight: "900", lineHeight: 36 },
  heroBody: { color: "#fff", marginTop: 8, lineHeight: 21 },
  mission: { marginVertical: 16, backgroundColor: "#FBE8C8", borderWidth: 2, borderColor: "#E9A319", borderRadius: 22, padding: 16 },
  missionTitle: { color: "#8E2434", fontWeight: "900", marginBottom: 4 },
  body: { color: "#6B5546", lineHeight: 21, marginTop: 8 },
  toggle: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 8 },
  unit: { backgroundColor: "#274C77", borderRadius: 20, padding: 16, marginTop: 18 },
  unitTitle: { color: "#fff", fontSize: 20, fontWeight: "900" },
  unitSub: { color: "#fff", opacity: 0.92, marginTop: 4 },
  path: { alignItems: "center", gap: 26, paddingVertical: 22 },
  node: { width: 82, height: 82, borderRadius: 41, backgroundColor: "#8E2434", alignItems: "center", justifyContent: "center" },
  nodeDone: { backgroundColor: "#E9A319" },
  nodeLabel: { position: "absolute", bottom: -22, fontSize: 12, fontWeight: "800", color: "#6B5546" },
  nav: { position: "absolute", left: 0, right: 0, bottom: 0, backgroundColor: "#fff", borderTopWidth: 2, borderTopColor: "#EBD9B4", flexDirection: "row", justifyContent: "space-around", paddingVertical: 16 },
  navItem: { fontWeight: "800", color: "#718078" }, navActive: { fontWeight: "800", color: "#8E2434" },
  progress: { height: 16, backgroundColor: "#e9e4d2", borderRadius: 999, overflow: "hidden", marginVertical: 16 },
  bar: { height: "100%", backgroundColor: "#8E2434" },
  card: { backgroundColor: "#fff", borderWidth: 2, borderColor: "#EBD9B4", borderRadius: 26, padding: 22 },
  kicker: { textTransform: "uppercase", letterSpacing: 1.4, fontSize: 12, fontWeight: "900", color: "#8E2434" },
  phrase: { fontSize: 34, fontWeight: "900", color: "#3B2A20", marginTop: 12 },
  roman: { fontSize: 20, color: "#6B5546", fontWeight: "700", marginTop: 4 },
  meaning: { fontSize: 18, color: "#3B2A20", marginTop: 10 },
  listen: { marginTop: 18, backgroundColor: "#274C77", borderRadius: 16, padding: 14, alignItems: "center" },
  listenText: { color: "#fff", fontWeight: "900" },
  choice: { marginTop: 12, backgroundColor: "#fff", borderWidth: 2, borderColor: "#EBD9B4", borderRadius: 18, padding: 16 },
  choiceSelected: { borderColor: "#274C77", backgroundColor: "#E3ECF7" },
  choiceCorrect: { borderColor: "#8E2434", backgroundColor: "#E3F2E6" },
  choiceWrong: { borderColor: "#ff4b4b", backgroundColor: "#ffecec" },
  choiceText: { fontWeight: "800", color: "#3B2A20" },
  mic: { width: 96, height: 96, borderRadius: 48, backgroundColor: "#E9A319", alignItems: "center", justifyContent: "center", alignSelf: "center", marginVertical: 24 },
  footer: { position: "absolute", left: 0, right: 0, bottom: 0, padding: 18, backgroundColor: "#fff", borderTopWidth: 2, borderTopColor: "#EBD9B4" },
  primary: { backgroundColor: "#8E2434", borderRadius: 18, padding: 17, alignItems: "center" },
  primaryDisabled: { backgroundColor: "#e5e5e5" },
  primaryText: { color: "#fff", fontSize: 18, fontWeight: "900" },
  feedback: { fontWeight: "900", marginBottom: 12 }, good: { color: "#8E2434" }, bad: { color: "#d92d20" },
  kiliRow: { flexDirection: "row", alignItems: "center", gap: 12, marginVertical: 12 },
  bubble: { flex: 1, backgroundColor: "#fff", borderWidth: 2, borderColor: "#EBD9B4", borderRadius: 18, padding: 12 },
  bubbleText: { color: "#3B2A20", fontWeight: "700", lineHeight: 20 },
  mystery: { marginTop: 18, backgroundColor: "#FFF1D6", borderWidth: 2, borderColor: "#E9A319", borderRadius: 24, padding: 16 },
  mysteryTitle: { fontSize: 20, fontWeight: "900", color: "#8E2434" },
  stop: { flexDirection: "row", gap: 12, backgroundColor: "#fff", borderWidth: 2, borderColor: "#EBD9B4", borderRadius: 18, padding: 12, marginTop: 10 },
  stopLocked: { opacity: 0.55 },
  stopTitle: { fontWeight: "900", color: "#3B2A20" },
  stopLearn: { color: "#274C77", fontWeight: "800", marginTop: 4 },
  celebrate: { flex: 1, alignItems: "center", justifyContent: "center", padding: 10 },
  big: { fontSize: 76 }, h2: { fontSize: 32, fontWeight: "900", color: "#3B2A20", marginVertical: 10 },
});
