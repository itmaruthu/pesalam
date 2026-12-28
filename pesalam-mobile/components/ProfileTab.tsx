import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import { UNITS } from "../lib/lessons";
import type { DialectMode, ProgressState, TrackFocus } from "../lib/progress";
import type { Account } from "../lib/account";
import { avatarChanges, SHOP } from "../lib/bank";
import { HEROES } from "../lib/heroes";
import { SoundCheck } from "./SoundNotice";
import { HomePicker } from "./HomePicker";
import { HeroFace } from "./HeroFace";
import { HeroPicker } from "./HeroPicker";
import { InHomeLanguage, useT } from "./HomeLanguage";
import { PALETTE } from "../lib/theme";

type Props = {
  progress: ProgressState;
  account: Account;
  onAvatar: (id: string) => void;
  onLogOut: () => void;
  onUpdatePrefs: (patch: Partial<ProgressState["prefs"]>) => void;
  onResetProgress: () => void;
};

/** Who the learner travels as, in their own language. */
function AvatarCard({ progress, onAvatar }: Pick<Props, "progress" | "onAvatar">) {
  const t = useT();
  const [picking, setPicking] = useState(false);
  const hero = HEROES.find((h) => h.id === progress.avatar.id);
  const changes = avatarChanges(progress);
  const treasures = SHOP.filter((i) => progress.bank.owned.includes(i.id));
  return <>
    <HeroFace id={progress.avatar.id} size={112} />
    {hero && <Text style={s.title}>{t(hero.name)}</Text>}
    {hero && <Text style={[s.sub, { textAlign: "center" }]}>{t(hero.who)}</Text>}
    {treasures.length > 0 && <Text style={s.treasures} accessibilityLabel={`Treasures: ${treasures.map((x) => x.name).join(", ")}`}>{treasures.map((x) => x.icon).join(" ")}</Text>}
    {changes > 0 ? (
      <Pressable accessibilityRole="button" style={s.chip} onPress={() => setPicking(!picking)}>
        <Text style={s.chipText}>{t(picking ? "Close" : `🎭 Change avatar · ${changes} left`)}</Text>
      </Pressable>
    ) : <Text style={[s.sub, { textAlign: "center" }]}>{t("Complete a land to change your avatar.")}</Text>}
    {picking && changes > 0 && <HeroPicker value={progress.avatar.id} scrolls={progress.scrolls} onPick={(id) => { onAvatar(id); setPicking(false); }} />}
  </>;
}

export function ProfileTab({ progress, account, onAvatar, onLogOut, onUpdatePrefs, onResetProgress }: Props) {
  const [confirmReset, setConfirmReset] = useState(false);

  const totalNodes = UNITS.reduce((sum, u) => sum + u.phrases.length, 0);
  const srsCount = Object.keys(progress.srs).length;
  const goalPct = Math.min(100, Math.round((progress.dailyXp / progress.prefs.dailyGoalXp) * 100));

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 110 }}>
      <View style={[s.card, { alignItems: "center" }]}>
        <InHomeLanguage><AvatarCard progress={progress} onAvatar={onAvatar} /></InHomeLanguage>
        <View style={{ alignSelf: "stretch" }}><SoundCheck /></View>
      </View>

      <View style={s.card}>
        <Text style={s.kicker}>Today's goal ({progress.dailyXp}/{progress.prefs.dailyGoalXp} XP)</Text>
        <View style={s.barTrack}>
          <View style={[s.barFill, { width: `${goalPct}%` }]} />
        </View>
        <View style={s.statsGrid}>
          <View style={s.statBox}>
            <Text style={s.statVal}>🪔 {progress.streak}</Text>
            <Text style={s.statLabel}>Day streak (best {progress.bestStreak})</Text>
          </View>
          <View style={s.statBox}>
            <Text style={s.statVal}>⭐ {progress.xp}</Text>
            <Text style={s.statLabel}>Total XP</Text>
          </View>
          <View style={s.statBox}>
            <Text style={s.statVal}>❄️ {progress.streakFreezes}</Text>
            <Text style={s.statLabel}>Streak freezes</Text>
          </View>
          <View style={s.statBox}>
            <Text style={s.statVal}>🧠 {srsCount}</Text>
            <Text style={s.statLabel}>Phrases in SRS ({progress.doneNodes.length}/{totalNodes} nodes)</Text>
          </View>
        </View>
      </View>

      <View style={s.card}>
        <Text style={s.kicker}>Preferences</Text>

        <Text style={s.subLabel}>I know this language best</Text>
        <View style={{ marginTop: 6, marginBottom: 10 }}><HomePicker value={progress.prefs.home} onPick={(home) => onUpdatePrefs({ home })} /></View>

        <View style={s.prefRow}>
          <Text style={s.prefLabel}>{progress.prefs.home !== "en" ? "Show Tamil in my letters" : "Show romanised Tamil (Tanglish)"}</Text>
          <Switch
            value={progress.prefs.showRoman}
            onValueChange={(showRoman) => onUpdatePrefs({ showRoman })}
          />
        </View>

        <Text style={s.subLabel}>Daily XP Goal</Text>
        <View style={s.chipRow}>
          {[20, 30, 50].map((goal) => (
            <Pressable
              key={goal}
              style={[s.chip, progress.prefs.dailyGoalXp === goal && s.chipActive]}
              onPress={() => onUpdatePrefs({ dailyGoalXp: goal })}
            >
              <Text style={[s.chipText, progress.prefs.dailyGoalXp === goal && s.chipTextActive]}>
                {goal} XP
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={s.subLabel}>Learning Track</Text>
        <View style={s.chipRow}>
          {(
            [
              ["both", "Pesu + Ezhuthu"],
              ["pesu", "Pesu (Spoken)"],
              ["ezhuthu", "Ezhuthu (Script)"],
            ] as [TrackFocus, string][]
          ).map(([val, label]) => (
            <Pressable
              key={val}
              style={[s.chip, progress.prefs.track === val && s.chipActive]}
              onPress={() => onUpdatePrefs({ track: val })}
            >
              <Text style={[s.chipText, progress.prefs.track === val && s.chipTextActive]}>
                {label}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={s.subLabel}>Register Focus</Text>
        <View style={s.chipRow}>
          {(
            [
              ["spoken", "Spoken (At home)"],
              ["formal", "Formal (Class/Books)"],
            ] as [DialectMode, string][]
          ).map(([val, label]) => (
            <Pressable
              key={val}
              style={[s.chip, progress.prefs.dialect === val && s.chipActive]}
              onPress={() => onUpdatePrefs({ dialect: val })}
            >
              <Text style={[s.chipText, progress.prefs.dialect === val && s.chipTextActive]}>
                {label}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={s.card}>
        <Text style={s.kicker}>Account</Text>
        <Text style={s.sub}>{account.label}{account.uid ? " · saved online" : " · saved on this device only"}</Text>
        <Pressable accessibilityRole="button" style={[s.chip, { alignSelf: "flex-start", marginTop: 10 }]} onPress={onLogOut}>
          <Text style={s.chipText}>{account.id === "guest" ? "Log in with phone or email" : "Log out"}</Text>
        </Pressable>
        {!confirmReset ? (
          <Pressable style={s.resetBtn} onPress={() => setConfirmReset(true)}>
            <Text style={s.resetText}>Reset my progress</Text>
          </Pressable>
        ) : (
          <View style={s.chipRow}>
            <Pressable
              style={[s.resetBtn, { backgroundColor: PALETTE.error }]}
              onPress={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
            >
              <Text style={[s.resetText, { color: PALETTE.white }]}>Confirm reset</Text>
            </Pressable>
            <Pressable style={s.chip} onPress={() => setConfirmReset(false)}>
              <Text style={s.chipText}>Cancel</Text>
            </Pressable>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  title: { fontSize: 26, fontWeight: "900", color: PALETTE.maroon, marginTop: 6 },
  treasures: { fontSize: 26, marginVertical: 8, textAlign: "center" },
  sub: { color: PALETTE.inkMuted, marginTop: 4, lineHeight: 20 },
  card: {
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: PALETTE.goldBorder,
    borderRadius: 24,
    padding: 16,
    marginTop: 14,
  },
  kicker: { fontSize: 12, fontWeight: "900", color: PALETTE.maroon, textTransform: "uppercase" },
  barTrack: {
    height: 12,
    backgroundColor: "#E9E4D2",
    borderRadius: 999,
    overflow: "hidden",
    marginVertical: 10,
  },
  barFill: { height: "100%", backgroundColor: PALETTE.leafGreen },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 4 },
  statBox: {
    width: "48%",
    backgroundColor: PALETTE.ivory,
    borderRadius: 16,
    padding: 12,
    borderWidth: 1.5,
    borderColor: PALETTE.goldBorder,
  },
  statVal: { fontSize: 20, fontWeight: "900", color: PALETTE.ink },
  statLabel: { color: PALETTE.inkMuted, fontSize: 12, marginTop: 3, fontWeight: "600" },
  prefRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  prefLabel: { fontWeight: "700", color: PALETTE.ink, flex: 1 },
  subLabel: { fontWeight: "800", color: PALETTE.ink, marginTop: 14, marginBottom: 8 },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    backgroundColor: PALETTE.ivory,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: PALETTE.goldBorder,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipActive: { backgroundColor: PALETTE.maroon, borderColor: PALETTE.maroonDark },
  chipText: { fontWeight: "800", color: PALETTE.ink, fontSize: 13 },
  chipTextActive: { color: PALETTE.white },
  resetBtn: {
    marginTop: 10,
    backgroundColor: PALETTE.errorBg,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  resetText: { color: PALETTE.error, fontWeight: "900" },
});
