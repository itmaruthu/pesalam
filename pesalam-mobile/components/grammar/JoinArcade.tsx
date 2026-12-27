import React, { useEffect, useRef, useState } from "react";
import { Animated, Easing, Platform, Pressable, Text, View } from "react-native";
import { GLOSS2, JOINS2, type Join2 } from "../../lib/grammar/level2";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { p } from "../challenges/Parts";
import { b, hear, Marked } from "./Bits";
import { mix, PickRounds } from "./PickRounds";

/** Tap both words to bring them together, then pick how they join. */
export function JoinArcade({ onDone }: { onDone: () => void }) {
  // Two from each kind of join, so a game stays short and every kind turns up.
  const [rounds] = useState(() => mix([...new Set(JOINS2.map((j) => j.pattern))].flatMap((k) => mix(JOINS2.filter((j) => j.pattern === k)).slice(0, 2))).map((j) => ({ ...j, key: j.result, answer: j.result, options: mix([j.result, ...j.wrong]), hint: `Clue: ${j.why}` })));
  const [together, setTogether] = useState("");
  return (
    <PickRounds rounds={rounds} ask="How do they join?" stack onDone={onDone} ready={(j) => together === j.key} onRight={(j) => hear(j.result)}
      top={(j) => <Pair key={j.key} join={j} onTogether={() => setTogether(j.key)} />}
      after={(j) => <>
        <Marked word={{ ta: j.result, parts: j.parts }} tone="red" style={{ fontSize: 26, lineHeight: 40 }} />
        <Text style={p.lead}>{j.en}</Text>
        <Text style={p.tip}>{j.why}</Text>
      </>} />
  );
}

function Pair({ join, onTogether }: { join: Join2; onTogether: () => void }) {
  const [tapped, setTapped] = useState<string[]>([]);
  const gap = useRef(new Animated.Value(0)).current;
  const both = tapped.length === 2;
  useEffect(() => {
    if (both) Animated.timing(gap, { toValue: 1, duration: 320, easing: Easing.out(Easing.back(2)), useNativeDriver: Platform.OS !== "web" }).start();
  }, [both]);
  function tap(word: string) {
    if (tapped.includes(word)) return;
    playSfx("tap");
    setTapped([...tapped, word]);
    if (tapped.length) onTogether();
  }
  return (
    <View style={[p.card, { gap: 8 }]}>
      <Text style={[p.tip, { minHeight: 22 }]}>{both ? " " : "Tap both words to bring them together."}</Text>
      <View style={{ flexDirection: "row", justifyContent: "center", gap: 28 }}>
        {[join.first, join.second].map((w, i) => (
          <Animated.View key={w} style={{ flexShrink: 1, transform: [{ translateX: gap.interpolate({ inputRange: [0, 1], outputRange: [0, i ? -13 : 13] }) }] }}>
            <Pressable accessibilityRole="button" accessibilityLabel={`Bring ${w}, ${GLOSS2[w]}`} accessibilityState={{ selected: tapped.includes(w) }} onPress={() => tap(w)}
              style={[b.tile, { alignItems: "center" }, tapped.includes(w) && { borderColor: PALETTE.gold, backgroundColor: PALETTE.ivoryMission }]}>
              <Text style={b.ta}>{w}</Text>
              <Text style={[b.en, b.center]}>{GLOSS2[w]}</Text>
            </Pressable>
          </Animated.View>
        ))}
      </View>
    </View>
  );
}
