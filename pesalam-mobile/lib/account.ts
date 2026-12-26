/**
 * Sign-in with a phone number or an email address.
 *
 * With EXPO_PUBLIC_FIREBASE_KEY and EXPO_PUBLIC_FIREBASE_PROJECT set, accounts live in Firebase
 * Authentication with a password, and progress is copied to Firestore. Firebase keeps the password;
 * this app never stores it. Without them, a profile is kept on this device only, with no password.
 */
import type { Country } from "./countries";

const KEY = process.env.EXPO_PUBLIC_FIREBASE_KEY ?? "";
const PROJECT = process.env.EXPO_PUBLIC_FIREBASE_PROJECT ?? "";
export const cloudReady = !!KEY && !!PROJECT;

export type Account = { id: string; label: string; uid?: string; refreshToken?: string };
export const GUEST: Account = { id: "guest", label: "Guest" };
export const ACCOUNT_KEY = "pesalam-account";

export type Identity = { id: string; kind: "phone" | "email" };

export function readEmail(input: string): Identity | string {
  const text = input.trim();
  if (!text) return "Enter your email.";
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text)
    ? { id: text.toLowerCase(), kind: "email" }
    : "That email looks incomplete. Example: name@example.com";
}

// Digits after the country code, where the length is fixed.
const LENGTHS: Record<string, number> = { "91": 10, "1": 10, "44": 10, "94": 9, "65": 8, "61": 9 };

/** The number as typed at home, with the country already chosen from the list. */
export function readPhone(country: Country, input: string): Identity | string {
  const text = input.trim();
  if (!text) return "Enter your phone number.";
  if (/[^\d\s()+.-]/.test(text)) return "Use only numbers here.";
  let digits = text.replace(/\D/g, "");
  if (/^(\+|00)/.test(text)) {
    // A full number was pasted in.
    digits = digits.replace(/^00/, "");
    if (!digits.startsWith(country.dial)) return `This number is not from ${country.name}. Check the country above.`;
    digits = digits.slice(country.dial.length);
  }
  if (country.dial !== "39") digits = digits.replace(/^0+/, ""); // Only Italy keeps the first 0.
  const exact = LENGTHS[country.dial];
  if (exact && digits.length !== exact) return `Phone numbers in ${country.name} have ${exact} digits. You entered ${digits.length}.`;
  return digits.length >= 5 && digits.length + country.dial.length <= 15
    ? { id: `+${country.dial}${digits}`, kind: "phone" }
    : "That phone number looks incomplete.";
}

// Firebase passwords need an email. A phone number becomes an address on the project's own domain.
export const loginEmail = (who: Identity, project = PROJECT) =>
  who.kind === "email" ? who.id : `${who.id.slice(1)}@phone.${project}.firebaseapp.com`;

const MESSAGES: Record<string, string> = {
  EMAIL_EXISTS: "This account already exists. Choose “I have an account”.",
  INVALID_LOGIN_CREDENTIALS: "That number or email and password do not match.",
  EMAIL_NOT_FOUND: "No account yet. Choose “I’m new”.",
  INVALID_PASSWORD: "That number or email and password do not match.",
  WEAK_PASSWORD: "Use at least 6 characters for the password.",
  TOO_MANY_ATTEMPTS_TRY_LATER: "Too many tries. Wait a few minutes and try again.",
};

async function call(url: string, init: RequestInit) {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout ? AbortSignal.timeout(15_000) : undefined }).catch(() => {
    throw Error("No connection. Check the internet and try again.");
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const code = String(body?.error?.message ?? "").split(" ")[0];
    throw Object.assign(Error(MESSAGES[code] ?? "Sign-in is not available right now. Please try again later."), { status: res.status });
  }
  return body;
}
const post = (url: string, body: unknown) =>
  call(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

export async function signIn(who: Identity, password: string, isNew: boolean): Promise<Account> {
  if (!cloudReady) return { id: who.id, label: who.id };
  const r = await post(
    `https://identitytoolkit.googleapis.com/v1/accounts:${isNew ? "signUp" : "signInWithPassword"}?key=${KEY}`,
    { email: loginEmail(who), password, returnSecureToken: true },
  );
  return { id: who.id, label: who.id, uid: r.localId, refreshToken: r.refreshToken };
}

async function idToken(account: Account): Promise<string> {
  const r = await post(`https://securetoken.googleapis.com/v1/token?key=${KEY}`, {
    grant_type: "refresh_token", refresh_token: account.refreshToken,
  });
  return r.id_token;
}
const document = (account: Account) =>
  `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/learners/${account.uid}`;

/** The saved copy from the cloud, or null if there is none yet. */
export async function loadCloud(account: Account): Promise<unknown> {
  if (!account.refreshToken) return null;
  try {
    const doc = await call(document(account), { headers: { Authorization: `Bearer ${await idToken(account)}` } });
    return JSON.parse(doc.fields?.progress?.stringValue ?? "null");
  } catch (e) {
    if ((e as { status?: number }).status === 404) return null;
    throw e;
  }
}

export async function saveCloud(account: Account, progress: unknown): Promise<void> {
  if (!account.refreshToken) return;
  await call(document(account), {
    method: "PATCH",
    headers: { Authorization: `Bearer ${await idToken(account)}`, "Content-Type": "application/json" },
    body: JSON.stringify({ fields: { progress: { stringValue: JSON.stringify(progress) } } }),
  });
}
