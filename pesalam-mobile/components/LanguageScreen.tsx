import React from "react";
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { HOMES } from "../lib/home";
import { HOME_LANGUAGES, type HomeLanguage } from "../lib/progress";
import { PALETTE } from "../lib/theme";

/** The first letter a child learns in each script, on the coin that stands for the language. */
export const COIN: Record<HomeLanguage, { letter: string; name: string; line: string; bg: string }> = {
  en: { letter: "A", name: "English", line: "Learn Tamil from English", bg: PALETTE.indigo },
  hi: { letter: "अ", name: HOMES.hi.name, line: "हिन्दी से तमिल सीखें", bg: "#B4501A" },
  te: { letter: "అ", name: HOMES.te.name, line: "తెలుగు నుండి తమిళం నేర్చుకోండి", bg: "#1D6B43" },
  kn: { letter: "ಅ", name: HOMES.kn.name, line: "ಕನ್ನಡದಿಂದ ತಮಿಳು ಕಲಿಯಿರಿ", bg: "#9E2135" },
  ml: { letter: "അ", name: HOMES.ml.name, line: "മലയാളത്തിൽ നിന്ന് തമിഴ് പഠിക്കൂ", bg: "#11606B" },
};

/** The first screen: which language to learn Tamil from. Everything after it follows this choice. */
export function LanguageScreen({ value, onPick, onClose }: { /** Set when changing it later. */ value?: HomeLanguage; onPick: (home: HomeLanguage) => void; onClose?: () => void }) {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: PALETTE.ivory }} contentContainerStyle={s.page}>
      {onClose && <Pressable accessibilityRole="button" accessibilityLabel="Close" style={s.close} onPress={onClose}><Text style={s.closeText}>✕</Text></Pressable>}
      <Image accessible={false} source={require("../assets/kili-small.png")} style={s.kili} />
      <Text style={s.hello}>வணக்கம்!</Text>
      <Text accessibilityRole="header" style={s.ask}>Which language do you know best?</Text>
      <View accessibilityRole="radiogroup" accessibilityLabel="Which language do you know best?" style={{ alignSelf: "stretch", gap: 12, marginTop: 22 }}>
        {HOME_LANGUAGES.map((id) => {
          const c = COIN[id], on = value === id;
          return (
            <Pressable key={id} accessibilityRole="radio" accessibilityState={{ checked: on }} accessibilityLabel={c.name} onPress={() => onPick(id)}
              style={({ pressed }) => [s.row, on && { borderColor: c.bg }, pressed && { transform: [{ translateY: 3 }], borderBottomWidth: 2, marginBottom: 3 }]}>
              <View style={[s.coin, { backgroundColor: c.bg }]}><Text style={s.letter}>{c.letter}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={s.name}>{c.name}</Text>
                <Text style={s.line}>{c.line}</Text>
              </View>
              {on && <Text style={[s.tick, { color: c.bg }]}>✓</Text>}
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flexGrow: 1, width: "100%", maxWidth: 480, alignSelf: "center", alignItems: "center", justifyContent: "center", paddingHorizontal: 20, paddingTop: Platform.OS === "web" ? 24 : 56, paddingBottom: 32 },
  close: { position: "absolute", left: 8, top: Platform.OS === "web" ? 12 : 44, width: 48, height: 48, alignItems: "center", justifyContent: "center" },
  closeText: { fontSize: 21, fontWeight: "900", color: PALETTE.ink },
  kili: { width: 84, height: 84, borderRadius: 42 },
  hello: { fontSize: 36, lineHeight: 54, fontWeight: "900", color: PALETTE.maroon, marginTop: 6 },
  ask: { fontSize: 18, lineHeight: 27, color: PALETTE.ink, textAlign: "center" },
  row: { flexDirection: "row", alignItems: "center", gap: 14, minHeight: 80, borderRadius: 20, borderWidth: 2, borderBottomWidth: 5, borderColor: PALETTE.goldBorder, backgroundColor: PALETTE.white, paddingHorizontal: 12, paddingVertical: 8 },
  coin: { width: 56, height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center" },
  letter: { color: PALETTE.white, fontSize: 28, lineHeight: 44, fontWeight: "900" },
  name: { fontSize: 20, lineHeight: 32, fontWeight: "900", color: PALETTE.ink },
  line: { fontSize: 14, lineHeight: 22, color: PALETTE.inkMuted },
  tick: { fontSize: 24, fontWeight: "900", paddingRight: 4 },
});
