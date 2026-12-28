# பேசலாம் · Pesalam

**Talk with your family in Tamil.** Pesalam teaches everyday spoken Tamil through real conversations. You say your line aloud,
it hears what you said, and helps you fix it. You can start without knowing Tamil letters.

**Try it:** https://itmaruthu.github.io/pesalam/ (free, no sign-up; allow the microphone to speak)

## What you can do
- **Journey:** 75 lessons through seven lands of old Tamil poetry, each ending with speaking and writing.
- **Talk:** 21 everyday conversations played as animated scenes. You act your part with your own voice.
- **Letters and grammar:** 31 letters to hear, say and trace, plus grammar lessons with games.
- **Your own language:** the Journey, the letters and the first conversation work from English, Hindi, Telugu, Kannada and
  Malayalam, with Tamil sounds written in that script. Later grammar, the other conversations and the Story, Bank and Family
  sections are in English.

## How it uses Sarvam
- **Speech to text** hears the learner, and the app compares it with the line they were asked to say.
- **Text to speech** gives each character a voice: Paatti, Valluvar, everyday speakers, and Kili in four other languages.
- **A conversation model** plays Paatti in the free-talk challenge, and Sarvam Prism judges whether the learner reached the goal.

The Sarvam key stays on the server (`firebase/functions`). It is never in the app or this repository.

## Known limits
- The Hindi, Telugu, Kannada and Malayalam text has not yet been checked by native speakers.
- Speech recognition can mishear. You can always try again or move on.

## Where things are
| Folder | What |
|---|---|
| `pesalam-mobile/` | The app (Expo, React Native, TypeScript) for web, iPhone and Android |
| `firebase/` | The server that talks to Sarvam |
| `PRODUCT.md` | Who it is for, competitors, goals, experiments and the audit |

Run it: `cd pesalam-mobile && npm install && npm run web`. Check it: `npm test && npm run typecheck`.
