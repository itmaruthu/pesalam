import React from "react";
import { Text, View } from "react-native";
import { doneIn, isOpen, LEVELS } from "../../lib/grammar/levels";
import { raw, type Grammar } from "../../lib/grammar/lessons";
import { PALETTE } from "../../lib/theme";
import { Choice, p } from "../challenges/Parts";

/** The levels in order. A level opens when the one before it is finished; inside a level any module can be opened. */
export function GrammarHome({ grammar, onModule, onVowels, onCards }: { grammar: Grammar; onModule: (id: string) => void; onVowels: () => void; onCards: () => void }) {
  return (
    <View style={{ gap: 10 }}>
      <Text style={{ fontSize: 23, lineHeight: 32, fontWeight: "900", color: PALETTE.maroon }}>இலக்கணம் · Grammar</Text>
      {LEVELS.map((level, i) => {
        const done = doneIn(grammar, i), total = level.modules.length;
        const next = level.modules.find((m) => !grammar.done.includes(m.id));
        if (!isOpen(grammar, i)) {
          const before = LEVELS[i - 1].modules.length, have = doneIn(grammar, i - 1);
          return (
            <View key={level.title} accessible accessibilityLabel={`${level.title}, locked. Finish Level ${i} to open it. ${have} of ${before} done.`} style={[p.card, { marginTop: 14, backgroundColor: PALETTE.ivorySoft }]}>
              <Text style={p.choiceTitle}>🔒 {level.title}</Text>
              <Text style={p.en}>Finish all {before} lessons of Level {i} to open it.</Text>
              <View style={{ height: 10, borderRadius: 5, backgroundColor: PALETTE.disabled, overflow: "hidden", marginTop: 6 }}><View style={{ height: 10, width: `${(have / before) * 100}%`, backgroundColor: PALETTE.leafGreen }} /></View>
              <Text style={[p.tip, { textAlign: "left" }]}>{have}/{before} done. Next up: {level.modules.map((m) => m.icon).join(" ")}</Text>
            </View>
          );
        }
        return (
          <View key={level.title} style={{ gap: 10, marginTop: i ? 14 : 0 }}>
            <View>
              <Text style={{ fontSize: 18, lineHeight: 26, fontWeight: "900", color: PALETTE.ink }}>{level.title}</Text>
              <Text style={[p.tip, { textAlign: "left" }]}>{level.note} {done}/{total} done.</Text>
            </View>
            {level.modules.map((m) => (
              <Choice key={m.id} icon={m.icon} title={`${m.order}. ${m.en}`} text={m.ta} onPress={() => onModule(m.id)}
                right={grammar.done.includes(m.id) ? `✓ ${grammar.best[m.id]}%` : m === next ? "▶ Next" : undefined} />
            ))}
            {i === 0 && <Choice icon="🥁" title="Beat & Stretch: the 12 vowels" text="உயிரெழுத்துகள் · tap, hold and play" right={grammar.vowels ? "✓ Mastered" : undefined} onPress={onVowels} />}
            {i === 0 && <Choice icon="🃏" title="Bonus: one-letter words" text="ஓரெழுத்து ஒருமொழி · swipe cards" right={`${grammar.known.length}/${raw.flash.length}`} onPress={onCards} />}
          </View>
        );
      })}
    </View>
  );
}
