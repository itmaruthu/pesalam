import React, { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UNITS, type Phrase, type Unit } from "./lib/lessons";
import { MYSTERY, EZHUTHU } from "./lib/mystery";
import {
  adjustConfidence,
  completeFamilyMission,
  completeNode,
  createInitialProgress,
  getDuePhrases,
  localDateKey,
  migrateProgress,
  recordActivity,
  STORAGE_KEY,
  updateSrs,
  type ProgressState,
} from "./lib/progress";
import { buildNodeExercises, buildReviewExercises, type Exercise } from "./lib/exercises";
import { KILI_HOME_QUIPS, KILI_RETRY_LINES, KILI_WIN_LINES, pickQuip } from "./lib/kiliQuips";
import { PALETTE, TINAI_THEMES } from "./lib/theme";
import { KiliBanner, type KiliMood } from "./components/KiliBanner";
import { LessonRunner } from "./components/LessonRunner";
import { SpeakTab } from "./components/SpeakTab";
import { FamilyTab } from "./components/FamilyTab";
import { ProfileTab } from "./components/ProfileTab";
import { BouncyButton, ConfettiBurst, FloatingBob, PulseRing } from "./components/MotionPrimitives";

type TabId = "learn" | "speak" | "family" | "profile";
type LearnMode = "trail" | "ezhuthu" | "olai";
type ActiveSession =
  | { kind: "node"; unit: Unit; phraseIdx: number; exercises: Exercise[] }
  | { kind: "review"; exercises: Exercise[] };

export default function App() {
  const [progress, setProgress] = useState<ProgressState>(createInitialProgress);
  const [hydrated, setHydrated] = useState(false);
  const [tab, setTab] = useState<TabId>("learn");
  const [learnMode, setLearnMode] = useState<LearnMode>("trail");
  const [session, setSession] = useState<ActiveSession | null>(null);
  const [quipIdx, setQuipIdx] = useState(0);
  const [ezStep, setEzStep] = useState(0);
  const [ezPick, setEzPick] = useState("");
  const [ezCombo, setEzCombo] = useState(0);
  const [ezSessionScore, setEzSessionScore] = useState(0);
  const [confettiKey, setConfettiKey] = useState(0);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) {
          try {
            setProgress(migrateProgress(JSON.parse(raw)));
          } catch {
            // Keep initial state if storage is malformed.
          }
        }
      })
      .finally(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(progress)).catch(() => {});
  }, [progress, hydrated]);

  const allPhrases = useMemo(() => UNITS.flatMap((u) => u.phrases), []);
  const today = localDateKey();
  const duePhrases = useMemo(
    () => getDuePhrases(progress, allPhrases, today),
    [progress, allPhrases, today]
  );

  // Find the very next uncompleted node for 1-tap "Quick Play" & active node spotlight.
  const nextUp = useMemo(() => {
    for (const u of UNITS) {
      for (let j = 0; j < u.phrases.length; j++) {
        const key = `${u.id}:${j}`;
        if (!progress.doneNodes.includes(key) && !progress.doneUnits.includes(u.id)) {
          return { unit: u, phraseIdx: j };
        }
      }
    }
    return { unit: UNITS[0], phraseIdx: 0 };
  }, [progress.doneNodes, progress.doneUnits]);

  function startNode(unit: Unit, phraseIdx: number) {
    setSession({
      kind: "node",
      unit,
      phraseIdx,
      exercises: buildNodeExercises(unit, phraseIdx, UNITS),
    });
  }

  function startReview() {
    const exercises = buildReviewExercises(duePhrases, allPhrases, 5);
    if (!exercises.length) return;
    setSession({ kind: "review", exercises });
  }

  function handleRecordResult(phrase: Phrase, result: "pass" | "close" | "miss") {
    setProgress((prev) => {
      const nextSrs = updateSrs(prev, phrase.ta, result, localDateKey());
      const delta = result === "pass" ? 6 : result === "close" ? 3 : -5;
      return adjustConfidence(nextSrs, delta);
    });
  }

  function handleFinishSession(earnedXp: number) {
    if (!session) return;
    const nowKey = localDateKey();
    if (session.kind === "node") {
      const nodeId = `${session.unit.id}:${session.phraseIdx}`;
      setProgress((prev) =>
        completeNode(
          recordActivity(prev, earnedXp, nowKey),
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
        <LessonRunner
          title={title}
          exercises={session.exercises}
          showRoman={progress.prefs.showRoman}
          dialect={progress.prefs.dialect}
          confidence={progress.confidence}
          summaryPhrases={summaryPhrases}
          onRecordResult={handleRecordResult}
          onFinish={handleFinishSession}
          onExit={() => setSession(null)}
        />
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
        <Text style={s.logo}>
          Pesalam<Text style={{ color: PALETTE.gold }}> பேசலாம்</Text>
        </Text>
        <View style={s.hudRow}>
          <View style={s.hudPill}>
            <Text style={s.hudText}>🪔 {progress.streak}</Text>
          </View>
          <View style={s.hudPill}>
            <Text style={s.hudText}>⭐ {progress.xp}</Text>
          </View>
        </View>
      </View>

      {tab === "speak" && (
        <SpeakTab
          duePhrases={duePhrases}
          showRoman={progress.prefs.showRoman}
          dialect={progress.prefs.dialect}
          onStartReview={startReview}
          onPracticeWin={(ph, res) => {
            setProgress((prev) =>
              adjustConfidence(
                recordActivity(updateSrs(prev, ph.ta, res, localDateKey()), 10, localDateKey()),
                4
              )
            );
          }}
        />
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
          onResetProgress={() => setProgress(createInitialProgress())}
        />
      )}

      {tab === "learn" && (
        <ScrollView contentContainerStyle={{ paddingBottom: 110 }} showsVerticalScrollIndicator={false}>
          {/* 3-Mode Arcade Switcher so the screen feels crisp & uncluttered */}
          <View style={s.modeBar}>
            {(
              [
                ["trail", "🌿 Trail"],
                ["ezhuthu", `✍️ Ezhuthu (${progress.ezhuthu.answeredCorrect.length}/${EZHUTHU.length})`],
                ["olai", `🗺️ Olai (${Math.min(MYSTERY.length, progress.doneUnits.length + 1)}/${MYSTERY.length})`],
              ] as [LearnMode, string][]
            ).map(([m, label]) => (
              <Pressable
                key={m}
                onPress={() => setLearnMode(m)}
                style={[s.modeTab, learnMode === m && s.modeTabActive]}
              >
                <Text style={[s.modeText, learnMode === m && s.modeTextActive]}>{label}</Text>
              </Pressable>
            ))}
          </View>

          {learnMode === "trail" && (
            <>
              {/* Vibrant Hero + 1-Tap Quick Play */}
              <View style={s.hero}>
                <View style={s.heroTopRow}>
                  <Text style={s.heroBadge}>TODAY'S GOAL · {progress.dailyXp}/{progress.prefs.dailyGoalXp} XP</Text>
                  <Text style={s.heroBadge}>🔥 {progress.confidence}%</Text>
                </View>
                <View style={s.goalTrack}>
                  <View style={[s.goalFill, { width: `${Math.max(6, dailyPct)}%` }]} />
                </View>
                <Text style={s.heroTitle}>Understand Amma.{"\n"}Answer in Tamil. 🪔</Text>
                <View style={{ marginTop: 14 }}>
                  <BouncyButton
                    onPress={() => startNode(nextUp.unit, nextUp.phraseIdx)}
                    color={PALETTE.gold}
                    lipColor={PALETTE.goldDark}
                  >
                    <Text style={s.quickPlayText}>
                      ⚡ Quick Play: “{nextUp.unit.phrases[nextUp.phraseIdx]?.roman}”
                    </Text>
                  </BouncyButton>
                </View>
              </View>

              {/* Interactive Tap-for-Quip Kili */}
              <KiliBanner
                mood={kiliMood}
                line={pickQuip(KILI_HOME_QUIPS, quipIdx)}
                hint="Tap Kili for another pep talk!"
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
                      🔁 Memory Boost: {duePhrases.length} due phrase{duePhrases.length > 1 ? "s" : ""} →
                    </Text>
                  </BouncyButton>
                </View>
              )}

              <View style={s.toggleRow}>
                <Switch
                  value={progress.prefs.showRoman}
                  onValueChange={(showRoman) =>
                    setProgress((prev) => ({ ...prev, prefs: { ...prev.prefs, showRoman } }))
                  }
                />
                <Text style={s.toggleLabel}>Show Tanglish helper</Text>
              </View>

              {/* Winding Vaigai River Kolam Path */}
              {UNITS.map((u) => {
                const theme = TINAI_THEMES[u.tinai] ?? { bg: PALETTE.indigo, lip: PALETTE.indigoDark, badge: "🪔" };
                const unitDone = progress.doneUnits.includes(u.id);
                const unitNodesDone = u.phrases.filter(
                  (_, j) => unitDone || progress.doneNodes.includes(`${u.id}:${j}`)
                ).length;

                return (
                  <View key={u.id} style={s.unitBlock}>
                    <View
                      style={[
                        s.unitBanner,
                        { backgroundColor: theme.bg, borderBottomColor: theme.lip },
                      ]}
                    >
                      <View style={s.unitHeaderRow}>
                        <Text style={s.unitTitle}>
                          {theme.badge} {u.title}
                        </Text>
                        <View style={s.unitCountPill}>
                          <Text style={s.unitCountText}>
                            {unitNodesDone}/{u.phrases.length} {unitDone ? "🏆" : ""}
                          </Text>
                        </View>
                      </View>
                      <Text style={s.unitSub}>{u.sub}</Text>
                    </View>

                    <View style={s.path}>
                      {u.phrases.map((ph, j) => {
                        const nodeKey = `${u.id}:${j}`;
                        const nodeDone = progress.doneNodes.includes(nodeKey) || unitDone;
                        const isNext = nextUp.unit.id === u.id && nextUp.phraseIdx === j;
                        const offset = j % 3 === 0 ? -90 : j % 3 === 1 ? 90 : -20;

                        return (
                          <View key={ph.ta} style={[s.nodeCol, { marginLeft: offset }]}>
                            {j > 0 && <View style={s.connectorDots} />}
                            {isNext && (
                              <FloatingBob amplitude={5} duration={1100} style={s.startTagWrap}>
                                <View style={s.startTag}>
                                  <Text style={s.startTagText}>PLAY!</Text>
                                </View>
                              </FloatingBob>
                            )}
                            <View style={s.nodeAnchor}>
                              {isNext && <PulseRing active color={PALETTE.gold} size={86} />}
                              <BouncyButton
                                onPress={() => startNode(u, j)}
                                color={nodeDone ? PALETTE.gold : isNext ? theme.bg : PALETTE.maroon}
                                lipColor={
                                  nodeDone ? PALETTE.goldDark : isNext ? theme.lip : PALETTE.maroonDark
                                }
                                style={s.nodeCircle}
                              >
                                <Text style={{ fontSize: ph.letter && !nodeDone ? 28 : 30, fontWeight: "900", color: PALETTE.white }}>
                                  {nodeDone ? "✓" : ph.letter ? ph.letter.char : u.icon}
                                </Text>
                              </BouncyButton>
                            </View>
                            <Text style={s.nodeLabel}>
                              {(progress.prefs.dialect === "formal" && ph.formalRoman
                                ? ph.formalRoman
                                : ph.roman
                              ).split(" ")[0]}
                            </Text>
                          </View>
                        );
                      })}
                    </View>
                  </View>
                );
              })}
            </>
          )}

          {learnMode === "ezhuthu" && (
            <View style={s.arcadeCard}>
              <View style={s.arcadeHeader}>
                <Text style={s.mysteryTitle}>✍️ Ezhuthu Arcade</Text>
                {ezCombo >= 2 && (
                  <View style={s.comboBadge}>
                    <Text style={s.comboBadgeText}>🔥 {ezCombo}x Combo</Text>
                  </View>
                )}
              </View>
              <Text style={s.body}>
                Letter hunts, minimal pairs (ல/ள/ழ), and grammar rescue — zero test anxiety!
              </Text>

              <KiliBanner
                size={58}
                mood={
                  ezPick
                    ? ezPick === EZHUTHU[ezStep]?.answer
                      ? "cheering"
                      : "giggle"
                    : "happy"
                }
                line={
                  ezPick
                    ? ezPick === EZHUTHU[ezStep]?.answer
                      ? pickQuip(KILI_WIN_LINES, ezStep)
                      : pickQuip(KILI_RETRY_LINES, ezStep)
                    : "Tap the matching Tamil clue! Streaks earn bonus smiles."
                }
              />

              {ezStep < EZHUTHU.length ? (
                (() => {
                  const q = EZHUTHU[ezStep];
                  return (
                    <View>
                      <View style={s.progressTrack}>
                        <View
                          style={[
                            s.progressBar,
                            { width: `${Math.max(8, (ezStep / EZHUTHU.length) * 100)}%` },
                          ]}
                        />
                      </View>
                      <Text style={s.kicker}>
                        {q.kind} · {ezStep + 1}/{EZHUTHU.length}
                      </Text>
                      <Text style={s.meaning}>{q.prompt}</Text>
                      {q.options.map((o) => {
                        const isPicked = ezPick === o;
                        const isRight = o === q.answer;
                        return (
                          <Pressable
                            key={o}
                            onPress={() => {
                              if (ezPick) return;
                              setEzPick(o);
                              if (isRight) {
                                setEzSessionScore((sc) => sc + 1);
                                setEzCombo((c) => c + 1);
                                setConfettiKey((k) => k + 1);
                                setProgress((prev) => {
                                  const alreadyMastered =
                                    prev.ezhuthu.answeredCorrect.includes(q.prompt);
                                  const nextBase = alreadyMastered
                                    ? prev
                                    : recordActivity(prev, 10, localDateKey());
                                  const answeredCorrect = alreadyMastered
                                    ? nextBase.ezhuthu.answeredCorrect
                                    : [...nextBase.ezhuthu.answeredCorrect, q.prompt];
                                  return {
                                    ...nextBase,
                                    ezhuthu: {
                                      ...nextBase.ezhuthu,
                                      answeredCorrect,
                                      bestScore: Math.max(
                                        nextBase.ezhuthu.bestScore,
                                        answeredCorrect.length
                                      ),
                                    },
                                  };
                                });
                              } else {
                                setEzCombo(0);
                              }
                            }}
                            style={[
                              s.choice,
                              isPicked && (isRight ? s.choiceCorrect : s.choiceWrong),
                              !!ezPick && isRight && s.choiceCorrect,
                            ]}
                          >
                            <Text style={s.choiceText}>{o}</Text>
                          </Pressable>
                        );
                      })}
                      {!!ezPick && (
                        <View style={s.whyBox}>
                          <Text style={s.whyText}>
                            {ezPick === q.answer ? "🎉 " : "🦜 "}
                            {q.why}
                          </Text>
                          <View style={{ marginTop: 12 }}>
                            <BouncyButton
                              onPress={() => {
                                const nextIdx = ezStep + 1;
                                setEzStep(nextIdx);
                                setEzPick("");
                                if (nextIdx >= EZHUTHU.length) {
                                  setConfettiKey((k) => k + 1);
                                  setProgress((prev) => ({
                                    ...prev,
                                    ezhuthu: {
                                      ...prev.ezhuthu,
                                      completedRuns: prev.ezhuthu.completedRuns + 1,
                                    },
                                  }));
                                }
                              }}
                            >
                              <Text style={s.primaryText}>
                                {ezStep + 1 >= EZHUTHU.length ? "Claim Keezhadi Trophy 🏆" : "Next clue →"}
                              </Text>
                            </BouncyButton>
                          </View>
                        </View>
                      )}
                    </View>
                  );
                })()
              ) : (
                <View style={{ alignItems: "center", paddingVertical: 14 }}>
                  <FloatingBob amplitude={7}>
                    <Text style={{ fontSize: 64 }}>🏺</Text>
                  </FloatingBob>
                  <Text style={s.meaning}>
                    Clue hunt complete! Score: {ezSessionScore}/{EZHUTHU.length}
                  </Text>
                  <View style={{ width: "100%", marginTop: 14 }}>
                    <BouncyButton
                      onPress={() => {
                        setEzStep(0);
                        setEzSessionScore(0);
                        setEzCombo(0);
                        setEzPick("");
                      }}
                    >
                      <Text style={s.primaryText}>Play Arcade Again 🔄</Text>
                    </BouncyButton>
                  </View>
                </View>
              )}
            </View>
          )}

          {learnMode === "olai" && (
            <View style={s.arcadeCard}>
              <Text style={s.mysteryTitle}>🗺️ Kili & the Broken Olai Map</Text>
              <Text style={s.body}>
                Every finished Tiṇai unit unlocks a real Tamil history clue — all the way to The Last Olai!
              </Text>
              {MYSTERY.map((m, i) => {
                const open = i <= progress.doneUnits.length;
                return (
                  <View key={m.id} style={[s.stop, !open && s.stopLocked]}>
                    <Text style={{ fontSize: 30 }}>{open ? m.icon : "🔒"}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={s.stopTitle}>
                        {i + 1}. {m.place} · {m.era}
                      </Text>
                      <Text style={s.body}>
                        {open
                          ? m.clue
                          : `Complete ${i - progress.doneUnits.length} more unit(s) to unlock this palm leaf.`}
                      </Text>
                      {open && <Text style={s.stopLearn}>🔑 {m.learn}</Text>}
                    </View>
                  </View>
                );
              })}
            </View>
          )}
        </ScrollView>
      )}

      {/* Clickable Bottom Navigation */}
      <View style={s.nav}>
        {(
          [
            ["learn", "🏠", "Learn"],
            ["speak", "🎙️", "Speak"],
            ["family", "📞", "Family"],
            ["profile", "👤", "Profile"],
          ] as [TabId, string, string][]
        ).map(([id, icon, label]) => {
          const active = tab === id;
          return (
            <Pressable
              key={id}
              style={[s.navBtn, active && s.navBtnActive]}
              onPress={() => setTab(id)}
            >
              <Text style={s.navIcon}>{icon}</Text>
              <Text style={active ? s.navActive : s.navItem}>{label}</Text>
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
  logo: { fontSize: 25, fontWeight: "900", color: PALETTE.maroon },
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
  modeText: { fontWeight: "800", color: PALETTE.inkMuted, fontSize: 12 },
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
  heroTitle: { color: PALETTE.white, fontSize: 27, fontWeight: "900", lineHeight: 33 },
  quickPlayText: { color: PALETTE.ink, fontWeight: "900", fontSize: 15 },
  reviewWrap: { marginVertical: 6 },
  reviewBtnText: { color: PALETTE.white, fontWeight: "900", fontSize: 15 },
  toggleRow: { flexDirection: "row", alignItems: "center", gap: 10, marginVertical: 6 },
  toggleLabel: { fontWeight: "800", color: PALETTE.inkMuted },
  unitBlock: { marginTop: 14 },
  unitBanner: {
    borderRadius: 22,
    borderBottomWidth: 6,
    padding: 16,
  },
  unitHeaderRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 },
  unitTitle: { flex: 1, color: PALETTE.white, fontSize: 18, fontWeight: "900" },
  unitCountPill: {
    backgroundColor: "rgba(255,255,255,0.22)",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  unitCountText: { color: PALETTE.white, fontWeight: "900", fontSize: 12 },
  unitSub: { color: PALETTE.white, opacity: 0.92, marginTop: 4 },
  path: { alignItems: "center", paddingVertical: 18 },
  nodeCol: { alignItems: "center", marginVertical: 6 },
  connectorDots: {
    width: 6,
    height: 14,
    borderRadius: 3,
    backgroundColor: PALETTE.goldBorder,
    marginBottom: 8,
  },
  startTagWrap: { marginBottom: 6 },
  startTag: {
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderColor: PALETTE.gold,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  startTagText: { color: PALETTE.maroon, fontWeight: "900", fontSize: 11, letterSpacing: 1 },
  nodeAnchor: { alignItems: "center", justifyContent: "center" },
  nodeCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderBottomWidth: 6,
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  nodeLabel: { fontSize: 12, fontWeight: "800", color: PALETTE.inkMuted, marginTop: 5 },
  arcadeCard: {
    marginTop: 6,
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderBottomWidth: 6,
    borderColor: PALETTE.gold,
    borderRadius: 26,
    padding: 18,
  },
  arcadeHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  comboBadge: {
    backgroundColor: PALETTE.ivoryMission,
    borderWidth: 1.5,
    borderColor: PALETTE.gold,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  comboBadgeText: { color: PALETTE.maroon, fontWeight: "900", fontSize: 12 },
  progressTrack: {
    height: 12,
    backgroundColor: "#E9DFC8",
    borderRadius: 999,
    overflow: "hidden",
    marginVertical: 10,
  },
  progressBar: { height: "100%", backgroundColor: PALETTE.leafGreen, borderRadius: 999 },
  mysteryTitle: { fontSize: 21, fontWeight: "900", color: PALETTE.maroon },
  body: { color: PALETTE.inkMuted, lineHeight: 20, marginTop: 6 },
  kicker: {
    textTransform: "uppercase",
    letterSpacing: 1.2,
    fontSize: 12,
    fontWeight: "900",
    color: PALETTE.maroon,
    marginTop: 6,
  },
  meaning: { fontSize: 18, color: PALETTE.ink, marginTop: 8, fontWeight: "800" },
  choice: {
    marginTop: 10,
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: PALETTE.goldBorder,
    borderRadius: 18,
    padding: 15,
  },
  choiceCorrect: { borderColor: PALETTE.leafGreen, backgroundColor: PALETTE.leafBg },
  choiceWrong: { borderColor: PALETTE.error, backgroundColor: PALETTE.errorBg },
  choiceText: { fontWeight: "800", color: PALETTE.ink },
  whyBox: {
    marginTop: 12,
    backgroundColor: PALETTE.ivorySoft,
    borderRadius: 18,
    padding: 12,
    borderWidth: 1.5,
    borderColor: PALETTE.goldBorder,
  },
  whyText: { color: PALETTE.ink, fontWeight: "700", lineHeight: 20 },
  primaryText: { color: PALETTE.white, fontSize: 16, fontWeight: "900" },
  stop: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: PALETTE.ivory,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: PALETTE.goldBorder,
    borderRadius: 18,
    padding: 12,
    marginTop: 10,
  },
  stopLocked: { opacity: 0.55 },
  stopTitle: { fontWeight: "900", color: PALETTE.ink },
  stopLearn: { color: PALETTE.indigo, fontWeight: "800", marginTop: 4 },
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
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 14,
  },
  navBtnActive: { backgroundColor: PALETTE.ivorySoft },
  navIcon: { fontSize: 18 },
  navItem: { fontWeight: "800", color: PALETTE.navMuted, fontSize: 11, marginTop: 2 },
  navActive: { fontWeight: "900", color: PALETTE.maroon, fontSize: 11, marginTop: 2 },
});
