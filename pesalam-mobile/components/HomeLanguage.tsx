import React, { createContext, useContext, useMemo } from "react";
import { Pressable, Text } from "react-native";
import { speakHome } from "../lib/api";
import { homeOf, type Home as Pack } from "../lib/home";
import type { HomeLanguage } from "../lib/progress";
import { romanise } from "../lib/roman";
import { PALETTE } from "../lib/theme";

/** The language the learner already speaks. Tamil sounds are written in its letters everywhere. */
const Home = createContext<HomeLanguage>("en");
/** Whether this screen is fully translated. Others stay in English, so no screen mixes the two. */
const Covered = createContext(false);

export const HomeProvider = Home.Provider;
export const InHomeLanguage = ({ on = true, children }: { on?: boolean; children: React.ReactNode }) => <Covered.Provider value={on}>{children}</Covered.Provider>;
/** The learner’s language, or nothing when it is English. */
export const useHome = (): Pack | undefined => homeOf(useContext(Home));

const same = (en: string) => en;
/** Turns the app’s English into the learner’s language, where this screen has it. */
export function useT(): (en: string) => string {
  const home = useHome(), covered = useContext(Covered);
  return home && covered ? home.t : same;
}
/** How a Tamil word sounds, in letters the learner can read. `roman` is the hand-made spelling, when there is one. */
export function useSound(): (ta: string, roman?: string) => string {
  const home = useHome();
  return useMemo(() => home?.sound ?? ((ta: string, roman?: string) => roman ?? romanise(ta)), [home]);
}

/** Kili explains aloud in the learner’s language. */
export function KiliSays({ text }: { text: string }) {
  const home = useHome();
  if (!home) return null;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={home.ui.hearLabel} onPress={() => void speakHome(text, home)}
      style={{ alignSelf: "flex-start", minHeight: 44, justifyContent: "center", borderRadius: 14, backgroundColor: PALETTE.indigoBg, paddingHorizontal: 14 }}>
      <Text style={{ color: PALETTE.indigo, fontWeight: "800", fontSize: 15, lineHeight: 24 }}>🦜 {home.ui.hear}</Text>
    </Pressable>
  );
}
