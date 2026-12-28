import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { HEROES, heroOpen } from "../lib/heroes";
import { CHAPTERS } from "../lib/story";
import { PALETTE } from "../lib/theme";
import { HeroFace } from "./HeroFace";
import { useT } from "./HomeLanguage";

/** Choose a historic figure. Those met later in the story show where to find them. */
export function HeroPicker({ value, scrolls, disabled, onPick }: {
  value: string; scrolls: string[]; disabled?: boolean; onPick: (id: string) => void;
}) {
  const t = useT();
  return (
    <View style={s.grid}>
      {HEROES.map((h) => {
        const open = heroOpen(h, scrolls);
        const on = value === h.id;
        return (
          <Pressable key={h.id} accessibilityRole="button" accessibilityState={{ selected: on, disabled: !open || disabled }}
            disabled={!open || disabled || on} onPress={() => onPick(h.id)} style={[s.card, on && s.on]}>
            <HeroFace id={h.id} size={76} dim={!open} />
            <Text style={s.name}>{open ? t(h.name) : "🔒 ???"}</Text>
            <Text style={s.who}>{t(open ? h.who : `Meet them in ${CHAPTERS.find((c) => c.id === h.from)?.name}`)}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 12 },
  card: { width: "48%", alignItems: "center", padding: 10, borderRadius: 18, backgroundColor: PALETTE.white, borderWidth: 2, borderColor: PALETTE.goldBorder },
  on: { borderColor: PALETTE.leafGreen, backgroundColor: PALETTE.leafBg, borderWidth: 3 },
  name: { fontSize: 15, lineHeight: 24, fontWeight: "900", color: PALETTE.maroon, marginTop: 6, textAlign: "center" },
  who: { fontSize: 13, lineHeight: 20, color: PALETTE.inkMuted, textAlign: "center", marginTop: 2 },
});
