import React, { useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Audio } from "expo-av";
import { resolvePhraseRegister, UNITS, type Phrase } from "../lib/lessons";
import type { DialectMode } from "../lib/progress";
import { speakTamil, transcribeDetailed } from "../lib/api";
import { evaluateSpeech, type SpeechEvaluation } from "../lib/speechEval";
import { PALETTE } from "../lib/theme";
import { KiliBanner } from "./KiliBanner";

type Scenario = {
  id: string;
  title: string;
  partner: string;
  promptTa: string;
  promptRoman: string;
  promptEn: string;
  suggestedReply: Phrase;
};

const SCENARIOS: Scenario[] = [
  {
    id: "paatti-check",
    title: "Sunday call with Paatti",
    partner: "👵 Paatti",
    promptTa: "எப்படி இருக்கே கண்ணா? சாப்பிட்டியா?",
    promptRoman: "Eppadi irukke kanna? Saapttiya?",
    promptEn: "How are you, dear? Have you eaten?",
    suggestedReply: UNITS[0].phrases[2],
  },
  {
    id: "amma-food",
    title: "Dinner at home",
    partner: "🍛 Amma",
    promptTa: "சாப்பாடு பிடிச்சிருக்கா?",
    promptRoman: "Saapadu pidichirukka?",
    promptEn: "Do you like the food?",
    suggestedReply: UNITS[1].phrases[0],
  },
  {
    id: "ask-slow",
    title: "Keep the conversation going",
    partner: "🗣️ Relative",
    promptTa: "ரொம்ப வேகமா பேசுறேனா?",
    promptRoman: "Romba vegama pesurena?",
    promptEn: "Am I speaking too fast?",
    suggestedReply: UNITS[5].phrases[1],
  },
];

type Props = {
  duePhrases: Phrase[];
  showRoman: boolean;
  dialect: DialectMode;
  onStartReview: () => void;
  onPracticeWin: (phrase: Phrase, result: "pass" | "close") => void;
};

export function SpeakTab({ duePhrases, showRoman, dialect, onStartReview, onPracticeWin }: Props) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [evaluation, setEvaluation] = useState<SpeechEvaluation | null>(null);
  const recording = useRef<Audio.Recording | null>(null);

  const sc = SCENARIOS[scenarioIdx];
  const replyReg = resolvePhraseRegister(sc.suggestedReply, dialect);

  async function toggleMic() {
    if (recording.current) {
      const rec = recording.current;
      recording.current = null;
      setIsRecording(false);
      await rec.stopAndUnloadAsync();
      const uri = rec.getURI();
      if (!uri) {
        setStatusMsg("No audio captured — try again.");
        return;
      }
      setStatusMsg("Listening with Sarvam…");
      const res = await transcribeDetailed(uri);
      if (!res.ok) {
        setStatusMsg(res.message);
        setEvaluation(null);
        return;
      }
      const ev = evaluateSpeech(res.transcript, {
        ta: replyReg.ta,
        roman: replyReg.roman,
        variants: [...(sc.suggestedReply.variants ?? []), sc.suggestedReply.ta, sc.suggestedReply.roman],
      });
      setEvaluation(ev);
      setStatusMsg(`Heard: “${ev.heard}” · Score ${ev.score}%`);
      if (ev.passed) {
        onPracticeWin(sc.suggestedReply, ev.tier === "exact" ? "pass" : "close");
      }
      return;
    }

    try {
      const perm = await Audio.requestPermissionsAsync();
      if (!perm.granted) {
        setStatusMsg("Microphone permission is needed to practice speaking.");
        return;
      }
      await Audio.setAudioModeAsync({ allowsRecordingIOS: true, playsInSilentModeIOS: true });
      const { recording: rec } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      recording.current = rec;
      setIsRecording(true);
      setEvaluation(null);
      setStatusMsg("Recording your reply… tap again to stop.");
    } catch {
      setStatusMsg("Microphone unavailable here.");
    }
  }

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 110 }}>
      <Text style={s.title}>Speak Studio</Text>
      <Text style={s.sub}>Safe voice practice with Kili — speak Tamil or mix English naturally.</Text>

      <KiliBanner line="Hear the family question first, then answer aloud in your own voice!" />

      {duePhrases.length > 0 && (
        <View style={s.srsBanner}>
          <View style={{ flex: 1 }}>
            <Text style={s.srsTitle}>🔁 {duePhrases.length} phrase{duePhrases.length > 1 ? "s" : ""} ready for review</Text>
            <Text style={s.srsBody}>Quick spaced-repetition refresher keeps words fresh for calls.</Text>
          </View>
          <Pressable style={s.srsBtn} onPress={onStartReview}>
            <Text style={s.srsBtnText}>Review</Text>
          </Pressable>
        </View>
      )}

      <View style={s.tabsRow}>
        {SCENARIOS.map((item, idx) => (
          <Pressable
            key={item.id}
            style={[s.chip, idx === scenarioIdx && s.chipActive]}
            onPress={() => {
              setScenarioIdx(idx);
              setEvaluation(null);
              setStatusMsg("");
            }}
          >
            <Text style={[s.chipText, idx === scenarioIdx && s.chipTextActive]}>{item.partner}</Text>
          </Pressable>
        ))}
      </View>

      <View style={s.card}>
        <Text style={s.kicker}>{sc.title}</Text>
        <Text style={s.partnerAsk}>{sc.promptTa}</Text>
        {showRoman && <Text style={s.roman}>{sc.promptRoman}</Text>}
        <Text style={s.meaning}>{sc.promptEn}</Text>
        <View style={s.audioRow}>
          <Pressable style={[s.listenBtn, { flex: 1 }]} onPress={() => speakTamil(sc.promptTa)}>
            <Text style={s.listenText}>🔊 Hear {sc.partner.split(" ")[1]}</Text>
          </Pressable>
          <Pressable style={s.slowBtn} onPress={() => speakTamil(sc.promptTa, { slow: true })}>
            <Text style={s.slowText}>🐢 Slow</Text>
          </Pressable>
        </View>

        <View style={s.replyBox}>
          <Text style={s.replyKicker}>Try replying:</Text>
          <Text style={s.replyTa}>{replyReg.ta}</Text>
          {showRoman && <Text style={s.roman}>{replyReg.roman}</Text>}
          <Text style={s.meaning}>{sc.suggestedReply.en}</Text>
          <Pressable
            style={s.modelBtn}
            onPress={() => speakTamil(replyReg.ta, { slow: true })}
          >
            <Text style={s.modelBtnText}>🔊 Hear reply model</Text>
          </Pressable>
        </View>

        <Pressable style={[s.mic, isRecording && s.micRecording]} onPress={toggleMic}>
          <Text style={{ fontSize: 38 }}>{isRecording ? "⏹️" : "🎙️"}</Text>
        </Pressable>
        <Text style={s.status}>{statusMsg || "Tap the mic and reply out loud."}</Text>

        {evaluation && (
          <View style={[s.resultBox, evaluation.passed ? s.resultGood : s.resultRetry]}>
            <Text style={s.resultText}>{evaluation.feedback}</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  title: { fontSize: 26, fontWeight: "900", color: PALETTE.maroon, marginTop: 6 },
  sub: { color: PALETTE.inkMuted, marginTop: 4, lineHeight: 20 },
  srsBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: PALETTE.indigoBg,
    borderWidth: 2,
    borderColor: PALETTE.indigo,
    borderRadius: 20,
    padding: 14,
    marginVertical: 10,
  },
  srsTitle: { fontWeight: "900", color: PALETTE.indigo },
  srsBody: { color: PALETTE.ink, fontSize: 13, marginTop: 2 },
  srsBtn: { backgroundColor: PALETTE.indigo, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10 },
  srsBtnText: { color: PALETTE.white, fontWeight: "900" },
  tabsRow: { flexDirection: "row", gap: 8, marginVertical: 10 },
  chip: {
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderColor: PALETTE.goldBorder,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipActive: { backgroundColor: PALETTE.maroon, borderColor: PALETTE.maroon },
  chipText: { fontWeight: "800", color: PALETTE.ink },
  chipTextActive: { color: PALETTE.white },
  card: {
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderColor: PALETTE.goldBorder,
    borderRadius: 24,
    padding: 18,
  },
  kicker: { textTransform: "uppercase", fontSize: 12, fontWeight: "900", color: PALETTE.maroon },
  partnerAsk: { fontSize: 24, fontWeight: "900", color: PALETTE.ink, marginTop: 8 },
  roman: { color: PALETTE.inkMuted, fontWeight: "700", marginTop: 3 },
  meaning: { color: PALETTE.ink, marginTop: 4 },
  audioRow: { flexDirection: "row", gap: 10, marginTop: 12 },
  listenBtn: { backgroundColor: PALETTE.indigo, borderRadius: 14, padding: 12, alignItems: "center" },
  listenText: { color: PALETTE.white, fontWeight: "900" },
  slowBtn: {
    backgroundColor: PALETTE.ivorySoft,
    borderWidth: 2,
    borderColor: PALETTE.gold,
    borderRadius: 14,
    paddingHorizontal: 12,
    justifyContent: "center",
  },
  slowText: { color: PALETTE.ink, fontWeight: "900" },
  replyBox: {
    marginTop: 16,
    backgroundColor: PALETTE.ivory,
    borderWidth: 2,
    borderColor: PALETTE.goldBorder,
    borderRadius: 18,
    padding: 14,
  },
  replyKicker: { fontSize: 12, fontWeight: "900", color: PALETTE.bronze, textTransform: "uppercase" },
  replyTa: { fontSize: 22, fontWeight: "900", color: PALETTE.ink, marginTop: 4 },
  modelBtn: { marginTop: 10, alignSelf: "flex-start" },
  modelBtnText: { color: PALETTE.indigo, fontWeight: "900" },
  mic: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: PALETTE.gold,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginVertical: 18,
  },
  micRecording: { backgroundColor: PALETTE.maroon },
  status: { textAlign: "center", color: PALETTE.inkMuted, lineHeight: 20 },
  resultBox: { marginTop: 12, borderRadius: 14, padding: 12 },
  resultGood: { backgroundColor: PALETTE.leafBg },
  resultRetry: { backgroundColor: PALETTE.ivorySoft },
  resultText: { fontWeight: "800", color: PALETTE.ink },
});
