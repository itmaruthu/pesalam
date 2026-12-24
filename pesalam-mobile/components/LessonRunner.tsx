import React, { useRef, useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Audio } from "expo-av";
import { resolvePhraseRegister, type Phrase } from "../lib/lessons";
import type { Exercise } from "../lib/exercises";
import type { DialectMode } from "../lib/progress";
import { speakTamil, transcribeDetailed } from "../lib/api";
import { evaluateSpeech, type SpeechEvaluation } from "../lib/speechEval";
import { PALETTE } from "../lib/theme";
import { KiliBanner } from "./KiliBanner";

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
  const [builtIndices, setBuiltIndices] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [isPass, setIsPass] = useState(true);
  const [feedback, setFeedback] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [speechEval, setSpeechEval] = useState<SpeechEvaluation | null>(null);
  const [backendOffline, setBackendOffline] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [sessionXp, setSessionXp] = useState(0);
  const [finished, setFinished] = useState(false);
  const recording = useRef<Audio.Recording | null>(null);

  const ex = exercises[step];

  function resetTurn() {
    setSelected(null);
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
      setStatusMsg("Recording… tap the mic again when finished.");
    } catch {
      setStatusMsg("Microphone unavailable on this device.");
      setBackendOffline(true);
    }
  }

  function handleCheck(skipSpeaking = false) {
    if (!ex) return;
    if (checked) {
      if (step + 1 >= exercises.length) {
        onFinish(sessionXp);
        setFinished(true);
      } else {
        setStep((s) => s + 1);
        resetTurn();
      }
      return;
    }

    if (ex.type === "learn") {
      setSessionXp((x) => x + 5);
      onRecordResult(ex.ph, "pass");
      setIsPass(true);
      setFeedback("Warm-up logged! +5 XP");
      setChecked(true);
      return;
    }

    if (ex.type === "meaning" || ex.type === "listen") {
      const ok = selected?.ta === ex.ph.ta;
      onRecordResult(ex.ph, ok ? "pass" : "miss");
      if (ok) setSessionXp((x) => x + 10);
      setIsPass(ok);
      setFeedback(ok ? "Correct! +10 XP" : `Not yet — it means “${ex.ph.en}”.`);
      setChecked(true);
      return;
    }

    if (ex.type === "build") {
      const built = builtIndices.map((idx) => ex.tiles?.[idx] ?? "").join(" ");
      const target = (ex.targetTokens ?? []).join(" ");
      const ok = built === target;
      onRecordResult(ex.ph, ok ? "pass" : "miss");
      if (ok) setSessionXp((x) => x + 12);
      setIsPass(ok);
      setFeedback(ok ? "Perfect word order! +12 XP" : `Order: ${ex.ph.ta}`);
      setChecked(true);
      return;
    }

    if (ex.type === "speak") {
      if (skipSpeaking) {
        setIsPass(true);
        setFeedback("Skipped for now — try speaking when you have a mic & connection.");
        setChecked(true);
        return;
      }
      if (!speechEval) return;
      const result = speechEval.tier === "exact" ? "pass" : speechEval.tier === "close" ? "close" : "miss";
      onRecordResult(ex.ph, result);
      if (speechEval.passed) {
        const xp = speechEval.tier === "exact" ? 15 : 10;
        setSessionXp((x) => x + xp);
        setIsPass(true);
        setFeedback(`${speechEval.feedback} +${xp} XP`);
        setChecked(true);
      } else {
        setIsPass(false);
        setFeedback(speechEval.feedback);
        // Let learner retry directly without locking into "Continue" on a failed attempt.
      }
    }
  }

  if (finished) {
    return (
      <View style={s.page}>
        <View style={s.celebrate}>
          <Image source={require("../assets/kili.webp")} style={s.celebrateImg} />
          <Text style={s.h2}>Lesson complete!</Text>
          <Text style={s.body}>
            +{sessionXp + 20} XP earned · Tamil confidence is built one sentence at a time.
          </Text>
          <View style={s.mission}>
            <Text style={s.missionTitle}>Your Paatti lines are ready</Text>
            {summaryPhrases.slice(0, 3).map((p) => (
              <Text key={p.ta} style={s.summaryLine}>
                {p.ta} {showRoman ? `(${p.roman})` : ""}
              </Text>
            ))}
          </View>
          <Pressable style={s.primary} onPress={onExit}>
            <Text style={s.primaryText}>Back to path</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  if (!ex) return null;

  const activeReg = resolvePhraseRegister(ex.ph, dialect);

  const canCheck =
    ex.type === "learn" ||
    ((ex.type === "meaning" || ex.type === "listen") && !!selected) ||
    (ex.type === "build" && builtIndices.length === (ex.tiles?.length ?? 0)) ||
    (ex.type === "speak" && !!speechEval);

  const kickerMap: Record<Exercise["type"], string> = {
    learn: "New phrase",
    meaning: "What does this mean?",
    listen: "What did you hear?",
    build: "Build the Tamil sentence",
    speak: "Your turn to speak",
  };

  const kiliLineMap: Record<Exercise["type"], string> = {
    learn: "Listen first, then say it aloud once with me.",
    meaning: "Pick the natural English meaning.",
    listen: "Tap Play Tamil (or Slow) and match what you hear.",
    build: "Tap the word tiles in Tamil order.",
    speak: isRecording
      ? "I am listening! Tap the mic again when you finish."
      : "Speak in Tamil or Tanglish — mistakes are welcome here!",
  };

  return (
    <View style={s.page}>
      <View style={s.top}>
        <Pressable style={s.pill} onPress={onExit}>
          <Text style={s.pillText}>✕</Text>
        </Pressable>
        <Text style={s.unitTitleSmall} numberOfLines={1}>
          {title}
        </Text>
        <View style={s.pill}>
          <Text style={s.pillText}>🪔 {confidence}%</Text>
        </View>
      </View>

      <View style={s.progressTrack}>
        <View style={[s.progressBar, { width: `${(step / exercises.length) * 100}%` }]} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 150 }}>
        <View style={s.card}>
          <KiliBanner size={60} line={kiliLineMap[ex.type]} />
          <Text style={s.kicker}>{kickerMap[ex.type]}</Text>

          {ex.type !== "listen" && ex.type !== "build" && (
            <>
              <Text style={s.phrase}>{activeReg.ta}</Text>
              {showRoman && <Text style={s.roman}>{activeReg.roman}</Text>}
            </>
          )}

          {(ex.type === "learn" || ex.type === "speak" || ex.type === "build") && (
            <Text style={s.meaning}>{ex.ph.en}</Text>
          )}

          <View style={s.audioRow}>
            <Pressable style={[s.listenBtn, { flex: 1 }]} onPress={() => speakTamil(activeReg.ta)}>
              <Text style={s.listenText}>🔊 {ex.type === "listen" ? "Play Tamil" : "Listen"}</Text>
            </Pressable>
            <Pressable
              style={s.slowBtn}
              onPress={() => speakTamil(activeReg.ta, { slow: true })}
            >
              <Text style={s.slowText}>🐢 Slow</Text>
            </Pressable>
          </View>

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
            <View style={{ marginTop: 8 }}>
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
              <Pressable
                style={[s.micBtn, isRecording && s.micRecording]}
                onPress={() => toggleRecord(ex.ph)}
              >
                <Text style={{ fontSize: 38 }}>{isRecording ? "⏹️" : "🎙️"}</Text>
              </Pressable>
              <Text style={s.statusText}>
                {statusMsg || "Tap the mic and repeat the phrase. Sarvam transcribes Tamil & Tanglish."}
              </Text>
              {speechEval && (
                <View style={s.evalBox}>
                  {speechEval.matchedWords.length > 0 && (
                    <Text style={s.goodSmall}>
                      ✓ Caught: {speechEval.matchedWords.join(", ")}
                    </Text>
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
                  <Text style={s.skipText}>Voice offline — continue lesson</Text>
                </Pressable>
              )}
            </View>
          )}
        </View>
      </ScrollView>

      <View style={s.footer}>
        {!!feedback && (
          <Text style={[s.feedback, isPass ? s.good : s.bad]}>{feedback}</Text>
        )}
        <Pressable
          style={[s.primary, !checked && !canCheck && s.primaryDisabled]}
          disabled={!checked && !canCheck}
          onPress={() => handleCheck(false)}
        >
          <Text style={s.primaryText}>
            {checked ? "Continue" : ex.type === "learn" ? "Got it" : "Check"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: PALETTE.ivory, paddingHorizontal: 18, paddingTop: 50 },
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 },
  unitTitleSmall: { flex: 1, textAlign: "center", fontWeight: "800", color: PALETTE.ink },
  pill: {
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderColor: PALETTE.goldBorder,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  pillText: { fontWeight: "800", color: PALETTE.ink },
  progressTrack: {
    height: 14,
    backgroundColor: "#E9E4D2",
    borderRadius: 999,
    overflow: "hidden",
    marginVertical: 14,
  },
  progressBar: { height: "100%", backgroundColor: PALETTE.maroon },
  card: {
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderColor: PALETTE.goldBorder,
    borderRadius: 24,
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
  roman: { fontSize: 18, color: PALETTE.inkMuted, fontWeight: "700", marginTop: 4 },
  meaning: { fontSize: 17, color: PALETTE.ink, marginTop: 8, fontWeight: "600" },
  audioRow: { flexDirection: "row", gap: 10, marginTop: 16 },
  listenBtn: {
    backgroundColor: PALETTE.indigo,
    borderRadius: 16,
    padding: 13,
    alignItems: "center",
  },
  listenText: { color: PALETTE.white, fontWeight: "900" },
  slowBtn: {
    backgroundColor: PALETTE.ivorySoft,
    borderWidth: 2,
    borderColor: PALETTE.gold,
    borderRadius: 16,
    paddingHorizontal: 14,
    justifyContent: "center",
  },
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
    borderColor: PALETTE.goldBorder,
    borderRadius: 16,
    padding: 15,
  },
  choiceSelected: { borderColor: PALETTE.indigo, backgroundColor: PALETTE.indigoBg },
  choiceCorrect: { borderColor: PALETTE.leafGreen, backgroundColor: PALETTE.leafBg },
  choiceWrong: { borderColor: PALETTE.error, backgroundColor: PALETTE.errorBg },
  choiceText: { fontWeight: "800", color: PALETTE.ink },
  tileSlotBox: {
    minHeight: 62,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: PALETTE.bronze,
    borderRadius: 16,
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
    borderColor: PALETTE.goldBorder,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  tileText: { fontWeight: "800", color: PALETTE.ink, fontSize: 16 },
  tileUsed: { backgroundColor: "#EFECE4", borderColor: "#E0DACB" },
  tileUsedText: { color: "transparent" },
  tilePlaced: {
    backgroundColor: PALETTE.indigoBg,
    borderWidth: 2,
    borderColor: PALETTE.indigo,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  tilePlacedText: { fontWeight: "800", color: PALETTE.indigo, fontSize: 16 },
  micBtn: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: PALETTE.gold,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 16,
  },
  micRecording: { backgroundColor: PALETTE.maroon },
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
  primary: { backgroundColor: PALETTE.maroon, borderRadius: 16, padding: 16, alignItems: "center" },
  primaryDisabled: { backgroundColor: PALETTE.disabled },
  primaryText: { color: PALETTE.white, fontSize: 17, fontWeight: "900" },
  feedback: { fontWeight: "900", marginBottom: 10 },
  good: { color: PALETTE.leafGreen },
  bad: { color: PALETTE.error },
  celebrate: { flex: 1, alignItems: "center", justifyContent: "center", padding: 10 },
  celebrateImg: { width: 136, height: 136, borderRadius: 68 },
  h2: { fontSize: 30, fontWeight: "900", color: PALETTE.ink, marginVertical: 10 },
  body: { color: PALETTE.inkMuted, textAlign: "center", lineHeight: 21 },
  mission: {
    width: "100%",
    marginVertical: 16,
    backgroundColor: PALETTE.ivoryMission,
    borderWidth: 2,
    borderColor: PALETTE.gold,
    borderRadius: 20,
    padding: 16,
  },
  missionTitle: { color: PALETTE.maroon, fontWeight: "900", marginBottom: 6 },
  summaryLine: { color: PALETTE.ink, fontWeight: "700", marginTop: 4 },
});
