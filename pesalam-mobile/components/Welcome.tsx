import React, { useState } from "react";
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { cloudReady, GUEST, readEmail, readPhone, signIn, type Account } from "../lib/account";
import { guessCountry } from "../lib/countries";
import { CountrySelect } from "./CountrySelect";
import { PALETTE } from "../lib/theme";
import { PROLOGUE } from "../lib/story";
import { useT } from "./HomeLanguage";
import { HeroPicker } from "./HeroPicker";
import { BouncyButton, FloatingBob } from "./MotionPrimitives";

/** Opens an account; `isNew` says whether the person chose to sign up. */
export type Enter = (account: Account, isNew?: boolean) => Promise<void>;

/** First screen: sign up, log in or go on as a guest. The language is asked next. */
export function Front({ onAccount }: { onAccount: Enter }) {
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState<"signup" | "login" | null>(null);
  if (form) return <Login fresh={form === "signup"} onAccount={onAccount} onBack={() => setForm(null)} />;
  return (
    <View style={s.outer}>
      <ScrollView style={{ width: "100%" }} contentContainerStyle={[s.page, { justifyContent: "center" }]}>
        <FloatingBob amplitude={6} duration={1500}><Image accessible={false} source={require("../assets/kili-small.png")} style={s.kili} /></FloatingBob>
        <Text style={s.logo}>பேசலாம்</Text>
        <Text accessibilityRole="header" style={s.promise}>Talk with your family in Tamil</Text>
        <View style={s.choices}>
          <BouncyButton disabled={busy} onPress={() => setForm("signup")} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}><Text style={s.go}>Sign up</Text></BouncyButton>
          <BouncyButton disabled={busy} onPress={() => setForm("login")} color={PALETTE.white} lipColor={PALETTE.goldBorder}><Text style={[s.go, { color: PALETTE.maroon }]}>Log in</Text></BouncyButton>
          <Pressable accessibilityRole="button" disabled={busy} style={[s.guest, { marginTop: 0 }]} onPress={() => { setBusy(true); void onAccount(GUEST).catch(() => setBusy(false)); }}><Text style={s.guestText}>Continue as guest</Text></Pressable>
        </View>
        <Text style={s.small}>Sign up to keep your progress. A guest starts fresh each time.</Text>
        <Text style={s.small}>When you speak, your recording goes to Sarvam to be turned into text.</Text>
      </ScrollView>
    </View>
  );
}

/** Open a saved profile with a phone number or email. */
export function Login({ onAccount, onBack, fresh = false }: { onAccount: Enter; onBack: () => void; /** Starts on “Sign up”. */ fresh?: boolean }) {
  const [byPhone, setByPhone] = useState(true);
  const [country, setCountry] = useState(() => guessCountry());
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isNew, setIsNew] = useState(fresh);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit() {
    const identity = byPhone ? readPhone(country, phone) : readEmail(email);
    if (typeof identity === "string") return setError(identity);
    if (cloudReady && password.length < 6) return setError("Use at least 6 characters for the password.");
    setError("");
    setBusy(true);
    try {
      await onAccount(await signIn(identity, password, isNew), isNew);
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }

  return (
    <KeyboardAvoidingView style={s.outer} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.page}>
        <FloatingBob amplitude={6} duration={1500}><Image source={require("../assets/kili-small.png")} style={s.kili} /></FloatingBob>
        <Text style={s.logo}>பேசலாம்</Text>

        <View style={s.card}>
            <View style={s.tabs}>
              {([[true, "Sign up"], [false, "Log in"]] as const).map(([v, label]) => (
                <Pressable key={label} accessibilityRole="button" accessibilityState={{ selected: isNew === v }} onPress={() => { setIsNew(v); setError(""); }} style={[s.tab, isNew === v && s.tabOn]}>
                  <Text style={[s.tabText, isNew === v && { color: PALETTE.white }]}>{label}</Text>
                </Pressable>
              ))}
            </View>
          <View style={s.tabs}>
            {([[true, "📱 Phone"], [false, "✉️ Email"]] as const).map(([v, label]) => (
              <Pressable key={label} accessibilityRole="button" accessibilityState={{ selected: byPhone === v }} onPress={() => { setByPhone(v); setError(""); }} style={[s.tab, byPhone === v && s.tabOn]}>
                <Text style={[s.tabText, byPhone === v && { color: PALETTE.white }]}>{label}</Text>
              </Pressable>
            ))}
          </View>
          {byPhone ? <>
            <Text style={s.label}>Country</Text>
            <CountrySelect value={country} onChange={(c) => { setCountry(c); setError(""); }} />
            <Text style={s.label}>Phone number</Text>
            <View style={s.phone}>
              <Text style={s.dial}>+{country.dial}</Text>
              <TextInput key="phone" value={phone} onChangeText={setPhone} style={s.number} placeholder={country.iso === "IN" ? "98765 43210" : "Your number"} placeholderTextColor={PALETTE.navMuted}
                accessibilityLabel="Phone number" keyboardType="phone-pad" autoComplete="tel" onSubmitEditing={() => !cloudReady && void submit()} />
            </View>
          </> : <>
            <Text style={s.label}>Email</Text>
            <TextInput key="email" value={email} onChangeText={setEmail} style={s.input} placeholder="name@example.com" placeholderTextColor={PALETTE.navMuted}
              accessibilityLabel="Email" autoCapitalize="none" autoCorrect={false} keyboardType="email-address" autoComplete="email" onSubmitEditing={() => !cloudReady && void submit()} />
          </>}
          {cloudReady && <>
            <Text style={s.label}>Password</Text>
            <TextInput value={password} onChangeText={setPassword} style={s.input} secureTextEntry accessibilityLabel="Password"
              autoCapitalize="none" autoComplete={isNew ? "new-password" : "current-password"} onSubmitEditing={() => void submit()} />
          </>}
          {!!error && <Text accessibilityLiveRegion="polite" style={s.error}>{error}</Text>}
          <View style={{ marginTop: 14 }}>
            <BouncyButton disabled={busy} onPress={() => void submit()} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}>
              <Text style={s.go}>{busy ? "Opening…" : isNew ? "Sign up" : "Log in"}</Text>
            </BouncyButton>
          </View>
          <Text style={s.small}>{cloudReady ? "Your progress follows you to any device." : "Your profile is kept on this device, with no password. It cannot be opened on another phone or browser yet."}</Text>
        </View>
        <Pressable accessibilityRole="button" disabled={busy} style={s.guest} onPress={onBack}>
          <Text style={s.guestText}>← Back</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

/** After the first login: choose who to be, then hear how the story begins. */
export function Beginning({ scrolls, onReady }: { scrolls: string[]; onReady: (hero: string) => void }) {
  const t = useT();
  const [hero, setHero] = useState("");
  const [page, setPage] = useState(-1);
  if (page < 0)
    return (
      <View style={s.outer}>
        <ScrollView contentContainerStyle={s.page}>
          <Text style={s.heading}>{t("Who will you travel as?")}</Text>
          <Text style={s.tag}>{t("Choose a figure from Tamil history. You can change after you complete a whole land.")}</Text>
          <HeroPicker value={hero} scrolls={scrolls} onPick={setHero} />
        </ScrollView>
        <View style={s.foot}>
          <BouncyButton disabled={!hero} onPress={() => setPage(0)} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}><Text style={s.go}>{t(hero ? "This is me →" : "Choose a figure")}</Text></BouncyButton>
        </View>
      </View>
    );
  const last = page === PROLOGUE.length - 1;
  return (
    <View style={[s.outer, { backgroundColor: "#132539" }]}>
      <View style={s.night}>
        <Text style={s.moon}>{["🌊", "🍃", "🗺️", "👣"][page]}</Text>
        <Text style={s.tale}>{t(PROLOGUE[page])}</Text>
      </View>
      <View style={s.foot}>
        <BouncyButton onPress={() => (last ? onReady(hero) : setPage(page + 1))} color={PALETTE.gold} lipColor={PALETTE.goldDark}>
          <Text style={[s.go, { color: PALETTE.ink }]}>{t(last ? "Follow the footprints →" : "And then?")}</Text>
        </BouncyButton>
        {!last && <Pressable accessibilityRole="button" style={s.guest} onPress={() => onReady(hero)}><Text style={[s.guestText, { color: PALETTE.ivorySoft }]}>{t("Skip")}</Text></Pressable>}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  promise: { fontSize: 20, lineHeight: 30, fontWeight: "800", color: PALETTE.ink, textAlign: "center" },
  choices: { width: "100%", gap: 12, marginTop: 32 },
  outer: { flex: 1, backgroundColor: PALETTE.ivory, alignItems: "center" },
  page: { flexGrow: 1, width: "100%", maxWidth: 480, alignSelf: "center", alignItems: "center", paddingHorizontal: 20, paddingTop: 60, paddingBottom: 40 },
  kili: { width: 116, height: 116, borderRadius: 58, borderWidth: 4, borderColor: PALETTE.gold },
  logo: { fontSize: 40, lineHeight: 58, fontWeight: "900", color: PALETTE.maroon, marginTop: 8 },
  tag: { fontSize: 16, lineHeight: 23, color: PALETTE.inkMuted, textAlign: "center" },
  heading: { fontSize: 26, fontWeight: "900", color: PALETTE.maroon, textAlign: "center", marginBottom: 6 },
  card: { width: "100%", backgroundColor: PALETTE.white, borderWidth: 2, borderBottomWidth: 5, borderColor: PALETTE.goldBorder, borderRadius: 24, padding: 18, marginTop: 22 },
  tabs: { flexDirection: "row", backgroundColor: PALETTE.ivorySoft, borderRadius: 14, padding: 4, marginBottom: 6 },
  tab: { flex: 1, minHeight: 44, alignItems: "center", justifyContent: "center", borderRadius: 11 },
  tabOn: { backgroundColor: PALETTE.indigo },
  tabText: { fontWeight: "800", color: PALETTE.ink },
  label: { fontWeight: "800", color: PALETTE.ink, marginTop: 10, marginBottom: 6 },
  input: { minHeight: 52, borderWidth: 2, borderColor: PALETTE.bronze, borderRadius: 14, paddingHorizontal: 14, fontSize: 16, color: PALETTE.ink, backgroundColor: PALETTE.white },
  phone: { minHeight: 52, flexDirection: "row", alignItems: "center", borderWidth: 2, borderColor: PALETTE.bronze, borderRadius: 14, backgroundColor: PALETTE.white, overflow: "hidden" },
  dial: { paddingHorizontal: 14, fontSize: 16, fontWeight: "800", color: PALETTE.ink },
  number: { flex: 1, minWidth: 0, minHeight: 48, fontSize: 16, color: PALETTE.ink, paddingHorizontal: 12, borderLeftWidth: 2, borderColor: PALETTE.goldBorder },
  error: { color: PALETTE.error, fontWeight: "700", marginTop: 10 },
  go: { color: PALETTE.white, fontWeight: "900", fontSize: 17 },
  small: { color: PALETTE.inkMuted, fontSize: 13, lineHeight: 18, textAlign: "center", marginTop: 12 },
  guest: { minHeight: 48, justifyContent: "center", alignItems: "center", marginTop: 8 },
  guestText: { color: PALETTE.indigo, fontWeight: "800", fontSize: 15 },
  foot: { width: "100%", maxWidth: 480, paddingHorizontal: 20, paddingTop: 10, paddingBottom: 30 },
  night: { flex: 1, width: "100%", maxWidth: 480, justifyContent: "center", paddingHorizontal: 28 },
  moon: { fontSize: 64, textAlign: "center" },
  tale: { color: PALETTE.ivorySoft, fontSize: 24, lineHeight: 36, fontWeight: "700", textAlign: "center", marginTop: 26 },
});
