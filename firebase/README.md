# Pesalam backend on Firebase Functions
Use a NEW Firebase project for Pesalam (separate from ClinicDesk), Blaze plan.
```bash
npm install -g firebase-tools
firebase login
cd firebase
firebase use --add        # choose/create the Pesalam project, alias: default
firebase functions:secrets:set SARVAM_API_KEY
# optional Beta Testers voice (values from Sarvam early-access docs):
firebase functions:secrets:set SARVAM_TTS_MODEL
firebase functions:secrets:set SARVAM_TTS_SPEAKER
cd functions && npm install && cd ..
firebase deploy --only functions
```
Deploy prints the function URL, e.g.
https://asia-south1-<project>.cloudfunctions.net/api
Set that URL (without trailing /api/tts) as EXPO_PUBLIC_API_URL in
GitHub repo Settings -> Secrets and variables -> Actions -> Variables,
then re-run the Pages workflow. App calls <URL>/api/tts and <URL>/api/stt.
