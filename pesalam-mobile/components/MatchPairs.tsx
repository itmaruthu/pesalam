import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { speakTamil } from "../lib/api";
import type { Phrase } from "../lib/lessons";
import { playSfx } from "../lib/sfx";
import { useSound, useT } from "./HomeLanguage";
import { PALETTE } from "../lib/theme";

type Pick = { side: "ta" | "en"; ph: Phrase };

/** Match the following: Tamil on the left, meanings on the right. Start from either side. */
export function MatchPairs({ pairs, meanings, showRoman, onDone }: {
  pairs: Phrase[];
  meanings: Phrase[];
  showRoman: boolean;
  onDone: (slips: number) => void;
}) {
  const sound = useSound(), t = useT();
  const [picked, setPicked] = useState<Pick | null>(null);
  const [wrong, setWrong] = useState<Pick[]>([]);
  const [solved, setSolved] = useState<Phrase[]>([]);
  const [slips, setSlips] = useState(0);

  function tap(pick: Pick) {
    setWrong([]);
    if (pick.side === "ta") void speakTamil(pick.ph.ta).catch(() => {});
    if (!picked || picked.side === pick.side) {
      if (pick.side === "en") playSfx("tap");
      return setPicked(pick);
    }
    setPicked(null);
    if (picked.ph !== pick.ph) {
      playSfx("wrong");
      setWrong([picked, pick]);
      return setSlips(slips + 1);
    }
    const now = [...solved, pick.ph];
    setSolved(now);
    if (now.length === pairs.length) onDone(slips);
    else playSfx("win");
  }

  const tile = (side: Pick["side"], ph: Phrase) => {
    const n = solved.indexOf(ph);
    const active = picked?.side === side && picked.ph === ph;
    const bad = wrong.some((w) => w.side === side && w.ph === ph);
    return (
      <Pressable
        key={ph.ta}
        accessibilityRole="button"
        accessibilityState={{ selected: active, disabled: n >= 0 }}
        disabled={n >= 0}
        onPress={() => tap({ side, ph })}
        style={[s.tile, active && s.active, bad && s.bad, n >= 0 && s.solved]}
      >
        <Text style={side === "ta" ? s.ta : s.en}>{side === "ta" ? ph.ta : t(ph.en)}</Text>
        {side === "ta" && showRoman && <Text style={s.roman}>{sound(ph.ta, ph.roman)}</Text>}
        {/* The number shows which two belong together, so colour is not the only sign. */}
        {n >= 0 && <Text style={s.badge}>✓ {n + 1}</Text>}
      </Pressable>
    );
  };

  return (
    <View style={s.columns}>
      <View style={s.column}>{pairs.map((p) => tile("ta", p))}</View>
      <View style={s.column}>{meanings.map((p) => tile("en", p))}</View>
    </View>
  );
}

const s = StyleSheet.create({
  columns: { flexDirection: "row", gap: 10, marginTop: 14 },
  column: { flex: 1, gap: 10 },
  tile: {
    height: 92, alignItems: "center", justifyContent: "center", padding: 6, borderRadius: 16,
    backgroundColor: PALETTE.white, borderWidth: 2, borderBottomWidth: 4, borderColor: PALETTE.goldBorder,
  },
  active: { backgroundColor: PALETTE.indigoBg, borderColor: PALETTE.indigo },
  bad: { backgroundColor: PALETTE.errorBg, borderColor: PALETTE.error },
  solved: { backgroundColor: PALETTE.leafBg, borderColor: PALETTE.leafGreen },
  ta: { fontSize: 16, lineHeight: 21, fontWeight: "900", color: PALETTE.ink, textAlign: "center" },
  en: { fontSize: 14, fontWeight: "800", color: PALETTE.ink, textAlign: "center" },
  roman: { fontSize: 11, color: PALETTE.inkMuted, textAlign: "center" },
  badge: { position: "absolute", top: 4, right: 8, fontSize: 11, fontWeight: "900", color: PALETTE.leafDark },
});
