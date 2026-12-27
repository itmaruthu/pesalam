import React, { useEffect, useRef, useState } from "react";
import { Animated, Easing, Platform, Pressable, Text, View } from "react-native";
import { ADJECTIVES, ADVERBS } from "../../lib/grammar/level3";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { p } from "../challenges/Parts";
import { BouncyButton, ReactionPop } from "../MotionPrimitives";
import { b, hear, Marked } from "./Bits";
import { mix } from "./PickRounds";

const ROW = 56;

/** Spin the describing word until it fits the English, then snap it onto the noun or the verb. */
export function SlotMachine({ onDone }: { onDone: () => void }) {
  const [rounds] = useState(() => [...mix(ADJECTIVES).slice(0, 4), ...mix(ADVERBS).slice(0, 3)].map((r) => ({ ...r, reel: startWrong(mix(r.reel), r.word) })));
  const [at, setAt] = useState(0);
  const [turn, setTurn] = useState(0);
  const [won, setWon] = useState(false);
  const [note, setNote] = useState("");
  const slide = useRef(new Animated.Value(0)).current;
  const r = rounds[at], n = r.reel.length, last = at === rounds.length - 1;
  const word = (k: number) => r.reel[(((turn + k) % n) + n) % n];

  function move(by: number) {
    playSfx("tap"); setNote(""); setTurn(turn + by);
    slide.setValue(by * ROW);
    Animated.timing(slide, { toValue: 0, duration: 180, easing: Easing.out(Easing.quad), useNativeDriver: Platform.OS !== "web" }).start();
  }
  function snap() {
    if (word(0) === r.word) { playSfx("win"); setWon(true); setNote(""); hear(r.ta); } else { playSfx("wrong"); setNote(`${word(0)} does not mean that. Keep spinning!`); }
  }
  useEffect(() => { setTurn(0); }, [at]);

  return (
    <View style={{ gap: 12 }}>
      <Text style={b.label}>SPIN {at + 1} OF {rounds.length}  ·  BEFORE A {r.before.toUpperCase()}</Text>
      <Text style={[p.lead, b.center, { fontSize: 22, lineHeight: 32, fontWeight: "900" }]}>“{r.en}”</Text>
      <View style={{ backgroundColor: PALETTE.maroon, borderRadius: 24, borderBottomWidth: 6, borderColor: PALETTE.maroonDark, padding: 12, flexDirection: "row", gap: 8, alignItems: "center" }}>
        <View accessible accessibilityLabel={`Reel: ${word(0)}`} style={{ flex: 1.2, height: ROW * 3, borderRadius: 14, backgroundColor: PALETTE.white, overflow: "hidden", justifyContent: "center" }}>
          <Animated.View style={{ transform: [{ translateY: slide }] }}>
            {[-1, 0, 1].map((k) => <View key={k} style={{ height: ROW, alignItems: "center", justifyContent: "center", opacity: k ? 0.25 : 1 }}><Text style={[b.ta, k === 0 && { color: won ? PALETTE.leafDark : PALETTE.maroon }]}>{word(k)}</Text></View>)}
          </Animated.View>
          <View style={{ pointerEvents: "none", position: "absolute", left: 4, right: 4, top: ROW, height: ROW, borderWidth: 3, borderRadius: 12, borderColor: won ? PALETTE.leafGreen : PALETTE.gold }} />
        </View>
        <View style={{ flex: 1, height: ROW, borderRadius: 14, backgroundColor: PALETTE.ivoryMission, alignItems: "center", justifyContent: "center" }}><Text style={b.ta}>{r.target}</Text></View>
      </View>
      {!won ? <>
        <View style={{ flexDirection: "row", gap: 10 }}>
          <Pressable accessibilityRole="button" accessibilityLabel="Spin up" style={[b.option, { flex: 1, alignItems: "center" }]} onPress={() => move(-1)}><Text style={p.choiceTitle}>▲</Text></Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Spin down" style={[b.option, { flex: 1, alignItems: "center" }]} onPress={() => move(1)}><Text style={p.choiceTitle}>▼</Text></Pressable>
          <View style={{ flex: 1.6 }}><BouncyButton color={PALETTE.maroon} lipColor={PALETTE.maroonDark} onPress={snap}><Text style={p.go}>Snap!</Text></BouncyButton></View>
        </View>
        {!!note && <Text accessibilityLiveRegion="polite" style={[p.lead, b.center, { color: PALETTE.maroon }]}>{note}</Text>}
      </> : <>
        <View style={[p.card, p.mine, { alignItems: "center" }]}><ReactionPop key={at} triggerKey={1}><Marked word={r} tone="red" style={{ fontSize: 26, lineHeight: 40 }} /></ReactionPop><Text style={p.lead}>{r.en}</Text></View>
        <BouncyButton color={PALETTE.maroon} lipColor={PALETTE.maroonDark} onPress={() => { if (last) return onDone(); setAt(at + 1); setWon(false); }}><Text style={p.go}>{last ? "Take the quiz →" : "Next spin →"}</Text></BouncyButton>
      </>}
    </View>
  );
}
/** The answer is never already showing. */
const startWrong = (reel: string[], word: string) => (reel[0] === word ? [...reel.slice(1), word] : reel);
