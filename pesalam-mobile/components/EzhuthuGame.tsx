import React, { useEffect, useRef, useState } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import { EZHUTHU } from "../lib/mystery";
import { playSfx } from "../lib/sfx";
import { KILI_RETRY_LINES, KILI_WIN_LINES, pickQuip } from "../lib/kiliQuips";
import { PALETTE } from "../lib/theme";
import { useT } from "./HomeLanguage";
import { KiliBanner } from "./KiliBanner";
import { BouncyButton, ConfettiBurst, FloatingBob, FloatingPopup, WiggleShake } from "./MotionPrimitives";

const PAD_COLORS = [
  { bg: "#9E2135", lip: "#6E1322" },
  { bg: "#2A5487", lip: "#1A385C" },
  { bg: "#D96B27", lip: "#A34912" },
  { bg: "#2B8A54", lip: "#1D613B" },
];

const ROUND_MS = 12_000;

type Props = {
  masteredCount: number;
  onCorrectQuestion: (promptKey: string) => void;
  onFinishRun: () => void;
};

export function EzhuthuGame({ masteredCount, onCorrectQuestion, onFinishRun }: Props) {
  const t = useT();
  const [step, setStep] = useState(0);
  const [pick, setPick] = useState("");
  const [timedOut, setTimedOut] = useState(false);
  const [combo, setCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [confettiKey, setConfettiKey] = useState(0);
  const [shakeKey, setShakeKey] = useState(0);
  const [popup, setPopup] = useState<{ key: number; label: string; color: string }>({
    key: 0,
    label: "",
    color: PALETTE.leafGreen,
  });
  const timerAnim = useRef(new Animated.Value(1)).current;

  const q = EZHUTHU[step];
  const answered = Boolean(pick) || timedOut;

  useEffect(() => {
    if (step >= EZHUTHU.length || answered) return;
    timerAnim.setValue(1);
    const anim = Animated.timing(timerAnim, {
      toValue: 0,
      duration: ROUND_MS,
      useNativeDriver: true,
    });
    anim.start(({ finished }) => {
      if (finished) {
        playSfx("wrong");
        setTimedOut(true);
        setCombo(0);
        setShakeKey((k) => k + 1);
        setPopup({ key: Date.now(), label: "Time up! ⏰", color: PALETTE.error });
      }
    });
    return () => anim.stop();
  }, [step, answered, timerAnim]);

  function choose(opt: string) {
    if (answered || !q) return;
    setPick(opt);
    if (opt === q.answer) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setScore((s) => s + 1);
      playSfx("win", nextCombo);
      setConfettiKey((k) => k + 1);
      setPopup({
        key: Date.now(),
        label: nextCombo >= 2 ? `🔥 ${nextCombo}x Combo!` : "+10 XP! ✨",
        color: PALETTE.leafGreen,
      });
      onCorrectQuestion(q.prompt);
    } else {
      setCombo(0);
      playSfx("wrong");
      setShakeKey((k) => k + 1);
      setPopup({ key: Date.now(), label: "Aiyo! 🤭", color: PALETTE.error });
    }
  }

  function advance() {
    const nextIdx = step + 1;
    setStep(nextIdx);
    setPick("");
    setTimedOut(false);
    if (nextIdx >= EZHUTHU.length) {
      playSfx("fanfare");
      setConfettiKey((k) => k + 1);
      onFinishRun();
    }
  }


  return (
    <WiggleShake triggerKey={shakeKey}>
      <View style={s.card}>
        <ConfettiBurst triggerKey={confettiKey} />
        <FloatingPopup triggerKey={popup.key} label={t(popup.label)} color={popup.color} />

        <View style={s.header}>
          <Text style={s.title}>{t("⚡ Speed Quiz Arcade")}</Text>
          <View style={s.badges}>
            <View style={s.badge}>
              <Text style={s.badgeText}>🏆 {masteredCount}/{EZHUTHU.length}</Text>
            </View>
            {combo >= 2 && (
              <View style={[s.badge, s.comboBadge]}>
                <Text style={s.comboText}>🔥 {combo}x</Text>
              </View>
            )}
          </View>
        </View>

        <KiliBanner
          size={56}
          mood={answered ? (pick === q?.answer ? "cheering" : "giggle") : "happy"}
          line={t(
            answered
              ? pick === q?.answer
                ? pickQuip(KILI_WIN_LINES, step + score)
                : pickQuip(KILI_RETRY_LINES, step)
              : "Beat the 12-second clock! Pick the right colour pad!"
          )}
        />

        {step < EZHUTHU.length && q ? (
          <View>
            <View style={s.timerTrack}>
              <Animated.View style={[s.timerBar, { transform: [{ scaleX: timerAnim }] }]} />
            </View>
            <Text style={s.kicker}>
              {t(q.kind)} · {t(`Round ${step + 1}/${EZHUTHU.length}`)}
            </Text>
            <Text style={s.prompt}>{t(q.prompt)}</Text>

            <View style={s.padGrid}>
              {q.options.map((opt, idx) => {
                const pal = PAD_COLORS[idx % PAD_COLORS.length];
                const isRight = opt === q.answer;
                const isPicked = pick === opt;
                const dimWrong = answered && !isRight;
                return (
                  <Pressable
                    key={opt}
                    disabled={answered}
                    onPress={() => choose(opt)}
                    style={[
                      s.padBtn,
                      {
                        backgroundColor:
                          answered && isRight ? PALETTE.leafGreen : pal.bg,
                        borderBottomColor:
                          answered && isRight ? PALETTE.leafDark : pal.lip,
                        opacity: dimWrong ? (isPicked ? 0.85 : 0.4) : 1,
                      },
                    ]}
                  >
                    <Text style={[s.padText, [...opt].length <= 3 && s.padLetter]}>
                      {answered && isRight ? "✓ " : answered && isPicked ? "✕ " : ""}
                      {opt}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {answered && (
              <View style={s.whyBox}>
                <Text style={s.whyText}>
                  {pick === q.answer ? "🎉 " : "🦜 "}
                  {t(q.why)}
                </Text>
                <View style={{ marginTop: 12 }}>
                  <BouncyButton onPress={advance}>
                    <Text style={s.nextText}>
                      {t(step + 1 >= EZHUTHU.length ? "Claim Keezhadi Trophy 🏆" : "Next Round →")}
                    </Text>
                  </BouncyButton>
                </View>
              </View>
            )}
          </View>
        ) : (
          <View style={{ alignItems: "center", paddingVertical: 14 }}>
            <FloatingBob amplitude={8}>
              <Text style={{ fontSize: 66 }}>🏺</Text>
            </FloatingBob>
            <Text style={s.prompt}>
              {t(`Arcade Clear! Score: ${score}/${EZHUTHU.length}`)}
            </Text>
            <View style={{ width: "100%", marginTop: 14 }}>
              <BouncyButton
                onPress={() => {
                  setStep(0);
                  setScore(0);
                  setCombo(0);
                  setPick("");
                  setTimedOut(false);
                }}
              >
                <Text style={s.nextText}>{t("Play Again 🔄")}</Text>
              </BouncyButton>
            </View>
          </View>
        )}
      </View>
    </WiggleShake>
  );
}

const s = StyleSheet.create({
  card: {
    marginTop: 6,
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderBottomWidth: 6,
    borderColor: PALETTE.gold,
    borderRadius: 26,
    padding: 18,
  },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  title: { fontSize: 20, fontWeight: "900", color: PALETTE.maroon },
  badges: { flexDirection: "row", gap: 6 },
  badge: {
    backgroundColor: PALETTE.ivorySoft,
    borderWidth: 1.5,
    borderColor: PALETTE.goldBorder,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: { fontWeight: "900", color: PALETTE.ink, fontSize: 12 },
  comboBadge: { backgroundColor: PALETTE.ivoryMission, borderColor: PALETTE.gold },
  comboText: { fontWeight: "900", color: PALETTE.maroon, fontSize: 12 },
  timerTrack: {
    height: 10,
    backgroundColor: "#EFE6D2",
    borderRadius: 999,
    overflow: "hidden",
    marginVertical: 10,
  },
  timerBar: { width: "100%", height: "100%", transformOrigin: "left", backgroundColor: PALETTE.coral, borderRadius: 999 },
  kicker: { fontSize: 11, fontWeight: "900", color: PALETTE.maroon, textTransform: "uppercase" },
  prompt: { fontSize: 19, fontWeight: "900", color: PALETTE.ink, marginTop: 6, textAlign: "center" },
  padGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 14 },
  padBtn: {
    width: "48%",
    minHeight: 74,
    borderRadius: 18,
    borderBottomWidth: 6,
    padding: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  padText: { color: PALETTE.white, fontWeight: "900", fontSize: 17, textAlign: "center" },
  padLetter: { fontSize: 32, lineHeight: 48 },
  whyBox: {
    marginTop: 14,
    backgroundColor: PALETTE.ivorySoft,
    borderRadius: 18,
    padding: 12,
    borderWidth: 1.5,
    borderColor: PALETTE.goldBorder,
  },
  whyText: { color: PALETTE.ink, fontWeight: "700", lineHeight: 20 },
  nextText: { color: PALETTE.white, fontWeight: "900", fontSize: 16 },
});
