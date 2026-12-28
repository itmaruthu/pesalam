import React, { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { PALETTE } from "../lib/theme";
import { playSfx } from "../lib/sfx";
import { FloatingBob, ReactionPop } from "./MotionPrimitives";

export type KiliMood = "idle" | "happy" | "cheering" | "giggle" | "listening" | "proud";

const MOOD_META: Record<KiliMood, { badge: string; border: string; bg: string }> = {
  idle: { badge: "🦜", border: PALETTE.goldBorder, bg: PALETTE.white },
  happy: { badge: "✨", border: PALETTE.gold, bg: "#FFFDF7" },
  cheering: { badge: "🎉", border: PALETTE.leafGreen, bg: PALETTE.leafBg },
  giggle: { badge: "🤭", border: PALETTE.coral, bg: "#FFF5F2" },
  listening: { badge: "🎧", border: PALETTE.indigo, bg: PALETTE.indigoBg },
  proud: { badge: "🏆", border: PALETTE.gold, bg: PALETTE.ivoryMission },
};

export function KiliBanner({
  line,
  mood = "idle",
  size = 72,
  onPress,
  hint,
}: {
  line: string;
  mood?: KiliMood;
  size?: number;
  onPress?: () => void;
  hint?: string;
}) {
  const meta = MOOD_META[mood];
  const [pokeKey, setPokeKey] = useState(0);

  const handlePress = () => {
    playSfx("tap");
    setPokeKey((k) => k + 1);
    onPress?.();
  };

  return (
    <Pressable onPress={handlePress}>
      <View style={s.row}>
        <ReactionPop triggerKey={pokeKey}>
          <FloatingBob amplitude={mood === "cheering" ? 7 : 4} duration={mood === "cheering" ? 850 : 1600}>
            <View style={s.avatarWrap}>
              <Image
                source={require("../assets/kili-small.png")}
                style={{
                  width: size,
                  height: size,
                  borderRadius: size / 2,
                  borderWidth: 3,
                  borderColor: meta.border,
                }}
              />
              <View style={s.moodPill}>
                <Text style={s.moodText}>{meta.badge}</Text>
              </View>
            </View>
          </FloatingBob>
        </ReactionPop>

        <View style={[s.bubble, { borderColor: meta.border, backgroundColor: meta.bg }]}>
          <Text style={s.bubbleText}>{line}</Text>
          {!!hint && <Text style={s.hintText}>{hint}</Text>}
        </View>
      </View>
    </Pressable>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12, marginVertical: 8 },
  avatarWrap: { position: "relative" },
  moodPill: {
    position: "absolute",
    right: -4,
    bottom: -2,
    backgroundColor: PALETTE.white,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: PALETTE.goldBorder,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  moodText: { fontSize: 13 },
  bubble: {
    flex: 1,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderRadius: 20,
    padding: 12,
  },
  bubbleText: { color: PALETTE.ink, fontWeight: "700", lineHeight: 20 },
  hintText: { color: PALETTE.maroon, fontSize: 11, fontWeight: "800", marginTop: 4 },
});
