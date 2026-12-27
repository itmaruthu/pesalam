import React, { useEffect, useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { stopSpeaking } from "../../lib/api";
import { PASS, type Activity, type Card, type Module } from "../../lib/grammar/lessons";
import { makeQuiz } from "../../lib/grammar/quiz";
import { HINDI_KEY } from "../../lib/devanagari";
import { ROMAN_KEY } from "../../lib/roman";
import { InHomeLanguage, useHome, useT } from "../HomeLanguage";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { Frame, p } from "../challenges/Parts";
import { BouncyButton, ConfettiBurst } from "../MotionPrimitives";
import { b, hear, RuleBox, Tip, TONE, WordTile } from "./Bits";
import { GrammarGames } from "./GrammarGames";
import { CallGame } from "./CallGame";
import { ChainBuilder } from "./ChainBuilder";
import { CompareBuilder } from "./CompareBuilder";
import { ReplyGame } from "./ReplyGame";
import { SentenceTransformer } from "./SentenceTransformer";
import { SlotMachine } from "./SlotMachine";
import { SpeechConverter } from "./SpeechConverter";
import { VowelMap } from "./VowelCards";
import { VowelPath } from "./VowelPath";
import { VoiceFlipper } from "./VoiceFlipper";
import { WordSpotter } from "./WordSpotter";
import { CommandTrainer } from "./CommandTrainer";
import { CountDetective } from "./CountDetective";
import { EndingAttacher } from "./EndingAttacher";
import { JoinArcade } from "./JoinArcade";
import { MoodSwitcher } from "./MoodSwitcher";
import { JoinGame } from "./JoinGame";
import { QuizRunner } from "./QuizRunner";
import { SentenceBuilder } from "./SentenceBuilder";
import { VerbMatcher } from "./VerbMatcher";

const ACTIVITY: Record<Activity, string> = {
  verbs: "Match the verb", sentence: "Build the sentence", join: "Join the words",
  mood: "Switch the mood", command: "Say it four ways", call: "Call their name!", ending: "Attach the ending", count: "One or many?", arcade: "Word-joiner arcade",
  chain: "Build the morning", transform: "Transform the sentence", slots: "Describing-word slots", compare: "Compare them", flip: "Flip it!", speech: "Speech bubbles", reply: "Answer eight ways", spot: "Spot the change",
};
/** These are for trying things out, so the page keeps its own Next button. */
const EXPLORE: Activity[] = ["verbs", "mood", "command", "transform", "flip", "speech"];

const PLAY: Record<Activity, (go: { onLock: (on: boolean) => void; onDone: () => void }) => React.ReactNode> = {
  verbs: () => <VerbMatcher />, sentence: (go) => <SentenceBuilder {...go} />, join: ({ onDone }) => <JoinGame onDone={onDone} />,
  mood: () => <MoodSwitcher />, command: () => <CommandTrainer />, call: ({ onDone }) => <CallGame onDone={onDone} />,
  ending: (go) => <EndingAttacher {...go} />, count: ({ onDone }) => <CountDetective onDone={onDone} />, arcade: ({ onDone }) => <JoinArcade onDone={onDone} />,
  chain: (go) => <ChainBuilder {...go} />, transform: () => <SentenceTransformer />, slots: ({ onDone }) => <SlotMachine onDone={onDone} />, compare: ({ onDone }) => <CompareBuilder onDone={onDone} />,
  flip: () => <VoiceFlipper />, speech: () => <SpeechConverter />, reply: ({ onDone }) => <ReplyGame onDone={onDone} />, spot: ({ onDone }) => <WordSpotter onDone={onDone} />,
};

/** One module, a small card at a time: the idea, the examples, a game where there is one, then the quiz. */
export function LessonViewer({ module: m, guide, vowels, onVowels, first, next, opened, onScore, onNext, onExit }: {
  module: Module; /** Show how to say each word in English letters. */ guide: boolean; /** Times the vowel path was finished. */ vowels: number; onVowels: () => void; first: boolean; next: Module | null; /** A level that this module has just opened. */ opened?: string; onScore: (percent: number) => void; onNext: () => void; onExit: () => void;
}) {
  const steps = useMemo(() => ["idea", ...m.cards.map((_, i) => i), ...(m.activity ? ["play"] : []), "games", "quiz", "score"] as (string | number)[], [m]);
  const home = useHome(), t = useT();
  const [at, setAt] = useState(0);
  const [tries, setTries] = useState(0);
  const [score, setScore] = useState(0);
  const [lock, setLock] = useState(false);
  const [paid] = useState(first);
  const [path, setPath] = useState(false);
  const quiz = useMemo(() => makeQuiz(m.id), [m, tries]);
  const step = steps[at];
  useEffect(() => () => void stopSpeaking(), [at]);
  const go = (to: number) => { setLock(false); setAt(to); };
  const forward = () => go(at + 1);
  const label = steps[at + 1] === "play" ? `${ACTIVITY[m.activity!]} →` : steps[at + 1] === "games" ? "🎮 Play the games →" : steps[at + 1] === "quiz" ? "Take the quiz →" : "Next →";
  const reading = step === "idea" || typeof step === "number" || (step === "play" && EXPLORE.includes(m.activity!));

  const card = typeof step === "number" ? m.cards[step] : null;
  if (path) return <InHomeLanguage><VowelPath run={vowels} guide={guide} fromMap exitLabel="On to the consonants →" onFinish={onVowels} onExit={(finished) => { setPath(false); if (finished) forward(); }} /></InHomeLanguage>;
  if (step === "games") return <GrammarGames id={m.id} title={t(barTitle(m.en))} guide={guide} onFinish={forward} onExit={() => go(at - 1)} />;

  return (
    <Frame key={at} title={`${m.icon} ${t(barTitle(m.en))}`} onExit={onExit} lock={lock}
      stage={<View accessible accessibilityLabel={`Step ${at + 1} of ${steps.length}`} style={{ flexDirection: "row", gap: 4 }}>
        {steps.map((x, i) => <View key={String(x)} style={{ flex: 1, height: 8, borderRadius: 4, backgroundColor: i <= at ? PALETTE.leafGreen : PALETTE.disabled }} />)}
      </View>}
      foot={reading ? <View style={{ flexDirection: "row", gap: 10 }}>
        {at > 0 && <Pressable accessibilityRole="button" accessibilityLabel="Previous card" style={[b.option, { width: 60, alignItems: "center" }]} onPress={() => go(at - 1)}><Text style={p.choiceTitle}>←</Text></Pressable>}
        <View style={{ flex: 1 }}><BouncyButton onPress={card?.path && !vowels ? () => setPath(true) : forward} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}><Text style={p.go}>{t(card?.path && !vowels ? "Learn them in pairs →" : label)}</Text></BouncyButton></View>
      </View> : null}>
      {step === "idea" && <>
        <Text style={p.big}>{m.ta}</Text>
        <Text style={[p.lead, b.center, { fontSize: 19, lineHeight: 28 }]}>{t(m.overview)}</Text>
        <RuleBox>{t(m.rule)}</RuleBox>
        <Text style={p.tip}>{t("Tap any Tamil word to hear it. 🗣️ is how people say it at home.")}</Text>
        {guide && <Text style={p.tip}>{home === "hi" ? HINDI_KEY : ROMAN_KEY}</Text>}
        <Pressable accessibilityRole="button" style={p.link} onPress={() => go(steps.indexOf("games"))}><Text style={p.linkText}>{t("🎮 Go straight to the games")}</Text></Pressable>
      </>}
      {card?.path && <>
        <VowelMap guide={guide} />
        <Pressable accessibilityRole="button" style={p.link} onPress={vowels ? () => setPath(true) : forward}><Text style={p.linkText}>{t(vowels ? "🔁 Play the vowel path again" : "Skip to the consonants")}</Text></Pressable>
      </>}
      {card && !card.path && <CardView guide={guide} card={card} tip={step === m.cards.length - 1 ? m.tip : undefined} />}
      {step === "play" && <>
        <Text style={p.big}>{ACTIVITY[m.activity!]}</Text>
        {PLAY[m.activity!]({ onLock: setLock, onDone: forward })}
      </>}
      {step === "quiz" && <QuizRunner key={tries} questions={quiz} onDone={(n) => { setScore(n); if (n >= PASS) playSfx("fanfare"); onScore(n); forward(); }} />}
      {step === "score" && <>
        {score >= PASS && <ConfettiBurst triggerKey={1} />}
        <Text style={{ fontSize: 64, textAlign: "center" }}>{score === 100 ? "🏆" : score >= PASS ? "🎉" : "🌱"}</Text>
        <Text style={p.big}>{t(score >= PASS ? "அருமை! Module complete" : "Almost there!")}</Text>
        <Text style={[p.lead, b.center]}>{t(`${Math.round((score / 100) * quiz.length)} of ${quiz.length} right`)}</Text>
        <Text style={p.tip}>{t(score >= PASS ? (paid ? "🪙 Reward saved in your bank." : "Good practice!") : "Look at the cards once more, then try new questions.")}</Text>
        {score >= PASS && !!opened && <RuleBox title="NEW LEVEL">🔓 {opened} is open!</RuleBox>}
        {score >= PASS && next && <BouncyButton onPress={onNext} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}><Text style={p.go}>Next: {next.icon} {next.en}</Text></BouncyButton>}
        {score < PASS && <BouncyButton onPress={() => { setTries(tries + 1); go(1); }} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}><Text style={p.go}>{t("See the cards again")}</Text></BouncyButton>}
        <Pressable accessibilityRole="button" style={p.link} onPress={() => { setTries(tries + 1); go(steps.indexOf("quiz")); }}><Text style={p.linkText}>{t("🔁 New questions")}</Text></Pressable>
        <Pressable accessibilityRole="button" style={p.link} onPress={onExit}><Text style={p.linkText}>{t("All grammar lessons")}</Text></Pressable>
      </>}
    </Frame>
  );
}

/** The bar has room for one short line. */
const barTitle = (en: string) => { const t = en.replace(/ \(.*\)/, ""); return t.length > 30 ? t.split(/\? | & /)[0] : t; };

function CardView({ card, tip, guide }: { card: Card; tip?: string; guide: boolean }) {
  const t = useT();
  return (
    <>
      <View><Text style={p.big}>{t(card.title)}</Text>{!!card.ta && <Text style={[p.lead, b.center, { fontWeight: "800" }]}>{card.ta}</Text>}</View>
      <RuleBox>{t(card.rule)}</RuleBox>
      {card.groups.map((g, i) => {
        const tone = TONE[g.tone];
        return (
          <View key={i} style={{ backgroundColor: tone.bg, borderRadius: 18, padding: 12, gap: 8 }}>
            <Text style={{ fontSize: 16, lineHeight: 24, fontWeight: "900", color: tone.ink }}>{g.ta ? `${g.ta} · ` : ""}{t(g.en)}</Text>
            {g.endings && <Text style={[b.en, { color: tone.ink, fontWeight: "800" }]}>{card.ta === "காலம்" ? "Markers" : "Endings"}: {g.endings.join(", ")}</Text>}
            <View style={b.wrap}>
              {g.examples.map((e) => card.look === "letters"
                ? <Pressable key={e.ta} accessibilityRole="button" accessibilityLabel={`Hear ${e.ta}`} style={[b.tile, { minWidth: 50, alignItems: "center" }]} onPress={() => hear(e.ta)}><Text style={[b.ta, { color: tone.ink }]}>{e.ta}</Text></Pressable>
                : <WordTile key={e.ta} word={e} tone={g.tone} guide={guide} old={card.old || g.old} />)}
            </View>
          </View>
        );
      })}
      {tip && <Tip>{t(tip)}</Tip>}
    </>
  );
}
