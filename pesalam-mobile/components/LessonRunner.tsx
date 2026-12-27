import { SentenceList } from "./GuideBook";
import { MatchPairs } from "./MatchPairs";
import {SpeechReaction} from "./SpeechReaction";
import React, { useEffect, useRef, useState } from "react";
import { Animated, Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { resolvePhraseRegister, type Phrase } from "../lib/lessons";
import type { Exercise } from "../lib/exercises";
import type { DialectMode, Skill } from "../lib/progress";
import { writingWord } from "../lib/writing";
import { WritePad, type WritingOutcome } from "./WritePad";
import { playClip, transcribeDetailed } from "../lib/api";
import type { LookId } from "../lib/cast";
import { Journey, type Doing } from "./stage/Stage";
import type { PlaceId } from "./stage/Places";
import { useVoice } from "./stage/useVoice";
import { useMic } from "../lib/useMic";
import { PaattiCall, paattiEncourages, paattiPraises } from "./PaattiCall";
import { evaluateSpeech, type SpeechEvaluation } from "../lib/speechEval";
import { playSfx } from "../lib/sfx";
import { KILI_RETRY_LINES, KILI_WIN_LINES, pickQuip, VICTORY_TITLES } from "../lib/kiliQuips";
import { useHome, useSound, useT } from "./HomeLanguage";
import { PALETTE } from "../lib/theme";
import {
  BouncyButton,
  ConfettiBurst,
  FloatingBob,
  FloatingPopup,
  PulseRing,
  ReactionPop,
  WiggleShake,
} from "./MotionPrimitives";

// Who teaches in each land. They stand on the road and speak every Tamil line.
const GUIDES: Partial<Record<PlaceId, LookId>> = { Keezhadi: "priya", Kurinji: "neighbour", Mullai: "amma", Marutham: "athai", Neythal: "shopgirl", Paalai: "neighbour", Sangam: "athai" };

type Props = {
  land: PlaceId;
  title: string;
  exercises: Exercise[];
  showRoman: boolean;
  dialect: DialectMode;
  confidence: number;
  summaryPhrases: Phrase[];
  onRecordResult: (phrase: Phrase, result: "pass" | "close" | "miss") => void;
  onSkill: (phrase: Phrase, skill: Skill) => void;
  onFinish: (earnedXp: number) => void;
  onExit: () => void;
  /** Shown when the lesson is done: the reward, the next story moment and where to go next. */
  epilogue?: React.ReactNode;
};

export function LessonRunner({
  land,
  title,
  exercises: planned,
  showRoman,
  dialect,
  confidence,
  summaryPhrases,
  onRecordResult,
  onSkill,
  onFinish,
  onExit,
  epilogue,
}: Props) {
  const sound = useSound();
  const [exercises, setExercises] = useState(planned);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<Phrase | null>(null);
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [builtIndices, setBuiltIndices] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [isPass, setIsPass] = useState(true);
  const [feedback, setFeedback] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [speechEval, setSpeechEval] = useState<SpeechEvaluation | null>(null);
  const [backendOffline, setBackendOffline] = useState(false);
  const [micBlocked, setMicBlocked] = useState(false);
  const [answered, setAnswered] = useState(false); // Paatti's call has been picked up
  const [hint, setHint] = useState(false);
  const [speakMisses, setSpeakMisses] = useState(0);
  const [later, setLater] = useState(false);
  const [earned, setEarned] = useState<Skill[]>([]);
  const [sessionXp, setSessionXp] = useState(0);
  const [combo, setCombo] = useState(0);
  const [confettiKey, setConfettiKey] = useState(0);
  const [shakeKey, setShakeKey] = useState(0);
  const [letterPopKey, setLetterPopKey] = useState(0);
  const [popup, setPopup] = useState<{ key: number; label: string; color: string }>({
    key: 0,
    label: "",
    color: PALETTE.leafGreen,
  });
  const [finished, setFinished] = useState(false);
  const cardSlide = useRef(new Animated.Value(0)).current;

  const voice = useVoice();
  const tell = (text: string, { slow = false }: { slow?: boolean } = {}) => void voice.say(text, "them", "akka", { slow });
  const paatti = (text: string, emotion: string) => void voice.say(text, "them", "avvai", { emotion });

  const t = useT(), hindi = useHome() === "hi";
  const ex = exercises[step];
  const turnSeed = ex ? [...ex.ph.ta].length : 0; // Varies Paatti’s small talk from lesson to lesson.

  useEffect(() => {
    cardSlide.setValue(1);
    Animated.spring(cardSlide, {
      toValue: 0,
      useNativeDriver: true,
      speed: 24,
      bounciness: 8,
    }).start();
  }, [step, cardSlide]);

  /** The voice check names Tamil words in English letters. Hindi learners read them in theirs. */
  function inLetters(text: string) {
    if (!hindi) return text;
    const reg = resolvePhraseRegister(ex.ph, dialect), ta = reg.ta.split(/\s+/);
    return reg.roman.split(/\s+/).map((w, i) => [w.replace(/[?!.,]/g, ""), sound((ta[i] ?? w).replace(/[?!.,]/g, ""))]).sort((a, b) => b[0].length - a[0].length)
      .reduce((all, [w, hi]) => all.split(w).join(hi), text);
  }

  function resetTurn() {
    voice.hush();
    setSelected(null);
    setSelectedLetter(null);
    setBuiltIndices([]);
    setChecked(false);
    setIsPass(true);
    setFeedback("");
    setStatusMsg("");
    setSpeechEval(null);
    setBackendOffline(false);
    setSpeakMisses(0);
    setLater(false);
    setMicBlocked(false);
    setAnswered(false);
    setHint(false);
    mic.reset();
  }

  function earn(skill: Skill) {
    onSkill(ex.ph, skill);
    setEarned((prev) => (prev.includes(skill) ? prev : [...prev, skill]));
  }

  function handleWritten(outcome: WritingOutcome) {
    if (checked) return;
    const xp = outcome === "pass" ? 15 : outcome === "close" ? 10 : 0;
    // Letter tracing is not evidence of knowing the word, so only word writing counts for review.
    if (ex.writeMode === "word") {
      onRecordResult(ex.ph, outcome);
      if (xp) earn("write");
    }
    setIsPass(true);
    setLater(!xp);
    if (xp) {
      setSessionXp((x) => x + xp);
      triggerWin(`+${xp} XP! ✍️`);
    }
    setFeedback(xp ? `${t("You wrote it yourself!")} +${xp} XP` : t("Good effort! It will come back in review."));
    setChecked(true);
  }

  function handleMatched(slips: number) {
    const xp = slips === 0 ? 15 : slips < 3 ? 10 : 5;
    onRecordResult(ex.ph, slips < 3 ? "pass" : "close");
    setSessionXp((x) => x + xp);
    triggerWin(`+${xp} XP! 🔗`);
    setIsPass(true);
    setFeedback(`${t(slips === 0 ? "All matched, first try!" : "All matched!")} +${xp} XP`);
    setChecked(true);
  }

  const mic = useMic(
    async (uri) => {
      const stillHere = mic.currentTurn();
      setStatusMsg(t("Listening with Sarvam…"));
      const res = await transcribeDetailed(uri);
      if (!stillHere()) return;
      if (!res.ok) {
        setStatusMsg(res.message);
        setBackendOffline(res.reason === "offline" || res.reason === "error");
        setSpeakMisses((n) => n + 1);
        return;
      }
      const reg = resolvePhraseRegister(ex.ph, dialect);
      const evaluation = evaluateSpeech(res.transcript, {
        ta: reg.ta,
        roman: reg.roman,
        variants: [...(ex.ph.variants ?? []), ex.ph.ta, ex.ph.roman],
      });
      setStatusMsg(t(`Sarvam heard: “${evaluation.heard}”`));
      gradeSpeech(evaluation);
    },
    (message) => {
      setStatusMsg(message);
      setMicBlocked(true);
    }
  );
  const isRecording = mic.state === "recording";

  function pressMic() {
    voice.hush();
    if (mic.state === "idle") {
      setSpeechEval(null);
      setFeedback("");
      setStatusMsg("");
      setMicBlocked(false);
      setBackendOffline(false);
    }
    void mic.toggle();
  }

  function gradeSpeech(evaluation: SpeechEvaluation) {
    setSpeechEval(evaluation);
    onRecordResult(ex.ph, evaluation.tier === "exact" ? "pass" : evaluation.tier === "close" ? "close" : "miss");
    if (!evaluation.passed) {
      setSpeakMisses((n) => n + 1);
      triggerMiss(t("Try once more! 🦜"));
      setIsPass(false);
      setFeedback(t(inLetters(evaluation.feedback)));
      if (ex.call) paattiEncourages(speakMisses, paatti);
      return;
    }
    // Remembering it without the hint is worth more.
    const xp = (evaluation.tier === "exact" ? 15 : 10) + (ex.call && !hint ? 10 : 0);
    setSessionXp((x) => x + xp);
    earn("speak");
    triggerWin(ex.call && !hint ? `+${xp} XP! 🧠` : `+${xp} XP! 🎙️`);
    if (ex.call) paattiPraises(step + sessionXp, paatti);
    setIsPass(true);
    setFeedback(`${t(inLetters(evaluation.feedback))} +${xp} XP`);
    setChecked(true);
  }

  function triggerWin(xpLabel: string) {
    const nextCombo = combo + 1;
    setCombo(nextCombo);
    playSfx("win", nextCombo);
    setConfettiKey((k) => k + 1);
    setPopup({
      key: Date.now(),
      label: nextCombo >= 2 ? `${xpLabel} 🔥${nextCombo}x` : xpLabel,
      color: PALETTE.leafGreen,
    });
  }

  /** Mistakes come back once, just before the closing call. */
  function askAgain() {
    if (!ex.again) setExercises((all) => [...all.slice(0, -1), { ...ex, id: `${ex.id}-again`, again: true }, all[all.length - 1]]);
  }

  function triggerMiss(label: string) {
    setCombo(0);
    playSfx("wrong");
    setShakeKey((k) => k + 1);
    setPopup({ key: Date.now(), label, color: PALETTE.error });
  }

  function handleCheck(skipSpeaking = false) {
    if (!ex) return;
    if (checked) {
      if (step + 1 >= exercises.length) {
        playSfx("fanfare");
        onFinish(sessionXp);
        setConfettiKey((k) => k + 1);
        setFinished(true);
      } else {
        setStep((s) => s + 1);
        resetTurn();
      }
      return;
    }

    if (ex.type === "letter") {
      setSessionXp((x) => x + 5);
      triggerWin("+5 XP ✨");
      setIsPass(true);
      setFeedback(`${t(`Letter “${ex.ph.letter?.char}” unlocked! Now let’s see a word with it.`)} +5 XP`);
      setChecked(true);
      return;
    }

    if (ex.type === "letter-quiz") {
      const targetChar = ex.ph.letter?.char ?? "";
      const ok = selectedLetter === targetChar;
      if (ok) {
        setSessionXp((x) => x + 8);
        triggerWin("+8 XP! 🎯");
      } else {
        triggerMiss(t("Aiyo! 🤭"));
        askAgain();
      }
      setIsPass(ok);
      setFeedback(
        ok
          ? `${t(pickQuip(KILI_WIN_LINES, step + sessionXp))} +8 XP`
          : t(`That sound is “${targetChar}” (${ex.ph.letter?.sound}).`)
      );
      setChecked(true);
      return;
    }

    if (ex.type === "examples") {
      setSessionXp((x) => x + 5);
      triggerWin("+5 XP 📖");
      setIsPass(true);
      setFeedback(`${t("Good reading! Now let’s use them.")} +5 XP`);
      setChecked(true);
      return;
    }

    if (ex.type === "learn") {
      setSessionXp((x) => x + 5);
      onRecordResult(ex.ph, "pass");
      triggerWin("+5 XP 📖");
      setIsPass(true);
      setFeedback(`${t("Word & meaning unlocked!")} +5 XP`);
      setChecked(true);
      return;
    }

    if (ex.type === "meaning" || ex.type === "listen") {
      const ok = selected?.ta === ex.ph.ta;
      onRecordResult(ex.ph, ok ? "pass" : "miss");
      if (ok) {
        setSessionXp((x) => x + 10);
        triggerWin("+10 XP! 🌟");
      } else {
        triggerMiss(t("Plot twist! 😂"));
        askAgain();
      }
      setIsPass(ok);
      setFeedback(
        ok
          ? `${t(pickQuip(KILI_WIN_LINES, step + sessionXp))} +10 XP`
          : `${t(pickQuip(KILI_RETRY_LINES, step))} ${t(`Meaning: “${ex.ph.en}”.`)}`
      );
      setChecked(true);
      return;
    }

    if (ex.type === "blank") {
      const ok = selectedLetter === ex.blank?.answer;
      onRecordResult(ex.ph, ok ? "pass" : "miss");
      if (ok) {
        setSessionXp((x) => x + 10);
        triggerWin("+10 XP! ✏️");
      } else {
        triggerMiss(t("So close! 🦜"));
        askAgain();
      }
      setIsPass(ok);
      setFeedback(ok ? `${t(pickQuip(KILI_WIN_LINES, step + sessionXp))} +10 XP` : t(`The missing piece is “${ex.blank?.answer}”.`));
      setChecked(true);
      return;
    }

    if (ex.type === "build") {
      const joiner = ex.buildMode === "word" ? "" : " ";
      const built = builtIndices.map((idx) => ex.tiles?.[idx] ?? "").join(joiner);
      const target = (ex.targetTokens ?? []).join(joiner);
      const ok = built === target;
      onRecordResult(ex.ph, ok ? "pass" : "miss");
      if (ok) {
        setSessionXp((x) => x + 12);
        triggerWin("+12 XP! 🧩");
      } else {
        triggerMiss(t("So close! 🦜"));
        askAgain();
      }
      setIsPass(ok);
      setFeedback(
        ok ? `${t(pickQuip(KILI_WIN_LINES, step + 2))} +12 XP` : t(`Correct build: ${ex.ph.ta}`)
      );
      setChecked(true);
      return;
    }

    if (ex.type === "speak" && skipSpeaking) {
      mic.reset();
      setLater(true);
      setIsPass(true);
      setFeedback(t("Good effort! Say it aloud once more — it will come back in review."));
      setChecked(true);
    }
  }

  if (finished) {
    const victoryTitle = pickQuip(VICTORY_TITLES, sessionXp + exercises.length);
    return (
      <View style={s.outer}>
        <View style={s.page}>
          <ConfettiBurst triggerKey={confettiKey} />
          <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
          <View style={s.celebrate}>
            <FloatingBob amplitude={8} duration={1200}>
              <Image source={require("../assets/kili.webp")} style={s.celebrateImg} />
            </FloatingBob>
            <View style={s.trophyBadge}>
              <Text style={s.trophyBadgeText}>{t(victoryTitle)}</Text>
            </View>
            <Text style={s.h2}>{t(`Sema! +${sessionXp + 20} XP! 🎉`)}</Text>
            <Text style={s.skillLine}>
              🎧 {t("Heard")} ✓   🎙️ {t("Said")} {earned.includes("speak") ? "✓" : t("later")}   ✍️ {t("Wrote")} {earned.includes("write") ? "✓" : t("later")}
            </Text>
            {epilogue ?? <>
              <View style={s.mission}>
                <Text style={s.missionTitle}>{t("📞 Your Paatti lines are ready")}</Text>
                {summaryPhrases.slice(0, 3).map((p) => (
                  <Text key={p.ta} style={s.summaryLine}>
                    • {p.ta} {showRoman ? `(${sound(p.ta, p.roman)})` : ""}
                  </Text>
                ))}
              </View>
              <View style={{ width: "100%" }}>
                <BouncyButton onPress={onExit} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}>
                  <Text style={s.primaryText}>{t("Back to Tamilakam trail 🌿")}</Text>
                </BouncyButton>
              </View>
            </>}
          </View>
          </ScrollView>
        </View>
      </View>
    );
  }

  if (!ex) return null;

  const activeReg = resolvePhraseRegister(ex.ph, dialect);
  const writeText = ex.writeMode === "letter" ? ex.ph.letter?.char ?? "" : writingWord(activeReg.ta);

  const canCheck =
    ex.type === "letter" ||
    ex.type === "learn" ||
    ex.type === "examples" ||
    ((ex.type === "letter-quiz" || ex.type === "blank") && !!selectedLetter) ||
    ((ex.type === "meaning" || ex.type === "listen") && !!selected) ||
    (ex.type === "build" && builtIndices.length === (ex.tiles?.length ?? 0));
  const hideTamil = !!ex.call && !hint && !checked;

  const kickerMap: Record<Exercise["type"], string> = {
    letter: ex.ph.letter?.kind ?? "Meet the alphabet",
    "letter-quiz": "Spot the Tamil alphabet",
    learn: ex.ph.letter ? `Word with “${ex.ph.letter.char}”` : "New phrase",
    examples: `${ex.examples?.length ?? 0} sentences to know`,
    meaning: "What does this mean?",
    listen: "Ears up! What did you hear?",
    build: ex.buildMode === "word" ? "Form the word from letters" : "Build the Tamil sentence",
    speak: ex.call ? "Paatti is on the phone!" : "Mic check! Your turn to speak",
    blank: ex.ph.ta.includes(" ") ? "Fill in the missing word" : "Fill in the missing letter",
    match: "Match the following",
    write: ex.writeMode === "letter" ? "Write the letter" : "Write it in Tamil",
  };

  let kiliLine = "Listen first, then say it aloud once with me.";
  if (checked && later) {
    kiliLine = "No rush! We’ll meet this one again soon.";
  } else if (checked) {
    kiliLine = isPass
      ? pickQuip(KILI_WIN_LINES, step + sessionXp)
      : pickQuip(KILI_RETRY_LINES, step);
  } else if (ex.type === "letter") {
    kiliLine = `Tap the giant “${ex.ph.letter?.char}” card to hear it pop!`;
  } else if (ex.type === "letter-quiz") {
    kiliLine = `Which Tamil letter makes the sound “${ex.ph.letter?.sound}”?`;
  } else if (ex.type === "learn" && ex.ph.letter) {
    kiliLine = `Look! “${ex.ph.letter.char}” ${ex.ph.ta.startsWith(ex.ph.letter.char) ? "starts" : "is in"} the real word “${ex.ph.ta}” (${ex.ph.en})!`;
  } else if (ex.type === "speak") {
    kiliLine = isRecording
      ? "Shhh — my feathers are tuned in! Tap stop when done."
      : speechEval ? inLetters(speechEval.feedback)
      : ex.call ? (answered ? "No peeking! Tell Paatti in Tamil." : "Trrring! Pick up, it’s Paatti!")
      : "Speak in Tamil or Tanglish — Kili never judges an accent!";
  } else if (ex.type === "build") {
    kiliLine =
      ex.buildMode === "word"
        ? `Snap the letters in order to form “${sound(ex.ph.ta, ex.ph.roman)}” (${ex.ph.en})!`
        : "Tap the word tiles in Tamil order (verb usually comes last!).";
  } else if (ex.type === "write") {
    kiliLine = ex.writeMode === "letter"
      ? "Trace it, then hide it and write it yourself!"
      : "Now put the word on the palm leaf!";
  } else if (ex.type === "blank") {
    kiliLine = "The sea washed a piece away! Which one fits?";
  } else if (ex.type === "examples") {
    kiliLine = "Tap each sentence to hear it. You will use them next!";
  } else if (ex.type === "match") {
    kiliLine = "Tap a Tamil word, then its meaning.";
  } else if (ex.type === "listen") {
    kiliLine = "Tap Play Tamil (or Slow turtle) and catch the meaning.";
  }

  const doing: Doing = checked
    ? isPass && !later ? { gesture: "laugh", mood: "happy" } : { gesture: "think", mood: "calm" }
    : isRecording ? { gesture: "heart", mood: "happy" }
    : ex.type === "write" ? { gesture: "write", mood: "calm", prop: "🖊️" }
    : ex.call ? { gesture: "phone", mood: "happy", prop: "📱" }
    : ex.type === "build" || ex.type === "match" || ex.type === "blank" ? { gesture: "think", mood: "calm" }
    : { gesture: "listen", mood: "happy" };
  const guest: LookId = ex.call ? "paatti" : GUIDES[land] ?? "amma";
  const guestDoes: Doing = checked && isPass ? { gesture: "laugh", mood: "happy" }
    : ex.call ? { gesture: "phone", mood: "happy", prop: "☎️" }
    : voice.speaking ? { gesture: "show", mood: "happy" } : { gesture: isRecording ? "listen" : "rest", mood: "happy" };

  const cardTranslateX = cardSlide.interpolate({ inputRange: [0, 1], outputRange: [0, 24] });
  const cardOpacity = cardSlide.interpolate({ inputRange: [0, 1], outputRange: [1, 0.7] });

  return (
    <View style={s.outer}>
      <View style={s.page}>
        <ConfettiBurst triggerKey={confettiKey} />
        <FloatingPopup triggerKey={popup.key} label={popup.label} color={popup.color} />

        <View style={s.top}>
          <Pressable style={s.pill} onPress={onExit}>
            <Text style={s.pillText}>✕</Text>
          </Pressable>
          <Text style={s.unitTitleSmall} numberOfLines={1}>
            {t(title)}
          </Text>
          {combo >= 2 ? (
            <View style={[s.pill, s.comboPill]}>
              <Text style={s.comboText}>🔥 {combo}x</Text>
            </View>
          ) : (
            <View style={s.pill}>
              <Text style={s.pillText}>🪔 {confidence}%</Text>
            </View>
          )}
        </View>

        <View style={{ marginTop: 10 }}>
          <Journey land={land} steps={exercises.length} step={step} wins={confettiKey} misses={shakeKey} doing={doing} guest={guest} guestDoes={guestDoes}
            speaking={voice.speaking} mouth={voice.mouth}>
            <View pointerEvents="none" style={s.kiliSays}><Text style={s.kiliSaysText} numberOfLines={3}>🦜 {t(kiliLine)}</Text></View>
          </Journey>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 155 }}>
          <WiggleShake triggerKey={shakeKey}>
            <Animated.View
              style={[s.card, { opacity: cardOpacity, transform: [{ translateX: cardTranslateX }] }]}
            >
              <Text style={s.kicker}>{ex.again ? `${t("One more try")} · ` : ""}{t(kickerMap[ex.type])}</Text>

              {ex.type === "letter" && ex.ph.letter && (
                <Pressable
                  onPress={() => {
                    playSfx("tap");
                    setLetterPopKey((k) => k + 1);
                    tell(ex.ph.letter!.char);
                  }}
                >
                  <ReactionPop triggerKey={letterPopKey}>
                    <View style={s.letterStage}>
                      <Text style={s.bigLetter}>{ex.ph.letter.char}</Text>
                      <Text style={s.letterSound}>{t(`Sound: ${ex.ph.letter.sound}`)}</Text>
                      <Text style={s.tapHint}>{t("👆 Tap letter to hear & pop!")}</Text>
                    </View>
                  </ReactionPop>
                </Pressable>
              )}

              {ex.type === "letter-quiz" && ex.ph.letter && (
                <Text style={s.meaning}>{t(`Tap the letter for “${ex.ph.letter.sound}”`)}</Text>
              )}

              {/* The writing step hides the Tamil, or "from memory" would only be copying. */}
              {ex.type !== "listen" &&
                ex.type !== "write" &&
                !hideTamil &&
                ex.type !== "build" &&
                ex.type !== "match" &&
                ex.type !== "examples" &&
                (ex.type !== "blank" || checked) &&
                ex.type !== "letter" &&
                ex.type !== "letter-quiz" && (
                  <>
                    <Text style={s.phrase}>{activeReg.ta}</Text>
                    {showRoman && <Text style={s.roman}>{sound(activeReg.ta, activeReg.roman)}</Text>}
                  </>
                )}

              {(ex.type === "learn" || (ex.type === "speak" && !ex.call) || ex.type === "build" || ex.type === "blank" || ex.writeMode === "word") && (
                <Text style={s.meaning}>{t(ex.ph.en)}</Text>
              )}

              {ex.call && (
                <PaattiCall key={ex.id} meaning={ex.ph.en} turn={turnSeed} answered={answered} onAnswer={() => setAnswered(true)} say={paatti} />
              )}
              {ex.type !== "write" && ex.type !== "match" && ex.type !== "examples" && (ex.type !== "blank" || checked) && !hideTamil && <View style={s.audioRow}>
                <View style={{ flex: 1 }}>
                  <BouncyButton
                    onPress={() =>
                      tell(
                        ex.type === "letter" || ex.type === "letter-quiz"
                          ? ex.ph.letter?.char ?? activeReg.ta
                          : activeReg.ta
                      )
                    }
                    color={PALETTE.indigo}
                    lipColor={PALETTE.indigoDark}
                  >
                    <Text style={s.listenText}>
                      🔊{" "}
                      {t(ex.type === "letter" || ex.type === "letter-quiz"
                        ? "Hear letter"
                        : ex.type === "listen"
                          ? "Play Tamil"
                          : "Listen")}
                    </Text>
                  </BouncyButton>
                </View>
                <BouncyButton
                  onPress={() =>
                    tell(
                      ex.type === "letter" || ex.type === "letter-quiz"
                        ? ex.ph.letter?.char ?? activeReg.ta
                        : activeReg.ta,
                      { slow: true }
                    )
                  }
                  color={PALETTE.ivoryMission}
                  lipColor={PALETTE.goldDark}
                  style={{ paddingHorizontal: 14 }}
                >
                  <Text style={s.slowText}>🐢 {t("Slow")}</Text>
                </BouncyButton>
              </View>}

              {ex.type === "write" && !checked && (
                <WritePad
                  key={ex.id}
                  text={writeText}
                  onHear={() => tell(writeText, { slow: true })}
                  onDone={handleWritten}
                />
              )}
              {ex.type === "write" && checked && <Text style={s.phrase}>{writeText}</Text>}

              {ex.type === "learn" && (activeReg.altTa || ex.ph.note) && (
                <View style={s.noteBox}>
                  {activeReg.altTa && activeReg.altTa !== activeReg.ta && (
                    <Text style={s.bridgeText}>
                      🌉 {t(activeReg.altLabel ?? "")}: {activeReg.altTa}
                      {showRoman && activeReg.altRoman ? ` (${sound(activeReg.altTa, activeReg.altRoman)})` : ""}
                    </Text>
                  )}
                  {ex.ph.note && <Text style={s.noteText}>💡 {t(ex.ph.note)}</Text>}
                </View>
              )}

              {ex.examples && <SentenceList lines={ex.examples} showRoman={showRoman} />}

              {ex.type === "match" && ex.pairs && ex.meanings && (
                <MatchPairs key={ex.id} pairs={ex.pairs} meanings={ex.meanings} showRoman={showRoman} onDone={handleMatched} />
              )}

              {ex.type === "blank" && ex.blank && !checked && (
                <Text style={s.phrase} accessibilityLabel={`${ex.blank.before} blank ${ex.blank.after}`}>
                  {ex.blank.before}{ex.ph.ta.includes(" ") && ex.blank.before ? " " : ""}
                  <Text style={s.gap}>{selectedLetter ?? "＿＿"}</Text>
                  {ex.ph.ta.includes(" ") && ex.blank.after ? " " : ""}{ex.blank.after}
                </Text>
              )}

              {(ex.type === "letter-quiz" || ex.type === "blank") && (
                <View style={s.letterGrid}>
                  {(ex.letterChoices ?? ex.blank?.choices ?? []).map((ch) => {
                    const isSel = selectedLetter === ch;
                    const isRight = ch === (ex.blank?.answer ?? ex.ph.letter?.char);
                    return (
                      <Pressable
                        key={ch}
                        disabled={checked}
                        onPress={() => {
                          playSfx("tap");
                          setSelectedLetter(ch);
                        }}
                        style={[
                          s.letterOption,
                          ex.type === "blank" && ex.ph.ta.includes(" ") && s.wordOption,
                          isSel && s.choiceSelected,
                          checked && isRight && s.choiceCorrect,
                          checked && isSel && !isRight && s.choiceWrong,
                        ]}
                      >
                        <Text style={[s.letterOptionText, ex.type === "blank" && ex.ph.ta.includes(" ") && s.wordOptionText]}>{ch}</Text>
                      </Pressable>
                    );
                  })}
                </View>
              )}

              {ex.options && (
                <View style={{ marginTop: 10 }}>
                  {ex.options.map((o) => {
                    const isSel = selected?.ta === o.ta;
                    const isRight = o.ta === ex.ph.ta;
                    return (
                      <Pressable
                        key={o.ta}
                        disabled={checked}
                        onPress={() => {
                          playSfx("tap");
                          setSelected(o);
                        }}
                        style={[
                          s.choice,
                          isSel && s.choiceSelected,
                          checked && isRight && s.choiceCorrect,
                          checked && isSel && !isRight && s.choiceWrong,
                        ]}
                      >
                        <Text style={s.choiceText}>{t(o.en)}</Text>
                      </Pressable>
                    );
                  })}
                </View>
              )}

              {ex.type === "build" && ex.tiles && (
                <View style={{ marginTop: 14 }}>
                  <View style={s.tileSlotBox}>
                    {builtIndices.length === 0 ? (
                      <Text style={s.placeholderText}>
                        {t(ex.buildMode === "word" ? "Tap letter tiles below in order!" : "Tap word tiles below in order!")}
                      </Text>
                    ) : (
                      <View style={s.tileWrap}>
                        {builtIndices.map((tileIdx, pos) => (
                          <Pressable
                            key={`${tileIdx}-${pos}`}
                            disabled={checked}
                            style={s.tilePlaced}
                            onPress={() => {
                              playSfx("tap");
                              setBuiltIndices((prev) => prev.filter((_, i) => i !== pos));
                            }}
                          >
                            <Text style={s.tilePlacedText}>{ex.tiles?.[tileIdx]}</Text>
                          </Pressable>
                        ))}
                      </View>
                    )}
                  </View>
                  <View style={s.tileWrap}>
                    {ex.tiles.map((tok, idx) => {
                      const used = builtIndices.includes(idx);
                      return (
                        <Pressable
                          key={`${tok}-${idx}`}
                          disabled={checked || used}
                          style={[s.tileBtn, used && s.tileUsed]}
                          onPress={() => {
                            playSfx("tap");
                            setBuiltIndices((prev) => [...prev, idx]);
                          }}
                        >
                          <Text style={[s.tileText, used && s.tileUsedText]}>{tok}</Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              )}

              {ex.type === "speak" && (!ex.call || answered) && (
                <View style={{ alignItems: "center", marginTop: 10 }}>
                  <View style={s.micWrap}>
                    <PulseRing
                      active={isRecording}
                      color={isRecording ? PALETTE.coral : PALETTE.gold}
                      size={94}
                    />
                    <Pressable
                      style={[s.micBtn, isRecording && s.micRecording]}
                      accessibilityRole="button"
                      accessibilityLabel={isRecording ? "Stop and check" : "Record your voice"}
                      disabled={checked || mic.state === "starting" || mic.state === "checking"}
                      onPress={pressMic}
                    >
                      <Text style={{ fontSize: 38 }}>{isRecording ? "⏹️" : mic.state === "checking" ? "👂" : "🎙️"}</Text>
                    </Pressable>
                  </View>
                  <Text style={s.statusText}>
                    {isRecording
                      ? t("Speak now! Tap to stop, or it stops after 8 seconds.")
                      : t(statusMsg) || t(ex.call ? "Tap the mic and answer Paatti." : "Tap the mic and repeat the phrase.")}
                  </Text>
                  {ex.call && !hint && !checked && (
                    <Pressable accessibilityRole="button" style={s.skipBtn} onPress={() => { mic.reset(); setHint(true); }}>
                      <Text style={s.skipText}>{t("💡 Show me the Tamil")}</Text>
                    </Pressable>
                  )}
                  {mic.clip && mic.state === "idle" && (
                    <Pressable accessibilityRole="button" style={s.skipBtn} onPress={() => void playClip(mic.clip!).catch(() => {})}>
                      <Text style={s.skipText}>{t("👂 Hear yourself")}</Text>
                    </Pressable>
                  )}
                  {speechEval && (
                    <View style={s.evalBox}>
                      <SpeechReaction tier={speechEval.tier}/>
                      {speechEval.matchedWords.length > 0 && (
                        <Text style={s.goodSmall}>{t(`✓ Caught: ${inLetters(speechEval.matchedWords.join(", "))}`)}</Text>
                      )}
                      {speechEval.missedWords.length > 0 && (
                        <Text style={s.mutedSmall}>
                          {t(`Focus next on: ${inLetters(speechEval.missedWords.join(", "))}`)}
                        </Text>
                      )}
                    </View>
                  )}
                  {(micBlocked || backendOffline || speakMisses >= 2) && !checked && (
                    <Pressable style={s.skipBtn} onPress={() => handleCheck(true)}>
                      <Text style={s.skipText}>
                        {t(micBlocked ? "No mic here — say it aloud and continue →" : backendOffline ? "Voice offline — continue lesson →" : "Good effort! Practise this one later →")}
                      </Text>
                    </Pressable>
                  )}
                </View>
              )}
            </Animated.View>
          </WiggleShake>
        </ScrollView>

        <View style={s.footer}>
          {!!feedback && <Text style={[s.feedback, isPass ? s.good : s.bad]}>{feedback}</Text>}
          {((ex.type !== "write" && ex.type !== "speak" && ex.type !== "match") || checked) && <BouncyButton
            disabled={!checked && !canCheck}
            onPress={() => handleCheck(false)}
            color={checked && isPass ? PALETTE.leafGreen : PALETTE.maroon}
            lipColor={checked && isPass ? PALETTE.leafDark : PALETTE.maroonDark}
          >
            <Text style={s.primaryText}>
              {t(checked ? "Continue →" : ex.type === "learn" || ex.type === "examples" || ex.type === "letter" ? "Got it! ✨" : "Check")}
            </Text>
          </BouncyButton>}
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  kiliSays: { marginTop: -6, marginHorizontal: 10, backgroundColor: PALETTE.white, borderRadius: 14, borderWidth: 2, borderColor: PALETTE.gold, paddingHorizontal: 10, paddingVertical: 6 },
  kiliSaysText: { color: PALETTE.ink, fontWeight: "700", fontSize: 14, lineHeight: 19, textAlign: "center" },
  outer: { flex: 1, backgroundColor: PALETTE.ivory, alignItems: "center" },
  page: {
    flex: 1,
    width: "100%",
    maxWidth: 540,
    backgroundColor: PALETTE.ivory,
    paddingHorizontal: 18,
    paddingTop: 42,
  },
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 },
  unitTitleSmall: { flex: 1, textAlign: "center", fontWeight: "900", color: PALETTE.ink },
  pill: {
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: PALETTE.goldBorder,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  pillText: { fontWeight: "800", color: PALETTE.ink },
  comboPill: { backgroundColor: PALETTE.ivoryMission, borderColor: PALETTE.gold },
  comboText: { fontWeight: "900", color: PALETTE.maroon },
  card: {
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderBottomWidth: 6,
    borderColor: PALETTE.goldBorder,
    borderRadius: 26,
    padding: 20,
  },
  kicker: {
    textTransform: "uppercase",
    letterSpacing: 1.2,
    fontSize: 12,
    fontWeight: "900",
    color: PALETTE.maroon,
    marginTop: 4,
  },
  phrase: { fontSize: 30, fontWeight: "900", color: PALETTE.ink, marginTop: 10 },
  letterStage: {
    marginTop: 12,
    backgroundColor: PALETTE.ivorySoft,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: PALETTE.gold,
    borderRadius: 22,
    paddingVertical: 18,
    alignItems: "center",
  },
  bigLetter: { fontSize: 74, fontWeight: "900", color: PALETTE.maroon },
  letterSound: { fontSize: 16, fontWeight: "800", color: PALETTE.ink, marginTop: 6 },
  tapHint: { fontSize: 12, fontWeight: "800", color: PALETTE.indigo, marginTop: 6 },
  letterGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 14,
  },
  letterOption: {
    width: "47%",
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: PALETTE.goldBorder,
    borderRadius: 20,
    paddingVertical: 18,
    alignItems: "center",
  },
  gap: { color: PALETTE.indigo, textDecorationLine: "underline" },
  wordOption: { width: "100%", paddingVertical: 12 },
  wordOptionText: { fontSize: 21 },
  letterOptionText: { fontSize: 36, fontWeight: "900", color: PALETTE.ink },
  roman: { fontSize: 18, color: PALETTE.inkMuted, fontWeight: "700", marginTop: 4 },
  meaning: { fontSize: 17, color: PALETTE.ink, marginTop: 8, fontWeight: "700" },
  audioRow: { flexDirection: "row", gap: 10, marginTop: 16 },
  listenText: { color: PALETTE.white, fontWeight: "900" },
  slowText: { color: PALETTE.ink, fontWeight: "900" },
  noteBox: {
    marginTop: 14,
    backgroundColor: PALETTE.ivorySoft,
    borderWidth: 1.5,
    borderColor: PALETTE.goldBorder,
    borderRadius: 16,
    padding: 12,
  },
  bridgeText: { color: PALETTE.indigo, fontWeight: "800", lineHeight: 20 },
  noteText: { color: PALETTE.inkMuted, marginTop: 4, lineHeight: 20, fontWeight: "600" },
  choice: {
    marginTop: 10,
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: PALETTE.goldBorder,
    borderRadius: 18,
    padding: 15,
  },
  choiceSelected: { borderColor: PALETTE.indigo, backgroundColor: PALETTE.indigoBg },
  choiceCorrect: { borderColor: PALETTE.leafGreen, backgroundColor: PALETTE.leafBg },
  choiceWrong: { borderColor: PALETTE.error, backgroundColor: PALETTE.errorBg },
  choiceText: { fontWeight: "800", color: PALETTE.ink },
  tileSlotBox: {
    minHeight: 64,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: PALETTE.bronze,
    borderRadius: 18,
    padding: 10,
    justifyContent: "center",
    backgroundColor: PALETTE.ivory,
    marginBottom: 12,
  },
  placeholderText: { color: PALETTE.inkMuted, textAlign: "center", fontWeight: "600" },
  tileWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tileBtn: {
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: PALETTE.goldBorder,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  tileText: { fontWeight: "800", color: PALETTE.ink, fontSize: 16 },
  tileUsed: { backgroundColor: "#EFECE4", borderColor: "#E0DACB", borderBottomWidth: 2 },
  tileUsedText: { color: "transparent" },
  tilePlaced: {
    backgroundColor: PALETTE.indigoBg,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: PALETTE.indigo,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  tilePlacedText: { fontWeight: "800", color: PALETTE.indigo, fontSize: 16 },
  micWrap: { alignItems: "center", justifyContent: "center", marginVertical: 16 },
  micBtn: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: PALETTE.gold,
    borderWidth: 3,
    borderBottomWidth: 6,
    borderColor: PALETTE.goldDark,
    alignItems: "center",
    justifyContent: "center",
  },
  micRecording: { backgroundColor: PALETTE.coral, borderColor: PALETTE.coralDark },
  skillLine: { color: PALETTE.ink, fontWeight: "900", marginTop: 10, textAlign: "center" },
  statusText: { color: PALETTE.inkMuted, textAlign: "center", lineHeight: 20 },
  evalBox: {
    marginTop: 10,
    width: "100%",
    backgroundColor: PALETTE.ivorySoft,
    borderRadius: 14,
    padding: 10,
  },
  goodSmall: { color: PALETTE.leafGreen, fontWeight: "800" },
  mutedSmall: { color: PALETTE.inkMuted, fontWeight: "700", marginTop: 4 },
  skipBtn: { marginTop: 12, paddingVertical: 8, paddingHorizontal: 12 },
  skipText: { color: PALETTE.indigo, fontWeight: "800", textDecorationLine: "underline" },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: 16,
    backgroundColor: PALETTE.white,
    borderTopWidth: 2,
    borderTopColor: PALETTE.goldBorder,
  },
  primaryText: { color: PALETTE.white, fontSize: 17, fontWeight: "900" },
  feedback: { fontWeight: "900", marginBottom: 10 },
  good: { color: PALETTE.leafGreen },
  bad: { color: PALETTE.error },
  celebrate: { flex: 1, alignItems: "center", justifyContent: "center", padding: 10 },
  celebrateImg: { width: 136, height: 136, borderRadius: 68, borderWidth: 4, borderColor: PALETTE.gold },
  trophyBadge: {
    marginTop: 12,
    backgroundColor: PALETTE.ivoryMission,
    borderWidth: 2,
    borderColor: PALETTE.gold,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  trophyBadgeText: { color: PALETTE.maroon, fontWeight: "900", fontSize: 14 },
  h2: { fontSize: 28, fontWeight: "900", color: PALETTE.ink, marginVertical: 10, textAlign: "center" },
  body: { color: PALETTE.inkMuted, textAlign: "center", lineHeight: 21 },
  mission: {
    width: "100%",
    marginVertical: 16,
    backgroundColor: PALETTE.ivoryMission,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: PALETTE.gold,
    borderRadius: 20,
    padding: 16,
  },
  missionTitle: { color: PALETTE.maroon, fontWeight: "900", marginBottom: 6 },
  summaryLine: { color: PALETTE.ink, fontWeight: "700", marginTop: 4 },
});
