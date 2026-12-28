import React, { useEffect, useRef, useState } from "react";
import { Animated, Easing, Platform, Pressable, Text, View } from "react-native";
import { GLOSS, JOINS } from "../../lib/grammar/lessons";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { p } from "../challenges/Parts";
import { useT } from "../HomeLanguage";
import { BouncyButton } from "../MotionPrimitives";
import { b, hear } from "./Bits";

/** Two words, one missing link: ய் or வ்? The words slide together when it is right. */
export function JoinGame({ onDone }: { onDone: () => void }) {
  const t = useT();
  // Mixed, so that the same answer does not simply repeat.
  const [rounds] = useState(() => { const y = JOINS.filter((j) => j.connector === "ய்"), v = JOINS.filter((j) => j.connector === "வ்"); return [y[0], v[0], v[1], y[1], v[2], y[2], y[3]]; });
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [first, setFirst] = useState(0); // Right at the first try.
  const [missed, setMissed] = useState(false);
  const j = rounds[at];
  const good = pick === j.connector;
  const near = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(near, { toValue: good ? 1 : 0, duration: good ? 450 : 0, easing: Easing.out(Easing.back(1.5)), useNativeDriver: Platform.OS !== "web" }).start();
  }, [good, at]);
  const word = (ta: string, from: number) => (
    <Animated.View style={{ alignItems: "center", transform: [{ translateX: near.interpolate({ inputRange: [0, 1], outputRange: [0, from] }) }] }}>
      <Text style={[b.ta, { fontSize: 24, lineHeight: 38 }]}>{ta}</Text><Text style={b.en}>{t(GLOSS[ta])}</Text>
    </Animated.View>
  );
  return (
    <View style={{ gap: 12 }}>
      <Text style={b.label}>{at + 1}/{rounds.length}  ⭐ {first}</Text>
      <Text style={p.lead}>{t("Which letter slips in between?")}</Text>
      <View style={[p.card, { flexDirection: "row", alignItems: "center", justifyContent: "space-evenly", minHeight: 110 }]}>
        {word(j.first, 14)}
        <View style={{ width: 54, height: 54, borderRadius: 27, borderWidth: 2, borderStyle: good ? "solid" : "dashed", borderColor: good ? PALETTE.leafGreen : PALETTE.gold, backgroundColor: good ? PALETTE.leafBg : PALETTE.ivory, alignItems: "center", justifyContent: "center" }}>
          <Text style={b.ta}>{good ? j.connector : "?"}</Text>
        </View>
        {word(j.second, -14)}
      </View>
      <View style={{ flexDirection: "row", gap: 12 }}>
        {["ய்", "வ்"].map((c) => (
          <Pressable key={c} accessibilityRole="button" accessibilityLabel={`Join with ${c}`} disabled={good || pick === c} style={[b.option, { flex: 1, alignItems: "center", minHeight: 72 }, pick === c && (good ? b.right : b.wrong)]}
            onPress={() => {
              setPick(c);
              if (c === j.connector) { playSfx("win"); if (!missed) setFirst(first + 1); hear(j.result); } else { playSfx("wrong"); setMissed(true); }
            }}>
            <Text style={[b.ta, { fontSize: 28, lineHeight: 42 }]}>{c}</Text>
          </Pressable>
        ))}
      </View>
      {pick && !good && <Text accessibilityLiveRegion="polite" style={[p.lead, b.center, { color: PALETTE.maroon }]}>{t("Listen to how the first word ends.")} {t(j.connector === "ய்" ? "After இ, ஈ, ஐ add ய்." : "After அ, ஆ, ஊ, ஓ, or a short word like தெரு, add வ்.")}</Text>}
      {good && <>
        <Pressable accessibilityRole="button" accessibilityLabel={`Hear ${j.result}`} style={[p.card, p.mine, { alignItems: "center" }]} onPress={() => hear(j.result)}>
          <Text style={p.lead}>{j.first} + {j.connector} + {j.second}</Text>
          <Text style={[b.ta, { fontSize: 26, lineHeight: 40 }]}>= {j.result} 🔊</Text>
        </Pressable>
        <BouncyButton color={PALETTE.maroon} lipColor={PALETTE.maroonDark} onPress={() => { if (at === rounds.length - 1) return onDone(); setAt(at + 1); setPick(null); setMissed(false); }}>
          <Text style={p.go}>{t(at === rounds.length - 1 ? "Take the quiz" : "Next pair")}</Text>
        </BouncyButton>
      </>}
    </View>
  );
}
