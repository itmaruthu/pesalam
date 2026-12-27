import React, { useEffect, useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View, type ScrollViewInstance } from "react-native";
import { transcribeDetailed } from "../lib/api";
import { SCENES } from "../lib/scenes";
import { LESSON_FEE, REWARD } from "../lib/bank";
import { playSfx } from "../lib/sfx";
import { evaluateSpeech, type SpeechEvaluation } from "../lib/speechEval";
import { replyChoices, TALK_WORDS, type Line, type Talk } from "../lib/talks";
import { PALETTE } from "../lib/theme";
import { useMic } from "../lib/useMic";
import { KiliSays, useHome, useSound, useT } from "./HomeLanguage";
import { BouncyButton, ConfettiBurst, PulseRing } from "./MotionPrimitives";
import { SpeechReaction } from "./SpeechReaction";
import { Stage, type Doing } from "./stage/Stage";
import { useVoice } from "./stage/useVoice";
import { WritePad } from "./WritePad";

const STEPS = [
  { name: "Watch", tip: "Watch the scene. You are the one with the red bag." },
  { name: "Learn", tip: "Hear your line, tap each word, then say it." },
  { name: "Choose", tip: "What will you answer?" },
  { name: "Act", tip: "Say your line. Your character will speak it." },
  { name: "Write", tip: "One word from this scene, in your own hand." },
] as const;

const [LISTEN, LEARN, CHOOSE, SPEAK, WRITE, DONE] = [0, 1, 2, 3, 4, 5];

/** A conversation played as a scene: watch it, learn your lines, choose, act it with your own voice, write a word. */
export function TalkRunner({ talk, showRoman, replay, next, onSpoke, onWrote, onFinish, onNext, onExit }: {
  talk: Talk;
  showRoman: boolean;
  replay: boolean;
  next: Talk | null;
  onSpoke: (line: Line, result: "pass" | "close") => void;
  onWrote: (word: string) => void;
  onFinish: () => void;
  onNext: () => void;
  onExit: () => void;
}) {
  const t = useT(), sound = useSound(), translated = !!useHome() && t(talk.title) !== talk.title;
  const say2 = (l: Line) => sound(l.ta, l.roman);
  const [step, setStep] = useState(LISTEN);
  const [at, setAt] = useState(0); // Listen counts lines; the other steps count exchanges.
  const [wrong, setWrong] = useState<string[]>([]);
  const [answered, setAnswered] = useState(false);
  const [hint, setHint] = useState(false);
  const [note, setNote] = useState("");
  const [result, setResult] = useState<SpeechEvaluation | null>(null);
  const [spoken, setSpoken] = useState(0);
  const scroll = useRef<ScrollViewInstance>(null);

  const scene = SCENES[talk.id];
  const { width } = useWindowDimensions();
  const wide = Math.min(540, width) - 24;
  const voice = useVoice();
  const [begun, setBegun] = useState(false); // The curtain opens on the first tap, which also lets a phone browser play sound.
  const [arrived, setArrived] = useState(false);
  const [paused, setPaused] = useState(false);
  const [glad, setGlad] = useState(false); // The other person reacts to the learner's own voice.
  const [hearts, setHearts] = useState(0);
  const [read, setRead] = useState(false); // English appears once the Tamil has been heard.
  const wait = useRef<ReturnType<typeof setTimeout> | null>(null);

  const lines = talk.turns.flatMap((x) => [{ line: x.them, me: false }, { line: x.me, me: true }]);
  const turn = talk.turns[Math.min(at, talk.turns.length - 1)];
  const say = (line: Line, me: boolean, slow = false, after?: () => void) =>
    void voice.say(line.ta, me ? "me" : "them", me ? "kid" : talk.voice, { slow, after });
  const later = (ms: number, run: () => void) => { if (wait.current) clearTimeout(wait.current); wait.current = setTimeout(run, ms); };
  useEffect(() => () => { if (wait.current) clearTimeout(wait.current); }, []);

  // Which moment of the script is on stage.
  const live = step === LISTEN ? at : step === WRITE || step === DONE ? lines.length - 1 : at * 2 + (answered ? 1 : 0);
  const act = scene.acts[live];
  const mine = live % 2 === 1;
  const place = scene.moves && live >= scene.moves.at ? scene.moves.place : scene.place;

  useEffect(() => {
    if (!begun) return;
    later(2500, () => setArrived(true)); // Time to walk in.
  }, [begun]);

  function playLine() {
    setRead(false);
    const { line, me } = lines[at];
    say(line, me, false, () => {
      setRead(true);
      if (at < lines.length - 1) later(1100, () => setAt((n) => n + 1));
    });
  }
  // Each new line is spoken straight away, as in a real conversation.
  useEffect(() => {
    if (!arrived) return;
    if (step === LISTEN) { if (!paused) playLine(); }
    else if (step === LEARN) say(turn.them, false, false, () => later(350, () => say(turn.me, true)));
    else if (step < WRITE) say(turn.them, false);
  }, [step, at, arrived, paused]);

  const mic = useMic(async (uri) => {
    const stillHere = mic.currentTurn();
    setNote("Listening with Sarvam…");
    const res = await transcribeDetailed(uri);
    if (!stillHere()) return;
    if (!res.ok) return setNote(res.message);
    const ev = evaluateSpeech(res.transcript, turn.me);
    setNote(`Heard: “${ev.heard}”`);
    setResult(ev);
    if (ev.passed) {
      playSfx("win");
      setAnswered(true);
      setSpoken((n) => n + 1);
      // Repeating after the voice is practice. Only saying it from memory counts for review.
      if (step === SPEAK) {
        onSpoke(turn.me, ev.tier === "exact" ? "pass" : "close");
        if (!hint) setHearts((n) => n + 1);
      }
      void voice.own(uri, () => setGlad(true));
    } else if (step === SPEAK) setHint(true);
  }, setNote);
  const recording = mic.state === "recording";

  function forward() {
    mic.reset();
    if (wait.current) clearTimeout(wait.current);
    voice.hush();
    setGlad(false); setPaused(false); setRead(false);
    setWrong([]); setAnswered(false); setHint(false); setNote(""); setResult(null);
    const last = at === (step === LISTEN ? lines.length : step === WRITE ? 1 : talk.turns.length) - 1;
    if (!last) return setAt(at + 1);
    if (step === WRITE) { playSfx("fanfare"); onFinish(); }
    setAt(0);
    setStep(step + 1);
    scroll.current?.scrollTo({ y: 0, animated: false });
  }

  const idle: Doing = { gesture: "listen", mood: "calm" };
  const doing: Doing = act;
  const meDoes: Doing = recording ? { gesture: "heart", mood: "calm" } : mine ? doing : idle;
  const themDoes: Doing = !arrived ? { gesture: scene.enters === "me" ? "wave" : "rest", mood: "happy" } : glad ? { gesture: "laugh", mood: "happy" } : mine ? { ...idle, mood: "happy" } : doing;
  const stage = (height: number, children?: React.ReactNode) => (
    <Stage place={place} them={scene.them} meDoes={meDoes} themDoes={themDoes} speaking={voice.speaking} mouth={voice.mouth} height={height}
      meHere={begun || scene.enters === "them"} themHere={begun || scene.enters === "me"} curtain={begun}
      label={begun ? `${t(talk.title)}. ${t(act.note)}` : `${t(talk.title)}, behind a curtain`}>{children}</Stage>
  );

  /** What is being said, with a tail to the speaker. Tamil and Tanglish light up word by word, then the English appears. */
  const caption = (line: Line, me: boolean, english: boolean) => {
    const tamil = line.ta.split(/\s+/), roman = say2(line).split(/\s+/);
    const lit = voice.speaking === (me ? "me" : "them") ? voice.word : -1;
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={`${t(me ? "You" : talk.who)}: ${line.ta}. ${english ? t(line.en) : ""}${translated ? "" : " Tap to hear."}`}
        onPress={() => { if (wait.current) clearTimeout(wait.current); setPaused(true); say(line, me, false, () => setRead(true)); }} style={[s.caption, me && s.captionMe]}>
        <View style={[s.tail, me ? { left: "24%", borderBottomColor: PALETTE.leafGreen } : { right: "24%", borderBottomColor: PALETTE.gold }]} />
        <Text style={[s.speaker, me && { color: PALETTE.leafDark }]}>{t(me ? "You" : talk.who)}  🔊</Text>
        <View style={s.said}>
          {tamil.map((w, i) => (
            <View key={i} style={[s.saidWord, i === lit && s.saidNow]}>
              <Text style={s.saidTa}>{w}</Text>
              {showRoman && <Text style={s.saidRoman}>{roman[i]}</Text>}
            </View>
          ))}
        </View>
        <Text style={[s.saidEn, !english && { opacity: 0 }]}>{t(line.en)}</Text>
      </Pressable>
    );
  };

  if (step === DONE)
    return (
      <View style={s.outer}>
        <ConfettiBurst triggerKey={1} />
        <ScrollView contentContainerStyle={s.page}>
          <Stage place={place} them={scene.them} meDoes={{ gesture: "laugh", mood: "happy" }} themDoes={{ gesture: "bless", mood: "happy" }} speaking={null} height={wide * 0.66} still label={t(scene.close)} />
          <Text style={s.narrate}>{t(scene.close)}</Text>
          <Text style={s.stars} accessibilityLabel={`${hearts} hearts`}>{"❤️".repeat(hearts)}{"🤍".repeat(Math.max(0, talk.turns.length * 2 - hearts))}</Text>
          <Text style={s.done}>{t("அருமை! You did it!")}</Text>
          <Text style={s.can}>{t(`In Tamil, you can now ${talk.can}.`)}</Text>
          <Text style={s.prize}>{t(replay ? "Good practice!" : `🪙 +${REWARD.lesson} kaasu saved`)}  ·  🎙️ {t(`${spoken}/${talk.turns.length * 2} said aloud`)}</Text>
          <View style={s.swap}>
            <Text style={s.label}>{t("SAME SENTENCE, NEW WORDS")}</Text>
            <Text style={s.tip}>{t("Tap to hear, then say it. Change one word and you can say much more.")}</Text>
            {talk.swap.map((l) => (
              <Pressable key={l.ta} accessibilityRole="button" accessibilityLabel={`Hear ${l.ta}`} style={s.swapRow} onPress={() => say(l, true)}>
                <Text style={{ fontSize: 20 }}>🔊</Text>
                <View style={{ flex: 1 }}>
                  <Text style={s.ta}>{l.ta}</Text>
                  <Text style={s.en}>{showRoman ? `${say2(l)} · ` : ""}{t(l.en)}</Text>
                </View>
              </Pressable>
            ))}
          </View>
        </ScrollView>
        <View style={s.foot}>
          {next && (
            <BouncyButton onPress={onNext} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}>
              <Text style={s.go}>Next: {next.icon} {next.title} · 👛 {LESSON_FEE}</Text>
            </BouncyButton>
          )}
          <Pressable accessibilityRole="button" style={s.link} onPress={onExit}><Text style={s.linkText}>{t("All conversations")}</Text></Pressable>
        </View>
      </View>
    );

  const total = step === LISTEN ? lines.length : step === WRITE ? 1 : talk.turns.length;
  const word = TALK_WORDS[talk.id];
  const now = lines[at] ?? lines[0];
  const romans = say2(turn.me).split(/\s+/);
  /** Feedback names the missed words in Tanglish; here they get the letters the learner reads. */
  const inLetters = (text: string) => turn.me.roman.split(/\s+/).reduce((all, w, i) => all.split(w).join(romans[i] ?? w), text);
  const speaking = step === LEARN || step === SPEAK;
  return (
    <View style={s.outer}>
      <View style={s.top}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close" style={s.close} onPress={onExit}><Text style={s.closeText}>✕</Text></Pressable>
        <View style={s.steps} accessible accessibilityLabel={`Step ${step + 1} of ${STEPS.length}, ${STEPS[step].name}, ${at + 1} of ${total}`}>
          {STEPS.map((x, i) => (
            <View key={x.name} style={{ flex: 1 }}>
              <View style={s.track}><View style={[s.fill, { width: `${i < step ? 100 : i > step ? 0 : (at / total) * 100}%` }]} /></View>
              <Text style={[s.stepName, i === step && s.stepNow]}>{t(x.name)}</Text>
            </View>
          ))}
        </View>
      </View>
      <View style={s.theatre}>
        {stage(step === LISTEN ? wide * 0.83 : wide * 0.57, <>
          {begun && step === LISTEN && <View pointerEvents="none" style={s.direction}><Text style={s.directionText}>{t(arrived ? act.note : scene.open)}</Text></View>}
          {step > LISTEN && step < WRITE && <View pointerEvents="none" style={s.heartBox}><Text style={s.heartText}>❤️ {hearts}</Text></View>}
        </>)}
      </View>
      <ScrollView ref={scroll} contentContainerStyle={s.page}>
        {!begun ? <View style={s.poster}>
          <Text style={s.posterTitle}>{talk.icon} {t(talk.title)}</Text>
          <Text style={s.narrate}>{t(scene.open)}</Text>
          {translated && <View style={{ alignItems: "center" }}><KiliSays text={t(scene.open)} /></View>}
          <Text style={s.tip}>{t(`After this scene you can ${talk.can} in Tamil.`)}</Text>
        </View> : step === LISTEN ? (arrived ? caption(now.line, now.me, read) : <Text style={s.tip}>{t(STEPS[0].tip)}</Text>)
          : <Text style={s.tip}>{t(STEPS[step].tip)}</Text>}
        {step === LEARN && <>
          {caption(turn.them, false, true)}
          <View style={s.learn}>
            <Text style={s.label}>{t("YOU SAY")}</Text>
            <Text style={s.learnEn}>{t(turn.me.en)}</Text>
            <View style={s.words}>
              {turn.me.ta.split(/\s+/).map((w, i) => (
                <Pressable key={i} accessibilityRole="button" accessibilityLabel={`Hear the word ${w}`} style={s.word}
                  onPress={() => say({ ta: w.replace(/[,.!?]/g, ""), roman: "", en: "" }, true, true)}>
                  <Text style={s.wordTa}>{w}</Text>
                  {showRoman && <Text style={s.roman}>{romans[i]}</Text>}
                </Pressable>
              ))}
            </View>
            <View style={s.row}>
              <Pressable accessibilityRole="button" style={s.link} onPress={() => say(turn.me, true)}><Text style={s.linkText}>{t("🔊 Hear it")}</Text></Pressable>
              <Pressable accessibilityRole="button" style={s.link} onPress={() => say(turn.me, true, true)}><Text style={s.linkText}>{t("🐢 Slowly")}</Text></Pressable>
            </View>
          </View>
        </>}
        {step === WRITE && <>
          <Text style={[s.learnEn, { textAlign: "center" }]}>{word.ta}{showRoman ? ` · ${say2(word)}` : ""} · {t(word.en)}</Text>
          <WritePad text={word.ta} onHear={() => say(word, true, true)} onDone={(outcome) => {
            if (answered) return;
            if (outcome !== "miss") onWrote(word.ta);
            playSfx(outcome === "miss" ? "tap" : "win");
            setNote(outcome === "miss" ? "Good try. Come back any time to write it again." : "You wrote it yourself!");
            setAnswered(true);
          }} />
          {!!note && <Text accessibilityLiveRegion="polite" style={s.tip}>{t(note)}</Text>}
        </>}
        {(step === CHOOSE || step === SPEAK) && (answered ? caption(turn.me, true, true) : caption(turn.them, false, hint || wrong.length > 0))}
        {(step === CHOOSE || step === SPEAK) && !answered && (
          <Pressable accessibilityRole="button" accessibilityLabel="Say slower please, and hear it slowly" style={s.slow} onPress={() => say(turn.them, false, true)}>
            <Text style={s.linkText}>{t("🐢 மெதுவா பேசுங்க · Slower, please")}</Text>
          </Pressable>
        )}
        {(step === CHOOSE || step === SPEAK) && !answered && <View style={s.cue}><Text style={s.label}>{t("YOU WANT TO SAY")}</Text><Text style={s.cueText}>{t(turn.me.en)}</Text></View>}

        {step === CHOOSE && !answered && replyChoices(talk, at).map((o) => {
          const bad = wrong.includes(o.ta);
          return (
            <Pressable key={o.ta} accessibilityRole="button" disabled={bad} style={[s.option, bad && s.bad]}
              onPress={() => {
                if (o.ta === turn.me.ta) { playSfx("win"); setAnswered(true); if (!wrong.length) setHearts((n) => n + 1); say(o, true, false, () => setGlad(true)); }
                else { playSfx("wrong"); setWrong([...wrong, o.ta]); }
              }}>
              <Text style={s.ta}>{o.ta}</Text>
              {showRoman && <Text style={s.roman}>{say2(o)}</Text>}
              {bad && <Text style={s.en}>{t(`✕ This means “${o.en}”`)}</Text>}
            </Pressable>
          );
        })}

        {speaking && !answered && <>
          {step === LEARN ? null : hint
            ? <View style={s.hint}>
                <Text style={s.ta}>{turn.me.ta}</Text>
                {showRoman && <Text style={s.roman}>{say2(turn.me)}</Text>}
                <View style={s.row}>
                  <Pressable accessibilityRole="button" style={s.link} onPress={() => say(turn.me, true)}><Text style={s.linkText}>{t("🔊 Hear it")}</Text></Pressable>
                  <Pressable accessibilityRole="button" style={s.link} onPress={() => say(turn.me, true, true)}><Text style={s.linkText}>{t("🐢 Slowly")}</Text></Pressable>
                </View>
              </View>
            : <Pressable accessibilityRole="button" style={s.link} onPress={() => setHint(true)}><Text style={s.linkText}>{t("💡 Show me the Tamil")}</Text></Pressable>}
          <View style={s.micWrap}>
            <PulseRing active={recording} color={PALETTE.coral} size={88} />
            <Pressable accessibilityRole="button" accessibilityLabel={recording ? "Stop and check" : "Record your voice"} style={[s.mic, recording && s.micOn]}
              disabled={mic.state === "starting" || mic.state === "checking"} onPress={() => { if (wait.current) clearTimeout(wait.current); voice.hush(); if (!recording) { setResult(null); setNote(""); } void mic.toggle(); }}>
              <Text style={{ fontSize: 36 }}>{recording ? "⏹️" : "🎙️"}</Text>
            </Pressable>
          </View>
        </>}
        {speaking && <>
          {result && <SpeechReaction tier={result.tier} />}
          <Text accessibilityLiveRegion="polite" style={s.tip}>{t(recording ? "Speak now. Tap to stop." : note || (answered ? "" : step === LEARN ? "Tap the mic and say it." : "Tap the mic and reply."))}</Text>
          {result && (!result.passed || !!result.listenFor) && <Text style={s.tip}>{t(translated ? inLetters(result.feedback) : result.feedback)}</Text>}
          {mic.clip && mic.state === "idle" && <Pressable accessibilityRole="button" style={s.link} onPress={() => void voice.own(mic.clip!)}><Text style={s.linkText}>{t("👂 Hear yourself")}</Text></Pressable>}
        </>}
      </ScrollView>
      <View style={s.foot}>
        {!begun ? (
          <BouncyButton onPress={() => setBegun(true)} color={PALETTE.gold} lipColor={PALETTE.goldDark}><Text style={[s.go, { color: PALETTE.ink }]}>{t("▶ Open the curtain")}</Text></BouncyButton>
        ) : step === LISTEN && at < total - 1 ? (
          <View style={s.controls}>
            <Pressable accessibilityRole="button" accessibilityLabel={paused ? "Play the scene" : "Pause the scene"} style={s.control}
              onPress={() => { if (paused) setPaused(false); else { if (wait.current) clearTimeout(wait.current); voice.hush(); setRead(true); setPaused(true); } }}><Text style={s.controlText}>{t(paused ? "▶ Play" : "⏸ Pause")}</Text></Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="Previous line" disabled={!at} style={[s.control, !at && { opacity: 0.4 }]} onPress={() => { voice.hush(); if (wait.current) clearTimeout(wait.current); setPaused(false); setAt(Math.max(0, at - 1)); }}><Text style={s.controlText}>{t("↶ Back")}</Text></Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="Next line" style={s.control} onPress={() => { if (!arrived) return setArrived(true); voice.hush(); if (wait.current) clearTimeout(wait.current); setPaused(false); setAt(at + 1); }}><Text style={s.controlText}>{t("Next →")}</Text></Pressable>
          </View>
        ) : step === LISTEN || answered ? (
          <BouncyButton onPress={forward} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}>
            <Text style={s.go}>{t(at < total - 1 ? "Next →" : ["Learn my lines →", "Now I’ll choose →", "Act the scene →", "Write a word →", "Finish →"][step])}</Text>
          </BouncyButton>
        ) : speaking && !recording ? (
          <Pressable accessibilityRole="button" style={s.link} onPress={() => { setHint(false); setAnswered(true); say(turn.me, true); setNote("Say it aloud with the voice."); setResult(null); }}>
            <Text style={s.linkText}>{t("I can’t use the mic now")}</Text>
          </Pressable>
        ) : step === WRITE ? (
          <Pressable accessibilityRole="button" style={s.link} onPress={forward}><Text style={s.linkText}>{t("Skip writing for now")}</Text></Pressable>
        ) : null}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  outer: { flex: 1, backgroundColor: PALETTE.ivory, alignItems: "center" },
  page: { width: "100%", maxWidth: 540, alignSelf: "center", paddingHorizontal: 18, paddingBottom: 24, gap: 8 },
  top: { width: "100%", maxWidth: 540, flexDirection: "row", alignItems: "center", gap: 8, paddingTop: 46, paddingHorizontal: 12, paddingBottom: 6 },
  close: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  closeText: { fontSize: 21, fontWeight: "900", color: PALETTE.ink },
  steps: { flex: 1, flexDirection: "row", gap: 8, paddingRight: 8 },
  track: { height: 8, borderRadius: 4, backgroundColor: PALETTE.disabled, overflow: "hidden" },
  fill: { height: 8, backgroundColor: PALETTE.leafGreen },
  stepName: { fontSize: 12, fontWeight: "700", color: PALETTE.inkMuted, marginTop: 4, textAlign: "center" },
  stepNow: { color: PALETTE.maroon, fontWeight: "900" },
  tip: { color: PALETTE.inkMuted, fontSize: 14, lineHeight: 20, textAlign: "center" },
  learn: { backgroundColor: PALETTE.leafBg, borderWidth: 2, borderColor: PALETTE.leafGreen, borderRadius: 20, padding: 14, gap: 6 },
  learnEn: { fontSize: 18, lineHeight: 25, fontWeight: "800", color: PALETTE.ink },
  words: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  word: { backgroundColor: PALETTE.white, borderWidth: 2, borderBottomWidth: 4, borderColor: PALETTE.goldBorder, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 6, minHeight: 44, justifyContent: "center" },
  wordTa: { fontSize: 22, lineHeight: 32, fontWeight: "900", color: PALETTE.ink },
  speaker: { fontSize: 12, fontWeight: "900", color: PALETTE.indigo },
  ta: { fontSize: 19, lineHeight: 28, fontWeight: "800", color: PALETTE.ink },
  roman: { fontSize: 14, color: PALETTE.inkMuted, fontWeight: "700" },
  en: { fontSize: 14, lineHeight: 20, color: PALETTE.ink, marginTop: 2 },
  slow: { alignSelf: "flex-start", minHeight: 40, justifyContent: "center", paddingHorizontal: 6 },
  cue: { backgroundColor: PALETTE.ivoryMission, borderWidth: 2, borderColor: PALETTE.gold, borderRadius: 18, padding: 14 },
  label: { fontSize: 12, fontWeight: "900", letterSpacing: 0.6, color: PALETTE.maroon },
  cueText: { fontSize: 20, lineHeight: 27, fontWeight: "900", color: PALETTE.ink, marginTop: 2 },
  option: { backgroundColor: PALETTE.white, borderWidth: 2, borderBottomWidth: 4, borderColor: PALETTE.goldBorder, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10 },
  bad: { backgroundColor: PALETTE.errorBg, borderColor: PALETTE.error },
  hint: { backgroundColor: PALETTE.indigoBg, borderRadius: 18, padding: 14 },
  row: { flexDirection: "row", gap: 16 },
  link: { minHeight: 44, justifyContent: "center", alignItems: "center", paddingHorizontal: 8 },
  linkText: { color: PALETTE.indigo, fontWeight: "800", fontSize: 15 },
  micWrap: { height: 104, alignItems: "center", justifyContent: "center" },
  mic: { width: 84, height: 84, borderRadius: 42, alignItems: "center", justifyContent: "center", backgroundColor: PALETTE.gold, borderWidth: 3, borderBottomWidth: 6, borderColor: PALETTE.goldDark },
  micOn: { backgroundColor: PALETTE.coral, borderColor: PALETTE.coralDark },
  foot: { width: "100%", maxWidth: 540, paddingHorizontal: 18, paddingTop: 8, paddingBottom: 24 },
  go: { color: PALETTE.white, fontWeight: "900", fontSize: 17, textAlign: "center" },
  theatre: { width: "100%", maxWidth: 540, paddingHorizontal: 12, paddingBottom: 12 },
  direction: { position: "absolute", left: 10, right: 10, top: 10, backgroundColor: "#2A1208D9", borderRadius: 14, paddingHorizontal: 12, paddingVertical: 8 },
  directionText: { color: "#FFF1D0", fontSize: 14, lineHeight: 20, fontStyle: "italic", textAlign: "center" },
  heartBox: { position: "absolute", right: 10, top: 10, backgroundColor: PALETTE.white, borderRadius: 14, paddingHorizontal: 10, paddingVertical: 5 },
  heartText: { fontWeight: "900", color: PALETTE.maroon },
  poster: { gap: 10, paddingTop: 6 },
  posterTitle: { fontSize: 25, lineHeight: 32, fontWeight: "900", color: PALETTE.maroon, textAlign: "center" },
  narrate: { fontSize: 17, lineHeight: 26, color: PALETTE.ink, textAlign: "center" },
  stars: { fontSize: 20, textAlign: "center" },
  caption: { width: "100%", backgroundColor: PALETTE.white, borderWidth: 2, borderBottomWidth: 5, borderColor: PALETTE.gold, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 10, marginTop: 14 },
  captionMe: { backgroundColor: PALETTE.leafBg, borderColor: PALETTE.leafGreen },
  tail: { position: "absolute", top: -13, width: 0, height: 0, borderLeftWidth: 11, borderRightWidth: 11, borderBottomWidth: 13, borderLeftColor: "transparent", borderRightColor: "transparent" },
  said: { flexDirection: "row", flexWrap: "wrap", gap: 2, marginTop: 4 },
  saidWord: { borderRadius: 10, paddingHorizontal: 5, paddingVertical: 2 },
  saidNow: { backgroundColor: "#FFD66B" },
  saidTa: { fontSize: 22, lineHeight: 32, fontWeight: "900", color: PALETTE.ink },
  saidRoman: { fontSize: 14, fontWeight: "700", color: PALETTE.inkMuted },
  saidEn: { fontSize: 16, lineHeight: 23, color: PALETTE.ink, marginTop: 6, paddingHorizontal: 5 },
  controls: { flexDirection: "row", gap: 10 },
  control: { flex: 1, minHeight: 52, alignItems: "center", justifyContent: "center", borderRadius: 18, borderWidth: 2, borderBottomWidth: 5, borderColor: PALETTE.goldBorder, backgroundColor: PALETTE.white },
  controlText: { fontWeight: "900", fontSize: 16, color: PALETTE.ink },
  done: { fontSize: 26, fontWeight: "900", color: PALETTE.maroon, textAlign: "center" },
  can: { fontSize: 18, lineHeight: 26, color: PALETTE.ink, textAlign: "center" },
  prize: { fontWeight: "900", color: PALETTE.leafDark, textAlign: "center", marginVertical: 6 },
  swap: { backgroundColor: PALETTE.white, borderWidth: 2, borderColor: PALETTE.goldBorder, borderRadius: 20, padding: 14, gap: 6 },
  swapRow: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 56, borderTopWidth: 1, borderColor: PALETTE.goldBorder, paddingTop: 6 },
});
