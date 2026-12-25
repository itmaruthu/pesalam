import React, { useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Audio } from "expo-av";
import { resolvePhraseRegister, UNITS, type Phrase } from "../lib/lessons";
import type { DialectMode } from "../lib/progress";
import { speakTamil, transcribeDetailed } from "../lib/api";
import { evaluateSpeech, type SpeechEvaluation } from "../lib/speechEval";
import { PALETTE } from "../lib/theme";
import { KiliBanner } from "./KiliBanner";
import { BouncyButton, ConfettiBurst, PulseRing } from "./MotionPrimitives";

type Scenario = {
  id: string;
  title: string;
  partner: string;
  promptTa: string;
  promptRoman: string;
  promptEn: string;
  suggestedReply: Phrase;
};

const byUnit = (id: string) => UNITS.find((u) => u.id === id) ?? UNITS[0];

const SCENARIOS: Scenario[] = [
  {
    id: "paatti-check",
    title: "Sunday call with Paatti",
    partner: "👵 Paatti",
    promptTa: "எப்படி இருக்கே கண்ணா? சாப்பிட்டியா?",
    promptRoman: "Eppadi irukke kanna? Saapttiya?",
    promptEn: "How are you, dear? Have you eaten?",
    suggestedReply: byUnit("call-paatti").phrases[2],
  },
  {
    id: "amma-food",
    title: "Dinner at home",
    partner: "🍛 Amma",
    promptTa: "சாப்பாடு பிடிச்சிருக்கா?",
    promptRoman: "Saapadu pidichirukka?",
    promptEn: "Do you like the food?",
    suggestedReply: byUnit("dining-table").phrases[0],
  },
  {
    id: "ask-slow",
    title: "Keep the conversation going",
    partner: "🗣️ Relative",
    promptTa: "ரொம்ப வேகமா பேசுறேனா?",
    promptRoman: "Romba vegama pesurena?",
    promptEn: "Am I speaking too fast?",
    suggestedReply: byUnit("palai-confidence").phrases[1],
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
  const [confettiKey, setConfettiKey] = useState(0);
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
      setStatusMsg(`Heard: “${ev.heard}” · ${ev.score}%`);
      if (ev.passed) {
        setConfettiKey((k) => k + 1);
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
    <ScrollView contentContainerStyle={{ paddingBottom: 115 }}>
      <ConfettiBurst triggerKey={confettiKey} />

      <Text style={s.title}>Speak Studio 🎙️</Text>
      <Text style={s.sub}>Mini roleplay with family — Tamil, Tanglish, and accents all welcome.</Text>

      <KiliBanner
        mood={isRecording ? "listening" : evaluation?.passed ? "cheering" : "happy"}
        line={
          evaluation?.passed
            ? "Paatti-approved reply! Try the next character tab!"
            : "Tap Hear to listen to them, then tap the gold mic to answer back!"
        }
      />

      {duePhrases.length > 0 && (
        <View style={s.srsBanner}>
          <View style={{ flex: 1 }}>
            <Text style={s.srsTitle}>
              🔁 {duePhrases.length} phrase{duePhrases.length > 1 ? "s" : ""} due for memory boost
            </Text>
            <Text style={s.srsBody}>2-minute spaced review keeps words on the tip of your tongue.</Text>
          </View>
          <BouncyButton
            onPress={onStartReview}
            color={PALETTE.indigo}
            lipColor={PALETTE.indigoDark}
            style={{ paddingHorizontal: 14, paddingVertical: 10 }}
          >
            <Text style={s.srsBtnText}>Review</Text>
          </BouncyButton>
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

      <View style={s.chatStage}>
        <Text style={s.kicker}>{sc.title}</Text>

        {/* Incoming bubble from family member */}
        <View style={s.incomingBubble}>
          <Text style={s.bubbleSpeaker}>{sc.partner} says:</Text>
          <Text style={s.partnerAsk}>{sc.promptTa}</Text>
          {showRoman && <Text style={s.roman}>{sc.promptRoman}</Text>}
          <Text style={s.meaning}>{sc.promptEn}</Text>
          <View style={s.audioRow}>
            <View style={{ flex: 1 }}>
              <BouncyButton
                onPress={() => speakTamil(sc.promptTa)}
                color={PALETTE.indigo}
                lipColor={PALETTE.indigoDark}
                style={{ paddingVertical: 10 }}
              >
                <Text style={s.listenText}>🔊 Hear {sc.partner.split(" ")[1]}</Text>
              </BouncyButton>
            </View>
            <BouncyButton
              onPress={() => speakTamil(sc.promptTa, { slow: true })}
              color={PALETTE.ivoryMission}
              lipColor={PALETTE.goldDark}
              style={{ paddingVertical: 10, paddingHorizontal: 12 }}
            >
              <Text style={s.slowText}>🐢 Slow</Text>
            </BouncyButton>
          </View>
        </View>

        {/* Outgoing reply card */}
        <View style={s.outgoingBubble}>
          <Text style={s.replyKicker}>Your reply:</Text>
          <Text style={s.replyTa}>{replyReg.ta}</Text>
          {showRoman && <Text style={s.roman}>{replyReg.roman}</Text>}
          <Text style={s.meaning}>{sc.suggestedReply.en}</Text>
          <Pressable
            style={s.modelBtn}
            onPress={() => speakTamil(replyReg.ta, { slow: true })}
          >
            <Text style={s.modelBtnText}>🔊 Hear Kili model it slowly</Text>
          </Pressable>
        </View>

        <View style={s.micWrap}>
          <PulseRing active={isRecording} color={PALETTE.coral} size={90} />
          <Pressable style={[s.mic, isRecording && s.micRecording]} onPress={toggleMic}>
            <Text style={{ fontSize: 38 }}>{isRecording ? "⏹️" : "🎙️"}</Text>
          </Pressable>
        </View>
        <Text style={s.status}>{statusMsg || "Tap the mic and reply out loud."}</Text>

        {evaluation && (
          <View style={[s.resultBox, evaluation.passed ? s.resultGood : s.resultRetry]}>
            <Text style={s.resultText}>
              {evaluation.passed ? "🎉 " : "🦜 "}
              {evaluation.feedback}
            </Text>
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
    borderBottomWidth: 5,
    borderColor: PALETTE.indigo,
    borderRadius: 20,
    padding: 14,
    marginVertical: 10,
  },
  srsTitle: { fontWeight: "900", color: PALETTE.indigo },
  srsBody: { color: PALETTE.ink, fontSize: 13, marginTop: 2 },
  srsBtnText: { color: PALETTE.white, fontWeight: "900" },
  tabsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginVertical: 10 },
  chip: {
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: PALETTE.goldBorder,
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  chipActive: { backgroundColor: PALETTE.maroon, borderColor: PALETTE.maroonDark },
  chipText: { fontWeight: "800", color: PALETTE.ink },
  chipTextActive: { color: PALETTE.white },
  chatStage: {
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderBottomWidth: 6,
    borderColor: PALETTE.goldBorder,
    borderRadius: 26,
    padding: 18,
  },
  kicker: { textTransform: "uppercase", fontSize: 12, fontWeight: "900", color: PALETTE.maroon },
  incomingBubble: {
    marginTop: 10,
    backgroundColor: PALETTE.ivorySoft,
    borderWidth: 2,
    borderColor: PALETTE.goldBorder,
    borderRadius: 20,
    borderTopLeftRadius: 6,
    padding: 14,
    marginRight: 16,
  },
  bubbleSpeaker: { fontSize: 12, fontWeight: "900", color: PALETTE.indigo },
  partnerAsk: { fontSize: 22, fontWeight: "900", color: PALETTE.ink, marginTop: 4 },
  roman: { color: PALETTE.inkMuted, fontWeight: "700", marginTop: 3 },
  meaning: { color: PALETTE.ink, marginTop: 4 },
  audioRow: { flexDirection: "row", gap: 10, marginTop: 12 },
  listenText: { color: PALETTE.white, fontWeight: "900" },
  slowText: { color: PALETTE.ink, fontWeight: "900" },
  outgoingBubble: {
    marginTop: 14,
    marginLeft: 18,
    backgroundColor: PALETTE.indigoBg,
    borderWidth: 2,
    borderColor: PALETTE.indigo,
    borderRadius: 20,
    borderBottomRightRadius: 6,
    padding: 14,
  },
  replyKicker: { fontSize: 12, fontWeight: "900", color: PALETTE.indigo, textTransform: "uppercase" },
  replyTa: { fontSize: 21, fontWeight: "900", color: PALETTE.ink, marginTop: 4 },
  modelBtn: { marginTop: 10, alignSelf: "flex-start" },
  modelBtnText: { color: PALETTE.indigo, fontWeight: "900" },
  micWrap: { alignItems: "center", justifyContent: "center", marginVertical: 18 },
  mic: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: PALETTE.gold,
    borderWidth: 3,
    borderBottomWidth: 6,
    borderColor: PALETTE.goldDark,
    alignItems: "center",
    justifyContent: "center",
  },
  micRecording: { backgroundColor: PALETTE.coral, borderColor: PALETTE.coralDark },
  status: { textAlign: "center", color: PALETTE.inkMuted, lineHeight: 20 },
  resultBox: { marginTop: 12, borderRadius: 16, padding: 12, borderWidth: 2 },
  resultGood: { backgroundColor: PALETTE.leafBg, borderColor: PALETTE.leafGreen },
  resultRetry: { backgroundColor: PALETTE.ivorySoft, borderColor: PALETTE.gold },
  resultText: { fontWeight: "800", color: PALETTE.ink },
});
