import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { PALETTE } from "../lib/theme";

export function KiliBanner({ line, size = 76 }: { line: string; size?: number }) {
  return (
    <View style={s.row}>
      <Image
        source={require("../assets/kili.webp")}
        style={{ width: size, height: size, borderRadius: size / 2 }}
      />
      <View style={s.bubble}>
        <Text style={s.bubbleText}>{line}</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12, marginVertical: 10 },
  bubble: {
    flex: 1,
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderColor: PALETTE.goldBorder,
    borderRadius: 18,
    padding: 12,
  },
  bubbleText: { color: PALETTE.ink, fontWeight: "700", lineHeight: 20 },
});
