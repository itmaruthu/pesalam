import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import type { Question } from "../../lib/grammar/quiz";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { p } from "../challenges/Parts";
import { useT } from "../HomeLanguage";
import { BouncyButton } from "../MotionPrimitives";
import { b } from "./Bits";

/** One question at a time. The reason is shown after every answer, right or wrong. */
export function QuizRunner({ questions, onDone }: { questions: Question[]; onDone: (percent: number) => void }) {
  const t = useT();
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [right, setRight] = useState(0);
  const q = questions[at], [before, after] = t(q.blank ?? "").split("___");
  const good = pick === q.answer;
  return (
    <View style={{ gap: 10 }}>
      <Text style={b.label}>{t(`QUESTION ${at + 1} OF ${questions.length}`)}</Text>
      <Text style={p.lead}>{t(q.ask)}</Text>
      {!!q.show && <View style={p.card}><Text style={[b.ta, b.center]}>{t(q.show)}</Text></View>}
      {!!q.blank && <View style={p.card}><Text style={[b.ta, b.center]}>
        {before}
        <Text style={{ color: !pick ? PALETTE.inkMuted : good ? PALETTE.leafDark : PALETTE.error }}>{pick ?? "____"}</Text>
        {after}
      </Text></View>}
      {q.options.map((o) => {
        const isRight = !!pick && o === q.answer, isWrong = pick === o && !good;
        return (
          <Pressable key={o} accessibilityRole="button" accessibilityState={{ disabled: !!pick, selected: pick === o }} disabled={!!pick} style={[b.option, isRight && b.right, isWrong && b.wrong]}
            onPress={() => { setPick(o); playSfx(o === q.answer ? "win" : "wrong"); if (o === q.answer) setRight(right + 1); }}>
            <Text style={{ fontSize: 18, lineHeight: 28, fontWeight: "800", color: PALETTE.ink }}>{isRight ? "✓ " : isWrong ? "✕ " : ""}{t(o)}</Text>
          </Pressable>
        );
      })}
      {pick && <>
        <View accessibilityLiveRegion="polite" style={[p.card, good && p.mine]}>
          <Text style={[p.choiceTitle, { color: good ? PALETTE.leafDark : PALETTE.maroon }]}>{t(good ? "சரி! Correct" : `The answer is ${q.answer}`)}</Text>
          <Text style={p.lead}>{t(q.why)}</Text>
        </View>
        <BouncyButton color={PALETTE.maroon} lipColor={PALETTE.maroonDark}
          onPress={() => { if (at < questions.length - 1) { setAt(at + 1); setPick(null); } else onDone(Math.round((right / questions.length) * 100)); }}>
          <Text style={p.go}>{t(at < questions.length - 1 ? "Next question →" : "See my score →")}</Text>
        </BouncyButton>
      </>}
    </View>
  );
}
