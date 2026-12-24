# Pesalam backend on Firebase Functions
Use a NEW Firebase project for Pesalam (separate from ClinicDesk), Blaze plan.
Project alias `default` in `.firebaserc` points to `tamil-pesalam`.

## 1. Set secrets (once)
```bash
npm install -g firebase-tools
firebase login
cd firebase
firebase use default
firebase functions:secrets:set SARVAM_API_KEY
# optional Beta Testers voice (values from Sarvam early-access docs):
firebase functions:secrets:set SARVAM_TTS_MODEL
firebase functions:secrets:set SARVAM_TTS_SPEAKER
```

## 2. Set `ALLOWED_ORIGIN` (CORS allowlist)
Create `firebase/functions/.env` (already gitignored) from `.env.example`:
```bash
cp functions/.env.example functions/.env
```
Edit `firebase/functions/.env`:
```env
# Origin = scheme + host only (no trailing slash, no /pesalam subpath)
ALLOWED_ORIGIN=https://itmaruthu.github.io,http://localhost:8081
```
- For production-only lock down later, remove `http://localhost:8081` and keep only your live web origin (e.g. `https://itmaruthu.github.io` or `https://app.yourdomain.com`).
- Native iOS/Android requests do not send a browser `Origin` header, so they are unaffected.

## 3. Install & deploy
```bash
cd functions && npm install && cd ..
firebase deploy --only functions
```
Deploy prints the function URL, e.g.
`https://asia-south1-tamil-pesalam.cloudfunctions.net/api` (or the `run.app` URL shown in CLI output).
Set that URL (without trailing `/api/tts`) as `EXPO_PUBLIC_API_URL` in
GitHub repo **Settings -> Secrets and variables -> Actions -> Variables**,
then re-run the Pages workflow. App calls `<URL>/api/tts` and `<URL>/api/stt`.

## 4. Verify CORS after deploy
```bash
curl -i -X OPTIONS "<YOUR_FUNCTION_URL>/api/tts" \
  -H "Origin: https://itmaruthu.github.io" \
  -H "Access-Control-Request-Method: POST"
```
Look for `access-control-allow-origin: https://itmaruthu.github.io` in the response headers.
