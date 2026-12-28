import { Alphabet } from "./components/Alphabet";
import { Adventure } from "./components/Adventure";
import { Rapids as RiverGame } from "./components/Rapids";
import { crossRiver, finishQuest, earnLetter } from "./lib/progress";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AppState, Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UNITS, type Phrase, type Unit } from "./lib/lessons";
import { CHAPTERS, BEATS, beatsSeen, lessonOpen, nextStep as findNextStep, nodeDone, type Chapter } from "./lib/story";
import {
  buy, canStart, finishLand, LESSON_FEE, openPurse, payForLesson, REWARD, rewardLesson, wearAvatar,
} from "./lib/bank";
import { ACCOUNT_KEY, GUEST, loadCloud, saveCloud, type Account } from "./lib/account";
import {
  adjustConfidence,
  finishTalk,
  coins,
  completeFamilyMission,
  completeNode,
  createInitialProgress,
  earnSkill,
  getDuePhrases,
  localDateKey,
  migrateProgress,
  recordActivity,
  STORAGE_KEY,
  updateSrs,
  type HomeLanguage,
  type ProgressState,
} from "./lib/progress";
import { buildNodeExercises, buildReviewExercises, type Exercise } from "./lib/exercises";
import { KILI_HOME_QUIPS, pickQuip } from "./lib/kiliQuips";
import { playSfx, setSfxMuted } from "./lib/sfx";
import { PALETTE } from "./lib/theme";
import { KiliBanner, type KiliMood } from "./components/KiliBanner";
import { LessonRunner } from "./components/LessonRunner";
import type { PlaceId } from "./components/stage/Places";
import { soundLog } from "./lib/audio";
import { SoundNotice } from "./components/SoundNotice";
import { TalkTab } from "./components/TalkTab";
import { TalkRunner } from "./components/TalkRunner";
import { PaattiChat } from "./components/challenges/PaattiChat";
import { TwisterRace } from "./components/challenges/TwisterRace";
import { SecretMessage } from "./components/challenges/SecretMessage";
import { GrammarHome } from "./components/grammar/GrammarHome";
import { ROMAN_KEY } from "./lib/roman";
import { LessonViewer } from "./components/grammar/LessonViewer";
import { VowelPath } from "./components/grammar/VowelPath";
import { FlashDeck } from "./components/grammar/FlashDeck";
import { saveQuiz } from "./lib/grammar/lessons";
import { ALL_MODULES, isOpen, LEVELS, moduleAfter } from "./lib/grammar/levels";
import { chatsLeft, countChat, keepBest, type ChallengeId } from "./lib/challenges";
import { nextTalk, talkNode, TALKS, TALK_PHRASES, type Talk } from "./lib/talks";
import { EXAMPLE_LIST } from "./lib/examples";
import { BankTab } from "./components/BankTab";
import { EmptyPurse } from "./components/EmptyPurse";
import { HeroFace } from "./components/HeroFace";
import { LessonEnding } from "./components/LessonEnding";
import { StoryScroll } from "./components/StoryScroll";
import { LostVerse, StoryJournal, StoryTrail } from "./components/StoryTrail";
import { Beginning, Front } from "./components/Welcome";
import { Bridges } from "./components/Bridges";
import { HomeProvider, InHomeLanguage, useSound } from "./components/HomeLanguage";
import { HomeStart, HomePicker } from "./components/HomePicker";
import { HOMES, homeOf } from "./lib/home";
import { FamilyTab } from "./components/FamilyTab";
import { ProfileTab } from "./components/ProfileTab";
import { MangoCatchGame } from "./components/MangoCatchGame";
import { EzhuthuGame } from "./components/EzhuthuGame";
import { BouncyButton, ConfettiBurst } from "./components/MotionPrimitives";

type TabId = "learn" | "speak" | "bank" | "family" | "profile";
type LearnMode = "adventure" | "trail" | "mango" | "ezhuthu" | "olai" | "grammar";
type ActiveSession =
  | { kind: "node"; unit: Unit; phraseIdx: number; exercises: Exercise[]; reward?: number }
  | { kind: "scroll"; chapter: Chapter; replay: boolean }
  | { kind: "talk"; talk: Talk; replay: boolean }
  | { kind: "challenge"; id: ChallengeId }
  | { kind: "grammar"; id: string }
  | { kind: "bridges" }
  | { kind: "review"; exercises: Exercise[] };

const sandboxRun = typeof location !== "undefined" && location.search === "?adventure-test";
const progressKey = (account: Account) => (account.id === GUEST.id ? STORAGE_KEY : `${STORAGE_KEY}:${account.id}`);
const readSaved = async (key: string): Promise<ProgressState | null> => {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? migrateProgress(JSON.parse(raw)) : null;
  } catch {
    return null; // Malformed or unavailable storage: start fresh.
  }
};

soundLog("app loaded, sound build 3");

/** The app, with a notice on top of every screen when a voice cannot be heard. */
export default function App() {
  const [home, setHome] = useState<HomeLanguage>("en");
  return <HomeProvider value={home}><View style={{ flex: 1 }}><PesalamApp onHome={setHome} /><SoundNotice /></View></HomeProvider>;
}

function PesalamApp({ onHome }: { onHome: (home: HomeLanguage) => void }) {
  const sound = useSound();
  const [account, setAccount] = useState<Account | null>(sandboxRun ? GUEST : null);
  const [broke, setBroke] = useState(false);
  const [, wake] = useState(0);
  const [progress, setProgress] = useState<ProgressState>(createInitialProgress);
  useEffect(() => onHome(progress.prefs.home), [progress.prefs.home]);
  const home = homeOf(progress.prefs.home);
  const t = (en: string) => (home ? home.t(en) : en);
  const pickHome = (home: HomeLanguage) => setProgress((prev) => ({ ...prev, prefs: { ...prev.prefs, home } }));
  const [letters, showLetters] = useState(false);
  const [river, showRiver] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [tab, setTab] = useState<TabId>("learn");
  const [learnMode, setLearnMode] = useState<LearnMode>("trail");
  const [session, setSession] = useState<ActiveSession | null>(null);
  const [quipIdx, setQuipIdx] = useState(0);
  const [muted, setMuted] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);

  useEffect(() => {
    if (sandboxRun) {
      setProgress((prev) => wearAvatar(prev, "rajaraja"));
      setHydrated(true);
      return;
    }
    void (async () => {
      try {
        const raw = await AsyncStorage.getItem(ACCOUNT_KEY);
        const saved = raw ? (JSON.parse(raw) as Account) : null;
        if (saved?.id) {
          setProgress((await readSaved(progressKey(saved))) ?? createInitialProgress());
          setAccount(saved);
        }
      } catch {
        // No usable account: show the login screen.
      } finally {
        setHydrated(true);
      }
    })();
  }, []);

  async function enter(next: Account) {
    let mine = await readSaved(progressKey(next));
    if (!mine && next.id !== GUEST.id) {
      // Someone who tried the app first keeps what they learned.
      mine = await readSaved(STORAGE_KEY);
      if (mine) await AsyncStorage.removeItem(STORAGE_KEY);
    }
    const cloud = await loadCloud(next);
    const copy = cloud ? migrateProgress(cloud) : null;
    if (copy && copy.xp >= (mine?.xp ?? 0)) mine = copy; // XP only grows, so the larger one is newer.
    await AsyncStorage.setItem(ACCOUNT_KEY, JSON.stringify(next)).catch(() => {});
    // The language chosen on the first screen comes along.
    const start = mine ?? createInitialProgress(), home = progress.prefs.home;
    setProgress(home === "en" ? start : { ...start, prefs: { ...start.prefs, home } });
    setAccount(next);
  }

  async function leave() {
    if (account) await saveCloud(account, progress).catch(() => {});
    await AsyncStorage.removeItem(ACCOUNT_KEY).catch(() => {});
    setAccount(null);
    setProgress(createInitialProgress());
    setTab("learn");
    setLearnMode("trail");
  }

  useEffect(() => {
    if (sandboxRun || !hydrated || !account) return;
    AsyncStorage.setItem(progressKey(account), JSON.stringify(progress)).catch(() => {});
    const timer = setTimeout(() => void saveCloud(account, progress).catch(() => {}), 4000);
    return () => clearTimeout(timer);
  }, [progress, hydrated, account]);

  // Notice a new day when the app comes back to the front.
  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => { if (state === "active") wake((n) => n + 1); });
    return () => sub.remove();
  }, []);

  const pool = useMemo(() => {
    const lessons = UNITS.flatMap((u) => u.phrases);
    const known = new Set(lessons.map((p) => p.ta));
    // A few sentences appear in more than one place.
    const more = (list: Phrase[]) => list.filter((p) => !known.has(p.ta) && known.add(p.ta));
    const talks = more(TALK_PHRASES);
    return { all: [...lessons, ...talks, ...more(EXAMPLE_LIST)], core: new Set([...lessons, ...talks].map((p) => p.ta)) };
  }, []);
  const allPhrases = pool.all;
  const today = localDateKey();
  useEffect(() => {
    if (account && progress.avatar.id) setProgress((prev) => openPurse(prev, today));
  }, [today, account, progress.avatar.id]);
  const paying = useRef(false); // A quick double tap must not start twice.
  useEffect(() => { paying.current = false; }, [session]);
  const duePhrases = useMemo(
    () => getDuePhrases(progress, allPhrases, today),
    [progress, allPhrases, today]
  );

  const step = useMemo(() => findNextStep(progress), [progress.doneNodes, progress.doneUnits, progress.scrolls]);

  function startNode(unit: Unit, phraseIdx: number) {
    const node = `${unit.id}:${phraseIdx}`;
    if (paying.current || !lessonOpen(progress, unit.id, phraseIdx)) return;
    if (!canStart(progress, node)) return setBroke(true);
    paying.current = true;
    playSfx("tap");
    setBroke(false);
    setProgress((prev) => payForLesson(prev, node, localDateKey()));
    setSession({
      kind: "node",
      unit,
      phraseIdx,
      exercises: buildNodeExercises(unit, phraseIdx, UNITS,
        // Repeating a lesson brings its sentences back in other exercises.
        nodeDone(progress, unit.id, phraseIdx) ? 1 + Math.floor(Math.random() * 9) : 0),
    });
  }

  function openScroll(chapter: Chapter) {
    playSfx("tap");
    setSession({ kind: "scroll", chapter, replay: progress.scrolls.includes(chapter.id) });
  }

  function startTalk(talk: Talk) {
    const node = talkNode(talk.id);
    const replay = progress.talks.includes(talk.id);
    if (paying.current) return;
    if (!replay && !canStart(progress, node)) { setSession(null); return setBroke(true); }
    paying.current = true;
    playSfx("tap");
    setBroke(false);
    if (!replay) setProgress((prev) => payForLesson(prev, node, localDateKey()));
    setSession({ kind: "talk", talk, replay });
  }

  /** The first win pays the lesson reward; later ones are practice. */
  function winChallenge(id: string) {
    setProgress((prev) => {
      const day = localDateKey();
      if (prev.challenges.won.includes(id)) return recordActivity(prev, 10, day);
      const paid = rewardLesson(recordActivity(prev, 40, day), id, true, day);
      return { ...paid, challenges: { ...paid.challenges, won: [...paid.challenges.won, id] } };
    });
  }

  function scoreGrammar(id: string, percent: number) {
    setProgress((prev) => {
      const day = localDateKey(), grammar = saveQuiz(prev.grammar, id, percent);
      const first = grammar.done.length > prev.grammar.done.length;
      const next = recordActivity(prev, first ? 40 : 10, day);
      return { ...(first ? rewardLesson(next, `grammar:${id}`, true, day) : next), grammar };
    });
  }

  /** The vowel path pays like a lesson the first time. */
  function finishVowels() {
    setProgress((prev) => {
      const day = localDateKey(), first = !prev.grammar.vowels;
      const next = recordActivity(prev, first ? 40 : 10, day);
      return { ...(first ? rewardLesson(next, "grammar:vowels", true, day) : next), grammar: { ...prev.grammar, vowels: prev.grammar.vowels + 1 } };
    });
  }

  /** Tamil from Hindi pays like a lesson the first time. */
  function finishBridges() {
    setProgress((prev) => {
      const day = localDateKey(), next = recordActivity(prev, prev.bridges ? 10 : 40, day);
      return { ...(prev.bridges ? next : rewardLesson(next, "bridges:hi", true, day)), bridges: prev.bridges + 1 };
    });
  }

  function goOn() {
    if (!step) return setSession(null);
    if (step.kind === "scroll") return openScroll(step.chapter);
    if (!canStart(progress, `${step.unit.id}:${step.index}`)) setSession(null);
    startNode(step.unit, step.index);
  }

  function startReview() {
    const exercises = buildReviewExercises(duePhrases, allPhrases, 5);
    if (!exercises.length) return;
    playSfx("tap");
    setSession({ kind: "review", exercises });
  }

  function handleRecordResult(phrase: Phrase, result: "pass" | "close" | "miss") {
    setProgress((prev) => {
      // Ten examples a lesson would flood the review, so only the ones that were missed come back.
      const skip = result !== "miss" && !pool.core.has(phrase.ta) && !prev.srs[phrase.ta];
      const nextSrs = skip ? prev : updateSrs(prev, phrase.ta, result, localDateKey());
      const delta = result === "pass" ? 6 : result === "close" ? 3 : -5;
      return adjustConfidence(nextSrs, delta);
    });
  }

  function handleFinishSession(earnedXp: number) {
    if (!session || session.kind === "scroll" || session.kind === "talk" || session.kind === "challenge" || session.kind === "grammar" || session.kind === "bridges") return;
    const nowKey = localDateKey();
    if (session.kind === "node") {
      const nodeId = `${session.unit.id}:${session.phraseIdx}`;
      const first = !nodeDone(progress, session.unit.id, session.phraseIdx);
      setSession({ ...session, reward: first ? REWARD.lesson : REWARD.replay });
      setProgress((prev) =>
        completeNode(
          recordActivity(rewardLesson(prev, nodeId, first, nowKey), earnedXp, nowKey),
          session.unit.id,
          nodeId,
          session.unit.phrases.length,
          20,
          nowKey
        )
      );
    } else {
      setProgress((prev) => recordActivity(prev, earnedXp + 15, nowKey));
    }
  }

  function toggleMute() {
    const next = !muted;
    setMuted(next);
    setSfxMuted(next);
    if (!next) playSfx("tap");
  }

  if (!hydrated) return <View style={s.outer} />;
  if (!account) return <><StatusBar style="dark" /><InHomeLanguage><Front home={progress.prefs.home} onHome={pickHome} onAccount={enter} /></InHomeLanguage></>;
  if (!progress.avatar.id)
    return <InHomeLanguage><Beginning scrolls={progress.scrolls} onReady={(hero) => setProgress((prev) => wearAvatar(prev, hero))} /></InHomeLanguage>;

  if (letters) {
    return <InHomeLanguage><Alphabet stars={progress.letterStars} roman={progress.prefs.showRoman}
      back={()=>showLetters(false)}
      earn={letter=>setProgress(prev=>earnLetter(prev,letter,localDateKey()))}/></InHomeLanguage>;
  }

  if (river) {
    return <RiverGame progress={progress} openLetters={()=>showLetters(true)}
      finish={chapter => setProgress(prev => crossRiver(prev,chapter,localDateKey()))}
      leave={mode => { setTab("learn"); setLearnMode(mode); showRiver(false); }} />;
  }

  if (session?.kind === "scroll")
    return (
      <StoryScroll
        key={session.chapter.id}
        chapter={session.chapter}
        replay={session.replay}
        onFinish={() => setProgress((prev) =>
          finishLand(recordActivity(prev, session.replay ? 5 : 40, localDateKey()), session.chapter.id, session.chapter.name, localDateKey()))}
        onExit={() => setSession(null)}
      />
    );

  if (session?.kind === "talk") {
    const { talk, replay } = session;
    const next = nextTalk([...progress.talks, talk.id], talk.id);
    return (
      <InHomeLanguage on={talk.id === "visit"}>
      <TalkRunner
        key={talk.id}
        talk={talk}
        replay={replay}
        next={home ? null : next /* The next one is only in English so far. */}
        showRoman={progress.prefs.showRoman}
        onSpoke={(line, result) => {
          // "My name is…" is different for everyone, so it is not reviewed later.
          if (line.ta.endsWith("…")) return;
          handleRecordResult(line, result);
          setProgress((prev) => earnSkill(prev, "speak", line.ta));
        }}
        onWrote={(word) => setProgress((prev) => earnSkill(prev, "write", word))}
        onFinish={() => setProgress((prev) => {
          const day = localDateKey();
          return finishTalk(replay ? prev : rewardLesson(prev, talkNode(talk.id), true, day), talk.id, day);
        })}
        onNext={() => next && startTalk(next)}
        onExit={() => setSession(null)}
      />
      </InHomeLanguage>
    );
  }

  if (session?.kind === "challenge") {
    const { challenges, prefs } = progress;
    const leave = () => setSession(null);
    if (session.id === "paatti")
      return <PaattiChat won={challenges.won} left={chatsLeft(challenges, today)} showRoman={prefs.showRoman} onExit={leave}
        onStart={() => setProgress((prev) => ({ ...prev, challenges: countChat(prev.challenges, localDateKey()) }))}
        onWin={(id) => winChallenge(`paatti:${id}`)} />;
    if (session.id === "race")
      return <TwisterRace best={challenges.best} showRoman={prefs.showRoman} onExit={leave}
        onRun={(id, seconds) => {
          if (seconds) setProgress((prev) => ({ ...prev, challenges: keepBest(prev.challenges, id, seconds) }));
          winChallenge(`race:${id}`);
        }} />;
    return <SecretMessage won={challenges.won} showRoman={prefs.showRoman} onExit={leave} onWin={(id) => winChallenge(`secret:${id}`)} />;
  }

  if (session?.kind === "bridges")
    return <InHomeLanguage><Bridges home={home ?? HOMES.hi} guide={progress.prefs.showRoman} first={!progress.bridges} onFinish={finishBridges} onExit={() => setSession(null)} /></InHomeLanguage>;

  if (session?.kind === "grammar") {
    const { grammar } = progress;
    if (session.id === "cards")
      return <FlashDeck known={grammar.known} onExit={() => setSession(null)}
        onKnown={(ta) => setProgress((prev) => (prev.grammar.known.includes(ta) ? prev : { ...prev, grammar: { ...prev.grammar, known: [...prev.grammar.known, ta] } }))} />;
    if (session.id === "vowels")
      return <InHomeLanguage><VowelPath run={grammar.vowels} guide={progress.prefs.showRoman} exitLabel="Back to grammar" onFinish={finishVowels} onExit={() => setSession(null)} /></InHomeLanguage>;
    const module = ALL_MODULES.find((m) => m.id === session.id)!;
    const level = LEVELS.findIndex((l) => l.modules.includes(module));
    const opened = LEVELS[level + 1] && isOpen(grammar, level + 1) && !LEVELS[level + 1].modules.some((m) => grammar.done.includes(m.id)) ? LEVELS[level + 1] : null;
    // Finishing a level leads into the next one, whichever module was done last.
    const letterLesson = session.id === "mod_1_letters", translated = letterLesson && !!home;
    const next = translated ? null : opened ? opened.modules[0] : moduleAfter(grammar, session.id); // The next lesson is only in English so far.
    return <InHomeLanguage on={letterLesson}><LessonViewer key={session.id} module={module} guide={progress.prefs.showRoman} vowels={grammar.vowels} onVowels={finishVowels} opened={translated ? undefined : opened?.title} first={!grammar.done.includes(session.id)} next={next}
      onScore={(percent) => scoreGrammar(session.id, percent)} onExit={() => setSession(null)}
      onNext={() => next && setSession({ kind: "grammar", id: next.id })} /></InHomeLanguage>;
  }

  if (session) {
    const title =
      session.kind === "node"
        ? `${session.unit.title.split("·")[0].trim()} · ${session.phraseIdx + 1}/${session.unit.phrases.length}`
        : "SRS Review";
    const summaryPhrases =
      session.kind === "node" ? session.unit.phrases : duePhrases.slice(0, 3);

    return (
      <View style={s.root}>
        <StatusBar style="dark" />
        <InHomeLanguage><LessonRunner
          land={(session.kind === "node" ? CHAPTERS.find((c) => c.units.includes(session.unit.id))?.tinai ?? "Keezhadi" : "Sangam") as PlaceId}
          key={session.kind === "node" ? `${session.unit.id}:${session.phraseIdx}` : "review"}
          epilogue={session.kind === "node" ? (
            <LessonEnding
              reward={session.reward ?? 0}
              beat={BEATS[session.unit.id][session.phraseIdx]}
              next={step}
              onNext={goOn}
              onMap={() => setSession(null)}
            />
          ) : undefined}
          title={title}
          exercises={session.exercises}
          showRoman={progress.prefs.showRoman}
          dialect={progress.prefs.dialect}
          confidence={progress.confidence}
          summaryPhrases={summaryPhrases}
          onRecordResult={handleRecordResult}
          onSkill={(phrase, skill) => setProgress((prev) => earnSkill(prev, skill, phrase.ta))}
          onFinish={handleFinishSession}
          onExit={() => setSession(null)}
        /></InHomeLanguage>
      </View>
    );
  }

  const dailyPct = Math.min(100, Math.round((progress.dailyXp / progress.prefs.dailyGoalXp) * 100));
  const kiliMood: KiliMood = quipIdx % 2 === 1 ? "cheering" : "happy";

  return (
    <View style={s.outer}>
      <View style={s.page}>
        <StatusBar style="dark" />
        <ConfettiBurst triggerKey={confettiKey} />

        {/* Compact Top Gamified HUD */}
        <View style={s.top}>
          <Pressable accessibilityRole="button" accessibilityLabel="Your profile" onPress={() => setTab("profile")}>
            <HeroFace id={progress.avatar.id} size={46} />
          </Pressable>
          <View style={s.hudRow}>
            <View style={s.hudPill}><Text style={s.hudText} accessibilityLabel={`${progress.streak} day streak`}>🪔 {progress.streak}</Text></View>
            <Pressable accessibilityRole="button" accessibilityLabel={`Bank. Purse ${progress.bank.purse}, savings ${coins(progress)} kaasu`} hitSlop={8} style={s.hudPill} onPress={() => setTab("bank")}>
              <Text style={s.hudText}>👛 {progress.bank.purse}  🪙 {coins(progress)}</Text>
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel={muted ? "Turn sounds on" : "Turn sounds off"} hitSlop={8} style={s.hudPill} onPress={toggleMute}>
              <Text style={s.hudText}>{muted ? "🔇" : "🔊"}</Text>
            </Pressable>
          </View>
        </View>

        {broke && (
          <EmptyPurse
            progress={progress}
            due={duePhrases.length}
            onMeal={() => { setBroke(false); setProgress((prev) => buy(prev, "meal", localDateKey())); }}
            onReview={() => { setBroke(false); startReview(); }}
            onClose={() => setBroke(false)}
          />
        )}

        {tab === "bank" && <BankTab progress={progress} onBuy={(id) => setProgress((prev) => buy(prev, id, localDateKey()))} />}

        {tab === "speak" && (
          <TalkTab done={progress.talks} due={duePhrases.length} showRoman={progress.prefs.showRoman} onTalk={startTalk} onReview={startReview}
            challenges={progress.challenges} onChallenge={(id) => { playSfx("tap"); setSession({ kind: "challenge", id }); }} />
        )}

        {tab === "family" && (
          <FamilyTab
            progress={progress}
            onCompleteMission={(note) =>
              setProgress((prev) => completeFamilyMission(prev, note, localDateKey()))
            }
          />
        )}

        {tab === "profile" && (
          <ProfileTab
            progress={progress}
            onUpdatePrefs={(patch) =>
              setProgress((prev) => ({ ...prev, prefs: { ...prev.prefs, ...patch } }))
            }
            account={account}
            onAvatar={(id) => setProgress((prev) => wearAvatar(prev, id))}
            onLogOut={() => void leave()}
            // Starting over must not refill today's purse.
            onResetProgress={() => setProgress((prev) => {
              const fresh = createInitialProgress();
              return { ...fresh, bank: { ...fresh.bank, purse: prev.bank.purse, purseDate: prev.bank.purseDate } };
            })}
          />
        )}

        {tab === "learn" && (
          <ScrollView contentContainerStyle={{ paddingBottom: 110 }} showsVerticalScrollIndicator={false}>
            {/* Ways to learn */}
            <View style={s.modeBar}>
              {(
                [
                  ["trail", "🗺️\nJourney"],
                  ["grammar", "📘\nGrammar"],
                  ["olai", "📜\nStory"],
                  ["mango", "🥭\nCatch"],
                  ["ezhuthu", "⚡\nQuiz"],
                ] as [LearnMode, string][]
              ).map(([m, label]) => (
                <Pressable
                  key={m}
                  accessibilityRole="button"
                  accessibilityState={{ selected: learnMode === m }}
                  onPress={() => {
                    playSfx("tap");
                    setLearnMode(m);
                  }}
                  style={[s.modeTab, learnMode === m && s.modeTabActive]}
                >
                  <Text style={[s.modeText, learnMode === m && s.modeTextActive]}>{label.split("\n").map(t).join("\n")}</Text>
                </Pressable>
              ))}
            </View>

            {learnMode === "adventure" && (
              <InHomeLanguage><Adventure
                state={progress} update={setProgress}
                story={progress.adventure}
                collect={(letter) => setProgress(prev => prev.adventure.cards.includes(letter) ? prev : ({
                  ...prev,
                  adventure: { ...prev.adventure, cards: [...prev.adventure.cards, letter] },
                }))}
                finish={(index) => setProgress(prev => finishQuest(prev, index, localDateKey()))}
              /></InHomeLanguage>
            )}

            {learnMode === "trail" && (
              <InHomeLanguage>
                <View style={s.hero}>
                  <View style={s.heroTopRow}>
                    <Text style={s.heroBadge}>
                      {t("TODAY'S GOAL")} · {progress.dailyXp}/{progress.prefs.dailyGoalXp} XP
                    </Text>
                    <Text style={s.heroBadge}>🔥 {progress.confidence}%</Text>
                  </View>
                  <View style={s.goalTrack}>
                    <View style={[s.goalFill, { width: `${Math.max(6, dailyPct)}%` }]} />
                  </View>
                  <Text style={s.heroTitle}>{step ? `${step.chapter.icon} ${step.chapter.ta} · ${t(step.chapter.name)}` : t("📜 You restored the lost verse!")}</Text>
                  {step && <Text style={s.heroStory} numberOfLines={4}>{t(beatsSeen(progress, step.chapter).at(-1) ?? step.chapter.arrival)}</Text>}
                  <LostVerse scrolls={progress.scrolls} />
                  <View style={s.heroBtnRow}>
                    <View style={{ flex: 1 }}>
                      <BouncyButton onPress={() => (step ? goOn() : startReview())} color={PALETTE.gold} lipColor={PALETTE.goldDark}>
                        <Text style={s.quickPlayText}>
                          {!step ? t("🔁 Review") : step.kind === "scroll" ? t("📜 Open the scroll") :
                            `▶ ${sound(step.unit.phrases[step.index].ta, step.unit.phrases[step.index].roman)}${progress.bank.paid.includes(`${step.unit.id}:${step.index}`) ? "" : ` · 👛 ${LESSON_FEE}`}`}
                        </Text>
                      </BouncyButton>
                    </View>
                    <BouncyButton
                      onPress={() => showRiver(true)}
                      color={PALETTE.leafGreen}
                      lipColor={PALETTE.leafDark}
                      style={{ paddingHorizontal: 14 }}
                    >
                      <Text style={s.miniGameBtnText}>{t("🚣 Play")}</Text>
                    </BouncyButton>
                  </View>
                </View>

                <KiliBanner
                  mood={kiliMood}
                  line={t(pickQuip(KILI_HOME_QUIPS, quipIdx))}
                  hint={t("Tap Kili for a funny Tamil pep talk!")}
                  onPress={() => setQuipIdx((i) => i + 1)}
                />

                {duePhrases.length > 0 && (
                  <View style={s.reviewWrap}>
                    <BouncyButton
                      onPress={startReview}
                      color={PALETTE.indigo}
                      lipColor={PALETTE.indigoDark}
                    >
                      <Text style={s.reviewBtnText}>
                        {t(`🔁 Memory Boost: ${duePhrases.length} due phrase${duePhrases.length > 1 ? "s" : ""} →`)}
                      </Text>
                    </BouncyButton>
                  </View>
                )}

                <View style={{ marginHorizontal: 12, marginBottom: 12, gap: 6 }}>
                  <Text style={s.toggleLabel}>I know this language best{home ? ` · ${home.ui.mine}` : ""}</Text>
                  <HomePicker value={progress.prefs.home} onPick={pickHome} />
                </View>
                {home && <HomeStart home={home} stars={progress.letterStars.length} lesson={progress.grammar.done.includes("mod_1_letters")} quiz={progress.ezhuthu.answeredCorrect.length} pieces={progress.adventure.pieces}
                  onLetters={() => { playSfx("tap"); showLetters(true); }} onLesson={() => { playSfx("tap"); setSession({ kind: "grammar", id: "mod_1_letters" }); }} onQuiz={() => { playSfx("tap"); setLearnMode("ezhuthu"); }} onAdventure={() => { playSfx("tap"); setLearnMode("adventure"); }}
                  bridges={progress.bridges} vowels={progress.grammar.vowels} visited={progress.talks.includes("visit")} fee={LESSON_FEE}
                  onBridges={() => { playSfx("tap"); setSession({ kind: "bridges" }); }} onVowels={() => { playSfx("tap"); setSession({ kind: "grammar", id: "vowels" }); }} onVisit={() => startTalk(TALKS.find((x) => x.id === "visit")!)} />}

                <View style={s.toggleRow}>
                  <Switch
                    value={progress.prefs.showRoman}
                    onValueChange={(showRoman) =>
                      setProgress((prev) => ({ ...prev, prefs: { ...prev.prefs, showRoman } }))
                    }
                  />
                  <Text style={s.toggleLabel}>{home?.ui.showLetters ?? "Show Tanglish helper"}</Text>
                </View>
                {progress.prefs.showRoman && <Text style={{ marginHorizontal: 16, marginBottom: 8, fontSize: 13, lineHeight: 19, color: PALETTE.inkMuted }}>{home?.key ?? ROMAN_KEY}</Text>}

                <StoryTrail progress={progress} onLesson={startNode} onScroll={openScroll} />
                <Text style={s.more}>{t("More to play")}</Text>
                <Pressable accessibilityRole="button" onPress={()=>showLetters(true)}
                  style={{backgroundColor:"#11434c",margin:12,padding:15,borderRadius:18}}>
                  <Text style={s.reviewBtnText}>அ · {t("Letter islands")}    ★ {progress.letterStars.length}/31 →</Text>
                </Pressable>
                <View style={{ margin: 12 }}>
                  <BouncyButton color={PALETTE.indigo} lipColor={PALETTE.indigoDark}
                    onPress={() => setLearnMode("adventure")}>
                    <Text style={s.reviewBtnText}>📜 {t("Kili’s Adventure")} · {progress.adventure.pieces}/8 →</Text>
                  </BouncyButton>
                </View>

              </InHomeLanguage>
            )}

            {learnMode === "grammar" && (
              <GrammarHome grammar={progress.grammar} onVowels={() => setSession({ kind: "grammar", id: "vowels" })} onCards={() => { playSfx("tap"); setSession({ kind: "grammar", id: "cards" }); }}
                onModule={(id) => { playSfx("tap"); setSession({ kind: "grammar", id }); }} />
            )}

            {learnMode === "mango" && (
              <MangoCatchGame
                onEarnXp={(xp) => {
                  setConfettiKey((k) => k + 1);
                  setProgress((prev) => recordActivity(prev, xp, localDateKey()));
                }}
              />
            )}

            {learnMode === "ezhuthu" && (
              <InHomeLanguage><EzhuthuGame
                masteredCount={progress.ezhuthu.answeredCorrect.length}
                onCorrectQuestion={(promptKey) => {
                  setProgress((prev) => {
                    const alreadyMastered = prev.ezhuthu.answeredCorrect.includes(promptKey);
                    const nextBase = alreadyMastered
                      ? prev
                      : recordActivity(prev, 10, localDateKey());
                    const answeredCorrect = alreadyMastered
                      ? nextBase.ezhuthu.answeredCorrect
                      : [...nextBase.ezhuthu.answeredCorrect, promptKey];
                    return {
                      ...nextBase,
                      ezhuthu: {
                        ...nextBase.ezhuthu,
                        answeredCorrect,
                        bestScore: Math.max(nextBase.ezhuthu.bestScore, answeredCorrect.length),
                      },
                    };
                  });
                }}
                onFinishRun={() =>
                  setProgress((prev) => ({
                    ...prev,
                    ezhuthu: {
                      ...prev.ezhuthu,
                      completedRuns: prev.ezhuthu.completedRuns + 1,
                    },
                  }))
                }
              /></InHomeLanguage>
            )}

            {learnMode === "olai" && (
              <StoryJournal progress={progress} />
            )}
          </ScrollView>
        )}

        <View style={s.nav}>
          {(
            [
              ["learn", "🗺️", "Journey"],
              ["speak", "💬", "Talk"],
              ["bank", "🏛️", "Bank"],
              ["family", "📞", "Family"],
              ["profile", "👤", "Me"],
            ] as [TabId, string, string][]
          ).map(([id, icon, label]) => {
            const active = tab === id;
            return (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                key={id}
                style={[s.navBtn, active && s.navBtnActive]}
                onPress={() => {
                  playSfx("tap");
                  setTab(id);
                }}
              >
                <Text style={s.navIcon}>{icon}</Text>
                <Text style={active ? s.navActive : s.navItem}>{t(label)}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: PALETTE.ivory },
  outer: { flex: 1, backgroundColor: PALETTE.ivory, alignItems: "center" },
  page: {
    flex: 1,
    width: "100%",
    maxWidth: 540,
    backgroundColor: PALETTE.ivory,
    paddingHorizontal: 18,
    paddingTop: 42,
  },
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 6 },
  hudRow: { flexDirection: "row", gap: 6 },
  hudPill: {
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: PALETTE.goldBorder,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  hudText: { fontWeight: "900", color: PALETTE.ink, fontSize: 13 },
  modeBar: {
    flexDirection: "row",
    gap: 6,
    marginTop: 8,
    marginBottom: 10,
    backgroundColor: PALETTE.ivorySoft,
    borderRadius: 18,
    padding: 5,
    borderWidth: 1.5,
    borderColor: PALETTE.goldBorder,
  },
  modeTab: { flex: 1, borderRadius: 14, paddingVertical: 9, alignItems: "center" },
  modeTabActive: { backgroundColor: PALETTE.white, borderWidth: 1.5, borderColor: PALETTE.gold },
  modeText: { fontWeight: "800", color: PALETTE.inkMuted, fontSize: 12, lineHeight: 18, textAlign: "center" },
  modeTextActive: { fontWeight: "900", color: PALETTE.maroon },
  hero: {
    backgroundColor: PALETTE.maroon,
    borderBottomWidth: 6,
    borderBottomColor: PALETTE.maroonDark,
    borderRadius: 26,
    padding: 20,
  },
  heroTopRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  heroBadge: { color: "#FFE5B4", fontWeight: "900", fontSize: 12, letterSpacing: 0.6 },
  goalTrack: {
    height: 10,
    backgroundColor: "rgba(255,255,255,0.22)",
    borderRadius: 999,
    overflow: "hidden",
    marginVertical: 10,
  },
  goalFill: { height: "100%", backgroundColor: PALETTE.gold, borderRadius: 999 },
  heroTitle: { color: PALETTE.white, fontSize: 24, fontWeight: "900", lineHeight: 30 },
  heroStory: { color: "#FFEFD2", fontSize: 15, lineHeight: 22, marginTop: 6 },
  heroBtnRow: { flexDirection: "row", gap: 8, marginTop: 14 },
  quickPlayText: { color: PALETTE.ink, fontWeight: "900", fontSize: 14 },
  miniGameBtnText: { color: PALETTE.white, fontWeight: "900", fontSize: 14 },
  reviewWrap: { marginVertical: 6 },
  reviewBtnText: { color: PALETTE.white, fontWeight: "900", fontSize: 15 },
  toggleRow: { flexDirection: "row", alignItems: "center", gap: 10, marginVertical: 6 },
  toggleLabel: { fontWeight: "800", color: PALETTE.inkMuted },
  more: { fontSize: 17, fontWeight: "900", color: PALETTE.ink, marginTop: 24 },
  nav: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: PALETTE.white,
    borderTopWidth: 2,
    borderTopColor: PALETTE.goldBorder,
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
  },
  navBtn: {
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
  },
  navBtnActive: { backgroundColor: PALETTE.ivorySoft },
  navIcon: { fontSize: 18 },
  navItem: { fontWeight: "800", color: PALETTE.navMuted, fontSize: 11, marginTop: 2 },
  navActive: { fontWeight: "900", color: PALETTE.maroon, fontSize: 11, marginTop: 2 },
});
