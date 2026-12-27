import React, { useRef, useState } from "react";
import { Animated, Platform, Pressable, Text, View } from "react-native";
import { ACTIVE, CAUSATIVES, PASSIVE, VOICE, type Piece } from "../../lib/grammar/level3";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { p } from "../challenges/Parts";
import { b, hear, Marked, TONE } from "./Bits";

const WHO = { doer: { tone: TONE.red, en: "did it" }, receiver: { tone: TONE.blue, en: "it was done to" }, verb: { tone: TONE.green, en: "action" } } as const;

/** Closes the card to its edge, swaps the face, and opens it again. */
function useFlip() {
  const turn = useRef(new Animated.Value(1)).current;
  const [back, setBack] = useState(false);
  const go = (toValue: number, then?: () => void) => Animated.timing(turn, { toValue, duration: 140, useNativeDriver: Platform.OS !== "web" }).start(then);
  return { back, style: { transform: [{ scaleX: turn }] }, flip: (say: string) => { playSfx("tap"); go(0, () => { setBack((x) => !x); go(1); }); if (say) hear(say); } };
}

function Pieces({ list }: { list: Piece[] }) {
  return (
    <Text style={[b.ta, b.center, { fontSize: 25, lineHeight: 42 }]}>
      {list.map((x, i) => <Text key={i}><Text style={[{ color: WHO[x.who].tone.ink }, x.hi && { backgroundColor: "#FFE08A" }]}>{x.t}</Text>{x.gap ? " " : ""}</Text>)}
    </Text>
  );
}

export function VoiceFlipper() {
  const card = useFlip();
  const say = card.back ? VOICE.passive_ta : VOICE.active_ta;
  return (
    <View style={{ gap: 12 }}>
      <Text style={b.label}>1. FLIP THE SENTENCE</Text>
      <Animated.View style={card.style}>
        <Pressable accessibilityRole="button" accessibilityLabel={`Flip the card. ${card.back ? "Passive" : "Active"}: ${say}`} onPress={() => card.flip(card.back ? VOICE.active_ta : VOICE.passive_ta)}
          style={[p.card, { minHeight: 200, justifyContent: "center", alignItems: "center", gap: 8, borderBottomWidth: 6, borderColor: card.back ? PALETTE.indigo : PALETTE.maroon }]}>
          <Text style={[p.choiceTitle, { color: card.back ? PALETTE.indigo : PALETTE.maroon }]}>{card.back ? "Passive · செயப்பாட்டு வினை" : "Active · செய்வினை"}</Text>
          <Pieces list={card.back ? PASSIVE : ACTIVE} />
          <Text style={p.lead}>{card.back ? VOICE.passive_en : VOICE.active_en}</Text>
          <Text style={p.tip}>🔄 Tap to flip</Text>
        </Pressable>
      </Animated.View>
      <View style={[b.wrap, { justifyContent: "center" }]}>
        {(["doer", "receiver", "verb"] as const).map((w) => <View key={w} style={{ backgroundColor: WHO[w].tone.bg, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4 }}><Text style={{ fontWeight: "800", color: WHO[w].tone.ink }}>● {WHO[w].en}</Text></View>)}
      </View>
      <Text style={[p.lead, b.center]}>{card.back ? "Same story! Yellow shows what was added: -ஆல் on Velan, and -படு in the verb." : "Velan is first, because he did it. Now flip the card."}</Text>
      <Pressable accessibilityRole="button" style={p.link} onPress={() => hear(say)}><Text style={p.linkText}>🔊 Hear it</Text></Pressable>
      <Text style={b.label}>2. MAKE SOMEONE DO IT: FLIP FOR THE TAMIL</Text>
      <View style={b.wrap}>{CAUSATIVES.map((c) => <Causative key={c.ta} item={c} />)}</View>
    </View>
  );
}

function Causative({ item }: { item: (typeof CAUSATIVES)[number] }) {
  const { back, style, flip } = useFlip();
  return (
    <Animated.View style={[style, { flexBasis: "47%", flexGrow: 1 }]}>
      <Pressable accessibilityRole="button" accessibilityLabel={back ? `${item.ta}, ${item.en}` : `Flip: ${item.en}`} onPress={() => flip(back ? "" : item.ta)} style={[b.option, { minHeight: 92, alignItems: "center" }, back && b.right]}>
        <Text style={{ fontSize: 24, lineHeight: 32 }}>{item.icon}</Text>
        {back ? <Marked word={item} tone="red" /> : <Text style={[b.en, b.center]}>{item.en}</Text>}
      </Pressable>
    </Animated.View>
  );
}
