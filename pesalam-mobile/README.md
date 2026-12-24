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
cp .env.example .env         # set EXPO_PUBLIC_API_URL to your computer LAN IP
npm install
npx expo start               # scan QR with Expo Go
```
Without the backend, the app still runs: listening falls back to the device
voice and speaking practice shows demo mode.

## What's in v0.1
- Learning path, XP, hearts, streak, romanised Tamil toggle
- Unit 1 Call Paatti · Unit 2 Dining table · Unit 3 Pongal & festivals
- Learn / meaning / listen / speak exercises, family-call mission card
- Progress saved on device with AsyncStorage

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
