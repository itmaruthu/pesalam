import React from "react";
import { Pressable, Text, View } from "react-native";
import type { Tone } from "../../lib/grammar/lessons";
import { playSfx } from "../../lib/sfx";
import { p } from "../challenges/Parts";
import { b, TONE } from "./Bits";

/** A row of buttons, one of them on. */
export function Toggle({ options, at, onPick }: { options: { label: string; ta?: string; tone: Tone }[]; at: number; onPick: (i: number) => void }) {
  return (
    <View style={{ flexDirection: "row", gap: 8 }}>
      {options.map((o, i) => (
        <Pressable key={o.label} accessibilityRole="button" accessibilityState={{ selected: i === at }} accessibilityLabel={`Show ${o.label}`} onPress={() => { playSfx("tap"); onPick(i); }}
          style={[b.option, { flex: 1, alignItems: "center", paddingHorizontal: 4 }, i === at && { backgroundColor: TONE[o.tone].bg, borderColor: TONE[o.tone].ink }]}>
          <Text style={[p.choiceTitle, b.center, { fontSize: 15 }]}>{o.label}</Text>
          {!!o.ta && <Text style={[b.en, { color: TONE[o.tone].ink, fontWeight: "800" }]}>{o.ta}</Text>}
        </Pressable>
      ))}
    </View>
  );
}
