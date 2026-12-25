import React, { useEffect, useRef, useState } from "react";
import { Animated, Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Audio } from "expo-av";
import { resolvePhraseRegister, type Phrase } from "../lib/lessons";
import type { Exercise } from "../lib/exercises";
import type { DialectMode } from "../lib/progress";
import { speakTamil, transcribeDetailed } from "../lib/api";
import { evaluateSpeech, type SpeechEvaluation } from "../lib/speechEval";
import { KILI_RETRY_LINES, KILI_WIN_LINES, pickQuip } from "../lib/kiliQuips";
import { PALETTE } from "../lib/theme";
import { KiliBanner, type KiliMood } from "./KiliBanner";
import { BouncyButton, ConfettiBurst, FloatingBob, PulseRing } from "./MotionPrimitives";

type Props = {
  title: string;
  exercises: Exercise[];
  showRoman: boolean;
  dialect: DialectMode;
  confidence: number;
  summaryPhrases: Phrase[];
  onRecordResult: (phrase: Phrase, result: "pass" | "close" | "miss") => void;
  onFinish: (earnedXp: number) => void;
  onExit: () => void;
};

export function LessonRunner({
  title,
  exercises,
  showRoman,
  dialect,
  confidence,
  summaryPhrases,
  onRecordResult,
  onFinish,
  onExit,
}: Props) {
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
  const [isRecording, setIsRecording] = useState(false);
  const [sessionXp, setSessionXp] = useState(0);
  const [combo, setCombo] = useState(0);
  const [confettiKey, setConfettiKey] = useState(0);
  const [finished, setFinished] = useState(false);
  const recording = useRef<Audio.Recording | null>(null);
  const cardSlide = useRef(new Animated.Value(0)).current;

  const ex = exercises[step];

  useEffect(() => {
    cardSlide.setValue(1);
    Animated.spring(cardSlide, {
      toValue: 0,
      useNativeDriver: true,
      speed: 24,
      bounciness: 8,
    }).start();
  }, [step, cardSlide]);

  function resetTurn() {
    setSelected(null);
    setSelectedLetter(null);
    setBuiltIndices([]);
    setChecked(false);
    setIsPass(true);
    setFeedback("");
    setStatusMsg("");
    setSpeechEval(null);
    setBackendOffline(false);
  }

  async function toggleRecord(ph: Phrase) {
    if (recording.current) {
      const rec = recording.current;
      recording.current = null;
      setIsRecording(false);
      await rec.stopAndUnloadAsync();
      const uri = rec.getURI();
      if (!uri) {
        setStatusMsg("No audio captured — try tapping the mic again.");
        return;
      }
      setStatusMsg("Listening with Sarvam…");
      const res = await transcribeDetailed(uri);
      if (!res.ok) {
        setStatusMsg(res.message);
        setSpeechEval(null);
        setBackendOffline(res.reason === "offline" || res.reason === "error");
        return;
      }
      setBackendOffline(false);
      const reg = resolvePhraseRegister(ph, dialect);
      const evaluation = evaluateSpeech(res.transcript, {
        ta: reg.ta,
        roman: reg.roman,
        variants: [...(ph.variants ?? []), ph.ta, ph.roman],
      });
      setSpeechEval(evaluation);
      setStatusMsg(`Sarvam heard: “${evaluation.heard}” (${evaluation.score}%)`);
      return;
    }

    try {
      const perm = await Audio.requestPermissionsAsync();
      if (!perm.granted) {
        setStatusMsg("Microphone permission is needed for speaking practice.");
        setBackendOffline(true);
        return;
      }
      await Audio.setAudioModeAsync({ allowsRecordingIOS: true, playsInSilentModeIOS: true });
      const { recording: rec } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      recording.current = rec;
      setIsRecording(true);
      setSpeechEval(null);
      setStatusMsg("Recording… tap again when finished!");
    } catch {
      setStatusMsg("Microphone unavailable on this device.");
      setBackendOffline(true);
    }
  }

  function celebrateWin() {
    setCombo((c) => c + 1);
    setConfettiKey((k) => k + 1);
  }

  function handleCheck(skipSpeaking = false) {
    if (!ex) return;
    if (checked) {
      if (step + 1 >= exercises.length) {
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
      setIsPass(true);
      setFeedback(`Letter “${ex.ph.letter?.char}” unlocked! Now let’s see a word with it. +5 XP`);
      setChecked(true);
      return;
    }

    if (ex.type === "letter-quiz") {
      const targetChar = ex.ph.letter?.char ?? "";
      const ok = selectedLetter === targetChar;
      if (ok) {
        setSessionXp((x) => x + 8);
        celebrateWin();
      } else {
        setCombo(0);
      }
      setIsPass(ok);
      setFeedback(
        ok
          ? `${pickQuip(KILI_WIN_LINES, step + sessionXp)} +8 XP`
          : `That sound is “${targetChar}” (${ex.ph.letter?.sound}).`
      );
      setChecked(true);
      return;
    }

    if (ex.type === "learn") {
      setSessionXp((x) => x + 5);
      onRecordResult(ex.ph, "pass");
      setIsPass(true);
      setFeedback("Word & meaning unlocked! +5 XP");
      setChecked(true);
      return;
    }

    if (ex.type === "meaning" || ex.type === "listen") {
      const ok = selected?.ta === ex.ph.ta;
      onRecordResult(ex.ph, ok ? "pass" : "miss");
      if (ok) {
        setSessionXp((x) => x + 10);
        celebrateWin();
      } else {
        setCombo(0);
      }
      setIsPass(ok);
      setFeedback(
        ok
          ? `${pickQuip(KILI_WIN_LINES, step + sessionXp)} +10 XP`
          : `${pickQuip(KILI_RETRY_LINES, step)} Meaning: “${ex.ph.en}”.`
      );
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
        celebrateWin();
      } else {
        setCombo(0);
      }
      setIsPass(ok);
      setFeedback(
        ok
          ? `${pickQuip(KILI_WIN_LINES, step + 2)} +12 XP`
          : `Correct build: ${ex.ph.ta}`
      );
      setChecked(true);
      return;
    }

    if (ex.type === "speak") {
      if (skipSpeaking) {
        setIsPass(true);
        setFeedback("Skipped for now — speak aloud when you have a mic & signal.");
        setChecked(true);
        return;
      }
      if (!speechEval) return;
      const result =
        speechEval.tier === "exact" ? "pass" : speechEval.tier === "close" ? "close" : "miss";
      onRecordResult(ex.ph, result);
      if (speechEval.passed) {
        const xp = speechEval.tier === "exact" ? 15 : 10;
        setSessionXp((x) => x + xp);
        celebrateWin();
        setIsPass(true);
        setFeedback(`${speechEval.feedback} +${xp} XP`);
        setChecked(true);
      } else {
        setCombo(0);
        setIsPass(false);
        setFeedback(speechEval.feedback);
      }
    }
  }

  if (finished) {
    return (
      <View style={s.outer}>
        <View style={s.page}>
          <ConfettiBurst triggerKey={confettiKey} />
          <View style={s.celebrate}>
            <FloatingBob amplitude={8} duration={1300}>
              <Image source={require("../assets/kili.webp")} style={s.celebrateImg} />
            </FloatingBob>
            <View style={s.trophyBadge}>
              <Text style={s.trophyBadgeText}>🏆 +{sessionXp + 20} XP</Text>
            </View>
            <Text style={s.h2}>Sema! Lesson complete!</Text>
            <Text style={s.body}>
              Paatti is going to be so proud — Tamil confidence grows one sentence at a time.
            </Text>
            <View style={s.mission}>
              <Text style={s.missionTitle}>📞 Your Paatti lines are ready</Text>
              {summaryPhrases.slice(0, 3).map((p) => (
                <Text key={p.ta} style={s.summaryLine}>
                  • {p.ta} {showRoman ? `(${p.roman})` : ""}
                </Text>
              ))}
            </View>
            <View style={{ width: "100%" }}>
              <BouncyButton onPress={onExit} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}>
                <Text style={s.primaryText}>Back to Tamilakam trail</Text>
              </BouncyButton>
            </View>
          </View>
        </View>
      </View>
    );
  }

  if (!ex) return null;

  const activeReg = resolvePhraseRegister(ex.ph, dialect);

  const canCheck =
    ex.type === "letter" ||
    ex.type === "learn" ||
    (ex.type === "letter-quiz" && !!selectedLetter) ||
    ((ex.type === "meaning" || ex.type === "listen") && !!selected) ||
    (ex.type === "build" && builtIndices.length === (ex.tiles?.length ?? 0)) ||
    (ex.type === "speak" && !!speechEval);

  const kickerMap: Record<Exercise["type"], string> = {
    letter: ex.ph.letter?.kind ?? "Meet the alphabet",
    "letter-quiz": "Spot the Tamil alphabet",
    learn: ex.ph.letter ? `Word with “${ex.ph.letter.char}”` : "New phrase",
    meaning: "What does this mean?",
    listen: "Ears up! What did you hear?",
    build: ex.buildMode === "word" ? "Form the word from letters" : "Build the Tamil sentence",
    speak: "Mic check! Your turn to speak",
  };

  let mood: KiliMood = "happy";
  let kiliLine = "Listen first, then say it aloud once with me.";
  if (checked) {
    mood = isPass ? "cheering" : "giggle";
    kiliLine = isPass
      ? pickQuip(KILI_WIN_LINES, step + sessionXp)
      : pickQuip(KILI_RETRY_LINES, step);
  } else if (ex.type === "letter") {
    kiliLine = `Say hello to “${ex.ph.letter?.char}”! Tap Listen to hear its pure sound.`;
  } else if (ex.type === "letter-quiz") {
    mood = "listening";
    kiliLine = `Which Tamil letter makes the sound “${ex.ph.letter?.sound}”?`;
  } else if (ex.type === "learn" && ex.ph.letter) {
    kiliLine = `Look! “${ex.ph.letter.char}” starts the real word “${ex.ph.ta}” (${ex.ph.en})!`;
  } else if (ex.type === "speak") {
    mood = isRecording ? "listening" : "happy";
    kiliLine = isRecording
      ? "Shhh — my feathers are tuned in! Tap stop when done."
      : "Speak in Tamil or Tanglish — Kili never judges an accent!";
  } else if (ex.type === "build") {
    kiliLine =
      ex.buildMode === "word"
        ? `Snap the letters in order to form “${ex.ph.roman}” (${ex.ph.en})!`
        : "Tap the word tiles in Tamil order (verb usually comes last!).";
  } else if (ex.type === "listen") {
    mood = "listening";
    kiliLine = "Tap Play Tamil (or Slow turtle) and catch the meaning.";
  }

  const cardTranslateX = cardSlide.interpolate({ inputRange: [0, 1], outputRange: [0, 24] });
  const cardOpacity = cardSlide.interpolate({ inputRange: [0, 1], outputRange: [1, 0.7] });

  return (
    <View style={s.outer}>
      <View style={s.page}>
        <ConfettiBurst triggerKey={confettiKey} />

      <View style={s.top}>
        <Pressable style={s.pill} onPress={onExit}>
          <Text style={s.pillText}>✕</Text>
        </Pressable>
        <Text style={s.unitTitleSmall} numberOfLines={1}>
          {title}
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

      <View style={s.progressTrack}>
        <View
          style={[s.progressBar, { width: `${Math.max(8, (step / exercises.length) * 100)}%` }]}
        />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 155 }}>
        <Animated.View
          style={[s.card, { opacity: cardOpacity, transform: [{ translateX: cardTranslateX }] }]}
        >
          <KiliBanner size={58} mood={mood} line={kiliLine} />
          <Text style={s.kicker}>{kickerMap[ex.type]}</Text>

          {ex.type === "letter" && ex.ph.letter && (
            <View style={s.letterStage}>
              <Text style={s.bigLetter}>{ex.ph.letter.char}</Text>
              <Text style={s.letterSound}>Sound: {ex.ph.letter.sound}</Text>
            </View>
          )}

          {ex.type === "letter-quiz" && ex.ph.letter && (
            <Text style={s.meaning}>Tap the letter for “{ex.ph.letter.sound}”</Text>
          )}

          {ex.type !== "listen" && ex.type !== "build" && ex.type !== "letter" && ex.type !== "letter-quiz" && (
            <>
              <Text style={s.phrase}>{activeReg.ta}</Text>
              {showRoman && <Text style={s.roman}>{activeReg.roman}</Text>}
            </>
          )}

          {(ex.type === "learn" || ex.type === "speak" || ex.type === "build") && (
            <Text style={s.meaning}>{ex.ph.en}</Text>
          )}

          <View style={s.audioRow}>
            <View style={{ flex: 1 }}>
              <BouncyButton
                onPress={() =>
                  speakTamil(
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
                  {ex.type === "letter" || ex.type === "letter-quiz"
                    ? "Hear letter"
                    : ex.type === "listen"
                      ? "Play Tamil"
                      : "Listen"}
                </Text>
              </BouncyButton>
            </View>
            <BouncyButton
              onPress={() =>
                speakTamil(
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
              <Text style={s.slowText}>🐢 Slow</Text>
            </BouncyButton>
          </View>

          {ex.type === "letter-quiz" && ex.letterChoices && (
            <View style={s.letterGrid}>
              {ex.letterChoices.map((ch) => {
                const isSel = selectedLetter === ch;
                const isRight = ch === ex.ph.letter?.char;
                return (
                  <Pressable
                    key={ch}
                    disabled={checked}
                    onPress={() => setSelectedLetter(ch)}
                    style={[
                      s.letterOption,
                      isSel && s.choiceSelected,
                      checked && isRight && s.choiceCorrect,
                      checked && isSel && !isRight && s.choiceWrong,
                    ]}
                  >
                    <Text style={s.letterOptionText}>{ch}</Text>
                  </Pressable>
                );
              })}
            </View>
          )}

          {ex.type === "learn" && (activeReg.altTa || ex.ph.note) && (
            <View style={s.noteBox}>
              {activeReg.altTa && activeReg.altTa !== activeReg.ta && (
                <Text style={s.bridgeText}>
                  🌉 {activeReg.altLabel}: {activeReg.altTa}
                  {showRoman && activeReg.altRoman ? ` (${activeReg.altRoman})` : ""}
                </Text>
              )}
              {ex.ph.note && <Text style={s.noteText}>💡 {ex.ph.note}</Text>}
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
                    onPress={() => setSelected(o)}
                    style={[
                      s.choice,
                      isSel && s.choiceSelected,
                      checked && isRight && s.choiceCorrect,
                      checked && isSel && !isRight && s.choiceWrong,
                    ]}
                  >
                    <Text style={s.choiceText}>{o.en}</Text>
                  </Pressable>
                );
              })}
            </View>
          )}

          {ex.type === "build" && ex.tiles && (
            <View style={{ marginTop: 14 }}>
              <View style={s.tileSlotBox}>
                {builtIndices.length === 0 ? (
                  <Text style={s.placeholderText}>Tap word tiles below to assemble the phrase</Text>
                ) : (
                  <View style={s.tileWrap}>
                    {builtIndices.map((tileIdx, pos) => (
                      <Pressable
                        key={`${tileIdx}-${pos}`}
                        disabled={checked}
                        style={s.tilePlaced}
                        onPress={() => setBuiltIndices((prev) => prev.filter((_, i) => i !== pos))}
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
                      onPress={() => setBuiltIndices((prev) => [...prev, idx])}
                    >
                      <Text style={[s.tileText, used && s.tileUsedText]}>{tok}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          )}

          {ex.type === "speak" && (
            <View style={{ alignItems: "center", marginTop: 10 }}>
              <View style={s.micWrap}>
                <PulseRing
                  active={isRecording}
                  color={isRecording ? PALETTE.coral : PALETTE.gold}
                  size={94}
                />
                <Pressable
                  style={[s.micBtn, isRecording && s.micRecording]}
                  onPress={() => toggleRecord(ex.ph)}
                >
                  <Text style={{ fontSize: 38 }}>{isRecording ? "⏹️" : "🎙️"}</Text>
                </Pressable>
              </View>
              <Text style={s.statusText}>
                {statusMsg || "Tap the mic and repeat the phrase. Sarvam transcribes Tamil & Tanglish."}
              </Text>
              {speechEval && (
                <View style={s.evalBox}>
                  {speechEval.matchedWords.length > 0 && (
                    <Text style={s.goodSmall}>✓ Caught: {speechEval.matchedWords.join(", ")}</Text>
                  )}
                  {speechEval.missedWords.length > 0 && (
                    <Text style={s.mutedSmall}>
                      Focus next on: {speechEval.missedWords.join(", ")}
                    </Text>
                  )}
                </View>
              )}
              {backendOffline && !checked && (
                <Pressable style={s.skipBtn} onPress={() => handleCheck(true)}>
                  <Text style={s.skipText}>Voice offline — continue lesson →</Text>
                </Pressable>
              )}
            </View>
          )}
        </Animated.View>
      </ScrollView>

      <View style={s.footer}>
        {!!feedback && <Text style={[s.feedback, isPass ? s.good : s.bad]}>{feedback}</Text>}
        <BouncyButton
          disabled={!checked && !canCheck}
          onPress={() => handleCheck(false)}
          color={checked && isPass ? PALETTE.leafGreen : PALETTE.maroon}
          lipColor={checked && isPass ? PALETTE.leafDark : PALETTE.maroonDark}
        >
          <Text style={s.primaryText}>
            {checked ? "Continue →" : ex.type === "learn" || ex.type === "letter" ? "Got it! ✨" : "Check"}
          </Text>
        </BouncyButton>
      </View>
    </View>
    </View>
  );
}

const s = StyleSheet.create({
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
  progressTrack: {
    height: 14,
    backgroundColor: "#E9DFC8",
    borderRadius: 999,
    overflow: "hidden",
    marginVertical: 14,
  },
  progressBar: { height: "100%", backgroundColor: PALETTE.leafGreen, borderRadius: 999 },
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
    borderColor: PALETTE.gold,
    borderRadius: 22,
    paddingVertical: 18,
    alignItems: "center",
  },
  bigLetter: { fontSize: 72, fontWeight: "900", color: PALETTE.maroon },
  letterSound: { fontSize: 16, fontWeight: "800", color: PALETTE.ink, marginTop: 6 },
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
  trophyBadgeText: { color: PALETTE.maroon, fontWeight: "900", fontSize: 15 },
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
