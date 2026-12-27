import React from "react";
import { Pressable, Text, View } from "react-native";
import { HOMES, type Home } from "../lib/home";
import type { HomeLanguage } from "../lib/progress";
import { PALETTE } from "../lib/theme";
import { Choice } from "./challenges/Parts";

const LANGUAGES: [HomeLanguage, string][] = [["en", "English"], ...Object.values(HOMES).map((h): [HomeLanguage, string] => [h.id, h.name])];

/** Which language to learn Tamil from. Each name is written in its own script. */
export function HomePicker({ value, onPick }: { value: HomeLanguage; onPick: (home: HomeLanguage) => void }) {
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
      {LANGUAGES.map(([id, name]) => (
        <Pressable key={id} accessibilityRole="radio" accessibilityState={{ checked: value === id }} accessibilityLabel={name} onPress={() => onPick(id)}
          style={{ flexGrow: 1, flexBasis: "28%", paddingHorizontal: 6, minHeight: 50, alignItems: "center", justifyContent: "center", borderRadius: 14, borderWidth: 2, borderBottomWidth: 4, borderColor: value === id ? PALETTE.indigo : PALETTE.goldBorder, backgroundColor: value === id ? PALETTE.indigoBg : PALETTE.white }}>
          <Text style={{ fontSize: 17, lineHeight: 26, fontWeight: "800", color: value === id ? PALETTE.indigo : PALETTE.ink }}>{value === id ? "✓ " : ""}{name}</Text>
        </Pressable>
      ))}
    </View>
  );
}

/** Everything that is fully in the learner’s language so far. */
export function HomeStart({ home, bridges, vowels, stars, lesson, quiz, pieces, visited, fee, onBridges, onVowels, onLetters, onLesson, onQuiz, onAdventure, onVisit }: {
  home: Home; bridges: number; vowels: number; stars: number; lesson: boolean; quiz: number; pieces: number; visited: boolean; fee: number;
  onBridges: () => void; onVowels: () => void; onLetters: () => void; onLesson: () => void; onQuiz: () => void; onAdventure: () => void; onVisit: () => void;
}) {
  const { ui } = home;
  const mark = (done: boolean) => (done ? `✓ ${ui.again}` : ui.fresh);
  const Head = ({ children }: { children: string }) => <Text style={{ fontSize: 16, lineHeight: 26, fontWeight: "900", color: PALETTE.maroon, marginTop: 4 }}>{children}</Text>;
  return (
    <View style={{ marginHorizontal: 12, marginBottom: 14, padding: 14, gap: 10, borderRadius: 22, borderWidth: 2, borderColor: PALETTE.indigo, backgroundColor: PALETTE.indigoBg }}>
      <Text style={{ fontSize: 20, lineHeight: 32, fontWeight: "900", color: PALETTE.indigo }}>{ui.from}</Text>
      <Choice icon="🌉" title={ui.bridges[0]} text={ui.bridges[1]} right={mark(bridges > 0)} onPress={onBridges} />
      <Head>{ui.alphabet}</Head>
      <Choice icon="🎵" title={ui.vowels[0]} text={ui.vowels[1]} right={mark(vowels > 0)} onPress={onVowels} />
      <Choice icon="🏝️" title={ui.islands[0]} text={ui.islands[1]} right={`⭐ ${stars}/31`} onPress={onLetters} />
      <Choice icon="🔤" title={ui.letters[0]} text={ui.letters[1]} right={mark(lesson)} onPress={onLesson} />
      <Choice icon="📜" title={ui.adventure[0]} text={ui.adventure[1]} right={`${pieces}/8`} onPress={onAdventure} />
      <Choice icon="⚡" title={ui.quiz[0]} text={ui.quiz[1]} right={`${quiz}/12`} onPress={onQuiz} />
      <Head>{ui.talk}</Head>
      <Choice icon="👵" title={ui.visit[0]} text={ui.visit[1]} right={visited ? `✓ ${ui.again}` : `👛 ${fee}`} onPress={onVisit} />
      <Text style={{ fontSize: 14, lineHeight: 22, color: PALETTE.ink }}>{ui.covered}</Text>
    </View>
  );
}
