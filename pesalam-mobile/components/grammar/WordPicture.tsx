import React from "react";
import { Text, View } from "react-native";
import { PALETTE } from "../../lib/theme";

const COUNTS: Record<string, number> = { ஒன்று: 1, ஐந்து: 5, ஏழு: 7, எட்டு: 8, ஒன்பது: 9 };
const SWATCH: Record<string, string> = { ஊதா: "#7B2CBF" };

/** One large picture for a word: things to count for a number, a big emoji for the rest. */
export function WordPicture({ ta, icon, size }: { ta: string; icon: string; size: number }) {
  const box = { width: size, height: size, borderRadius: size * 0.14, overflow: "hidden", alignItems: "center", justifyContent: "center" } as const;
  if (SWATCH[ta]) return <View style={[box, { backgroundColor: SWATCH[ta] }]} />;
  const n = COUNTS[ta];
  if (n) {
    const each = n === 1 ? size * 0.6 : size * 0.24;
    return (
      <View style={[box, { backgroundColor: "#FFF0CC", gap: 2 }]}>
        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", width: size * 0.92 }}>{Array.from({ length: n }, (_, i) => <Text key={i} style={{ fontSize: each, lineHeight: each * 1.25 }}>🥭</Text>)}</View>
      </View>
    );
  }
  if (ta === "ஐம்பது") return <View style={[box, { backgroundColor: "#FFF0CC" }]}><Text style={{ fontSize: size * 0.5, lineHeight: size * 0.7, fontWeight: "900", color: PALETTE.maroon }}>50</Text></View>;
  return <View style={box}><Text style={{ fontSize: size * 0.82, lineHeight: size }}>{icon}</Text></View>;
}
