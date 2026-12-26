import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Animated, Easing, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { UNITS } from "../lib/lessons";
import { speakTamil } from "../lib/api";
import { playSfx } from "../lib/sfx";
import { KILI_CATCH_MISS, KILI_CATCH_WIN, pickQuip } from "../lib/kiliQuips";
import { PALETTE } from "../lib/theme";
import { BouncyButton, ConfettiBurst, FloatingPopup, ReactionPop, WiggleShake } from "./MotionPrimitives";

type TargetItem = {
  promptLabel: string;
  speakText: string;
  answerDisplay: string;
  distractors: string[];
};

type FallingMango = {
  id: string;
  label: string;
  isTarget: boolean;
  lane: number; // 0..2
  y: Animated.Value;
  emoji: string;
  bg: string;
};

const MANGO_STYLES = [
  { emoji: "🥭", bg: "#FFF2C2" },
  { emoji: "🌺", bg: "#FFE4E8" },
  { emoji: "🥥", bg: "#E7F4EA" },
];

function buildTargetPool(): TargetItem[] {
  const items: TargetItem[] = [];
  const letterPhrases = UNITS.flatMap((u) => u.phrases).filter((p) => p.letter);
  const allLetters = letterPhrases.map((p) => p.letter!.char);

  for (const p of letterPhrases) {
    const ch = p.letter!.char;
    const dist = allLetters.filter((x) => x !== ch).slice(0, 2);
    items.push({
      promptLabel: `Catch the letter for “${p.letter!.sound.split("(")[0].trim()}”`,
      speakText: ch,
      answerDisplay: ch,
      distractors: dist,
    });
  }

  const singleWords = UNITS.flatMap((u) => u.phrases).filter((p) => !p.ta.includes(" "));
  for (let i = 0; i < singleWords.length; i++) {
    const p = singleWords[i];
    const dist = singleWords
      .filter((x) => x.ta !== p.ta)
      .slice(0, 2)
      .map((x) => x.ta);
    items.push({
      promptLabel: `Feed Kili “${p.en}” (${p.roman})`,
      speakText: p.ta,
      answerDisplay: p.ta,
      distractors: dist,
    });
  }
  return items;
}

type Props = {
  onEarnXp: (xp: number) => void;
};

export function MangoCatchGame({ onEarnXp }: Props) {
  const pool = useMemo(() => buildTargetPool(), []);
  const [phase, setPhase] = useState<"ready" | "playing" | "gameover">("ready");
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [lives, setLives] = useState(3);
  const [round, setRound] = useState(0);
  const [target, setTarget] = useState<TargetItem>(pool[0]);
  const [mangoes, setMangoes] = useState<FallingMango[]>([]);
  const [kiliMsg, setKiliMsg] = useState("Tap Start and catch the right Tamil mangoes before they splat!");
  const [kiliPopKey, setKiliPopKey] = useState(0);
  const [shakeKey, setShakeKey] = useState(0);
  const [confettiKey, setConfettiKey] = useState(0);
  const [popup, setPopup] = useState<{ key: number; label: string; color: string }>({
    key: 0,
    label: "",
    color: PALETTE.leafGreen,
  });

  const roundResolvedRef = useRef(false);
  const animRefs = useRef<Animated.CompositeAnimation[]>([]);
  const livesRef = useRef(3);
  const scoreRef = useRef(0);

  const clearAnimations = useCallback(() => {
    animRefs.current.forEach((a) => a.stop());
    animRefs.current = [];
  }, []);

  useEffect(() => () => clearAnimations(), [clearAnimations]);

  const spawnRound = useCallback(
    (nextRound: number) => {
      clearAnimations();
      roundResolvedRef.current = false;

      const picked = pool[(nextRound * 3 + Math.floor(Math.random() * pool.length)) % pool.length];
      setTarget(picked);

      const labels = [picked.answerDisplay, ...picked.distractors];
      // Shuffle lanes 0, 1, 2
      const lanes = [0, 1, 2].sort(() => Math.random() - 0.5);
      const dropDuration = Math.max(2400, 4800 - nextRound * 180);

      const spawned: FallingMango[] = labels.map((label, idx) => {
        const y = new Animated.Value(-40 - idx * 32);
        const style = MANGO_STYLES[idx % MANGO_STYLES.length];
        return {
          id: `${nextRound}-${idx}-${label}`,
          label,
          isTarget: idx === 0,
          lane: lanes[idx],
          y,
          emoji: style.emoji,
          bg: style.bg,
        };
      });

      setMangoes(spawned);

      spawned.forEach((m) => {
        const anim = Animated.timing(m.y, {
          toValue: 265,
          duration: dropDuration + (m.isTarget ? 250 : 0),
          easing: Easing.linear,
          useNativeDriver: true,
        });
        animRefs.current.push(anim);
        anim.start(({ finished }) => {
          if (finished && m.isTarget && !roundResolvedRef.current) {
            roundResolvedRef.current = true;
            clearAnimations();
            playSfx("wrong");
            setShakeKey((k) => k + 1);
            setCombo(0);
            const nextLives = livesRef.current - 1;
            livesRef.current = nextLives;
            setLives(nextLives);
            setKiliMsg("Splat! That mango hit the grass! 🌿");
            setPopup({ key: Date.now(), label: "Missed! -1 🥭", color: PALETTE.error });

            if (nextLives <= 0) {
              playSfx("wrong");
              setPhase("gameover");
              setBestScore((b) => Math.max(b, scoreRef.current));
              if (scoreRef.current > 0) onEarnXp(Math.min(40, Math.round(scoreRef.current / 3)));
            } else {
              setTimeout(() => spawnRound(nextRound + 1), 650);
            }
          }
        });
      });
    },
    [clearAnimations, onEarnXp, pool]
  );

  function startGame() {
    playSfx("fanfare");
    scoreRef.current = 0;
    livesRef.current = 3;
    setScore(0);
    setCombo(0);
    setLives(3);
    setRound(0);
    setKiliMsg("Here they come! Tap the matching mango!");
    setPhase("playing");
    spawnRound(0);
  }

  function handleTapMango(m: FallingMango) {
    if (roundResolvedRef.current || phase !== "playing") return;
    roundResolvedRef.current = true;
    clearAnimations();

    if (m.isTarget) {
      const nextCombo = combo + 1;
      const pts = 10 * Math.min(4, nextCombo);
      scoreRef.current += pts;
      setScore(scoreRef.current);
      setCombo(nextCombo);
      setRound((r) => r + 1);
      playSfx("catch", nextCombo);
      setKiliPopKey((k) => k + 1);
      setConfettiKey((k) => k + 1);
      setKiliMsg(pickQuip(KILI_CATCH_WIN, nextCombo + scoreRef.current));
      setPopup({
        key: Date.now(),
        label: `+${pts}! ${nextCombo >= 2 ? `🔥 ${nextCombo}x` : "🥭"}`,
        color: PALETTE.leafGreen,
      });
      setTimeout(() => spawnRound(round + 1), 520);
    } else {
      playSfx("wrong");
      setShakeKey((k) => k + 1);
      setCombo(0);
      const nextLives = livesRef.current - 1;
      livesRef.current = nextLives;
      setLives(nextLives);
      setKiliMsg(pickQuip(KILI_CATCH_MISS, round + nextLives));
      setPopup({ key: Date.now(), label: "Aiyo! 🌶️", color: PALETTE.error });

      if (nextLives <= 0) {
        setPhase("gameover");
        setBestScore((b) => Math.max(b, scoreRef.current));
        if (scoreRef.current > 0) onEarnXp(Math.min(40, Math.round(scoreRef.current / 3)));
      } else {
        setTimeout(() => spawnRound(round + 1), 650);
      }
    }
  }

  return (
    <WiggleShake triggerKey={shakeKey}>
      <View style={s.wrap}>
        <ConfettiBurst triggerKey={confettiKey} />
        <FloatingPopup triggerKey={popup.key} label={popup.label} color={popup.color} />

        {/* Arcade HUD */}
        <View style={s.hud}>
          <View style={s.hudPill}>
            <Text style={s.hudText}>🏆 {score}</Text>
          </View>
          <View style={s.hudPill}>
            <Text style={s.hudText}>
              {"🥭".repeat(Math.max(0, lives))}
              {"🖤".repeat(Math.max(0, 3 - lives))}
            </Text>
          </View>
          <View style={[s.hudPill, combo >= 2 && s.comboPill]}>
            <Text style={s.hudText}>{combo >= 2 ? `🔥 ${combo}x` : `Best ${bestScore}`}</Text>
          </View>
        </View>

        {phase === "ready" && (
          <View style={s.centerStage}>
            <ReactionPop triggerKey={kiliPopKey}>
              <Image source={require("../assets/kili.webp")} style={s.bigKili} />
            </ReactionPop>
            <Text style={s.gameTitle}>🥭 Mango Catch Arcade!</Text>
            <Text style={s.gameSub}>
              Tamil letters & words drop from the mango tree. Tap the right one to feed Kili before it hits the grass!
            </Text>
            <View style={{ width: "100%", marginTop: 16 }}>
              <BouncyButton onPress={startGame} color={PALETTE.leafGreen} lipColor={PALETTE.leafDark}>
                <Text style={s.btnText}>Start Game! 🎮</Text>
              </BouncyButton>
            </View>
          </View>
        )}

        {phase === "playing" && (
          <>
            <View style={s.promptBar}>
              <View style={{ flex: 1 }}>
                <Text style={s.promptKicker}>MISSION</Text>
                <Text style={s.promptText}>{target.promptLabel}</Text>
              </View>
              <BouncyButton
                onPress={() => speakTamil(target.speakText, { slow: true })}
                color={PALETTE.indigo}
                lipColor={PALETTE.indigoDark}
                style={{ paddingHorizontal: 12, paddingVertical: 8 }}
              >
                <Text style={s.hearText}>🔊 Hear</Text>
              </BouncyButton>
            </View>

            {/* Animated Falling Arena */}
            <View style={s.arena}>
              <View style={s.skyBand} />
              {mangoes.map((m) => (
                <Animated.View
                  key={m.id}
                  style={[
                    s.mangoLane,
                    {
                      left: m.lane === 0 ? "4%" : m.lane === 1 ? "36%" : "68%",
                      transform: [{ translateY: m.y }],
                    },
                  ]}
                >
                  <Pressable
                    onPress={() => handleTapMango(m)}
                    style={[s.mangoTile, { backgroundColor: m.bg }]}
                  >
                    <Text style={s.mangoEmoji}>{m.emoji}</Text>
                    <Text style={s.mangoWord}>{m.label}</Text>
                  </Pressable>
                </Animated.View>
              ))}

              {/* Grass & Kili Catcher at the bottom */}
              <View style={s.grassFloor}>
                <ReactionPop triggerKey={kiliPopKey}>
                  <Image source={require("../assets/kili.webp")} style={s.catcherKili} />
                </ReactionPop>
                <View style={s.kiliSpeech}>
                  <Text style={s.kiliSpeechText}>{kiliMsg}</Text>
                </View>
              </View>
            </View>
          </>
        )}

        {phase === "gameover" && (
          <View style={s.centerStage}>
            <Image source={require("../assets/kili.webp")} style={s.bigKili} />
            <Text style={s.gameTitle}>Time’s up! Score: {score} 🥭</Text>
            <Text style={s.gameSub}>
              {score >= 60
                ? "Legendary mango reflexes! Kili is officially stuffed! 🏆"
                : "Nice warm-up! One more round to beat your record!"}
            </Text>
            <Text style={s.xpEarned}>
              +{Math.min(40, Math.round(score / 3))} XP added to your trail!
            </Text>
            <View style={{ width: "100%", marginTop: 14 }}>
              <BouncyButton onPress={startGame} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}>
                <Text style={s.btnText}>Play Again 🔄</Text>
              </BouncyButton>
            </View>
          </View>
        )}
      </View>
    </WiggleShake>
  );
}

const s = StyleSheet.create({
  wrap: {
    marginTop: 6,
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderBottomWidth: 6,
    borderColor: PALETTE.gold,
    borderRadius: 26,
    padding: 16,
    overflow: "hidden",
  },
  hud: { flexDirection: "row", justifyContent: "space-between", gap: 6, marginBottom: 12 },
  hudPill: {
    backgroundColor: PALETTE.ivorySoft,
    borderWidth: 1.5,
    borderColor: PALETTE.goldBorder,
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  comboPill: { backgroundColor: PALETTE.ivoryMission, borderColor: PALETTE.gold },
  hudText: { fontWeight: "900", color: PALETTE.ink, fontSize: 13 },
  centerStage: { alignItems: "center", paddingVertical: 14 },
  bigKili: { width: 110, height: 110, borderRadius: 55, borderWidth: 3, borderColor: PALETTE.gold },
  gameTitle: { fontSize: 24, fontWeight: "900", color: PALETTE.maroon, marginTop: 12, textAlign: "center" },
  gameSub: { color: PALETTE.inkMuted, textAlign: "center", lineHeight: 20, marginTop: 6 },
  xpEarned: { color: PALETTE.leafGreen, fontWeight: "900", marginTop: 8 },
  btnText: { color: PALETTE.white, fontWeight: "900", fontSize: 16 },
  promptBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: PALETTE.ivoryMission,
    borderWidth: 2,
    borderColor: PALETTE.gold,
    borderRadius: 18,
    padding: 12,
    marginBottom: 12,
  },
  promptKicker: { fontSize: 10, fontWeight: "900", color: PALETTE.maroon, letterSpacing: 1 },
  promptText: { fontSize: 16, fontWeight: "900", color: PALETTE.ink, marginTop: 2 },
  hearText: { color: PALETTE.white, fontWeight: "900", fontSize: 13 },
  arena: {
    height: 320,
    backgroundColor: "#EBF7FF",
    borderWidth: 2,
    borderColor: PALETTE.indigoBg,
    borderRadius: 22,
    overflow: "hidden",
    position: "relative",
  },
  skyBand: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: "#DDF0FF",
  },
  mangoLane: {
    position: "absolute",
    top: 0,
    width: "28%",
  },
  mangoTile: {
    borderRadius: 18,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: PALETTE.goldDark,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  mangoEmoji: { fontSize: 20 },
  mangoWord: { fontSize: 17, fontWeight: "900", color: PALETTE.ink, marginTop: 2, textAlign: "center" },
  grassFloor: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#D8F2DC",
    borderTopWidth: 3,
    borderTopColor: PALETTE.leafGreen,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  catcherKili: { width: 46, height: 46, borderRadius: 23, borderWidth: 2, borderColor: PALETTE.gold },
  kiliSpeech: { flex: 1 },
  kiliSpeechText: { color: PALETTE.ink, fontWeight: "800", fontSize: 12, lineHeight: 16 },
});
