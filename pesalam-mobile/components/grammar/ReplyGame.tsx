import React, { useState } from "react";
import { Text, View } from "react-native";
import { REPLIES } from "../../lib/grammar/level3";
import { PALETTE } from "../../lib/theme";
import { p } from "../challenges/Parts";
import { ReactionPop } from "../MotionPrimitives";
import { b, hear } from "./Bits";
import { mix, PickRounds } from "./PickRounds";

/** A chat. Your friend asks; you answer in the style on the card. */
export function ReplyGame({ onDone }: { onDone: () => void }) {
  const [rounds] = useState(() => REPLIES.map((r) => {
    const label = (x: { ta: string; en: string }) => `${x.ta} · ${x.en}`;
    return { ...r, key: r.name_ta, answer: label(r), options: mix([label(r), ...mix(r.others).slice(0, 2).map(label)]), hint: `You need: ${r.name_en.toLowerCase()}. Read the English after each reply.` };
  }));
  return (
    <PickRounds rounds={rounds} ask="Which reply fits the style?" stack onDone={onDone} onRight={(r) => hear(r.ta)}
      top={(r, solved) => (
        <View style={{ gap: 10 }}>
          <View style={{ backgroundColor: PALETTE.ivoryMission, borderWidth: 2, borderColor: PALETTE.gold, borderRadius: 16, padding: 10, alignItems: "center" }}>
            <Text style={b.label}>YOUR STYLE</Text>
            <Text style={[p.choiceTitle, b.center]}>{r.icon} {r.name_en}</Text>
            <Text style={b.en}>{r.name_ta}</Text>
          </View>
          <View style={[p.card, { gap: 8 }]}>
            <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 8 }}>
              <Text style={{ fontSize: 28 }}>👧</Text>
              <View style={{ flexShrink: 1, backgroundColor: PALETTE.indigoBg, borderRadius: 16, borderBottomLeftRadius: 4, padding: 10 }}><Text style={[b.ta, { fontSize: 19, lineHeight: 30 }]}>{r.example_q}</Text><Text style={b.en}>{r.question_en}</Text></View>
            </View>
            <View style={{ flexDirection: "row", alignItems: "flex-end", justifyContent: "flex-end", gap: 8, minHeight: 58 }}>
              {solved ? <ReactionPop key={r.key} triggerKey={1}><View style={{ backgroundColor: PALETTE.leafBg, borderRadius: 16, borderBottomRightRadius: 4, padding: 10 }}><Text style={[b.ta, { fontSize: 19, lineHeight: 30 }]}>{r.ta}</Text></View></ReactionPop> : <Text style={{ fontSize: 24, color: PALETTE.inkMuted }}>· · ·</Text>}
              <Text style={{ fontSize: 28 }}>🧑</Text>
            </View>
          </View>
        </View>
      )}
      after={(r) => <><Text style={[p.lead, b.center, { fontWeight: "800" }]}>{r.en}</Text><Text style={p.tip}>{r.name_ta}</Text></>} />
  );
}
