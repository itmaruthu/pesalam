import React, { useState } from "react";
import { Text, View } from "react-native";
import { COMPARE, MEANINGS } from "../../lib/grammar/level3";
import { PALETTE } from "../../lib/theme";
import { p } from "../challenges/Parts";
import { ReactionPop } from "../MotionPrimitives";
import { b, hear, Marked } from "./Bits";
import { mix, PickRounds } from "./PickRounds";

/** Two pictures and a gap between them. Fill the gap with “like”, “bigger than” or “because of”. */
export function CompareBuilder({ onDone }: { onDone: () => void }) {
  const [rounds] = useState(() => mix(COMPARE).map((c) => ({ ...c, key: c.ta, answer: c.meaning, options: MEANINGS, hint: `Look at the pictures: ${c.pictures.join(" and ")}. Try another word in the middle.` })));
  return (
    <PickRounds rounds={rounds} ask="What goes between them?" stack onDone={onDone} onRight={(c) => hear(c.ta)}
      top={(c, solved) => (
        <View style={[p.card, { gap: 8 }]}>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <Text style={{ fontSize: solved && c.meaning === MEANINGS[1] ? 34 : 50, lineHeight: 70 }}>{c.pictures[0]}</Text>
            <View style={{ minWidth: 90, minHeight: 40, borderRadius: 12, borderWidth: 2, borderStyle: solved ? "solid" : "dashed", borderColor: solved ? PALETTE.leafGreen : PALETTE.maroon, backgroundColor: solved ? PALETTE.leafBg : "#FBE6E9", alignItems: "center", justifyContent: "center", paddingHorizontal: 8 }}><Text style={{ fontWeight: "900", color: PALETTE.ink }}>{solved ? c.meaning : "?"}</Text></View>
            <Text style={{ fontSize: solved && c.meaning === MEANINGS[1] ? 62 : 50, lineHeight: 70 }}>{c.pictures[1]}</Text>
          </View>
          <Marked word={c} tone="red" style={[b.center, { fontSize: 24, lineHeight: 38 }]} />
        </View>
      )}
      after={(c) => <><ReactionPop key={c.key} triggerKey={1}><Text style={[p.lead, b.center, { fontWeight: "800" }]}>{c.en}</Text></ReactionPop><Text style={p.tip}>{c.type}: look for {c.equal}.</Text></>} />
  );
}
