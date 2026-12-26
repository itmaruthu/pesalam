# Pesalam · காவிரி

## River Run

Set sail on a 540 m course. Steer left, centre or right and jump over rocks. Reach the landing with at least three of six chests to clear it. Rocks slow the boat. The original eight unlocks and one-time rewards are shared with Word Rafts, available through the pause map.

### Local streaming helm

Start Expo on localhost port 8082. In a separate server-only shell with SARVAM_API_KEY already available, run `node tools/sarvam-stream.cjs` from pesalam-mobile. Restart that process if the key becomes available later. Never put the key in Expo public variables. The loopback relay accepts local browser origins on ports 8081 and 8082. Without a key it reports the problem before microphone access. Run `node tools/check-stream.cjs` to exercise the relay with a mock upstream.

Tap Enable mic during a run. The browser continuously streams 16 kHz mono PCM, including background sound, via the local relay to Sarvam Saaras v4. Say இடது, நடு, வலது or குதி. Stop with another tap. Pausing, backgrounding or landing ends capture. No clip fallback. The installed native recorder cannot stream raw PCM, so use the local web preview for voice.

Heard shows the latest returned transcript and applied action. Response time is estimated from the last above-threshold local audio frame to receipt of the transcript. Noise and overlapping speech can skew it. Unmeasured, superseded or late replies (1.8 seconds or more) do not steer. Real recognition and latency require a live key and a spoken trial.

## Optional Word Rafts

Open Map → Word rafts. Tap moving rafts to steer the boat. Three catches form a Tamil line. The fourth checks recall with pictures in the first six landings and missing words in the two literature challenges. Misses slow play into assisted practice with no loss of saved progress. Reduced motion keeps the targets still.

Avvaiyar and Thiruvalluvar are illustrated guides. Their feedback is fictional. The last two landings feature Aathichudi and the opening of Kural 391. The three landscapes are stylized and do not reconstruct historic sites. Each first crossing gives 40 XP and 10 village coins. Replays are free. Map opens the other activities, including the earlier Kili adventure. The temporary test URL retains the previous entry screen and has a River button.

### Sarvam demo

1. On Kaveri, catch the first word with the written clue.
2. Tap **Sarvam listen**. The game requests the next word through the existing Bulbul proxy. Select what you hear, use Slow to repeat, then find the matching picture. Tap Hint to return to a visible clue.
3. Listen to the complete line, repeat it aloud, and continue downstream.

Only fixed Tamil content goes to the configured speech proxy for this mode. No recordings, child input or API credentials are sent by the river client. The existing bounded session cache reuses clips by text, rate and emotion. Leaving a wave cancels its request. A failed request returns to text. The guides request their respective teacher voices. There is no voice imitation, pronunciation scoring or open-ended AI dialogue in the river.

Typecheck, 31 local tests and offline web, iOS and Android exports passed. Sarvam tests use mock fetch and audio modules. Live Sarvam access, sound quality, browser gameplay, physical devices, Tamil content review and hackathon judging criteria remain unverified. No speech was recorded.

## Earlier adventure · Kili and the Lost Tamil Treasure

Start with ages 6–12 and check the experience with Tamil-speaking families before expanding.

1. Preserve Trail and Olai. Add an optional eight-stop story with separate local progress, one-time XP and safe defaults for old saves.
2. Teach a sound at each stop. Offer free exploration of the 18 × 12 combinations and a guided fusion for each quest.
3. Build a pictured word, then answer Kili and practise a phrase with family. Award a manuscript piece and grow a village on each first clear. Allow unlimited retries.
4. Test Tamil composition, puzzle content, saves, replay and rewards. Check the Expo web flow with existing tooling.
5. Next prototype Speak to Move with tap equivalents, permission denial and offline tests. Validate recognition with families before using it to gate any rewards.
6. Expand the short quests into market and cooking simulations, then add parent-confirmed missions, spendable coins and village placement. Check balances and replay limits before adding purchases.
7. Pilot age-specific routes and reviewed conversations. Evaluate AI only after child privacy and Tamil language review. Track whether learners can use a phrase away from the screen.

## Implementation status

Open Map → Village · Market · Cook · Family. The numbered list above records the original plan. The following describes the current prototype.

| Area | Implemented |
| --- | --- |
| Story | Eight sequential quests from Arambam to Sangam. Each combines guided letter fusion, a pictured tile puzzle and a scripted Tamil reply. First clears earn a palm leaf, a village landmark and 100 XP. |
| Letter Fusion Lab | Explore 18 consonants with 12 vowels and collect 216 distinct combinations. |
| Speak to Move | Six Tamil commands along a fixed route, with tap controls throughout. A one-command mic button appears only when the browser reports local Tamil recognition available. |
| Market | Buy two mangoes, one coconut and three bananas. Correct quantities before checkout. The ₹100 practice budget is separate from village coins. |
| Cook with Paatti | Follow five ordered Pongal instructions with retries. |
| Family | Three offline speaking prompts with a parent confirmation screen. This is self-reported on a shared device. The existing Family tab keeps its own history. |
| Rewards | First clears earn 30 XP per movement, shopping or cooking activity and 75 XP per family mission. Each unique activity or story clear adds 10 coins, including previously saved story pieces. Replays give no extra rewards. |
| Village | Buy six available decorations for 10 coins each. Place them across four plots. Moving or clearing an item preserves ownership. |
| Kili and difficulty | Seven named stages from Egg to Legendary, based on 14 unique clears. Guided, Explorer and Challenge change hints or choices. Learners choose the difficulty themselves. |

Normal play uses the existing local progress save. Migration defaults missing Adventure and village fields. The web query `?adventure-test` skips both reading and writing that save. Its state lives in memory and can disappear on refresh or tab closure.

## Verification and remaining work

- Earlier local checks passed with `npm run typecheck` and `npm test` (27 passed, 0 failed). Tests cover puzzle data, movement, shopping, recipe order, migration, rewards, placement, evolution and difficulty persistence. Recognition availability tests use a fake engine without microphone access.
- The earlier isolated browser run confirmed tap movement, shopping, cooking, three simulated parent confirmations, buying and moving a decoration, and Arambam in Challenge mode. The remaining browser sequence was interrupted. A complete eight-world browser playthrough and final on-screen totals remain unverified.
- Test on iOS and Android, including layout, real save persistence across restarts and existing unlocks. Unit tests exercise migration in memory.
- Adventure playback currently requires a browser-reported local Tamil synthesis voice. Native Adventure playback has no dedicated adapter. Verify audio separately. The existing backend speech helper is outside the Adventure flow.
- The tested browser showed the mic-off fallback. Real local Tamil recognition, permission denial, cancellation and offline operation on a supported device remain unverified. No speech was captured or transmitted during tests. Native recognition needs a verified on-device implementation. Keep taps available and avoid network fallback.
- Validate language, accessibility and difficulty with Tamil-speaking families. Age-specific routes, automatic adaptation, additional recipes and open-ended AI conversations remain future work. Conversations use scripts. No local conversation model is integrated. Review child privacy and language quality before introducing AI.

## Letter islands · எழுத்துப் பயணம்

Choose Letter islands on the River Run start or pause screen, or from Trail. Five map pages cover the 12 vowels, 18 consonants and ஃ. The existing Fusion Lab handles combined forms. Each stop has three example cards, a shuffled matching game and letter recall. ABC toggles Roman spelling. Earn one star and 20 XP per first clear. Surprise review picks a completed letter.

Match letters & sounds opens an island-wide Tamil-to-Roman matching game. Start on either side. In this game and picture matching, both tiles play their Tamil target through the configured TTS proxy. Tap solved tiles to listen again.

Hear and Slow play the target. Speak & check records up to four seconds, then sends the attempt through the configured Sarvam transcription proxy. Stop & send ends it early. Discard cancels recording before submission. Record locally is a separate option for private practice. My voice replays the latest attempt. Changing cards discards the local clip.

Feedback compares recognised text with the target, highlights a difference and offers a practice cue. Speech recognition can mishear isolated sounds. The comparison does not assess accent or assign pronunciation scores. Check actual playback, microphone permissions and Tamil recognition on devices before release.

### Teacher responses

In Letter Islands, Avvaiyar guides vowels and Thiruvalluvar guides consonants and ஃ. Speak & check shows a joyful or encouraging illustration based on the transcript match. It plays a Tamil reply through the existing Sarvam TTS backend. Retries include the lesson target at slow speed. The feedback request never repeats a learner’s raw transcript. A missing or failed transcript does not trigger either reaction.

Meet teachers previews the four responses without activating the microphone. These are fictional portrayals with original dialogue. The Sarvam Bulbul v3 profiles use Ishita for Avvaiyar and Ratan for Thiruvalluvar. Praise is brighter and quicker, retries softer and slower. There is no imitation of historical voices.

For local web playback on port 8082, run `node tools/teacher-voices.mjs` in a server-only shell with SARVAM_API_KEY already available. Restart the relay if the key becomes available after startup. It listens on loopback port 8790. Without the key, the existing hosted proxy can provide shared narration. The Firebase source supports the new profiles but requires a separate deployment to change hosted behavior.

To use the existing Firebase login instead of an environment key, run the local server with `node tools/teacher-voices.mjs --firebase /absolute/path/to/firebase-tools/lib/index.js` using the installed Firebase CLI v16 package. This reads the latest SARVAM_API_KEY for tamil-pesalam through the authenticated Firebase client. Only the relay holds the key. The relay accepts local Expo origins, limits uncached requests and caches up to 48 audio responses in memory. Stop the relay when finished. The four samples in voice-preview are playable offline.
