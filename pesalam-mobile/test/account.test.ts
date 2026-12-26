import { it } from "node:test";
import assert from "node:assert/strict";

process.env.EXPO_PUBLIC_FIREBASE_KEY = "test-key";
process.env.EXPO_PUBLIC_FIREBASE_PROJECT = "demo";
const { COUNTRIES, countryOf, findCountries, guessCountry } = await import("../lib/countries.ts");
const { loadCloud, loginEmail, readEmail, readPhone, saveCloud, signIn } = await import("../lib/account.ts");

it("reads a phone number with the chosen country, and email addresses", () => {
  const india = countryOf("IN");
  const same = { id: "+919876543210", kind: "phone" };
  for (const typed of ["98765 43210", "09876543210", "+91 98765-43210", "0091 9876543210"]) assert.deepEqual(readPhone(india, typed), same, typed);
  assert.deepEqual(readPhone(countryOf("US"), "(415) 555-0100"), { id: "+14155550100", kind: "phone" });
  assert.deepEqual(readPhone(countryOf("GB"), "07700 900123"), { id: "+447700900123", kind: "phone" });
  assert.match(String(readPhone(india, "12345")), /10 digits/);
  assert.match(String(readPhone(india, "+65 8123 4567")), /not from India/);
  for (const bad of ["", "abc"]) assert.equal(typeof readPhone(india, bad), "string");
  assert.deepEqual(readEmail("Kili@Example.com"), { id: "kili@example.com", kind: "email" });
  for (const bad of ["", "kili@", "kili"]) assert.equal(typeof readEmail(bad), "string", bad);
});

it("lists every country once and finds it by name or code", () => {
  assert.equal(new Set(COUNTRIES.map((c) => c.iso)).size, COUNTRIES.length);
  for (const c of COUNTRIES) assert.match(`${c.iso} ${c.dial}`, /^[A-Z]{2} \d{1,4}$/, c.name);
  assert.equal(findCountries("").length, COUNTRIES.length);
  assert.equal(findCountries("")[0].name, "India");
  assert.equal(findCountries("sri")[0].name, "Sri Lanka");
  assert.equal(findCountries("+65")[0].name, "Singapore");
  assert.equal(guessCountry({ timeZone: "Asia/Calcutta", locale: "en-GB" }).name, "India");
  assert.equal(guessCountry({ timeZone: "Europe/Paris", locale: "fr-FR" }).name, "France");
  assert.equal(guessCountry({ timeZone: "UTC", locale: "ta" }).name, "India");
  assert.equal(findCountries("sing")[0].flag, "🇸🇬");
});

it("signs up, saves and loads through Firebase without ever storing the password", async (t) => {
  const calls: { url: string; init: RequestInit }[] = [];
  let stored: string | null = null;
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit = {}) => {
    calls.push({ url, init });
    if (url.includes("accounts:")) return Response.json({ localId: "u1", refreshToken: "r1", idToken: "x" });
    if (url.includes("securetoken")) return Response.json({ id_token: "t1" });
    assert.equal((init.headers as Record<string, string>).Authorization, "Bearer t1");
    if (init.method === "PATCH") { stored = String(init.body); return Response.json({}); }
    return stored ? Response.json(JSON.parse(stored)) : Response.json({ error: { message: "missing" } }, { status: 404 });
  });
  const who = readPhone(countryOf("IN"), "98765 43210");
  assert.ok(typeof who === "object");
  assert.equal(loginEmail(who, "demo"), "919876543210@phone.demo.firebaseapp.com");
  const account = await signIn(who, "test-pass", true);
  assert.ok(calls[0].url.includes(":signUp"));
  assert.ok(!JSON.stringify(account).includes("test-pass"));
  assert.equal(await loadCloud(account), null);
  await saveCloud(account, { xp: 7 });
  assert.deepEqual(await loadCloud(account), { xp: 7 });
});

it("explains a wrong password and a lost connection in plain words", async (t) => {
  const who = { id: "kili@example.com", kind: "email" } as const;
  const stub = t.mock.method(globalThis, "fetch", async () => Response.json({ error: { message: "INVALID_LOGIN_CREDENTIALS" } }, { status: 400 }));
  await assert.rejects(signIn(who, "wrong", false), /do not match/);
  stub.mock.mockImplementation(async () => { throw TypeError("offline"); });
  await assert.rejects(signIn(who, "wrong", false), /No connection/);
});
