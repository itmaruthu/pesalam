import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import { UNITS } from "../lib/lessons";
import type { DialectMode, ProgressState, TrackFocus } from "../lib/progress";
import type { Account } from "../lib/account";
import { avatarChanges, SHOP } from "../lib/bank";
import { HEROES } from "../lib/heroes";
import { SoundCheck } from "./SoundNotice";
import { Choice } from "./challenges/Parts";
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
  muted: boolean; onMute: () => void;
  /** In its own script. */ language: string; onLanguage: () => void;
  onBank: () => void; onFamily: () => void;
};

/** The pages that open from here. */
function Doors({ progress, language, onLanguage, onBank, onFamily }: Pick<Props, "progress" | "language" | "onLanguage" | "onBank" | "onFamily">) {
  const t = useT();
  return (
    <View style={{ gap: 10, marginTop: 12 }}>
      <Choice icon="🌐" title={t("My language")} text={language} onPress={onLanguage} />
      <Choice icon="🏛️" title={t("Bank")} text={t("Your purse, savings and treasures")} right={`👛 ${progress.bank.purse}`} onPress={onBank} />
      <Choice icon="📞" title={t("Family")} text={t("Small missions for your next call home")} onPress={onFamily} />
    </View>
  );
}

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

function ProfileCards({ progress, account, onAvatar, onLogOut, onUpdatePrefs, onResetProgress, muted, onMute, language, onLanguage, onBank, onFamily }: Props) {
  const t = useT();
  const [confirmReset, setConfirmReset] = useState(false);

  const totalNodes = UNITS.reduce((sum, u) => sum + u.phrases.length, 0);
  const srsCount = Object.keys(progress.srs).length;
  const goalPct = Math.min(100, Math.round((progress.dailyXp / progress.prefs.dailyGoalXp) * 100));

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 110 }}>
      <View style={[s.card, { alignItems: "center" }]}>
        <AvatarCard progress={progress} onAvatar={onAvatar} />
      </View>
      <Doors progress={progress} language={language} onLanguage={onLanguage} onBank={onBank} onFamily={onFamily} />

      <View style={s.card}>
        <Text style={s.kicker}>{t("Today’s goal")} ({progress.dailyXp}/{progress.prefs.dailyGoalXp} XP)</Text>
        <View style={s.barTrack}>
          <View style={[s.barFill, { width: `${goalPct}%` }]} />
        </View>
        <View style={s.statsGrid}>
          <View style={s.statBox}>
            <Text style={s.statVal}>🪔 {progress.streak}</Text>
            <Text style={s.statLabel}>{t(`Day streak (best ${progress.bestStreak})`)}</Text>
          </View>
          <View style={s.statBox}>
            <Text style={s.statVal}>⭐ {progress.xp}</Text>
            <Text style={s.statLabel}>{t("Total XP")}</Text>
          </View>
          <View style={s.statBox}>
            <Text style={s.statVal}>❄️ {progress.streakFreezes}</Text>
            <Text style={s.statLabel}>{t("Streak freezes")}</Text>
          </View>
          <View style={s.statBox}>
            <Text style={s.statVal}>🧠 {srsCount}</Text>
            <Text style={s.statLabel}>{t(`Phrases to review (${progress.doneNodes.length} of ${totalNodes} lessons)`)}</Text>
          </View>
        </View>
      </View>

      <View style={s.card}>
        <Text style={s.kicker}>{t("Preferences")}</Text>

        <View style={s.prefRow}>
          <Text style={s.prefLabel}>{t("Game sounds")}</Text>
          <Switch accessibilityLabel={t("Game sounds")} value={!muted} onValueChange={onMute} />
        </View>
        <View style={s.prefRow}>
          <Text style={s.prefLabel}>{progress.prefs.home !== "en" ? t("Show Tamil in my letters") : `Show Tamil in English letters`}</Text>
          <Switch
            value={progress.prefs.showRoman}
            onValueChange={(showRoman) => onUpdatePrefs({ showRoman })}
          />
        </View>

        <Text style={s.subLabel}>{t("Daily XP goal")}</Text>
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

        <Text style={s.subLabel}>{t("What to practise")}</Text>
        <View style={s.chipRow}>
          {(
            [
              ["both", "Speaking and writing"],
              ["pesu", "Speaking"],
              ["ezhuthu", "Writing"],
            ] as [TrackFocus, string][]
          ).map(([val, label]) => (
            <Pressable
              key={val}
              style={[s.chip, progress.prefs.track === val && s.chipActive]}
              onPress={() => onUpdatePrefs({ track: val })}
            >
              <Text style={[s.chipText, progress.prefs.track === val && s.chipTextActive]}>
                {t(label)}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={s.subLabel}>{t("Kind of Tamil")}</Text>
        <View style={s.chipRow}>
          {(
            [
              ["spoken", "Spoken, at home"],
              ["formal", "Formal, for books"],
            ] as [DialectMode, string][]
          ).map(([val, label]) => (
            <Pressable
              key={val}
              style={[s.chip, progress.prefs.dialect === val && s.chipActive]}
              onPress={() => onUpdatePrefs({ dialect: val })}
            >
              <Text style={[s.chipText, progress.prefs.dialect === val && s.chipTextActive]}>
                {t(label)}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={[s.card, { paddingTop: 2 }]}><SoundCheck /></View>

      <View style={s.card}>
        <Text style={s.kicker}>{t("Account")}</Text>
        <Text style={s.sub}>{account.label}{". "}{t(account.id === "guest" ? "Your progress is not saved. Sign up to keep it." : account.uid ? "Saved online." : "Saved on this device only.")}</Text>
        <Pressable accessibilityRole="button" style={[s.chip, { alignSelf: "flex-start", marginTop: 10 }]} onPress={onLogOut}>
          <Text style={s.chipText}>{t(account.id === "guest" ? "Sign up or log in" : "Log out")}</Text>
        </Pressable>
        {!confirmReset ? (
          <Pressable style={s.resetBtn} onPress={() => setConfirmReset(true)}>
            <Text style={s.resetText}>{t("Reset my progress")}</Text>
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
              <Text style={[s.resetText, { color: PALETTE.white }]}>{t("Yes, delete my progress")}</Text>
            </Pressable>
            <Pressable style={s.chip} onPress={() => setConfirmReset(false)}>
              <Text style={s.chipText}>{t("Cancel")}</Text>
            </Pressable>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

export const ProfileTab = (props: Props) => <InHomeLanguage><ProfileCards {...props} /></InHomeLanguage>;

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
