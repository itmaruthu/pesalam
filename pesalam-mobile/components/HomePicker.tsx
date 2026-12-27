import React from "react";
import { Pressable, Text, View } from "react-native";
import type { HomeLanguage } from "../lib/progress";
import { PALETTE } from "../lib/theme";
import { Choice } from "./challenges/Parts";

const LANGUAGES: [HomeLanguage, string][] = [["en", "English"], ["hi", "हिन्दी"]];

/** Which language to learn Tamil from. Each name is written in its own script. */
export function HomePicker({ value, onPick }: { value: HomeLanguage; onPick: (home: HomeLanguage) => void }) {
  return (
    <View style={{ flexDirection: "row", gap: 10 }}>
      {LANGUAGES.map(([id, name]) => (
        <Pressable key={id} accessibilityRole="radio" accessibilityState={{ checked: value === id }} accessibilityLabel={name} onPress={() => onPick(id)}
          style={{ flex: 1, minHeight: 50, alignItems: "center", justifyContent: "center", borderRadius: 14, borderWidth: 2, borderBottomWidth: 4, borderColor: value === id ? PALETTE.indigo : PALETTE.goldBorder, backgroundColor: value === id ? PALETTE.indigoBg : PALETTE.white }}>
          <Text style={{ fontSize: 17, lineHeight: 26, fontWeight: "800", color: value === id ? PALETTE.indigo : PALETTE.ink }}>{value === id ? "✓ " : ""}{name}</Text>
        </Pressable>
      ))}
    </View>
  );
}

/** Everything that is fully in Hindi so far. */
export function HindiStart({ bridges, vowels, stars, lesson, quiz, pieces, visited, fee, onBridges, onVowels, onLetters, onLesson, onQuiz, onAdventure, onVisit }: {
  bridges: number; vowels: number; stars: number; lesson: boolean; quiz: number; pieces: number; visited: boolean; fee: number;
  onBridges: () => void; onVowels: () => void; onLetters: () => void; onLesson: () => void; onQuiz: () => void; onAdventure: () => void; onVisit: () => void;
}) {
  const mark = (done: boolean) => (done ? "✓ फिर से" : "नया");
  const Head = ({ children }: { children: string }) => <Text style={{ fontSize: 16, lineHeight: 26, fontWeight: "900", color: PALETTE.maroon, marginTop: 4 }}>{children}</Text>;
  return (
    <View style={{ marginHorizontal: 12, marginBottom: 14, padding: 14, gap: 10, borderRadius: 22, borderWidth: 2, borderColor: PALETTE.indigo, backgroundColor: PALETTE.indigoBg }}>
      <Text style={{ fontSize: 20, lineHeight: 32, fontWeight: "900", color: PALETTE.indigo }}>हिन्दी से तमिल</Text>
      <Choice icon="🌉" title="जो आप पहले से जानते हैं" text="4 आसान बातें, 4 सावधानियाँ" right={mark(bridges > 0)} onPress={onBridges} />
      <Head>वर्णमाला</Head>
      <Choice icon="🎵" title="तमिल के 12 स्वर" text="सुनें, बोलें और खेलें" right={mark(vowels > 0)} onPress={onVowels} />
      <Choice icon="🏝️" title="अक्षरों के द्वीप" text="31 अक्षर, 93 शब्द: सुनें, बोलें, लिखें" right={`⭐ ${stars}/31`} onPress={onLetters} />
      <Choice icon="🔤" title="अक्षर कैसे बनते हैं" text="व्यंजन, ஃ और 247 अक्षर, खेल और प्रश्न" right={mark(lesson)} onPress={onLesson} />
      <Choice icon="📜" title="किली की खोज" text="व्यंजन + स्वर जोड़ें, फिर शब्द बनाएँ" right={`${pieces}/8`} onPress={onAdventure} />
      <Choice icon="⚡" title="झटपट प्रश्न" text="12 सवाल, हर एक 12 सेकंड में" right={`${quiz}/12`} onPress={onQuiz} />
      <Head>बातचीत</Head>
      <Choice icon="👵" title="दादी के घर पहुँचना" text="पहली बातचीत, एक दृश्य में" right={visited ? "✓ फिर से" : `👛 ${fee}`} onPress={onVisit} />
      <Text style={{ fontSize: 14, lineHeight: 22, color: PALETTE.ink }}>ऊपर के सभी पाठ और सफ़र की सातों भूमियों के पाठ हिन्दी में हैं। कहानी-पत्र और बाकी ऐप अभी अंग्रेज़ी में हैं, पर तमिल का उच्चारण हर जगह हिन्दी अक्षरों में दिखेगा।</Text>
    </View>
  );
}
