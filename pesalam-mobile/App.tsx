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
import { PALETTE } from "./lib/theme";
import { KiliBanner } from "./components/KiliBanner";
import { LessonRunner } from "./components/LessonRunner";
import { SpeakTab } from "./components/SpeakTab";
import { FamilyTab } from "./components/FamilyTab";
import { ProfileTab } from "./components/ProfileTab";

type TabId = "learn" | "speak" | "family" | "profile";
type ActiveSession =
  | { kind: "node"; unit: Unit; phraseIdx: number; exercises: Exercise[] }
  | { kind: "review"; exercises: Exercise[] };

export default function App() {
  const [progress, setProgress] = useState<ProgressState>(createInitialProgress);
  const [hydrated, setHydrated] = useState(false);
  const [tab, setTab] = useState<TabId>("learn");
  const [session, setSession] = useState<ActiveSession | null>(null);
  const [ezStep, setEzStep] = useState(0);
  const [ezPick, setEzPick] = useState("");
  const [ezSessionScore, setEzSessionScore] = useState(0);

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

  const showPesu = progress.prefs.track !== "ezhuthu";
  const showEzhuthu = progress.prefs.track !== "pesu";

  return (
    <View style={s.page}>
      <StatusBar style="dark" />

      <View style={s.top}>
        <Text style={s.logo}>
          Pesalam<Text style={{ color: PALETTE.gold }}> பேசலாம்</Text>
        </Text>
        <Text style={s.pillText}>
          🪔 {progress.streak}  ⭐ {progress.xp}
        </Text>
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
        <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
          <View style={s.hero}>
            <Text style={s.heroTitle}>Understand Amma.{"\n"}Answer in Tamil. 🪔</Text>
            <Text style={s.heroBody}>
              Olai to voice: 5 minutes a day for Tamil diaspora learners & students. Today:{" "}
              {progress.dailyXp}/{progress.prefs.dailyGoalXp} XP.
            </Text>
          </View>

          <KiliBanner line="Vanakkam! Naan Kili. Tap any kolam node to practice — mistakes are welcome here. 🦜" />

          {duePhrases.length > 0 && (
            <Pressable style={s.reviewCard} onPress={startReview}>
              <Text style={s.reviewTitle}>
                🔁 {duePhrases.length} phrase{duePhrases.length > 1 ? "s" : ""} due for review
              </Text>
              <Text style={s.reviewSub}>Tap for a 2-minute memory boost before new lessons.</Text>
            </Pressable>
          )}

          <Pressable style={s.mission} onPress={() => setTab("family")}>
            <Text style={s.missionTitle}>📞 Sunday family mission</Text>
            <Text style={s.body}>
              Open your 3 ready Paatti lines and log today's call →
            </Text>
          </Pressable>

          <View style={s.toggle}>
            <Switch
              value={progress.prefs.showRoman}
              onValueChange={(showRoman) =>
                setProgress((prev) => ({ ...prev, prefs: { ...prev.prefs, showRoman } }))
              }
            />
            <Text style={s.choiceText}>Show romanised Tamil (Tanglish)</Text>
          </View>

          <View style={s.mystery}>
            <Text style={s.mysteryTitle}>🗺️ Kili & the Broken Olai Map</Text>
            <Text style={s.body}>
              Every completed unit unlocks an ancient Tamil clue — learning is the key!
            </Text>
            {MYSTERY.map((m, i) => {
              const open = i <= progress.doneUnits.length;
              return (
                <View key={m.id} style={[s.stop, !open && s.stopLocked]}>
                  <Text style={{ fontSize: 28 }}>{open ? m.icon : "🔒"}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={s.stopTitle}>
                      {i + 1}. {m.place} · {m.era}
                    </Text>
                    <Text style={s.body}>
                      {open ? m.clue : "Locked — complete the next unit to reveal this clue."}
                    </Text>
                    {open && <Text style={s.stopLearn}>🔑 {m.learn}</Text>}
                  </View>
                </View>
              );
            })}
          </View>

          {showEzhuthu && (
            <View style={s.mystery}>
              <Text style={s.mysteryTitle}>✍️ Ezhuthu · Script & Grammar Rescue</Text>
              <Text style={s.body}>
                Mastered: {progress.ezhuthu.answeredCorrect.length}/{EZHUTHU.length} · Run score:{" "}
                {ezSessionScore}/{EZHUTHU.length}
              </Text>
              {ezStep < EZHUTHU.length ? (
                (() => {
                  const q = EZHUTHU[ezStep];
                  return (
                    <View>
                      <Text style={s.kicker}>
                        {q.kind} · {ezStep + 1}/{EZHUTHU.length}
                      </Text>
                      <Text style={s.meaning}>{q.prompt}</Text>
                      {q.options.map((o) => (
                        <Pressable
                          key={o}
                          onPress={() => {
                            if (ezPick) return;
                            setEzPick(o);
                            if (o === q.answer) {
                              setEzSessionScore((sc) => sc + 1);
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
                            }
                          }}
                          style={[
                            s.choice,
                            ezPick === o && (o === q.answer ? s.choiceCorrect : s.choiceWrong),
                            !!ezPick && o === q.answer && s.choiceCorrect,
                          ]}
                        >
                          <Text style={s.choiceText}>{o}</Text>
                        </Pressable>
                      ))}
                      {!!ezPick && (
                        <>
                          <Text style={s.body}>
                            {ezPick === q.answer
                              ? "🎉 "
                              : "🦜 Kili giggles — try the next clue! "}
                            {q.why}
                          </Text>
                          <Pressable
                            style={[s.primary, { marginTop: 12 }]}
                            onPress={() => {
                              const nextIdx = ezStep + 1;
                              setEzStep(nextIdx);
                              setEzPick("");
                              if (nextIdx >= EZHUTHU.length) {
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
                              {ezStep + 1 >= EZHUTHU.length ? "Finish clue hunt" : "Next clue →"}
                            </Text>
                          </Pressable>
                        </>
                      )}
                    </View>
                  );
                })()
              ) : (
                <View>
                  <Text style={s.meaning}>
                    🏆 Clue hunt complete! You earned the Keezhadi potsherd.
                  </Text>
                  <Pressable
                    style={[s.primary, { marginTop: 12 }]}
                    onPress={() => {
                      setEzStep(0);
                      setEzSessionScore(0);
                      setEzPick("");
                    }}
                  >
                    <Text style={s.primaryText}>Play again</Text>
                  </Pressable>
                </View>
              )}
            </View>
          )}

          {showPesu &&
            UNITS.map((u) => {
              const unitDone = progress.doneUnits.includes(u.id);
              return (
                <View key={u.id}>
                  <View style={s.unit}>
                    <Text style={s.unitTitle}>
                      {u.title} {unitDone ? "🪔" : ""}
                    </Text>
                    <Text style={s.unitSub}>{u.sub}</Text>
                  </View>
                  <View style={s.path}>
                    {u.phrases.map((ph, j) => {
                      const nodeKey = `${u.id}:${j}`;
                      const nodeDone = progress.doneNodes.includes(nodeKey) || unitDone;
                      return (
                        <Pressable
                          key={ph.ta}
                          onPress={() => startNode(u, j)}
                          style={[
                            s.node,
                            nodeDone && s.nodeDone,
                            { marginLeft: j % 3 === 0 ? -110 : j % 3 === 1 ? 110 : -50 },
                          ]}
                        >
                          <Text style={{ fontSize: 32 }}>{nodeDone ? "✓" : u.icon}</Text>
                          <Text style={s.nodeLabel}>
                            {(progress.prefs.dialect === "formal" && ph.formalRoman
                              ? ph.formalRoman
                              : ph.roman
                            ).split(" ")[0]}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              );
            })}
        </ScrollView>
      )}

      <View style={s.nav}>
        {(
          [
            ["learn", "🏠 Learn"],
            ["speak", "🎙️ Speak"],
            ["family", "📞 Family"],
            ["profile", "👤 Profile"],
          ] as [TabId, string][]
        ).map(([id, label]) => (
          <Pressable key={id} style={s.navBtn} onPress={() => setTab(id)}>
            <Text style={tab === id ? s.navActive : s.navItem}>{label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: PALETTE.ivory },
  page: { flex: 1, backgroundColor: PALETTE.ivory, paddingHorizontal: 18, paddingTop: 50 },
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 8 },
  logo: { fontSize: 28, fontWeight: "900", color: PALETTE.maroon },
  pillText: { fontWeight: "800", color: PALETTE.ink },
  hero: { backgroundColor: PALETTE.maroon, borderRadius: 26, padding: 22, marginTop: 4 },
  heroTitle: { color: PALETTE.white, fontSize: 29, fontWeight: "900", lineHeight: 35 },
  heroBody: { color: PALETTE.white, marginTop: 8, lineHeight: 20 },
  reviewCard: {
    marginTop: 10,
    backgroundColor: PALETTE.indigoBg,
    borderWidth: 2,
    borderColor: PALETTE.indigo,
    borderRadius: 20,
    padding: 14,
  },
  reviewTitle: { color: PALETTE.indigo, fontWeight: "900" },
  reviewSub: { color: PALETTE.ink, marginTop: 2, fontSize: 13 },
  mission: {
    marginVertical: 14,
    backgroundColor: PALETTE.ivoryMission,
    borderWidth: 2,
    borderColor: PALETTE.gold,
    borderRadius: 22,
    padding: 16,
  },
  missionTitle: { color: PALETTE.maroon, fontWeight: "900", marginBottom: 4 },
  body: { color: PALETTE.inkMuted, lineHeight: 20, marginTop: 6 },
  toggle: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 8 },
  unit: { backgroundColor: PALETTE.indigo, borderRadius: 20, padding: 16, marginTop: 18 },
  unitTitle: { color: PALETTE.white, fontSize: 19, fontWeight: "900" },
  unitSub: { color: PALETTE.white, opacity: 0.92, marginTop: 4 },
  path: { alignItems: "center", gap: 26, paddingVertical: 22 },
  node: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: PALETTE.maroon,
    alignItems: "center",
    justifyContent: "center",
  },
  nodeDone: { backgroundColor: PALETTE.gold },
  nodeLabel: {
    position: "absolute",
    bottom: -22,
    fontSize: 12,
    fontWeight: "800",
    color: PALETTE.inkMuted,
  },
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
    paddingVertical: 14,
  },
  navBtn: { paddingHorizontal: 8, paddingVertical: 4 },
  navItem: { fontWeight: "800", color: PALETTE.navMuted },
  navActive: { fontWeight: "900", color: PALETTE.maroon },
  kicker: {
    textTransform: "uppercase",
    letterSpacing: 1.2,
    fontSize: 12,
    fontWeight: "900",
    color: PALETTE.maroon,
    marginTop: 8,
  },
  meaning: { fontSize: 18, color: PALETTE.ink, marginTop: 8, fontWeight: "700" },
  choice: {
    marginTop: 10,
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderColor: PALETTE.goldBorder,
    borderRadius: 16,
    padding: 15,
  },
  choiceCorrect: { borderColor: PALETTE.leafGreen, backgroundColor: PALETTE.leafBg },
  choiceWrong: { borderColor: PALETTE.error, backgroundColor: PALETTE.errorBg },
  choiceText: { fontWeight: "800", color: PALETTE.ink },
  primary: { backgroundColor: PALETTE.maroon, borderRadius: 16, padding: 16, alignItems: "center" },
  primaryText: { color: PALETTE.white, fontSize: 16, fontWeight: "900" },
  mystery: {
    marginTop: 14,
    backgroundColor: PALETTE.ivorySoft,
    borderWidth: 2,
    borderColor: PALETTE.gold,
    borderRadius: 24,
    padding: 16,
  },
  mysteryTitle: { fontSize: 19, fontWeight: "900", color: PALETTE.maroon },
  stop: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderColor: PALETTE.goldBorder,
    borderRadius: 18,
    padding: 12,
    marginTop: 10,
  },
  stopLocked: { opacity: 0.55 },
  stopTitle: { fontWeight: "900", color: PALETTE.ink },
  stopLearn: { color: PALETTE.indigo, fontWeight: "800", marginTop: 4 },
});
