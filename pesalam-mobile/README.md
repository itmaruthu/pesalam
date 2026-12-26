# Pesalam Mobile — Duolingo for spoken Tamil

Mobile-first build for the Sarvam Year-End Hackathon (**Beta Testers** track —
Pesalam is powered by Sarvam's latest TTS model, with Saaras STT for speaking practice),
designed to launch on our own even if we don't win.

## Stack
- **Mobile:** React Native + Expo (TypeScript) — one codebase for iOS + Android
- **Backend:** Next.js API routes in `../pesalam-next` proxy Sarvam AI
  (Bulbul TTS + Saaras STT). The Sarvam key lives only on the server.
- **Later:** Supabase auth/Postgres, RevenueCat subscriptions, Expo push,
  EAS Build/Submit to App Store + Play Store. Website reuses the same backend.

## Run on your phone (hackathon demo)
```bash
# 1) Backend (terminal 1)
cd ../pesalam-next
cp .env.example .env.local   # paste SARVAM_API_KEY locally, never commit
npm install && npm run dev   # http://localhost:3000

# 2) Mobile app (terminal 2)
cd ../pesalam-mobile
cp .env.example .env         # set EXPO_PUBLIC_API_URL to the backend
npm install
npm start                    # scan the QR code with Expo Go (SDK 58), same Wi-Fi
```
Code changes appear in Expo Go straight away. Keep `expo-*`, `react-native` and `async-storage` on the versions
`npx expo install --check` asks for, or Expo Go will refuse to open the app.

No Expo Go? `npm run phone` serves the web version over https for the phone's browser. Accept the certificate
warning once, and run it again after changing code.

**No sound?** Me tab, *Sound test*: a chime, the phone's own voice and a Tamil voice. All three silent means the
phone's volume or a Bluetooth or AirPlay output. `npm start` also prints each `[sound]` step from the phone. After changing
`metro.config.js` (it passes voice requests on for phone browsers) restart `npm start`.

Without the backend, the app still runs: listening falls back to the device
voice and speaking practice shows demo mode.

## The game
**Motto:** speak it at home, write it in class. **Story:** *The Leaf the Sea Forgot*. The learner follows
footprints through Keezhadi and the five thinai lands to win back the lost words of a Sangam verse.

- **Lands:** Keezhadi (letters), Kurinji, Mullai, Marutham, Neythal, Paalai, Sangam Madurai. Each thinai teaches its own
  words, then uses them at home. Lessons open in order and each ends on the next moment of the story (`lib/story.ts`).
- **Lesson:** one word or sentence pattern with ten example sentences (`lib/examples.ts`). Meet it, read and hear the examples,
  then practise a new sentence in almost every exercise: meaning, build, match, blank, listen, speak. It ends with writing and a
  call from Paatti. Mistakes come back once before the end, and a repeated lesson mixes the sentences differently.
- **Guidebook:** every unit has one, with all its sentences to hear at any time.
- **The road:** a lesson is a walk through its land. Every step walks the learner on and lights a lamp, a mistake makes them
  stumble, and someone from that land speaks the Tamil (`Journey` in `components/stage/Stage.tsx`).
- **Conversations** (Talk tab): 21 everyday conversations played as scenes. Watch the scene, learn your lines, choose, act it
  with your own voice, write one word. The words are in `lib/talks.ts`; the script (place, who enters, gesture, mood, prop and
  stage direction for every line) is in `lib/scenes.ts`; people and gestures are in `lib/cast.ts`; places are drawn in
  `components/stage/Places.tsx`. Lips follow the loudness of the voice. Spoken replies come back in the review.
- **Reading scroll:** a short Tamil passage and three questions close each land.
- **Sangam Bank** (`lib/bank.ts`): 100 kaasu of padi a day, 20 per lesson, no lessons once it is spent. New lessons and lands
  earn savings for the shop. Reviews are free. Play money only: nothing can be bought with real money.
- **Avatars** (`lib/heroes.ts`): historic figures, drawn as symbols. One change is earned per completed land.
- **Voices:** `firebase/functions/teacherVoice.js` picks a Sarvam voice for each character.

The journey and traveller are fiction. The scrolls retell traditions and name their source.

## Login
Works with a phone number (country chosen from a list) or an email. Without setup, the profile stays on the device and has no password.
For real accounts and progress on any device:
1. In the Firebase console, enable **Authentication > Email/Password** and create a **Firestore** database.
2. Publish the rules: `firebase deploy --only firestore:rules` (from `firebase/`).
3. Set `EXPO_PUBLIC_FIREBASE_KEY` (the web API key) and `EXPO_PUBLIC_FIREBASE_PROJECT` in `.env`, and as GitHub Actions variables.

A phone number is only a username here. It is not checked by SMS, and there is no password reset yet.

## Publish path
1. Hackathon: Expo Go demo + recorded fallback video, submit 29 Dec.
2. Beta: Supabase accounts/progress, 10 units, cached TTS audio, TestFlight/Play internal.
3. Launch: EAS submit, RevenueCat, push reminders, privacy/terms, store assets.

## Run in any browser (like ClinicDesk)
Yes — Expo Web renders the same mobile codebase in Chrome/Safari/Edge on
phone, tablet and desktop:
```bash
cd pesalam-mobile && npm install && npx expo start --web
# production static export:
npx expo export --platform web   # deploy dist/ to Netlify/Vercel/Firebase Hosting
```
Deploy that URL and anyone can open Pesalam in a browser and add it to the
home screen as a PWA. Microphone in browsers needs HTTPS (or localhost) and
user permission; native iOS/Android builds still come from the same code
via EAS for App Store / Play Store.
