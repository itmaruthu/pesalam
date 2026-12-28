import React, { useState } from "react";
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, useWindowDimensions, View } from "react-native";
import { cloudReady, GUEST, readEmail, readPhone, signIn, type Account } from "../lib/account";
import { guessCountry } from "../lib/countries";
import { CountrySelect } from "./CountrySelect";
import { PALETTE } from "../lib/theme";
import { PROLOGUE } from "../lib/story";
import { HOMES } from "../lib/home";
import { TALKS } from "../lib/talks";
import type { HomeLanguage } from "../lib/progress";
import { useSound, useT } from "./HomeLanguage";
import { HeroPicker } from "./HeroPicker";
import { BouncyButton, FloatingBob } from "./MotionPrimitives";
import { Stage } from "./stage/Stage";
import { useVoice } from "./stage/useVoice";

const LANGUAGES: [HomeLanguage, string][] = [["en", "English"], ...Object.values(HOMES).map((h): [HomeLanguage, string] => [h.id, h.name])];
const { them: ASK, me: ANSWER } = TALKS.find((x) => x.id === "visit")!.turns[0];

/** First screen: what Pesalam is, shown with one real exchange. Starting needs no form; saved profiles are one tap away. */
export function Front({ home, onHome, onAccount }: { home: HomeLanguage; onHome: (home: HomeLanguage) => void; onAccount: (account: Account) => Promise<void> }) {
  const t = useT(), sound = useSound(), voice = useVoice();
  const wide = useWindowDimensions().width >= 860;
  const [busy, setBusy] = useState(false);
  const [login, setLogin] = useState(false);
  if (login) return <Login onAccount={onAccount} onBack={() => setLogin(false)} />;
  const line = (x: typeof ASK) => <>
    <Text style={s.ta}>{x.ta}</Text>
    <Text style={s.small2}>{sound(x.ta, x.roman)}</Text>
    <Text style={s.meaning}>{t(x.en)}</Text>
  </>;
  const words = (
    <View style={wide && { flex: 1 }}>
      <Text accessibilityRole="header" style={[s.promise, wide && { fontSize: 46, lineHeight: 64 }]}>{t("Talk with your family in Tamil")}</Text>
      <Text style={s.about}>{t("Practise real conversations aloud. Pesalam hears what you say and helps you fix it. You don’t need to know Tamil letters.")}</Text>
    </View>
  );
  const scene = (
    <View style={[s.scene, wide && { flex: 1 }]}>
      <Stage place="thinnai" them="paatti" meDoes={{ gesture: voice.speaking ? "listen" : "pray", mood: "happy" }} themDoes={{ gesture: "welcome", mood: "happy" }} speaking={voice.speaking} mouth={voice.mouth} height={wide ? 300 : 230} curtain label={`Paatti: ${ASK.ta}`} />
      <Pressable accessibilityRole="button" accessibilityLabel={`${t("Hear Paatti")}: ${ASK.ta}`} onPress={() => void voice.say(ASK.ta, "them", "avvai")} style={({ pressed }) => [s.ask, pressed && { backgroundColor: PALETTE.ivorySoft }]}>
        <View style={{ flex: 1 }}>{line(ASK)}</View>
        <Text style={s.hear}>🔊 {t("Hear Paatti")}</Text>
      </Pressable>
      <View style={s.answer}>
        <Text style={s.hint}>{t("You can answer")}</Text>
        {line(ANSWER)}
      </View>
    </View>
  );
  const start = (
    <View style={wide ? { maxWidth: 400 } : { marginTop: 14 }}>
      <BouncyButton disabled={busy} onPress={() => { voice.hush(); setBusy(true); void onAccount(GUEST).catch(() => setBusy(false)); }} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}>
        <Text style={s.go}>{t("Start speaking Tamil")}</Text>
      </BouncyButton>
      <Text style={[s.small, { marginTop: 8 }]}>{t("Free, with no sign-up.")}</Text>
    </View>
  );
  const rest = (
    <View style={wide && { maxWidth: 400 }}>
      <Pressable accessibilityRole="button" disabled={busy} style={s.guest} onPress={() => { voice.hush(); setLogin(true); }}><Text style={s.guestText}>{t("I already have a profile")}</Text></Pressable>
      <Text style={[s.small, { marginTop: 4 }]}>{t("When you speak, your recording goes to Sarvam to be turned into text.")}</Text>
    </View>
  );
  return (
    <View style={s.outer}>
      <ScrollView style={{ width: "100%" }} contentContainerStyle={[s.front, wide && { maxWidth: 1080, paddingTop: 36 }]}>
        <View style={s.brand}>
          <Image accessible={false} source={require("../assets/kili-small.png")} style={{ width: 40, height: 40, borderRadius: 20 }} />
          <Text style={s.name}>பேசலாம்</Text><Text style={s.latin}>Pesalam</Text>
        </View>
        <View accessibilityRole="radiogroup" accessibilityLabel="Which language do you know best?" style={s.languages}>
          {LANGUAGES.map(([id, name]) => (
            <Pressable key={id} accessibilityRole="radio" accessibilityState={{ checked: home === id }} accessibilityLabel={name} onPress={() => onHome(id)} style={[s.language, home === id && s.chosen]}>
              <Text style={[s.languageName, home === id && { color: PALETTE.maroon, fontWeight: "900" }]}>{name}</Text>
            </Pressable>
          ))}
        </View>
        {wide ? <View style={{ flexDirection: "row", gap: 56, alignItems: "center", marginTop: 32 }}><View style={{ flex: 1, gap: 20 }}>{words}{start}{rest}</View>{scene}</View> : <>{words}{start}{scene}{rest}</>}
      </ScrollView>
    </View>
  );
}

/** Open a saved profile with a phone number or email. */
function Login({ onAccount, onBack }: { onAccount: (account: Account) => Promise<void>; onBack: () => void }) {
  const [byPhone, setByPhone] = useState(true);
  const [country, setCountry] = useState(() => guessCountry());
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isNew, setIsNew] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit() {
    const identity = byPhone ? readPhone(country, phone) : readEmail(email);
    if (typeof identity === "string") return setError(identity);
    if (cloudReady && password.length < 6) return setError("Use at least 6 characters for the password.");
    setError("");
    setBusy(true);
    try {
      await onAccount(await signIn(identity, password, isNew));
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
          {cloudReady && (
            <View style={s.tabs}>
              {([[true, "I’m new"], [false, "I have an account"]] as const).map(([v, label]) => (
                <Pressable key={label} accessibilityRole="button" accessibilityState={{ selected: isNew === v }} onPress={() => { setIsNew(v); setError(""); }} style={[s.tab, isNew === v && s.tabOn]}>
                  <Text style={[s.tabText, isNew === v && { color: PALETTE.white }]}>{label}</Text>
                </Pressable>
              ))}
            </View>
          )}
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
              <Text style={s.go}>{busy ? "Opening…" : cloudReady && !isNew ? "Log in" : "Begin the journey"}</Text>
            </BouncyButton>
          </View>
          <Text style={s.small}>{cloudReady ? "Your progress follows you to any device." : "Your progress is saved on this device only. No code or message is sent."}</Text>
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
  front: { flexGrow: 1, width: "100%", maxWidth: 520, alignSelf: "center", paddingHorizontal: 20, paddingTop: Platform.OS === "web" ? 16 : 56, paddingBottom: 32 },
  brand: { flexDirection: "row", alignItems: "center", gap: 10 },
  name: { fontSize: 22, lineHeight: 36, fontWeight: "900", color: PALETTE.maroon },
  latin: { fontSize: 16, fontWeight: "700", color: PALETTE.inkMuted },
  languages: { flexDirection: "row", flexWrap: "wrap", columnGap: 16, marginTop: 4 },
  language: { minHeight: 44, minWidth: 44, justifyContent: "center", borderBottomWidth: 3, borderColor: "transparent" },
  chosen: { borderColor: PALETTE.maroon },
  languageName: { fontSize: 15, lineHeight: 24, fontWeight: "600", color: PALETTE.ink },
  promise: { fontSize: 31, lineHeight: 44, fontWeight: "900", color: PALETTE.maroon, marginTop: 12 },
  about: { fontSize: 16, lineHeight: 25, color: PALETTE.ink, marginTop: 6 },
  scene: { marginVertical: 12, gap: 8 },
  ask: { flexDirection: "row", alignItems: "center", gap: 10, minHeight: 60, borderRadius: 14, borderWidth: 2, borderColor: PALETTE.bronze, backgroundColor: PALETTE.white, paddingHorizontal: 14, paddingVertical: 8 },
  hear: { color: PALETTE.indigo, fontWeight: "800", fontSize: 14, lineHeight: 22, maxWidth: 110, textAlign: "center" },
  answer: { paddingHorizontal: 14, borderLeftWidth: 4, borderColor: PALETTE.gold },
  hint: { fontSize: 13, lineHeight: 21, fontWeight: "800", color: PALETTE.inkMuted },
  ta: { fontSize: 18, lineHeight: 28, fontWeight: "800", color: PALETTE.ink },
  small2: { fontSize: 14, lineHeight: 22, color: PALETTE.inkMuted },
  meaning: { fontSize: 14, lineHeight: 22, color: PALETTE.ink },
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
