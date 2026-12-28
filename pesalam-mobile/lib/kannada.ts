import { KANNADA_JOURNEY } from "./kannadaJourney.ts";
import { moreIn } from "./moreText.ts";
import { translator } from "./translate.ts";

/**
 * The app in Kannada. Every line is: English as the app says it | Kannada. {0} and {1} stand for whatever changes.
 * Our own translations: a Kannada speaker should check them before they are called final.
 */
export const KANNADA_TEXT = `
Close|ಮುಚ್ಚಿ
Change avatar|ಪಾತ್ರ ಬದಲಿಸಿ
{0} left|{0} ಉಳಿದಿವೆ
Complete a land to change your avatar.|ಪಾತ್ರ ಬದಲಿಸಲು ಒಂದು ನೆಲ ಪೂರ್ತಿ ಮಾಡಿ.
Rajaraja Cholan|ರಾಜರಾಜ ಚೋಳ
Kundavai|ಕುಂದವೈ
Rajendra Cholan|ರಾಜೇಂದ್ರ ಚೋಳ
Velu Nachiyar|ವೇಲು ನಾಚಿಯಾರ್
Thiruvalluvar|ತಿರುವಳ್ಳುವರ್
Pegan|ಪೇಗನ್
Paari|ಪಾರಿ
Karikalan|ಕರಿಕಾಲ ಚೋಳ
Manimekalai|ಮಣಿಮೇಖಲೈ
Kannagi|ಕಣ್ಣಗಿ
Avvaiyar|ಔವೈಯಾರ್
Chola king who built the great temple at Thanjavur|ತಂಜಾವೂರಿನ ದೊಡ್ಡ ದೇವಾಲಯ ಕಟ್ಟಿಸಿದ ಚೋಳ ರಾಜ
Chola princess, Rajaraja’s wise elder sister|ಚೋಳ ರಾಜಕುಮಾರಿ, ರಾಜರಾಜನ ಜಾಣ ಅಕ್ಕ
Chola king whose fleet crossed the ocean|ಸಮುದ್ರ ದಾಟಿದ ನೌಕಾಪಡೆಯ ಚೋಳ ರಾಜ
Queen of Sivaganga who fought the East India Company|ಈಸ್ಟ್ ಇಂಡಿಯಾ ಕಂಪನಿ ವಿರುದ್ಧ ಹೋರಾಡಿದ ಶಿವಗಂಗೆಯ ರಾಣಿ
Poet of the Thirukkural|ತಿರುಕ್ಕುರಳ್ ಕವಿ
Hill chief who gave his shawl to a peacock|ನವಿಲಿಗೆ ತನ್ನ ಶಾಲು ಕೊಟ್ಟ ಬೆಟ್ಟದ ನಾಯಕ
Chief who gave his chariot to a jasmine vine|ಮಲ್ಲಿಗೆ ಬಳ್ಳಿಗೆ ತನ್ನ ರಥ ಕೊಟ್ಟ ನಾಯಕ
Early Chola king linked to the Kallanai dam|ಕಲ್ಲಣೈ ಅಣೆಕಟ್ಟಿನೊಂದಿಗೆ ಹೆಸರು ಸೇರಿರುವ ಆರಂಭದ ಚೋಳ ರಾಜ
Epic heroine who fed the hungry|ಹಸಿದವರಿಗೆ ಅನ್ನ ಕೊಟ್ಟ ಮಹಾಕಾವ್ಯದ ನಾಯಕಿ
Epic heroine who stood up to a king for justice|ನ್ಯಾಯಕ್ಕಾಗಿ ರಾಜನನ್ನು ಎದುರಿಸಿದ ಮಹಾಕಾವ್ಯದ ನಾಯಕಿ
Beloved poet, adviser to chiefs|ಎಲ್ಲರ ಮೆಚ್ಚಿನ ಕವಯಿತ್ರಿ, ನಾಯಕರ ಸಲಹೆಗಾರ್ತಿ
Meet them in {0}|ಇವರನ್ನು {0} ನಲ್ಲಿ ಭೇಟಿಯಾಗಿ
Talk with your family in Tamil|ನಿಮ್ಮ ಕುಟುಂಬದವರೊಂದಿಗೆ ತಮಿಳಿನಲ್ಲಿ ಮಾತಾಡಿ
Practise real conversations aloud. Pesalam hears what you say and helps you fix it. You don’t need to know Tamil letters.|ನಿಜವಾದ ಸಂಭಾಷಣೆಗಳನ್ನು ಜೋರಾಗಿ ಹೇಳಿ ಕಲಿಯಿರಿ. ಪೇಸಲಾಂ ನಿಮ್ಮ ಮಾತು ಕೇಳಿ, ತಿದ್ದಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ತಮಿಳು ಅಕ್ಷರ ಗೊತ್ತಿರಬೇಕಿಲ್ಲ.
Start speaking Tamil|ತಮಿಳು ಮಾತಾಡಲು ಆರಂಭಿಸಿ
Free, with no sign-up.|ಉಚಿತ, ಸೈನ್ ಅಪ್ ಬೇಕಿಲ್ಲ.
Hear Paatti|ಅಜ್ಜಿಯ ಮಾತು ಕೇಳಿ
You can answer|ನೀವು ಹೀಗೆ ಹೇಳಬಹುದು
I already have a profile|ನನಗೆ ಈಗಾಗಲೇ ಪ್ರೊಫೈಲ್ ಇದೆ
When you speak, your recording goes to Sarvam to be turned into text.|ನೀವು ಮಾತಾಡಿದಾಗ, ನಿಮ್ಮ ರೆಕಾರ್ಡಿಂಗ್ ಅನ್ನು ಅಕ್ಷರಕ್ಕೆ ಬದಲಿಸಲು Sarvam ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.
Mom|ಅಮ್ಮ
Dad|ಅಪ್ಪ
Squirrel|ಅಳಿಲು
Rice|ಅಕ್ಕಿ
Love|ಪ್ರೀತಿ
Goat|ಆಡು
Turtle|ಆಮೆ
River / Six|ನದಿ / ಆರು
Owl|ಗೂಬೆ
Banyan tree|ಆಲದ ಮರ
Leaf|ಎಲೆ
Idli|ಇಡ್ಲಿ
Sweet|ಸಿಹಿ
Thunder|ಗುಡುಗು
Night|ರಾತ್ರಿ
Housefly|ನೊಣ
Spear|ಈಟಿ
Wetness|ತೇವ
Date palm|ಖರ್ಜೂರದ ಮರ
Generosity|ಉದಾರತೆ
Salt|ಉಪ್ಪು
Food|ಊಟ
World|ಜಗತ್ತು
Lip|ತುಟಿ
Clothes|ಬಟ್ಟೆ
Swing|ಉಯ್ಯಾಲೆ
Needle|ಸೂಜಿ
Town / Village|ಊರು
Pickle|ಉಪ್ಪಿನಕಾಯಿ
Purple|ನೇರಳೆ ಬಣ್ಣ
Mouse|ಇಲಿ
Ant|ಇರುವೆ
Lemon|ನಿಂಬೆಹಣ್ಣು
Eight|ಎಂಟು
Oil|ಎಣ್ಣೆ
Ladder|ಏಣಿ
Lake|ಕೆರೆ
Seven|ಏಳು
Cardamom|ಏಲಕ್ಕಿ
Plough|ನೇಗಿಲು
One|ಒಂದು
Camel|ಒಂಟೆ
Sound|ಶಬ್ದ
Light|ಬೆಳಕು
Nine|ಒಂಬತ್ತು
Boat|ದೋಣಿ
Wolf|ತೋಳ
Running|ಓಟ
Palm leaf|ತಾಳೆಗರಿ
Painting|ಚಿತ್ರ
Five|ಐದು
Fifty|ಐವತ್ತು
Doubt|ಅನುಮಾನ
Five people|ಐವರು
Tamil month (Oct–Nov)|ತಮಿಳು ತಿಂಗಳು (ಅಕ್ಟೋಬರ್–ನವೆಂಬರ್)
Poetess Avvaiyar|ಕವಯಿತ್ರಿ ಔವೈಯಾರ್
Medicine|ಔಷಧಿ
Jealousy|ಅಸೂಯೆ
Avvai|ಔವೈ
ஆ is அ with a curled tail, dragging out the sound.|ஆ ಅಂದರೆ ಸುರುಳಿ ಬಾಲ ಇರುವ அ, ಅದು ಧ್ವನಿಯನ್ನು ಎಳೆಯುತ್ತದೆ.
ஈ looks like a buzzing fly’s wings. Hold it: “eeee!”|ஈ ಹಾರುವ ನೊಣದ ರೆಕ್ಕೆಗಳಂತೆ ಕಾಣುತ್ತದೆ. ಎಳೆಯಿರಿ: “ಈಈಈ!”
ஊ adds a seat on top (ள), like swinging long on an ஊஞ்சல்.|ஊ ತಲೆಯ ಮೇಲೆ ಒಂದು ಆಸನ (ள) ಇಟ್ಟುಕೊಂಡಿದೆ, ஊஞ்சல் ಮೇಲೆ ದೂರ ತೂಗುವ ಹಾಗೆ.
ஏ drops a long leg straight down, like a tall ladder.|ஏ ಉದ್ದದ ಏಣಿಯಂತೆ ಒಂದು ಕಾಲನ್ನು ನೇರ ಕೆಳಗೆ ಇಳಿಸುತ್ತದೆ.
ஓ adds a wave loop at the bottom, like a boat on water.|ஓ ಕೆಳಗೆ ಅಲೆಯ ಸುರುಳಿ ಸೇರಿಸುತ್ತದೆ, ನೀರಿನ ಮೇಲಿನ ದೋಣಿಯಂತೆ.
A wavy shape with no short twin. Always 2 beats.|ಅಲೆಯಂಥ ಆಕಾರ, ಇದಕ್ಕೆ ಹ್ರಸ್ವ ಜೋಡಿ ಇಲ್ಲ. ಯಾವಾಗಲೂ 2 ತಾಳ.
ஒ and ள standing together. Always 2 beats.|ஒ ಮತ್ತು ள ಅಕ್ಕಪಕ್ಕ ನಿಂತಿವೆ. ಯಾವಾಗಲೂ 2 ತಾಳ.
5 vowels are short: 1 beat. 7 vowels are long: 2 beats.|5 ಸ್ವರಗಳು ಹ್ರಸ್ವ: 1 ತಾಳ. 7 ಸ್ವರಗಳು ದೀರ್ಘ: 2 ತಾಳ.
Short · 1 beat|ಹ್ರಸ್ವ · 1 ತಾಳ
Long · 2 beats|ದೀರ್ಘ · 2 ತಾಳ
short · 1 beat|ಹ್ರಸ್ವ · 1 ತಾಳ
long · 2 beats|ದೀರ್ಘ · 2 ತಾಳ
Listen: first the short one, then the long one. Now try again.|ಕೇಳಿ: ಮೊದಲು ಹ್ರಸ್ವ, ಆಮೇಲೆ ದೀರ್ಘ. ಈಗ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
This one has no short twin. Listen to it stretch, then try again.|ಇದಕ್ಕೆ ಹ್ರಸ್ವ ಜೋಡಿ ಇಲ್ಲ. ಅದು ಎಳೆಯುವುದನ್ನು ಕೇಳಿ, ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
Listen to the word. Is the first sound short or long?|ಪದವನ್ನು ಕೇಳಿ. ಮೊದಲ ಧ್ವನಿ ಹ್ರಸ್ವವೋ ದೀರ್ಘವೋ?
Which one is its long twin?|ಇದರ ದೀರ್ಘ ಜೋಡಿ ಯಾವುದು?
Curveball! Which vowel has NO short twin?|ಸ್ವಲ್ಪ ಕಷ್ಟದ ಪ್ರಶ್ನೆ! ಹ್ರಸ್ವ ಜೋಡಿ ಇಲ್ಲದ ಸ್ವರ ಯಾವುದು?
Look for one of the two solo heroes.|ಒಂಟಿಯಾಗಿರುವ ಎರಡು ವೀರರಲ್ಲಿ ಒಬ್ಬರನ್ನು ಹುಡುಕಿ.
👂 Ear Duel|👂 ಕಿವಿಯ ಸ್ಪರ್ಧೆ
🧱 Word Builder|🧱 ಪದ ಕಟ್ಟುವ ಆಟ
🔎 Tail Spotter|🔎 ಬಾಲ ಹುಡುಕುವ ಆಟ
🪣 Bucket Sort|🪣 ಬಕೆಟ್ ಆಟ
🎙️ Echo Check|🎙️ ಪ್ರತಿಧ್ವನಿ ಪರೀಕ್ಷೆ
Start with அ and ஆ →|அ ಮತ್ತು ஆ ದಿಂದ ಶುರುಮಾಡಿ →
🎙️ Now you say them →|🎙️ ಈಗ ನೀವು ಹೇಳಿ →
🎙️ Say {0} and {1}|🎙️ {0} ಮತ್ತು {1} ಹೇಳಿ
Vowels · Beat & Stretch|ಸ್ವರಗಳು · ತಾಳ ಮತ್ತು ಎಳೆತ
12 vowels|12 ಸ್ವರಗಳು
Next pair →|ಮುಂದಿನ ಜೋಡಿ →
Meet the heroes →|ವೀರರನ್ನು ಭೇಟಿ ಮಾಡಿ →
{0} →|{0} →
அருமை! 12 Vowels Mastered!|அருமை! 12 ಸ್ವರಗಳೂ ನಿಮಗೆ ಬಂದವು!
5 Twins + 2 Heroes = 12 Vowels|5 ಜೋಡಿ + 2 ವೀರರು = 12 ಸ್ವರಗಳು
🪙 Reward saved in your bank.|🪙 ಬಹುಮಾನ ನಿಮ್ಮ ಬ್ಯಾಂಕಿಗೆ ಸೇರಿದೆ.
Good practice!|ಒಳ್ಳೆಯ ಅಭ್ಯಾಸ!
Play again for a new set of words.|ಹೊಸ ಪದಗಳಿಗಾಗಿ ಮತ್ತೆ ಆಡಿ.
Back to grammar|ವ್ಯಾಕರಣಕ್ಕೆ ಹಿಂತಿರುಗಿ
On to the consonants →|ವ್ಯಂಜನಗಳ ಕಡೆಗೆ ಹೋಗೋಣ →
🔁 Play the games again|🔁 ಆಟಗಳನ್ನು ಮತ್ತೆ ಆಡಿ
Beat & Stretch|ತಾಳ ಮತ್ತು ಎಳೆತ
உயிரெழுத்துகள் · 12 vowels|உயிரெழுத்துகள் · 12 ಸ್ವರಗಳು
குறில் · Tap|குறில் · ತಟ್ಟಿ
நெடில் · Press and hold|நெடில் · ಒತ್ತಿ ಹಿಡಿಯಿರಿ
🦸 Two solo heroes: no short twin|🦸 ಒಂಟಿ ವೀರರಿಬ್ಬರು: ಹ್ರಸ್ವ ಜೋಡಿ ಇಲ್ಲ
THE RULE|ನಿಯಮ
HOLD · 2 beats|ಹಿಡಿಯಿರಿ · 2 ತಾಳ
TAP · 1 beat|ತಟ್ಟಿ · 1 ತಾಳ
📜 Book Tamil|📜 ಪುಸ್ತಕದ ತಮಿಳು
🧠 REMEMBER IT|🧠 ನೆನಪಿಡಿ
Keep holding {0} until the bar is full.|ಪಟ್ಟಿ ತುಂಬುವವರೆಗೆ {0} ಹಿಡಿದಿರಿ.
Hear them side by side|ಎರಡನ್ನೂ ಒಟ್ಟಿಗೆ ಕೇಳಿ
Hear both heroes|ಇಬ್ಬರು ವೀರರನ್ನೂ ಕೇಳಿ
🦸 The two solo heroes|🦸 ಒಂಟಿ ವೀರರಿಬ್ಬರು
No short twin. Always hold for 2 beats.|ಹ್ರಸ್ವ ಜೋಡಿ ಇಲ್ಲ. ಯಾವಾಗಲೂ 2 ತಾಳ ಹಿಡಿಯಿರಿ.
SAY {0} OF {1}  ·  ⭐ {2}|{1} ರಲ್ಲಿ {0} ಹೇಳಿ  ·  ⭐ {2}
ROUND {0} OF {1}  ·  ⭐ {2}|{1} ರಲ್ಲಿ {0}ನೇ ಸುತ್ತು  ·  ⭐ {2}
🔊 Listen first|🔊 ಮೊದಲು ಕೇಳಿ
🔊 Hear it again|🔊 ಮತ್ತೆ ಕೇಳಿ
How long was that sound?|ಆ ಧ್ವನಿ ಎಷ್ಟು ಉದ್ದ ಇತ್ತು?
Which vowel is missing?|ಯಾವ ಸ್ವರ ಕಾಣೆಯಾಗಿದೆ?
Next game →|ಮುಂದಿನ ಆಟ →
Next round →|ಮುಂದಿನ ಸುತ್ತು →
Next →|ಮುಂದೆ →
Finish →|ಮುಗಿಸಿ →
{0} is {1}.|{0} ಅಂದರೆ {1}.
{0} is {1}. It will come back.|{0} ಅಂದರೆ {1}. ಇದು ಮತ್ತೆ ಬರುತ್ತದೆ.
{0}: {1}|{0}: {1}
{0} is a solo hero. Always 2 beats.|{0} ಒಂಟಿ ವೀರ. ಯಾವಾಗಲೂ 2 ತಾಳ.
{0} OF 12 SORTED  ·  ⏱️ {1}s|12 ರಲ್ಲಿ {0} ವಿಂಗಡಿಸಿದ್ದೀರಿ  ·  ⏱️ {1} ಸೆ
🪣 All 12 in {0}s!|🪣 {0} ಸೆಕೆಂಡಿನಲ್ಲಿ ಎಲ್ಲ 12!
Tap the bucket it belongs in.|ಅದು ಸೇರುವ ಬಕೆಟ್ ಮುಟ್ಟಿ.
5 short and 7 long.|5 ಹ್ರಸ್ವ, 7 ದೀರ್ಘ.
Short|ಹ್ರಸ್ವ
Long|ದೀರ್ಘ
PAIR {0} OF {1}|{1} ರಲ್ಲಿ {0}ನೇ ಜೋಡಿ
Now say both: one short, then one long.|ಈಗ ಎರಡನ್ನೂ ಹೇಳಿ: ಒಂದು ಹ್ರಸ್ವ, ಆಮೇಲೆ ಒಂದು ದೀರ್ಘ.
Listening… tap to stop.|ಕೇಳುತ್ತಿದೆ… ನಿಲ್ಲಿಸಲು ಮುಟ್ಟಿ.
Measuring your beats…|ನಿಮ್ಮ ತಾಳ ಅಳೆಯುತ್ತಿದೆ…
Working out what you said…|ನೀವು ಹೇಳಿದ್ದನ್ನು ಅರ್ಥ ಮಾಡಿಕೊಳ್ಳುತ್ತಿದೆ…
Kili measures how long you hold each sound. Your ear checks the vowel.|ಪ್ರತಿ ಧ್ವನಿಯನ್ನು ಎಷ್ಟು ಹೊತ್ತು ಹಿಡಿಯುತ್ತೀರಿ ಎಂದು ಕಿಲಿ ಅಳೆಯುತ್ತದೆ. ಸ್ವರವನ್ನು ನಿಮ್ಮ ಕಿವಿ ಪರೀಕ್ಷಿಸುತ್ತದೆ.
🤫 Quiet mode: skip speaking|🤫 ಮೌನ ವಿಧಾನ: ಮಾತು ಬಿಟ್ಟು ಮುಂದೆ ಹೋಗಿ
🤫 Quiet mode|🤫 ಮೌನ ವಿಧಾನ
Skip this one|ಇದನ್ನು ಬಿಟ್ಟು ಮುಂದೆ ಹೋಗಿ
▶ Hear yourself|▶ ನಿಮ್ಮ ಧ್ವನಿ ಕೇಳಿ
Tap the mic and say only {0}.|ಮೈಕ್ ಮುಟ್ಟಿ, {0} ಮಾತ್ರ ಹೇಳಿ.
Tap the mic and say it.|ಮೈಕ್ ಮುಟ್ಟಿ ಹೇಳಿ.
Kili heard: {0}|ಕಿಲಿಗೆ ಕೇಳಿಸಿದ್ದು: {0}
Kili listened|ಕಿಲಿ ಕೇಳಿಸಿಕೊಂಡಿತು
It starts with {0}.|ಇದು {0} ದಿಂದ ಶುರುವಾಗುತ್ತದೆ.
Well said!|ಚೆನ್ನಾಗಿ ಹೇಳಿದಿರಿ!
Not quite. Listen once more, then try again.|ಸರಿಯಾಗಲಿಲ್ಲ. ಇನ್ನೊಮ್ಮೆ ಕೇಳಿ, ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
I did not hear you. Move closer and try again.|ನಿಮ್ಮ ಧ್ವನಿ ಕೇಳಿಸಲಿಲ್ಲ. ಹತ್ತಿರ ಬಂದು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
I heard one sound. Leave a small gap between the two.|ಒಂದೇ ಧ್ವನಿ ಕೇಳಿಸಿತು. ಎರಡರ ನಡುವೆ ಸ್ವಲ್ಪ ಅಂತರ ಬಿಡಿ.
Short, then long. You have the beat!|ಹ್ರಸ್ವ, ಆಮೇಲೆ ದೀರ್ಘ. ತಾಳ ನಿಮಗೆ ಸಿಕ್ಕಿತು!
Hold the second one longer: two full beats.|ಎರಡನೆಯದನ್ನು ಇನ್ನೂ ಎಳೆಯಿರಿ: ಪೂರ್ತಿ ಎರಡು ತಾಳ.
I could not hear that. Try again, or skip.|ಅದು ಕೇಳಿಸಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ, ಇಲ್ಲವೇ ಮುಂದೆ ಹೋಗಿ.
I could not catch a single vowel. Say only {0}.|ಒಂದು ಸ್ವರವೂ ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿಸಲಿಲ್ಲ. {0} ಮಾತ್ರ ಹೇಳಿ.
That sounded like {0}. Listen to {1}, then try again.|ಅದು {0} ಹಾಗೆ ಕೇಳಿಸಿತು. {1} ಕೇಳಿ, ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
{0} or {1}|{0} ಅಥವಾ {1}
Right sound, but too short. Hold {0} for 2 beats.|ಧ್ವನಿ ಸರಿ, ಆದರೆ ತುಂಬಾ ಚಿಕ್ಕದು. {0} ಅನ್ನು 2 ತಾಳ ಹಿಡಿಯಿರಿ.
Right sound, but too long. Say {0} in 1 quick beat.|ಧ್ವನಿ ಸರಿ, ಆದರೆ ತುಂಬಾ ಉದ್ದ. {0} ಅನ್ನು 1 ತಾಳದಲ್ಲಿ ಬೇಗ ಹೇಳಿ.
Good beat! I could only check the length this time.|ತಾಳ ಚೆನ್ನಾಗಿದೆ! ಈ ಸಲ ಉದ್ದವನ್ನು ಮಾತ್ರ ಪರೀಕ್ಷಿಸಲು ಸಾಧ್ಯವಾಯಿತು.
Good! {0} and {1} sound alike to me, so the word will prove it.|ಚೆನ್ನಾಗಿದೆ! {0} ಮತ್ತು {1} ನನಗೆ ಒಂದೇ ಥರ ಕೇಳಿಸುತ್ತವೆ, ಪದವೇ ಅದನ್ನು ತೋರಿಸುತ್ತದೆ.
I heard the sound of {0}.|ನನಗೆ {0} ಧ್ವನಿ ಕೇಳಿಸಿತು.
I heard {0}!|ನನಗೆ {0} ಕೇಳಿಸಿತು!
This recording could not be read. Try again, or skip.|ಈ ರೆಕಾರ್ಡಿಂಗ್ ಓದಲು ಆಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ, ಇಲ್ಲವೇ ಮುಂದೆ ಹೋಗಿ.
The mic is off. Allow the microphone for this app in your phone's Settings, then tap the mic again.|ಮೈಕ್ ಆಫ್ ಆಗಿದೆ. ಫೋನ್‌ನ ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ ಈ ಆ್ಯಪ್‌ಗೆ ಮೈಕ್ ಅನುಮತಿ ಕೊಡಿ, ಆಮೇಲೆ ಮೈಕ್ ಮತ್ತೆ ಮುಟ್ಟಿ.
The mic is blocked here. Allow the microphone for this page, or open it in Chrome or Safari, then tap the mic again.|ಇಲ್ಲಿ ಮೈಕ್ ತಡೆಯಲಾಗಿದೆ. ಈ ಪುಟಕ್ಕೆ ಮೈಕ್ ಅನುಮತಿ ಕೊಡಿ, ಇಲ್ಲವೇ Chrome ಅಥವಾ Safari ಯಲ್ಲಿ ತೆರೆಯಿರಿ, ಆಮೇಲೆ ಮೈಕ್ ಮತ್ತೆ ಮುಟ್ಟಿ.
No audio captured. Tap the mic and try again.|ಯಾವ ಧ್ವನಿಯೂ ರೆಕಾರ್ಡ್ ಆಗಲಿಲ್ಲ. ಮೈಕ್ ಮುಟ್ಟಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
Too many voice requests. Wait a moment and try again.|ತುಂಬಾ ಧ್ವನಿ ಕೋರಿಕೆಗಳು ಬಂದಿವೆ. ಸ್ವಲ್ಪ ಕಾದು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
Did not catch any speech. Try speaking closer to the mic.|ಮಾತು ಕೇಳಿಸಲಿಲ್ಲ. ಮೈಕ್‌ಗೆ ಹತ್ತಿರ ಮಾತನಾಡಿ ನೋಡಿ.
Watch|ನೋಡಿ
Learn|ಕಲಿಯಿರಿ
Choose|ಆರಿಸಿ
Act|ನಟಿಸಿ
Write|ಬರೆಯಿರಿ
Watch the scene. You are the one with the red bag.|ದೃಶ್ಯ ನೋಡಿ. ಕೆಂಪು ಚೀಲ ಇರುವವರು ನೀವೇ.
Hear your line, tap each word, then say it.|ನಿಮ್ಮ ಮಾತು ಕೇಳಿ, ಪ್ರತಿ ಪದ ಮುಟ್ಟಿ, ಆಮೇಲೆ ಹೇಳಿ.
What will you answer?|ನೀವು ಏನು ಉತ್ತರ ಕೊಡುತ್ತೀರಿ?
Say your line. Your character will speak it.|ನಿಮ್ಮ ಮಾತು ಹೇಳಿ. ನಿಮ್ಮ ಪಾತ್ರ ಅದನ್ನು ಹೇಳುತ್ತದೆ.
One word from this scene, in your own hand.|ಈ ದೃಶ್ಯದ ಒಂದು ಪದ, ನಿಮ್ಮ ಕೈಬರಹದಲ್ಲಿ.
Arriving at Grandma’s|ಅಜ್ಜಿ ಮನೆಗೆ ಬರುವುದು
greet Grandma and settle in|ಅಜ್ಜಿಗೆ ನಮಸ್ಕಾರ ಹೇಳಿ ಮನೆಯೊಳಗೆ ಹೋಗುವುದು
Come in, dear! How are you?|ಒಳಗೆ ಬಾ, ಚಿನ್ನ! ಹೇಗಿದ್ದೀಯ?
I am well, Grandma|ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ ಅಜ್ಜಿ
How was the journey?|ಪ್ರಯಾಣ ಹೇಗಿತ್ತು?
It was good, I am a little tired|ಚೆನ್ನಾಗಿತ್ತು, ಸ್ವಲ್ಪ ಸುಸ್ತಾಗಿದೆ
Do you want water or coffee?|ನೀರು ಬೇಕಾ, ಕಾಫಿ ಬೇಕಾ?
Please give me water, Grandma|ನೀರು ಕೊಡಿ ಅಜ್ಜಿ
How many days will you stay?|ಎಷ್ಟು ದಿನ ಇರುತ್ತೀಯ?
I will stay ten days|ಹತ್ತು ದಿನ ಇರುತ್ತೇನೆ
Please give me water|ನೀರು ಕೊಡಿ
Please give me coffee|ಕಾಫಿ ಕೊಡಿ
Please give me milk|ಹಾಲು ಕೊಡಿ
water|ನೀರು
Evening in Grandma’s village. Paatti stands at her door, watching the road. A small figure with a big bag comes round the corner…|ಅಜ್ಜಿಯ ಹಳ್ಳಿಯಲ್ಲಿ ಸಂಜೆ. ಅಜ್ಜಿ ಬಾಗಿಲಲ್ಲಿ ನಿಂತು ದಾರಿ ನೋಡುತ್ತಿದ್ದಾರೆ. ದೊಡ್ಡ ಚೀಲ ಹಿಡಿದ ಒಂದು ಪುಟ್ಟ ಆಕೃತಿ ತಿರುವಿನಲ್ಲಿ ಬರುತ್ತದೆ…
Paatti’s face lights up. She opens her arms.|ಅಜ್ಜಿಯ ಮುಖ ಅರಳುತ್ತದೆ. ಅವರು ತೋಳು ಚಾಚುತ್ತಾರೆ.
You put your palms together and greet her.|ನೀವು ಕೈ ಜೋಡಿಸಿ ಅವರಿಗೆ ನಮಸ್ಕರಿಸುತ್ತೀರಿ.
She leads you inside and rests a hand on your head.|ಅವರು ನಿಮ್ಮನ್ನು ಒಳಗೆ ಕರೆದುಕೊಂಡು ಹೋಗಿ ತಲೆಯ ಮೇಲೆ ಕೈ ಇಡುತ್ತಾರೆ.
You let your shoulders drop.|ನಿಮ್ಮ ಭುಜಗಳು ಸಡಿಲವಾಗುತ್ತವೆ.
She holds out a brass tumbler.|ಅವರು ಒಂದು ಹಿತ್ತಾಳೆ ಲೋಟ ಚಾಚುತ್ತಾರೆ.
You reach for the water.|ನೀವು ನೀರಿಗೆ ಕೈ ಚಾಚುತ್ತೀರಿ.
She is already planning what to cook.|ಏನು ಅಡುಗೆ ಮಾಡಬೇಕೆಂದು ಅವರು ಆಗಲೇ ಯೋಚಿಸುತ್ತಿದ್ದಾರೆ.
You show her with your fingers.|ನೀವು ಬೆರಳಿನಿಂದ ತೋರಿಸುತ್ತೀರಿ.
Paatti claps her hands. Ten days! She is already soaking rice for the dosai.|ಅಜ್ಜಿ ಚಪ್ಪಾಳೆ ತಟ್ಟುತ್ತಾರೆ. ಹತ್ತು ದಿನ! ದೋಸೆಗೆ ಆಗಲೇ ಅಕ್ಕಿ ನೆನೆಹಾಕುತ್ತಿದ್ದಾರೆ.
அருமை! You did it!|அருமை! ನೀವು ಮಾಡಿ ತೋರಿಸಿದಿರಿ!
In Tamil, you can now {0}.|ಈಗ ತಮಿಳಿನಲ್ಲಿ ನಿಮಗೆ ಇದು ಬರುತ್ತದೆ: {0}.
After this scene you can {0} in Tamil.|ಈ ದೃಶ್ಯದ ನಂತರ ತಮಿಳಿನಲ್ಲಿ ನಿಮಗೆ ಇದು ಬರುತ್ತದೆ: {0}.
🪙 +{0} kaasu saved|🪙 +{0} ಕಾಸು ಸೇರಿತು
{0}/{1} said aloud|{0}/{1} ಜೋರಾಗಿ ಹೇಳಿದಿರಿ
SAME SENTENCE, NEW WORDS|ಅದೇ ವಾಕ್ಯ, ಹೊಸ ಪದಗಳು
Tap to hear, then say it. Change one word and you can say much more.|ಮುಟ್ಟಿ ಕೇಳಿ, ಆಮೇಲೆ ಹೇಳಿ. ಒಂದು ಪದ ಬದಲಿಸಿದರೆ ಇನ್ನೂ ತುಂಬಾ ಹೇಳಬಹುದು.
All conversations|ಎಲ್ಲ ಮಾತುಕತೆಗಳು
You|ನೀವು
Paatti|ಅಜ್ಜಿ
YOU SAY|ನೀವು ಹೇಳುತ್ತೀರಿ
YOU WANT TO SAY|ನೀವು ಹೇಳಬೇಕಾದದ್ದು
🔊 Hear it|🔊 ಕೇಳಿ
🐢 Slowly|🐢 ನಿಧಾನವಾಗಿ
🐢 மெதுவா பேசுங்க · Slower, please|🐢 மெதுவா பேசுங்க · ನಿಧಾನವಾಗಿ ಮಾತನಾಡಿ
✕ This means “{0}”|✕ ಇದರ ಅರ್ಥ “{0}”
💡 Show me the Tamil|💡 ತಮಿಳು ತೋರಿಸಿ
Listening with Sarvam…|Sarvam ಕೇಳುತ್ತಿದೆ…
Heard: “{0}”|ಕೇಳಿಸಿದ್ದು: “{0}”
Speak now. Tap to stop.|ಈಗ ಮಾತನಾಡಿ. ನಿಲ್ಲಿಸಲು ಮುಟ್ಟಿ.
Tap the mic and reply.|ಮೈಕ್ ಮುಟ್ಟಿ ಉತ್ತರಿಸಿ.
👂 Hear yourself|👂 ನಿಮ್ಮ ಧ್ವನಿ ಕೇಳಿ
▶ Open the curtain|▶ ಪರದೆ ತೆರೆಯಿರಿ
▶ Play|▶ ಶುರುಮಾಡಿ
⏸ Pause|⏸ ನಿಲ್ಲಿಸಿ
↶ Back|↶ ಹಿಂದೆ
Learn my lines →|ನನ್ನ ಮಾತುಗಳನ್ನು ಕಲಿಯುತ್ತೇನೆ →
Now I’ll choose →|ಈಗ ನಾನು ಆರಿಸುತ್ತೇನೆ →
Act the scene →|ದೃಶ್ಯವನ್ನು ನಟಿಸಿ →
Write a word →|ಒಂದು ಪದ ಬರೆಯಿರಿ →
I can’t use the mic now|ಈಗ ಮೈಕ್ ಬಳಸಲು ಆಗುವುದಿಲ್ಲ
Say it aloud with the voice.|ಧ್ವನಿಯ ಜೊತೆ ಜೋರಾಗಿ ಹೇಳಿ.
Skip writing for now|ಈಗ ಬರೆಯುವುದು ಬೇಡ
Good try. Come back any time to write it again.|ಒಳ್ಳೆಯ ಪ್ರಯತ್ನ. ಯಾವಾಗ ಬೇಕಾದರೂ ಬಂದು ಮತ್ತೆ ಬರೆಯಿರಿ.
You wrote it yourself!|ನೀವೇ ಬರೆದಿರಿ!
You got it!|ಸರಿಯಾಗಿ ಹೇಳಿದಿರಿ!
You’re getting closer.|ಹತ್ತಿರ ಬರುತ್ತಿದ್ದೀರಿ.
Let’s listen and try again.|ಬನ್ನಿ, ಕೇಳಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸೋಣ.
No speech detected — tap the mic and speak clearly.|ಮಾತು ಕೇಳಿಸಲಿಲ್ಲ — ಮೈಕ್ ಮುಟ್ಟಿ ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಿ.
Spot on! Kili heard you loud and clear.|ತುಂಬಾ ಸರಿ! ಕಿಲಿಗೆ ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿಸಿತು.
Word understood! Kili wrote it with {0}. Listen once more for {1}.|ಪದ ಅರ್ಥವಾಯಿತು! ಕಿಲಿ ಅದನ್ನು {0} ಬಳಸಿ ಬರೆಯಿತು. {1} ಗಾಗಿ ಇನ್ನೊಮ್ಮೆ ಕೇಳಿ.
Understood! Good Tamil effort. Try emphasizing: {0}.|ಅರ್ಥವಾಯಿತು! ತಮಿಳಿನಲ್ಲಿ ಒಳ್ಳೆಯ ಪ್ರಯತ್ನ. ಇದಕ್ಕೆ ಸ್ವಲ್ಪ ಒತ್ತು ಕೊಡಿ: {0}.
Understood! Good Tamil effort.|ಅರ್ಥವಾಯಿತು! ತಮಿಳಿನಲ್ಲಿ ಒಳ್ಳೆಯ ಪ್ರಯತ್ನ.
So close! Kili heard “{0}”. Listen slowly for {1}, then try again.|ತುಂಬಾ ಹತ್ತಿರ! ಕಿಲಿಗೆ “{0}” ಕೇಳಿಸಿತು. {1} ಗಾಗಿ ನಿಧಾನವಾಗಿ ಕೇಳಿ, ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
Almost there — tap Listen slowly, then try saying it once more.|ಇನ್ನೇನು ಬಂದೇಬಿಟ್ಟಿತು — ನಿಧಾನವಾಗಿ ಕೇಳಿ, ಮತ್ತೊಮ್ಮೆ ಹೇಳಿ.
✍️ Open the writing page|✍️ ಬರೆಯುವ ಪುಟ ತೆರೆಯಿರಿ
🧠 Write it from memory|🧠 ನೆನಪಿನಿಂದ ಬರೆಯಿರಿ
✍️ Write  {0}|✍️ {0} ಬರೆಯಿರಿ
Look at every loop, line and dot. Does yours match?|ಪ್ರತಿ ಸುತ್ತು, ಗೆರೆ, ಚುಕ್ಕೆ ನೋಡಿ. ನಿಮ್ಮದೂ ಹಾಗೆಯೇ ಇದೆಯೇ?
✓ Beautiful! You wrote it the right way.|✓ ಸುಂದರ! ಸರಿಯಾದ ರೀತಿಯಲ್ಲಿ ಬರೆದಿರಿ.
Watch how it is written…|ಇದನ್ನು ಹೇಗೆ ಬರೆಯುತ್ತಾರೆ ನೋಡಿ…
Now you! Listen, picture it, then write it.|ಈಗ ನಿಮ್ಮ ಸರದಿ! ಕೇಳಿ, ಮನಸ್ಸಿನಲ್ಲಿ ನೆನೆದು, ಬರೆಯಿರಿ.
Copy the letter.|ಅಕ್ಷರ ನೋಡಿ ಬರೆಯಿರಿ.
Tap the green dot to add the dot.|ಚುಕ್ಕೆ ಇಡಲು ಹಸಿರು ಚುಕ್ಕೆ ಮುಟ್ಟಿ.
Stroke {0} of {1} · {2}|{1} ರಲ್ಲಿ {0}ನೇ ಗೆರೆ · {2}
Keep going {0}|ಮುಂದುವರಿಸಿ {0}
Start at the green dot, go {0}|ಹಸಿರು ಚುಕ್ಕೆಯಿಂದ ಶುರುಮಾಡಿ, {0} ಹೋಗಿ
down ↓|ಕೆಳಗೆ ↓
up ↑|ಮೇಲೆ ↑
right →|ಬಲಕ್ಕೆ →
left ←|ಎಡಕ್ಕೆ ←
up and right ↗|ಮೇಲಕ್ಕೆ ಬಲಕ್ಕೆ ↗
up and left ↖|ಮೇಲಕ್ಕೆ ಎಡಕ್ಕೆ ↖
down and right ↘|ಕೆಳಕ್ಕೆ ಬಲಕ್ಕೆ ↘
down and left ↙|ಕೆಳಕ್ಕೆ ಎಡಕ್ಕೆ ↙
along the arrows|ಬಾಣಗಳ ಜೊತೆಗೆ
Put your finger on the green dot.|ಹಸಿರು ಚುಕ್ಕೆಯ ಮೇಲೆ ಬೆರಳಿಡಿ.
Come back to the green dot and follow the arrows.|ಹಸಿರು ಚುಕ್ಕೆಗೆ ಹಿಂತಿರುಗಿ, ಬಾಣಗಳನ್ನು ಹಿಂಬಾಲಿಸಿ.
Model|ಮಾದರಿ
Write here|ಇಲ್ಲಿ ಬರೆಯಿರಿ
Try again|ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ
Yes! Finish →|ಹೌದು! ಮುಗಿಸಿ →
Yes, it matches →|ಹೌದು, ಹಾಗೆಯೇ ಇದೆ →
Write again|ಮತ್ತೆ ಬರೆಯಿರಿ
🔊 Hear|🔊 ಕೇಳಿ
▶ Show me|▶ ತೋರಿಸಿ
Clear|ಅಳಿಸಿ
Compare|ಹೋಲಿಸಿ ನೋಡಿ
Good effort! Practise this one later →|ಒಳ್ಳೆಯ ಪ್ರಯತ್ನ! ಇದನ್ನು ಆಮೇಲೆ ಅಭ್ಯಾಸ ಮಾಡಿ →
Who will you travel as?|ನೀವು ಯಾರಾಗಿ ಪ್ರಯಾಣ ಮಾಡುತ್ತೀರಿ?
Choose a figure from Tamil history. You can change after you complete a whole land.|ತಮಿಳು ಇತಿಹಾಸದ ಒಬ್ಬರನ್ನು ಆರಿಸಿ. ಒಂದು ನೆಲ ಪೂರ್ತಿ ಮುಗಿಸಿದ ಮೇಲೆ ಬದಲಿಸಬಹುದು.
This is me →|ಇದು ನಾನೇ →
Choose a figure|ಒಬ್ಬರನ್ನು ಆರಿಸಿ
Follow the footprints →|ಹೆಜ್ಜೆ ಗುರುತುಗಳನ್ನು ಹಿಂಬಾಲಿಸಿ →
And then?|ಆಮೇಲೆ?
Skip|ಬಿಟ್ಟು ಮುಂದೆ ಹೋಗಿ
Legend says the sea once swallowed the first great academies of Tamil poets, and every poem inside them.|ಒಮ್ಮೆ ಸಮುದ್ರ ತಮಿಳು ಕವಿಗಳ ಮೊದಲ ದೊಡ್ಡ ಸಭೆಗಳನ್ನೂ, ಅವುಗಳೊಳಗಿನ ಪ್ರತಿ ಕವಿತೆಯನ್ನೂ ನುಂಗಿತು ಎಂದು ದಂತಕಥೆ ಹೇಳುತ್ತದೆ.
One palm leaf floated free. Tonight Kili found it in Paatti’s old trunk. It is wet. It has been dry for fifty years.|ಒಂದು ತಾಳೆಗರಿ ತೇಲಿ ತಪ್ಪಿಸಿಕೊಂಡಿತು. ಈ ರಾತ್ರಿ ಕಿಲಿ ಅದನ್ನು ಅಜ್ಜಿಯ ಹಳೆಯ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಕಂಡುಕೊಂಡಿತು. ಅದು ಒದ್ದೆಯಾಗಿದೆ. ಐವತ್ತು ವರ್ಷದಿಂದ ಅದು ಒಣಗಿತ್ತು.
The words on it are washing away. Each of the five thinai, the lands of the old poems, still remembers one of them.|ಅದರ ಮೇಲಿನ ಪದಗಳು ಅಳಿಸಿಹೋಗುತ್ತಿವೆ. ಹಳೆಯ ಕವಿತೆಗಳ ಐದು ನೆಲಗಳಾದ ತಿಣೈಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದಕ್ಕೂ ಇನ್ನೂ ಒಂದೊಂದು ಪದ ನೆನಪಿದೆ.
And beside the trunk: small, wet footprints, leading out of the door…|ಪೆಟ್ಟಿಗೆಯ ಪಕ್ಕದಲ್ಲಿ: ಪುಟ್ಟ, ಒದ್ದೆ ಹೆಜ್ಜೆ ಗುರುತುಗಳು, ಬಾಗಿಲಿನ ಹೊರಗೆ ಹೋಗುತ್ತಿವೆ…
Fly|ನೊಣ
Heart|ಹೃದಯ
Clothing|ಉಡುಪು
Town|ಊರು
Sir|ಸರ್
Poet Avvaiyar|ಕವಯಿತ್ರಿ ಔವೈಯಾರ್
Envy|ಹೊಟ್ಟೆಕಿಚ್ಚು
Older sister|ಅಕ್ಕ
Page|ಪುಟ
Nose|ಮೂಗು
Conch|ಶಂಖ
Raw mango|ಮಾವಿನಕಾಯಿ
Lion|ಸಿಂಹ
Green|ಹಸಿರು
Swimming|ಈಜು
Insect|ಹುಳು
Ginger|ಶುಂಠಿ
Rice porridge|ಅಕ್ಕಿ ಗಂಜಿ
Yellow|ಹಳದಿ
Kite|ಗಾಳಿಪಟ
Plate|ತಟ್ಟೆ
Circle|ವೃತ್ತ
Eye|ಕಣ್ಣು
Soil|ಮಣ್ಣು
Water|ನೀರು
Duck|ಬಾತುಕೋಳಿ
Knife|ಚಾಕು
Book|ಪುಸ್ತಕ
Ball|ಚೆಂಡು
Moon|ಚಂದ್ರ
Ship|ಹಡಗು
Tree|ಮರ
Fruit|ಹಣ್ಣು
Dog|ನಾಯಿ
Mother|ತಾಯಿ
Coconut|ತೆಂಗಿನಕಾಯಿ
Flower|ಹೂವು
Car|ಕಾರು
Milk|ಹಾಲು
Stone|ಕಲ್ಲು
Tooth|ಹಲ್ಲು
Chrysanthemum|ಸೇವಂತಿಗೆ
Mars|ಮಂಗಳ ಗ್ರಹ
Bat|ಬಾವಲಿ
Tamil|ತಮಿಳು
Ancient harp|ಪ್ರಾಚೀನ ವೀಣೆ (ಯಾಳ್)
Petal|ಹೂವಿನ ಎಸಳು
School|ಶಾಲೆ
White|ಬಿಳಿ
Thorn|ಮುಳ್ಳು
Wind|ಗಾಳಿ
Water spring|ನೀರಿನ ಚಿಲುಮೆ
Victory|ಗೆಲುವು
Fish|ಮೀನು
Deer|ಜಿಂಕೆ
Honey|ಜೇನುತುಪ್ಪ
Steel|ಉಕ್ಕು
That|ಅದು
This|ಇದು
A short open a. Keep it brief.|ಬಾಯಿ ತೆರೆದ ಹ್ರಸ್ವ ಅ. ಬೇಗ ಮುಗಿಸಿ.
Hold the open a for two beats.|ಬಾಯಿ ತೆರೆದು ಆ ಅನ್ನು ಎರಡು ತಾಳ ಹಿಡಿಯಿರಿ.
Smile a little for a short i.|ಸ್ವಲ್ಪ ನಗುತ್ತಾ ಹ್ರಸ್ವ ಇ ಹೇಳಿ.
Stretch the sound in இ like ee.|இ ಧ್ವನಿಯನ್ನು ಈ ಹಾಗೆ ಎಳೆಯಿರಿ.
Round your lips. Keep it short.|ತುಟಿ ದುಂಡಗೆ ಮಾಡಿ. ಚಿಕ್ಕದಾಗಿ ಹೇಳಿ.
Keep lips rounded for two beats.|ತುಟಿಗಳನ್ನು ಎರಡು ತಾಳ ದುಂಡಗೆ ಇಡಿ.
A quick e as in bed.|ಎಲೆ ಪದದ ಎ ಹಾಗೆ ಬೇಗ ಹೇಳಿ.
Hold the e without sliding into y.|ಏ ಅನ್ನು ಹಿಡಿಯಿರಿ, ಕೊನೆಯಲ್ಲಿ ಯ್ ಬರದಿರಲಿ.
Glide from a to i over two beats.|ಎರಡು ತಾಳದಲ್ಲಿ ಅ ದಿಂದ ಇ ಗೆ ಜಾರಿ.
A short rounded o.|ತುಟಿ ದುಂಡಗಿಟ್ಟು ಹ್ರಸ್ವ ಒ.
Hold ஒ for two beats.|ஒ ಅನ್ನು ಎರಡು ತಾಳ ಹಿಡಿಯಿರಿ.
Glide from a to u. These are rare or literary words.|ಅ ದಿಂದ ಉ ಗೆ ಜಾರಿ. ಇವು ಅಪರೂಪದ, ಸಾಹಿತ್ಯದ ಪದಗಳು.
Stop air at the back of your mouth.|ಗಂಟಲ ಹತ್ತಿರ ಗಾಳಿಯನ್ನು ತಡೆಯಿರಿ.
Use the ng at the end of sing.|ಅಂಗ ಪದದಲ್ಲಿ ಗ ಮೊದಲು ಬರುವ ಮೂಗಿನ ಧ್ವನಿ ಬಳಸಿ.
Start with a short ch sound.|ಚಿಕ್ಕ ಚ ಧ್ವನಿಯಿಂದ ಶುರುಮಾಡಿ.
Try the ny in canyon.|ಜ್ಞಾನ ಪದದ ಹಳೆಯ ಞ ಹಾಗೆ, ಮೂಗಿನಿಂದ ನ್ಯ ಹೇಳಿ.
Curl the tongue tip back and release.|ನಾಲಿಗೆಯ ತುದಿಯನ್ನು ಹಿಂದಕ್ಕೆ ಮಡಚಿ ಬಿಡಿ.
Curl the tongue tip back for n.|ಣ ಗಾಗಿ ನಾಲಿಗೆಯ ತುದಿಯನ್ನು ಹಿಂದಕ್ಕೆ ಮಡಚಿ.
Touch the back of the upper teeth.|ಮೇಲಿನ ಹಲ್ಲುಗಳ ಹಿಂಭಾಗವನ್ನು ತಾಗಿಸಿ.
Place the tongue gently against the upper teeth.|ನಾಲಿಗೆಯನ್ನು ಮೇಲಿನ ಹಲ್ಲುಗಳಿಗೆ ಮೆಲ್ಲಗೆ ತಾಗಿಸಿ.
Close both lips for p.|ಪ ಗಾಗಿ ಎರಡೂ ತುಟಿ ಮುಚ್ಚಿ.
Hum with lips together.|ತುಟಿ ಮುಚ್ಚಿ ಗುನುಗಿ.
Glide gently as in yes.|ಯ ಹಾಗೆ ಮೆಲ್ಲಗೆ ಜಾರಿ.
Tap the tongue once behind the top teeth.|ಮೇಲಿನ ಹಲ್ಲುಗಳ ಹಿಂದೆ ನಾಲಿಗೆಯನ್ನು ಒಮ್ಮೆ ತಟ್ಟಿ.
Touch the ridge behind the teeth for l.|ಲ ಗಾಗಿ ಹಲ್ಲುಗಳ ಹಿಂದಿನ ಒಸಡನ್ನು ತಾಗಿಸಿ.
Bring the lower lip near the upper teeth softly.|ಕೆಳತುಟಿಯನ್ನು ಮೇಲಿನ ಹಲ್ಲುಗಳ ಹತ್ತಿರ ಮೆಲ್ಲಗೆ ತನ್ನಿ.
Curl your tongue back without touching the roof.|ನಾಲಿಗೆಯನ್ನು ಹಿಂದಕ್ಕೆ ಮಡಚಿ, ಅಂಗುಳ ತಾಗಿಸಬೇಡಿ.
Curl the tongue back and let air pass along its sides.|ನಾಲಿಗೆಯನ್ನು ಹಿಂದಕ್ಕೆ ಮಡಚಿ, ಗಾಳಿ ಅದರ ಪಕ್ಕಗಳಿಂದ ಹೋಗಲಿ.
Doubled ற்ற sounds close to “tr”: tap the tongue firmly on the ridge.|ಜೋಡಿ ற்ற ಹೆಚ್ಚುಕಡಿಮೆ “ಟ್ರ” ಹಾಗೆ ಕೇಳುತ್ತದೆ: ಒಸಡಿನ ಮೇಲೆ ನಾಲಿಗೆಯನ್ನು ಗಟ್ಟಿಯಾಗಿ ತಟ್ಟಿ.
Touch the gum ridge, a little behind the teeth. ந் is on the teeth; ன் is on the ridge.|ಹಲ್ಲಿನ ಸ್ವಲ್ಪ ಹಿಂದಿನ ಒಸಡನ್ನು ತಾಗಿಸಿ. ந் ಹಲ್ಲಿನ ಮೇಲೆ; ன் ಒಸಡಿನ ಮೇಲೆ.
A special sign. Listen in context in these literary words.|ಒಂದು ವಿಶೇಷ ಚಿಹ್ನೆ. ಈ ಸಾಹಿತ್ಯದ ಪದಗಳಲ್ಲಿ ಅದು ಹೇಗೆ ಕೇಳುತ್ತದೆ ಎಂದು ಕೇಳಿ.
← Back|← ಹಿಂದೆ
← Map|← ನಕ್ಷೆ
ABC|ಅ ಆ ಇ
{0} ✓|{0} ✓
Letter islands|ಅಕ್ಷರಗಳ ದ್ವೀಪಗಳು
Win a star at every stop|ಪ್ರತಿ ನಿಲ್ದಾಣದಲ್ಲಿ ಒಂದು ನಕ್ಷತ್ರ ಗೆಲ್ಲಿ
First sounds|ಮೊದಲ ಧ್ವನಿಗಳು
Long & short|ಹ್ರಸ್ವ ಮತ್ತು ದೀರ್ಘ
Forest friends|ಕಾಡಿನ ಗೆಳೆಯರು
Village voices|ಹಳ್ಳಿಯ ಧ್ವನಿಗಳು
Poet’s garden|ಕವಿಯ ತೋಟ
Vowels|ಸ್ವರಗಳು
Consonants|ವ್ಯಂಜನಗಳು
Consonants + ஃ|ವ್ಯಂಜನಗಳು + ஃ
Match letters & sounds|ಅಕ್ಷರ, ಧ್ವನಿ ಜೋಡಿಸಿ
Meet teachers|ಶಿಕ್ಷಕರನ್ನು ಭೇಟಿ ಮಾಡಿ
PLAY|ಆಡಿ
← Previous|← ಹಿಂದಿನದು
Next island →|ಮುಂದಿನ ದ್ವೀಪ →
Surprise review|ಅಚ್ಚರಿಯ ಮರುಅಭ್ಯಾಸ
Listen|ಕೇಳಿ
Audio unavailable|ಧ್ವನಿ ಸಿಗುತ್ತಿಲ್ಲ
Try another tile.|ಇನ್ನೊಂದು ತುಂಡು ಪ್ರಯತ್ನಿಸಿ.
Start on either side. Listen for the same sound.|ಯಾವ ಕಡೆಯಿಂದಾದರೂ ಶುರುಮಾಡಿ. ಅದೇ ಧ್ವನಿಯನ್ನು ಕೇಳಿ ಹುಡುಕಿ.
Listen again. Try another match.|ಮತ್ತೆ ಕೇಳಿ. ಇನ್ನೊಂದು ಜೋಡಿ ಪ್ರಯತ್ನಿಸಿ.
Find the sound on the right.|ಬಲಗಡೆ ಇರುವ ಧ್ವನಿಯನ್ನು ಹುಡುಕಿ.
Find its Tamil letter.|ಇದರ ತಮಿಳು ಅಕ್ಷರ ಹುಡುಕಿ.
Letter echoes|ಅಕ್ಷರಗಳ ಪ್ರತಿಧ್ವನಿ
அருமை! Every sound matched.|அருமை! ಎಲ್ಲ ಧ್ವನಿಗಳೂ ಜೋಡಿಯಾದವು.
Shuffle|ಕಲಸಿ
Back to map|ನಕ್ಷೆಗೆ ಹಿಂತಿರುಗಿ
Audio unavailable. Match the text to keep going.|ಧ್ವನಿ ಸಿಗುತ್ತಿಲ್ಲ. ಬರಹವನ್ನು ಜೋಡಿಸಿ ಮುಂದುವರಿಯಿರಿ.
1 of 2|2 ರಲ್ಲಿ 1
2 of 2|2 ರಲ್ಲಿ 2
Find the matching Tamil text.|ಹೊಂದುವ ತಮಿಳು ಬರಹ ಹುಡುಕಿ.
Which letter do you hear?|ಯಾವ ಅಕ್ಷರ ಕೇಳಿಸುತ್ತಿದೆ?
Which word do you hear?|ಯಾವ ಪದ ಕೇಳಿಸುತ್ತಿದೆ?
Loading…|ತೆರೆಯುತ್ತಿದೆ…
▶ Replay|▶ ಮತ್ತೆ ಕೇಳಿ
▶ Listen|▶ ಕೇಳಿ
Slow|ನಿಧಾನ
Try Slow and listen again.|ನಿಧಾನ ಮುಟ್ಟಿ ಮತ್ತೆ ಕೇಳಿ.
Look closely at the letters and try again.|ಅಕ್ಷರಗಳನ್ನು ಗಮನವಿಟ್ಟು ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
Use text instead|ಧ್ವನಿಯ ಬದಲು ಬರಹ ಬಳಸಿ
Now tap its picture.|ಈಗ ಅದರ ಚಿತ್ರ ಮುಟ್ಟಿ.
Now tap its Tamil word.|ಈಗ ಅದರ ತಮಿಳು ಪದ ಮುಟ್ಟಿ.
Try again. Listen to both and match the sounds.|ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ. ಎರಡನ್ನೂ ಕೇಳಿ ಧ್ವನಿಗಳನ್ನು ಜೋಡಿಸಿ.
Listen first. Then it’s your turn to say it.|ಮೊದಲು ಕೇಳಿ. ಆಮೇಲೆ ಹೇಳುವ ಸರದಿ ನಿಮ್ಮದು.
Tap either side to listen. Match the word and picture.|ಯಾವ ಕಡೆಯಾದರೂ ಮುಟ್ಟಿ ಕೇಳಿ. ಪದ, ಚಿತ್ರ ಜೋಡಿಸಿ.
Which letter did you collect?|ನೀವು ಯಾವ ಅಕ್ಷರ ಸಂಗ್ರಹಿಸಿದಿರಿ?
Now write it on the palm leaf!|ಈಗ ಅದನ್ನು ತಾಳೆಗರಿಯ ಮೇಲೆ ಬರೆಯಿರಿ!
அருமை! You found all three.|அருமை! ಮೂರನ್ನೂ ಕಂಡುಹಿಡಿದಿರಿ.
Speak|ಮಾತನಾಡಿ
Word {0}/3|ಪದ {0}/3
Vowel|ಸ್ವರ
Consonant|ವ್ಯಂಜನ
Special letter|ವಿಶೇಷ ಅಕ್ಷರ
Hide sound guide ↑|ಉಚ್ಚಾರ ಸಹಾಯ ಮುಚ್ಚಿ ↑
How do I read these sounds? ↓|ಈ ಧ್ವನಿಗಳನ್ನು ಹೇಗೆ ಓದುವುದು? ↓
← Listen again|← ಮತ್ತೆ ಕೇಳಿ
Previous|ಹಿಂದಿನದು
Explore words →|ಪದಗಳನ್ನು ನೋಡಿ →
Match pictures →|ಚಿತ್ರಗಳನ್ನು ಜೋಡಿಸಿ →
Next word →|ಮುಂದಿನ ಪದ →
Practise|ಅಭ್ಯಾಸ
Review examples|ಉದಾಹರಣೆಗಳನ್ನು ಮತ್ತೆ ನೋಡಿ
Look again|ಮತ್ತೆ ನೋಡಿ
Star collected|ನಕ್ಷತ್ರ ಸಿಕ್ಕಿತು
Star polished|ನಕ್ಷತ್ರ ಹೊಳೆಯಿತು
Great review!|ಮರುಅಭ್ಯಾಸ ಚೆನ್ನಾಗಿತ್ತು!
Tap a word to practise speaking again.|ಮತ್ತೆ ಮಾತನಾಡಿ ಅಭ್ಯಾಸ ಮಾಡಲು ಒಂದು ಪದ ಮುಟ್ಟಿ.
See the map|ನಕ್ಷೆ ನೋಡಿ
Next letter →|ಮುಂದಿನ ಅಕ್ಷರ →
Play again|ಮತ್ತೆ ಆಡಿ
Hear the model, then say it yourself.|ಮಾದರಿ ಕೇಳಿ, ಆಮೇಲೆ ನೀವೇ ಹೇಳಿ.
Shared narrator|ಎಲ್ಲರಿಗೂ ಒಂದೇ ಧ್ವನಿ
Teacher voice unavailable.|ಶಿಕ್ಷಕರ ಧ್ವನಿ ಸಿಗುತ್ತಿಲ್ಲ.
Voice unavailable. Tap Hear feedback to retry.|ಧ್ವನಿ ಸಿಗುತ್ತಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಲು “ಪ್ರತಿಕ್ರಿಯೆ ಕೇಳಿ” ಮುಟ್ಟಿ.
Replay your voice and compare it with Slow.|ನಿಮ್ಮ ಧ್ವನಿ ಮತ್ತೆ ಕೇಳಿ, “ನಿಧಾನ” ಜೊತೆ ಹೋಲಿಸಿ.
Checking with Sarvam…|Sarvam ಪರೀಕ್ಷಿಸುತ್ತಿದೆ…
Try one clear sound.|ಒಂದು ಸ್ಪಷ್ಟ ಧ್ವನಿ ಹೇಳಿ ನೋಡಿ.
No speech recognised. Try one clear sound.|ಮಾತು ಗುರುತಿಸಲಾಗಲಿಲ್ಲ. ಒಂದು ಸ್ಪಷ್ಟ ಧ್ವನಿ ಹೇಳಿ ನೋಡಿ.
Sarvam is busy. Replay your attempt and retry shortly.|Sarvam ಈಗ ಬಿಡುವಿಲ್ಲ. ನಿಮ್ಮ ಪ್ರಯತ್ನ ಕೇಳಿ, ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
Couldn’t check this attempt. You can still replay it.|ಈ ಪ್ರಯತ್ನ ಪರೀಕ್ಷಿಸಲು ಆಗಲಿಲ್ಲ. ಆದರೂ ಅದನ್ನು ಮತ್ತೆ ಕೇಳಬಹುದು.
Couldn’t check this attempt. Try again.|ಈ ಪ್ರಯತ್ನ ಪರೀಕ್ಷಿಸಲು ಆಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
No recording. Try again or practise aloud.|ರೆಕಾರ್ಡಿಂಗ್ ಇಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ, ಇಲ್ಲವೇ ಜೋರಾಗಿ ಹೇಳಿ ಅಭ್ಯಾಸ ಮಾಡಿ.
Practice paused. Try again.|ಅಭ್ಯಾಸ ನಿಂತಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
Preparing mic…|ಮೈಕ್ ಸಿದ್ಧವಾಗುತ್ತಿದೆ…
Listening… Stop to send, or wait 4 seconds.|ಕೇಳುತ್ತಿದೆ… ಕಳಿಸಲು ನಿಲ್ಲಿಸಿ, ಇಲ್ಲವೇ 4 ಸೆಕೆಂಡ್ ಕಾಯಿರಿ.
Recording locally|ಈ ಫೋನ್‌ನಲ್ಲೇ ರೆಕಾರ್ಡ್ ಆಗುತ್ತಿದೆ
up to 4 seconds|4 ಸೆಕೆಂಡ್‌ವರೆಗೆ
Mic unavailable. Say it aloud and keep playing.|ಮೈಕ್ ಸಿಗುತ್ತಿಲ್ಲ. ಜೋರಾಗಿ ಹೇಳಿ, ಆಟ ಮುಂದುವರಿಸಿ.
Your voice|ನಿಮ್ಮ ಧ್ವನಿ
try again whenever you like.|ಬೇಕೆನಿಸಿದಾಗ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
Your turn! Say it aloud.|ಈಗ ನಿಮ್ಮ ಸರದಿ! ಜೋರಾಗಿ ಹೇಳಿ.
Audio unavailable. Use the sound guide and practise aloud.|ಧ್ವನಿ ಸಿಗುತ್ತಿಲ್ಲ. ಉಚ್ಚಾರ ಸಹಾಯ ನೋಡಿ ಜೋರಾಗಿ ಅಭ್ಯಾಸ ಮಾಡಿ.
Let’s explore the next letter! Come back to this one anytime.|ಮುಂದಿನ ಅಕ್ಷರ ನೋಡೋಣ! ಇದಕ್ಕೆ ಯಾವಾಗ ಬೇಕಾದರೂ ಹಿಂತಿರುಗಿ ಬನ್ನಿ.
{0} of 3 tries · We’ll move on after three tries.|3 ರಲ್ಲಿ {0} ಪ್ರಯತ್ನ · ಮೂರು ಪ್ರಯತ್ನದ ನಂತರ ಮುಂದೆ ಹೋಗೋಣ.
▶ Hear|▶ ಕೇಳಿ
■ Stop & send|■ ನಿಲ್ಲಿಸಿ ಕಳಿಸಿ
■ Stop|■ ನಿಲ್ಲಿಸಿ
🎙 Speak & check|🎙 ಮಾತನಾಡಿ, ಪರೀಕ್ಷಿಸಿ
Record locally|ಈ ಫೋನ್‌ನಲ್ಲೇ ರೆಕಾರ್ಡ್ ಮಾಡಿ
My voice|ನನ್ನ ಧ್ವನಿ
Discard recording|ರೆಕಾರ್ಡಿಂಗ್ ಅಳಿಸಿ
Recording discarded.|ರೆಕಾರ್ಡಿಂಗ್ ಅಳಿಸಲಾಗಿದೆ.
Sarvam heard “{0}”|Sarvam ಗೆ “{0}” ಕೇಳಿಸಿತು
Target|ಗುರಿ
Speak & check sends up to 4 seconds to Sarvam and plays Tamil feedback. Record locally keeps it on this device.|“ಮಾತನಾಡಿ, ಪರೀಕ್ಷಿಸಿ” 4 ಸೆಕೆಂಡ್‌ವರೆಗಿನ ಧ್ವನಿಯನ್ನು Sarvam ಗೆ ಕಳಿಸಿ ತಮಿಳಿನಲ್ಲಿ ಪ್ರತಿಕ್ರಿಯೆ ಕೇಳಿಸುತ್ತದೆ. “ಈ ಫೋನ್‌ನಲ್ಲೇ ರೆಕಾರ್ಡ್ ಮಾಡಿ” ಅದನ್ನು ಈ ಫೋನ್‌ನಲ್ಲೇ ಇಡುತ್ತದೆ.
I didn’t catch that. Tap Slow and try again.|ಅದು ಸರಿಯಾಗಿ ಕೇಳಿಸಲಿಲ್ಲ. “ನಿಧಾನ” ಮುಟ್ಟಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
The letter matched! Try it in {0}.|ಅಕ್ಷರ ಸರಿಯಾಯಿತು! ಈಗ {0} ಪದದಲ್ಲಿ ಹೇಳಿ ನೋಡಿ.
The word matched! Try saying it again without looking.|ಪದ ಸರಿಯಾಯಿತು! ನೋಡದೆ ಮತ್ತೆ ಹೇಳಿ ನೋಡಿ.
Try just {0} once, without extra words.|ಬೇರೆ ಪದ ಇಲ್ಲದೆ {0} ಮಾತ್ರ ಒಮ್ಮೆ ಹೇಳಿ.
Listen for {0}. Hold the vowel for two beats. Tap Slow and repeat.|{0} ಗಮನವಿಟ್ಟು ಕೇಳಿ. ಸ್ವರವನ್ನು ಎರಡು ತಾಳ ಹಿಡಿಯಿರಿ. “ನಿಧಾನ” ಮುಟ್ಟಿ ಮತ್ತೆ ಹೇಳಿ.
Listen for {0}. Keep the vowel short. Tap Slow and repeat.|{0} ಗಮನವಿಟ್ಟು ಕೇಳಿ. ಸ್ವರ ಚಿಕ್ಕದಾಗಿರಲಿ. “ನಿಧಾನ” ಮುಟ್ಟಿ ಮತ್ತೆ ಹೇಳಿ.
{0} A single sound can be hard to recognise. Listen for {1} in {2}.|{0} ಒಂದೇ ಧ್ವನಿಯನ್ನು ಗುರುತಿಸುವುದು ಕಷ್ಟವಾಗಬಹುದು. {2} ಪದದಲ್ಲಿ {1} ಕೇಳಿ.
Try {0} slowly. {1}|{0} ನಿಧಾನವಾಗಿ ಹೇಳಿ. {1}
Listen for {0} in {1}. Say it in parts, then join them. {2}|{1} ಪದದಲ್ಲಿ {0} ಕೇಳಿ. ಭಾಗ ಭಾಗವಾಗಿ ಹೇಳಿ, ಆಮೇಲೆ ಜೋಡಿಸಿ. {2}
Matched|ಸರಿಹೊಂದಿತು
Almost|ಹೆಚ್ಚುಕಡಿಮೆ
Aasaan|ಗುರುಗಳು
Ishita|ಇಶಿತಾ
Warm and gentle|ಅಕ್ಕರೆಯ, ಮೃದು ಧ್ವನಿ
Ratan|ರತನ್
Calm and measured|ಶಾಂತ, ನಿಧಾನ ಧ್ವನಿ
▶ Hear feedback|▶ ಪ್ರತಿಕ್ರಿಯೆ ಕೇಳಿ
Meet your teachers|ನಿಮ್ಮ ಶಿಕ್ಷಕರನ್ನು ಭೇಟಿ ಮಾಡಿ
Preview the responses you’ll hear after Speak & check.|“ಮಾತನಾಡಿ, ಪರೀಕ್ಷಿಸಿ” ನಂತರ ಕೇಳಿಸುವ ಪ್ರತಿಕ್ರಿಯೆಗಳನ್ನು ಮೊದಲೇ ಕೇಳಿ.
Sarvam connected|Sarvam ಸಂಪರ್ಕದಲ್ಲಿದೆ
Two voices ready|ಎರಡು ಧ್ವನಿಗಳು ಸಿದ್ಧ
Two voices need a server key. Playback uses the shared narrator.|ಎರಡು ಧ್ವನಿಗಳಿಗೆ ಸರ್ವರ್ ಕೀಲಿ ಬೇಕು. ಈಗ ಒಂದೇ ಧ್ವನಿ ಕೇಳಿಸುತ್ತದೆ.
Local voice server offline. Using shared narration.|ಈ ಕಂಪ್ಯೂಟರಿನ ಧ್ವನಿ ಸರ್ವರ್ ನಿಂತಿದೆ. ಒಂದೇ ಧ್ವನಿ ಕೇಳಿಸುತ್ತದೆ.
Another reaction|ಇನ್ನೊಂದು ಪ್ರತಿಕ್ರಿಯೆ
Loading Tamil feedback…|ತಮಿಳು ಪ್ರತಿಕ್ರಿಯೆ ಬರುತ್ತಿದೆ…
Playing the shared narrator.|ಸಾಮಾನ್ಯ ಧ್ವನಿ ಕೇಳಿಸುತ್ತಿದೆ.
Praise|ಮೆಚ್ಚುಗೆ
Encouragement|ಪ್ರೋತ್ಸಾಹ
Voice unavailable. The Tamil message is shown above.|ಧ್ವನಿ ಸಿಗುತ್ತಿಲ್ಲ. ತಮಿಳು ಮಾತು ಮೇಲಿದೆ.
Wonderful! You said it beautifully!|ಅದ್ಭುತ! ಎಷ್ಟು ಚೆನ್ನಾಗಿ ಹೇಳಿದೆ!
Oh, how sweet that sounded, dear!|ಆಹಾ, ಎಷ್ಟು ಸಿಹಿಯಾಗಿತ್ತು ಚಿನ್ನ!
Bravo! Grandma is so happy!|ಶಭಾಷ್! ಅಜ್ಜಿಗೆ ಎಷ್ಟು ಖುಷಿಯಾಯಿತು!
That’s it, sweetheart! Just right!|ಅದೇ ಬಂಗಾರ! ಸರಿಯಾಗಿ ಹಾಗೆಯೇ!
So close, dear! Listen once more.|ತುಂಬಾ ಹತ್ತಿರ ಬಂದೆ ಚಿನ್ನ! ಇನ್ನೊಮ್ಮೆ ಕೇಳು.
Almost there! Shall we say it together?|ಇನ್ನೇನು ಬಂದೇಬಿಟ್ಟಿತು! ಒಟ್ಟಿಗೆ ಹೇಳೋಣವಾ?
Almost right! Try it slowly.|ಹೆಚ್ಚುಕಡಿಮೆ ಸರಿ! ನಿಧಾನವಾಗಿ ಹೇಳು.
Nearly there! Say it with Grandma.|ಹತ್ತಿರ ಬಂದೆ! ಅಜ್ಜಿ ಜೊತೆ ಹೇಳು.
That’s okay, good try! Say it with me.|ಪರವಾಗಿಲ್ಲ, ಒಳ್ಳೆಯ ಪ್ರಯತ್ನ! ನನ್ನ ಜೊತೆ ಹೇಳು.
That’s okay, dear. Listen first.|ಪರವಾಗಿಲ್ಲ ಚಿನ್ನ. ಮೊದಲು ಕೇಳು.
No hurry, dear. Let’s say it slowly.|ಆತುರ ಬೇಡ ಚಿನ್ನ. ನಿಧಾನವಾಗಿ ಹೇಳೋಣ.
Listen to Grandma, then you say it.|ಅಜ್ಜಿ ಹೇಳುವುದು ಕೇಳು, ಆಮೇಲೆ ನೀನು ಹೇಳು.
Well done! You said it correctly!|ಚೆನ್ನಾಗಿದೆ! ಸರಿಯಾಗಿ ಹೇಳಿದೆ!
Very good! That sounded clear!|ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ! ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿಸಿತು!
Excellent! Your practice paid off!|ಅತ್ಯುತ್ತಮ! ನಿನ್ನ ಅಭ್ಯಾಸ ಫಲ ಕೊಟ್ಟಿತು!
Congratulations! Let’s keep going!|ಅಭಿನಂದನೆ! ಮುಂದುವರಿಸೋಣ!
You’re close to the sound. Listen again.|ಧ್ವನಿಗೆ ಹತ್ತಿರ ಬಂದಿದ್ದೀಯ. ಮತ್ತೆ ಕೇಳು.
There’s a small difference. Listen closely.|ಒಂದು ಚಿಕ್ಕ ವ್ಯತ್ಯಾಸ ಇದೆ. ಗಮನವಿಟ್ಟು ಕೇಳು.
One more step! Say it steadily.|ಇನ್ನೊಂದೇ ಹೆಜ್ಜೆ! ಸ್ಥಿರವಾಗಿ ಹೇಳು.
Almost there. Compare the sounds.|ಹೆಚ್ಚುಕಡಿಮೆ ಬಂತು. ಧ್ವನಿಗಳನ್ನು ಹೋಲಿಸಿ ನೋಡು.
Let’s try again. Listen carefully.|ಮತ್ತೆ ಪ್ರಯತ್ನಿಸೋಣ. ಗಮನವಿಟ್ಟು ಕೇಳು.
Listen first, then repeat.|ಮೊದಲು ಕೇಳು, ಆಮೇಲೆ ಹೇಳು.
Notice each sound. Now say it.|ಪ್ರತಿ ಧ್ವನಿಯನ್ನೂ ಗಮನಿಸು. ಈಗ ಹೇಳು.
Steady, dear student. Say it with me.|ನಿಧಾನ, ಪ್ರಿಯ ಶಿಷ್ಯ. ನನ್ನ ಜೊತೆ ಹೇಳು.
Good effort, dear! Shall we try the next letter?|ಒಳ್ಳೆಯ ಪ್ರಯತ್ನ ಚಿನ್ನ! ಮುಂದಿನ ಅಕ್ಷರ ನೋಡೋಣವಾ?
Keep practising. Let’s go to the next letter.|ಅಭ್ಯಾಸ ಮಾಡುತ್ತಿರು. ಮುಂದಿನ ಅಕ್ಷರಕ್ಕೆ ಹೋಗೋಣ.
The Building Blocks: Letters|ಅಡಿಪಾಯ: ಅಕ್ಷರಗಳು
Tamil is built from 12 vowels and 18 consonants. Put them together, add ஃ, and you have all 247 letters.|ತಮಿಳು 12 ಸ್ವರ ಮತ್ತು 18 ವ್ಯಂಜನಗಳಿಂದ ಆಗಿದೆ. ಅವುಗಳನ್ನು ಸೇರಿಸಿ, ஃ ಕೂಡಿಸಿದರೆ ಎಲ್ಲ 247 ಅಕ್ಷರಗಳೂ ಸಿಗುತ್ತವೆ.
18 consonants combine with 12 vowels to form 216 compound letters.|18 ವ್ಯಂಜನ 12 ಸ್ವರಗಳ ಜೊತೆ ಸೇರಿ 216 ಗುಣಿತಾಕ್ಷರ ಆಗುತ್ತವೆ.
Tap any Tamil word to hear it. 🗣️ is how people say it at home.|ಯಾವ ತಮಿಳು ಪದವನ್ನಾದರೂ ಮುಟ್ಟಿ ಕೇಳಿ. 🗣️ ಅಂದರೆ ಮನೆಯಲ್ಲಿ ಮಾತನಾಡುವ ರೀತಿ.
🎮 Go straight to the games|🎮 ನೇರವಾಗಿ ಆಟಗಳಿಗೆ ಹೋಗಿ
🎮 Play the games →|🎮 ಆಟ ಆಡಿ →
Take the quiz →|ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ →
Learn them in pairs →|ಜೋಡಿಯಾಗಿ ಕಲಿಯಿರಿ →
🔁 Play the vowel path again|🔁 ಸ್ವರಗಳ ಪಾಠ ಮತ್ತೆ ಆಡಿ
Skip to the consonants|ವ್ಯಂಜನಗಳಿಗೆ ಹೋಗಿ
QUICK TIP|ಸಣ್ಣ ಸಲಹೆ
See a dot on top? It is a pure consonant, and it lasts only half a beat (அரை மாத்திரை).|ತಲೆಯ ಮೇಲೆ ಚುಕ್ಕೆ ಇದೆಯೇ? ಅದು ಶುದ್ಧ ವ್ಯಂಜನ, ಅರ್ಧ ತಾಳ ಮಾತ್ರ ಇರುತ್ತದೆ (அரை மாத்திரை).
Vowels (12)|ಸ್ವರಗಳು (12)
Short Vowels (5)|ಹ್ರಸ್ವ ಸ್ವರಗಳು (5)
Long Vowels (7)|ದೀರ್ಘ ಸ್ವರಗಳು (7)
Consonants (18)|ವ್ಯಂಜನಗಳು (18)
Consonants have a dot above them and take half a beat (அரை மாத்திரை) to pronounce.|ವ್ಯಂಜನಗಳ ಮೇಲೆ ಚುಕ್ಕೆ ಇರುತ್ತದೆ, ಹೇಳಲು ಅರ್ಧ ತಾಳ (அரை மாத்திரை) ಸಾಕು.
Hard (6)|ಗಟ್ಟಿ (6)
Soft / Nasal (6)|ಮೃದು / ಅನುನಾಸಿಕ (6)
Medial (6)|ಮಧ್ಯಮ (6)
One special letter (1)|ಒಂದು ವಿಶೇಷ ಅಕ್ಷರ (1)
12 vowels + 18 consonants + 216 compound letters + ஃ = 247 letters. You will also meet guest letters in words like ஸ்கூல்.|12 ಸ್ವರ + 18 ವ್ಯಂಜನ + 216 ಗುಣಿತಾಕ್ಷರ + ஃ = 247 ಅಕ್ಷರ. ஸ்கூல் ಥರದ ಪದಗಳಲ್ಲಿ ಅತಿಥಿ ಅಕ್ಷರಗಳೂ ಸಿಗುತ್ತವೆ.
12 vowels + 18 consonants + 216 compound letters + ஃ = 247 letters.|12 ಸ್ವರ + 18 ವ್ಯಂಜನ + 216 ಗುಣಿತಾಕ್ಷರ + ஃ = 247 ಅಕ್ಷರ.
The special letter|ವಿಶೇಷ ಅಕ್ಷರ
Guest letters, for borrowed words|ಬೇರೆ ಭಾಷೆಯ ಪದಗಳಿಗೆ ಅತಿಥಿ ಅಕ್ಷರಗಳು
How your mouth moves|ನಿಮ್ಮ ಬಾಯಿ ಹೇಗೆ ಚಲಿಸುತ್ತದೆ
Say each letter. Feel your lips and your tongue.|ಪ್ರತಿ ಅಕ್ಷರ ಹೇಳಿ. ನಿಮ್ಮ ತುಟಿ, ನಾಲಿಗೆ ಗಮನಿಸಿ.
Open your mouth. Do not round or spread your lips.|ಬಾಯಿ ತೆರೆಯಿರಿ. ತುಟಿಗಳನ್ನು ದುಂಡಗೆ ಮಾಡಬೇಡಿ, ಅಗಲಿಸಬೇಡಿ.
Spread your lips a little, as if you smile.|ನಗುವಾಗಿನ ಹಾಗೆ ತುಟಿಗಳನ್ನು ಸ್ವಲ್ಪ ಅಗಲಿಸಿ.
Round your lips.|ತುಟಿಗಳನ್ನು ದುಂಡಗೆ ಮಾಡಿ.
Bring your upper and lower lips together.|ಮೇಲಿನ, ಕೆಳಗಿನ ತುಟಿಗಳನ್ನು ಸೇರಿಸಿ.
Bring your lower lip near your upper teeth, softly.|ಕೆಳತುಟಿಯನ್ನು ಮೇಲಿನ ಹಲ್ಲಿನ ಹತ್ತಿರ ಮೆಲ್ಲಗೆ ತನ್ನಿ.
Say l with the tongue tip on the ridge behind your top teeth.|ನಾಲಿಗೆಯ ತುದಿಯನ್ನು ಮೇಲಿನ ಹಲ್ಲಿನ ಹಿಂದಿನ ಒಸಡಿನ ಮೇಲಿಟ್ಟು ಲ ಹೇಳಿ.
Say l with the tongue tip curled back, touching the roof of your mouth.|ನಾಲಿಗೆಯ ತುದಿಯನ್ನು ಹಿಂದಕ್ಕೆ ಮಡಚಿ, ಅಂಗುಳ ತಾಗಿಸಿ ಳ ಹೇಳಿ.
Curl the tongue tip back, but touch nothing.|ನಾಲಿಗೆಯ ತುದಿಯನ್ನು ಹಿಂದಕ್ಕೆ ಮಡಚಿ, ಆದರೆ ಎಲ್ಲೂ ತಾಗಿಸಬೇಡಿ.
Say n with the tongue tip against your upper teeth.|ನಾಲಿಗೆಯ ತುದಿಯನ್ನು ಮೇಲಿನ ಹಲ್ಲಿಗೆ ತಾಗಿಸಿ ನ ಹೇಳಿ.
Say n with the tongue tip on the ridge behind your top teeth.|ನಾಲಿಗೆಯ ತುದಿಯನ್ನು ಮೇಲಿನ ಹಲ್ಲಿನ ಹಿಂದಿನ ಒಸಡಿನ ಮೇಲಿಟ್ಟು ನ ಹೇಳಿ.
Say n with the tongue tip curled back, touching the roof of your mouth.|ನಾಲಿಗೆಯ ತುದಿಯನ್ನು ಹಿಂದಕ್ಕೆ ಮಡಚಿ, ಅಂಗುಳ ತಾಗಿಸಿ ಣ ಹೇಳಿ.
When this letter is doubled, it sounds close to “tr”.|ಈ ಅಕ್ಷರ ಜೋಡಿಯಾದಾಗ ಹೆಚ್ಚುಕಡಿಮೆ “ಟ್ರ” ಹಾಗೆ ಕೇಳುತ್ತದೆ.
அருமை! Module complete|அருமை! ಪಾಠ ಮುಗಿಯಿತು
Almost there!|ಇನ್ನೇನು ಮುಗಿಯಿತು!
{0} of {1} right|{1} ರಲ್ಲಿ {0} ಸರಿ
Look at the cards once more, then try new questions.|ಕಾರ್ಡುಗಳನ್ನು ಇನ್ನೊಮ್ಮೆ ನೋಡಿ, ಆಮೇಲೆ ಹೊಸ ಪ್ರಶ್ನೆ ಪ್ರಯತ್ನಿಸಿ.
See the cards again|ಕಾರ್ಡುಗಳನ್ನು ಮತ್ತೆ ನೋಡಿ
🔁 New questions|🔁 ಹೊಸ ಪ್ರಶ್ನೆಗಳು
All grammar lessons|ಎಲ್ಲ ವ್ಯಾಕರಣ ಪಾಠಗಳು
Listen and Pick|ಕೇಳಿ ಆರಿಸಿ
Sort It|ವಿಂಗಡಿಸಿ
Odd One Out|ಗುಂಪಿಗೆ ಸೇರದ್ದು
Fill the Gap|ಖಾಲಿ ಜಾಗ ತುಂಬಿ
Fix the Mistake|ತಪ್ಪು ಸರಿಪಡಿಸಿ
Say It|ಹೇಳಿ
What does it mean?|ಇದರ ಅರ್ಥ ಏನು?
Listen once more, slowly.|ಇನ್ನೊಮ್ಮೆ ನಿಧಾನವಾಗಿ ಕೇಳಿ.
{0} OF {1} SORTED|{1} ರಲ್ಲಿ {0} ವಿಂಗಡಿಸಿದ್ದೀರಿ
🪣 All sorted!|🪣 ಎಲ್ಲವನ್ನೂ ವಿಂಗಡಿಸಿದಿರಿ!
Great sorting.|ಚೆನ್ನಾಗಿ ವಿಂಗಡಿಸಿದಿರಿ.
{0} goes in {1}. It will come back.|{0} ಸೇರುವುದು {1} ಗುಂಪಿಗೆ. ಇದು ಮತ್ತೆ ಬರುತ್ತದೆ.
Tap the one that does not belong.|ಗುಂಪಿಗೆ ಸೇರದ್ದನ್ನು ಮುಟ್ಟಿ.
Three of them share something. Which one does not?|ಮೂರರಲ್ಲಿ ಒಂದು ಸಮಾನ ಅಂಶ ಇದೆ. ಯಾವುದರಲ್ಲಿ ಇಲ್ಲ?
Which one fits?|ಯಾವುದು ಹೊಂದುತ್ತದೆ?
The red word is wrong. Which word fixes it?|ಕೆಂಪು ಪದ ತಪ್ಪು. ಅದನ್ನು ಯಾವ ಪದ ಸರಿಪಡಿಸುತ್ತದೆ?
அருமை! All 6 games done!|அருமை! ಎಲ್ಲ 6 ಆಟ ಮುಗಿದವು!
YOU PRACTISED|ನೀವು ಅಭ್ಯಾಸ ಮಾಡಿದ್ದು
tree|ಮರ
fruit|ಹಣ್ಣು
fish|ಮೀನು
dog|ನಾಯಿ
cat|ಬೆಕ್ಕು
house|ಮನೆ
Hard|ಗಟ್ಟಿ
Soft|ಮೃದು
Medial|ಮಧ್ಯಮ
ம் is soft. The others are hard.|ம் ಮೃದು. ಉಳಿದವು ಗಟ್ಟಿ.
ர் is medial. The others are soft.|ர் ಮಧ್ಯಮ. ಉಳಿದವು ಮೃದು.
ப் is hard. The others are medial.|ப் ಗಟ್ಟಿ. ಉಳಿದವು ಮಧ್ಯಮ.
Curl your tongue back for ழ, but touch nothing.|ழ ಗಾಗಿ ನಾಲಿಗೆ ಹಿಂದಕ್ಕೆ ಮಡಚಿ, ಆದರೆ ಎಲ್ಲೂ ತಾಗಿಸಬೇಡಿ.
ன் is soft. Hard letters never end a Tamil word.|ன் ಮೃದು. ತಮಿಳು ಪದ ಯಾವತ್ತೂ ಗಟ್ಟಿ ಅಕ್ಷರದಿಂದ ಮುಗಿಯುವುದಿಲ್ಲ.
ய் is medial. Hard letters never end a Tamil word.|ய் ಮಧ್ಯಮ. ತಮಿಳು ಪದ ಯಾವತ್ತೂ ಗಟ್ಟಿ ಅಕ್ಷರದಿಂದ ಮುಗಿಯುವುದಿಲ್ಲ.
மரம்: ர is a medial letter.|மரம்: ர ಮಧ್ಯಮ ಅಕ್ಷರ.
பழம் has ழ. பலம் is strength, and பணம் is money.|பழம் ನಲ್ಲಿ ழ ಇದೆ. பலம் ಅಂದರೆ ಬಲ, பணம் ಅಂದರೆ ಹಣ.
வீடு has ட, with the tongue curled back.|வீடு ನಲ್ಲಿ ட ಇದೆ, ನಾಲಿಗೆ ಹಿಂದಕ್ಕೆ ಮಡಚಿ.
பூனை is written with ன.|பூனை ಯನ್ನು ன ದಿಂದ ಬರೆಯುತ್ತಾರೆ.
QUESTION {0} OF {1}|{1} ರಲ್ಲಿ {0}ನೇ ಪ್ರಶ್ನೆ
Which group does this letter belong to?|ಈ ಅಕ್ಷರ ಯಾವ ಗುಂಪಿಗೆ ಸೇರಿದೆ?
Short Vowels|ಹ್ರಸ್ವ ಸ್ವರಗಳು
Long Vowels|ದೀರ್ಘ ಸ್ವರಗಳು
Soft / Nasal|ಮೃದು / ಅನುನಾಸಿಕ
Which letter is this? {0}|ಇದು ಯಾವ ಅಕ್ಷರ? {0}
Which vowel has no short twin?|ಹ್ರಸ್ವ ಜೋಡಿ ಇಲ್ಲದ ಸ್ವರ ಯಾವುದು?
Which vowel is missing? {0}|ಯಾವ ಸ್ವರ ಕಾಣೆಯಾಗಿದೆ? {0}
{0}: {1}. {2} lasts 1 beat.|{0}: {1}. {2} 1 ತಾಳ ಇರುತ್ತದೆ.
{0}: {1}. {2} lasts 2 beats.|{0}: {1}. {2} 2 ತಾಳ ಇರುತ್ತದೆ.
Fill in the blank.|ಖಾಲಿ ಜಾಗ ತುಂಬಿ.
18 consonants × 12 vowels = ___ compound letters|18 ವ್ಯಂಜನ × 12 ಸ್ವರ = ___ ಗುಣಿತಾಕ್ಷರ
Fill in the letter that makes 247.|247 ಆಗುವಂತೆ ಮಾಡುವ ಅಕ್ಷರ ತುಂಬಿ.
12 + 18 + 216 + ___ = 247 letters|12 + 18 + 216 + ___ = 247 ಅಕ್ಷರ
How long is a consonant with a dot on top?|ಮೇಲೆ ಚುಕ್ಕೆ ಇರುವ ವ್ಯಂಜನ ಎಷ್ಟು ಹೊತ್ತು ಇರುತ್ತದೆ?
Half a beat (அரை மாத்திரை)|ಅರ್ಧ ತಾಳ (அரை மாத்திரை)
One beat|ಒಂದು ತಾಳ
Two beats|ಎರಡು ತಾಳ
சரி! Correct|சரி! ಸರಿ
The answer is {0}|ಉತ್ತರ {0}
Next question →|ಮುಂದಿನ ಪ್ರಶ್ನೆ →
See my score →|ನನ್ನ ಅಂಕ ನೋಡಿ →
⚡ Speed Quiz Arcade|⚡ ವೇಗದ ಪ್ರಶ್ನೆಗಳ ಆಟ
Time up! ⏰|ಸಮಯ ಮುಗಿಯಿತು! ⏰
🔥 {0}x Combo!|🔥 ಸತತ {0}!
+10 XP! ✨|+10 XP! ✨
Aiyo! 🤭|ಅಯ್ಯೋ! 🤭
Beat the 12-second clock! Pick the right colour pad!|12 ಸೆಕೆಂಡ್ ಗಡಿಯಾರವನ್ನು ಸೋಲಿಸಿ! ಸರಿಯಾದ ಬಣ್ಣದ ಗುಂಡಿ ಆರಿಸಿ!
Round {0}/{1}|ಸುತ್ತು {0}/{1}
Next Round →|ಮುಂದಿನ ಸುತ್ತು →
Claim Keezhadi Trophy 🏆|ಕೀಳಡಿ ಟ್ರೋಫಿ ಪಡೆಯಿರಿ 🏆
Arcade Clear! Score: {0}/{1}|ಆಟ ಗೆದ್ದಿರಿ! ಅಂಕ: {0}/{1}
Play Again 🔄|ಮತ್ತೆ ಆಡಿ 🔄
Mass-uh! Even Paatti paused her filter kaapi to applaud! ☕👏|ಸಖತ್! ಅಜ್ಜಿ ಕೂಡ ಫಿಲ್ಟರ್ ಕಾಫಿ ಬದಿಗಿಟ್ಟು ಚಪ್ಪಾಳೆ ತಟ್ಟಿದರು! ☕👏
Sema! That sounded straight out of Madurai!|ಸೂಪರ್! ಥೇಟ್ ಮದುರೈಯವರ ಹಾಗೆ ಹೇಳಿದಿರಿ!
BOOM! +100% Favourite Grandchild Energy! 🏆|ಧಮಾಕಾ! ಅಜ್ಜಿಗೆ ಎಲ್ಲರಿಗಿಂತ ಮುದ್ದಿನ ಮೊಮ್ಮಗು ನೀವೇ! 🏆
Kili is doing a victory moonwalk on the mango branch! 🦜💃|ಕಿಲಿ ಮಾವಿನ ಕೊಂಬೆಯ ಮೇಲೆ ಗೆಲುವಿನ ನೃತ್ಯ ಮಾಡುತ್ತಿದೆ! 🦜💃
Aiyo, look at you flexing Tamil like a movie hero!|ಅಬ್ಬಾ, ಸಿನಿಮಾ ಹೀರೋ ಥರ ತಮಿಳು ಮಾತನಾಡುತ್ತಿದ್ದೀರಿ!
Aiyo! Kili accidentally ordered 47 idlis instead of water 😂 Try again!|ಅಯ್ಯೋ! ಕಿಲಿ ನೀರಿನ ಬದಲು 47 ಇಡ್ಲಿ ತರಿಸಿಬಿಟ್ಟಿತು 😂 ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ!
Plot twist: wrong button, unstoppable Tamil spirit! Give it another whack!|ಕಥೆಯಲ್ಲಿ ತಿರುವು: ಗುಂಡಿ ತಪ್ಪು, ಉತ್ಸಾಹ ಮಾತ್ರ ಜೋರು! ಇನ್ನೊಮ್ಮೆ ಆಗಲಿ!
Oops! Even Kili’s beak slipped on that one — peek closely!|ಅಯ್ಯಯ್ಯೋ! ಇದರಲ್ಲಿ ಕಿಲಿಯ ಕೊಕ್ಕೂ ಜಾರಿತು. ಹತ್ತಿರದಿಂದ ನೋಡಿ!
No tension! Every mistake gives Kili an extra feather ✨|ಚಿಂತೆ ಬೇಡ! ಪ್ರತಿ ತಪ್ಪಿಗೂ ಕಿಲಿಗೆ ಒಂದು ಹೊಸ ಗರಿ ಬರುತ್ತದೆ ✨
Letter hunt 🏺|ಅಕ್ಷರ ಬೇಟೆ 🏺
Sound twin 🎧|ಧ್ವನಿ ಜೋಡಿ 🎧
Letter math 🧩|ಅಕ್ಷರಗಳ ಲೆಕ್ಕ 🧩
Build the word ✍️|ಪದ ಕಟ್ಟಿ ✍️
Grammar rescue 📚|ವ್ಯಾಕರಣ ರಕ್ಷಣೆ 📚
Home ↔ Class 🌉|ಮನೆ ↔ ತರಗತಿ 🌉
Dictation 🎧|ಕೇಳಿ ಬರೆಯುವುದು 🎧
Keezhadi clue: which uyir (vowel) says “a” as in Amma?|ಕೀಳಡಿ ಸುಳಿವು: “ಅಮ್ಮ” ಪದದ ಅ ಯಾವ ಸ್ವರ (உயிர்)?
அ is the first uyir (vowel) — short 'a'.|அ ಮೊದಲ ಸ್ವರ (உயிர்), ಹ್ರಸ್ವ ಅ.
Which letter is the special retroflex Tamil “zha”?|ನಾಲಿಗೆ ಹಿಂದಕ್ಕೆ ಮಡಚಿ ಹೇಳುವ ತಮಿಳಿನ ವಿಶೇಷ ಅಕ್ಷರ ಯಾವುದು?
ழ (zha) lives inside தமிழ் itself!|தமிழ் ಪದದಲ್ಲೇ ழ ಇದೆ!
“Pazham” (fruit) vs “Palam” (strength): pick the spelling for fruit (பழம்).|ಹಣ್ಣು (பழம்) ಮತ್ತು ಬಲ (பலம்) ಬೇರೆ ಬೇರೆ: “ಹಣ್ಣು” ಪದದ ಸರಿಯಾದ ಬರಹ ಆರಿಸಿ.
பழம் (fruit) uses ழ; பலம் (strength) uses ல, tongue tip on the ridge.|பழம் (ಹಣ್ಣು) ನಲ್ಲಿ ழ; பலம் (ಬಲ) ನಲ್ಲಿ ல, ನಾಲಿಗೆಯ ತುದಿ ಒಸಡಿನ ಮೇಲೆ.
Combine consonant க் + long vowel ஆ = ?|ವ್ಯಂಜನ க் + ದೀರ್ಘ ಸ್ವರ ஆ = ?
Adding the துணைக்கால் (ா) stretches the vowel from க (ka) to கா (kaa).|துணைக்கால் (ா) ಸೇರಿಸಿದರೆ க (ಕ) ಎಳೆದು கா (ಕಾ) ಆಗುತ್ತದೆ.
Combine ம் + long vowel ஈ = ?|ம் + ದೀರ್ಘ ಸ್ವರ ஈ = ?
The loop with a curl above (ீ) makes the long 'ee' sound: மீ (as in மீன், fish).|ಮೇಲಿನ ಸುರುಳಿ ಗುರುತು (ீ) ದೀರ್ಘ ಈ ಧ್ವನಿ ಕೊಡುತ್ತದೆ: மீ (ಮೀ), மீன் (ಮೀನು) ಪದದಲ್ಲಿರುವ ಹಾಗೆ.
Choose the correct spelling for “amma” (mother)|“ಅಮ್ಮ” (ತಾಯಿ) ಪದದ ಸರಿಯಾದ ಬರಹ ಆರಿಸಿ
அ + ம் + மா = அம்மா. The pulli (்) over ம் stops the extra vowel!|அ + ம் + மா = அம்மா. ம ಮೇಲಿನ ಚುಕ್ಕೆ (்) ಹೆಚ್ಚುವರಿ ಸ್ವರವನ್ನು ತಡೆಯುತ್ತದೆ!
Which is the right spelling of “water” (thaNNīr)?|“ನೀರು” ಪದದ ಸರಿಯಾದ ಬರಹ ಯಾವುದು?
தண்ணீர் (water) uses the retroflex ண (double ண் + ணீ).|தண்ணீர் (ನೀರು) ನಲ್ಲಿ ನಾಲಿಗೆ ಮಡಚುವ ண ಇದೆ (ಜೋಡಿ ண் + ணீ).
Respectful way to ask Paatti “Have you eaten?”|ಅಜ್ಜಿಯನ್ನು ಗೌರವದಿಂದ “ಊಟ ಆಯ್ತಾ?” ಎಂದು ಕೇಳುವುದು ಹೇಗೆ?
-ீங்க is the respectful ending for elders.|-ீங்க ಹಿರಿಯರಿಗೆ ಗೌರವ ತೋರಿಸುವ ಕೊನೆ.
“I am learning” — choose the matching verb ending for நான்|“ನಾನು ಕಲಿಯುತ್ತಿದ್ದೇನೆ”: நான் ಜೊತೆ ಹೊಂದುವ ಕ್ರಿಯಾಪದದ ಕೊನೆ ಆರಿಸಿ
நான் (I) always pairs with the -ேன் ending.|நான் (ನಾನು) ಜೊತೆ ಯಾವಾಗಲೂ -ேன் ಕೊನೆ ಬರುತ್ತದೆ.
In class/textbooks, spoken “நல்லா இருக்கு” is written as:|ಮಾತಿನ “நல்லா இருக்கு” ಅನ್ನು ತರಗತಿಯಲ್ಲಿ, ಪುಸ್ತಕದಲ್ಲಿ ಹೀಗೆ ಬರೆಯುತ್ತಾರೆ:
Speak நல்லா at home, write நன்றாக in essays — both are real Tamil!|ಮನೆಯಲ್ಲಿ நல்லா ಹೇಳಿ, ಪ್ರಬಂಧದಲ್ಲಿ நன்றாக ಬರೆಯಿರಿ. ಎರಡೂ ನಿಜವಾದ ತಮಿಳೇ!
Hear in your head: “Vanakkam” — pick the correct script|ಮನಸ್ಸಿನಲ್ಲಿ ಕೇಳಿ: “ವಣಕ್ಕಂ”. ಸರಿಯಾದ ಬರಹ ಆರಿಸಿ
வ + ண + க் + க + ம் = வணக்கம் (uses three-loop ண and double க்க).|வ + ண + க் + க + ம் = வணக்கம் (ಮೂರು ಸುತ್ತಿನ ண, ಜೋಡಿ க்க).
Pick the exact spelling for “Nandri” (Thank you)|“ಧನ್ಯವಾದ” (ನನ್ರಿ) ಪದದ ಸರಿಯಾದ ಬರಹ ಆರಿಸಿ
நன்றி uses initial ந, medial ன், and hard றி.|நன்றி ಮೊದಲಲ್ಲಿ ந, ನಡುವೆ ன், ಕೊನೆಯಲ್ಲಿ ಗಟ್ಟಿ றி.
You restored the lost manuscript!|ಕಳೆದುಹೋದ ಹಸ್ತಪ್ರತಿಯನ್ನು ಮತ್ತೆ ತಂದಿರಿ!
Kili and the Lost Tamil Treasure|ಕಿಲಿ ಮತ್ತು ಕಳೆದುಹೋದ ತಮಿಳು ನಿಧಿ
Your village|ನಿಮ್ಮ ಹಳ್ಳಿ
Find eight palm leaves with Kili. Each one adds to your village.|ಕಿಲಿಯ ಜೊತೆ ಎಂಟು ತಾಳೆಗರಿ ಹುಡುಕಿ. ಪ್ರತಿಯೊಂದೂ ನಿಮ್ಮ ಹಳ್ಳಿಗೆ ಏನಾದರೂ ಸೇರಿಸುತ್ತದೆ.
Letter Fusion Lab|ಅಕ್ಷರ ಜೋಡಣೆ ಶಾಲೆ
Replay|ಮತ್ತೆ ಆಡಿ
Arambam|ಆರಂಬಂ
Kurinji|ಕುರಿಂಜಿ
Mullai|ಮುಲ್ಲೈ
Marutham|ಮರುದಂ
Neithal|ನೆಯ್ದಲ್
Paalai|ಪಾಲೈ
Madurai|ಮದುರೈ
Sangam|ಸಂಗಂ
Find Kili’s nest|ಕಿಲಿಯ ಗೂಡು ಹುಡುಕಿ
Guide a lost deer home|ದಾರಿ ತಪ್ಪಿದ ಜಿಂಕೆಯನ್ನು ಮನೆ ಸೇರಿಸಿ
Visit Grandma|ಅಜ್ಜಿಯನ್ನು ನೋಡಲು ಹೋಗಿ
Bring milk for Pongal|ಪೊಂಗಲ್‌ಗೆ ಹಾಲು ತನ್ನಿ
Help a fisher sell the catch|ಮೀನು ಮಾರಲು ಮೀನುಗಾರನಿಗೆ ಸಹಾಯ ಮಾಡಿ
Find drinking water|ಕುಡಿಯುವ ನೀರು ಹುಡುಕಿ
Solve the poet’s riddle|ಕವಿಯ ಒಗಟು ಬಿಡಿಸಿ
Restore the manuscript|ಹಸ್ತಪ್ರತಿಯನ್ನು ಸರಿಪಡಿಸಿ
Nest|ಗೂಡು
Grandma|ಅಜ್ಜಿ
Manuscript|ಹಸ್ತಪ್ರತಿ
Here’s your nest!|ಇಗೋ ನಿನ್ನ ಗೂಡು!
The deer got lost.|ಜಿಂಕೆ ದಾರಿ ತಪ್ಪಿದೆ.
Let’s see Grandma.|ಅಜ್ಜಿಯನ್ನು ನೋಡೋಣ.
Let’s pour milk.|ಹಾಲು ಸುರಿಯೋಣ.
Let’s buy fish.|ಮೀನು ಕೊಳ್ಳೋಣ.
I’d like water.|ನನಗೆ ನೀರು ಬೇಕು.
A flower will bloom.|ಹೂವು ಅರಳುತ್ತದೆ.
I found the manuscript!|ಹಸ್ತಪ್ರತಿ ಸಿಕ್ಕಿತು!
← Adventure map|← ಸಾಹಸದ ನಕ್ಷೆ
Choose a pair|ಒಂದು ಜೋಡಿ ಆರಿಸಿ
{0} cards|{0} ಕಾರ್ಡು
Tap the missing vowel|ಕಾಣೆಯಾದ ಸ್ವರವನ್ನು ಮುಟ್ಟಿ
New card!|ಹೊಸ ಕಾರ್ಡು!
Build the word →|ಪದ ಕಟ್ಟಿ →
🔊 Listen for the word|🔊 ಪದವನ್ನು ಕೇಳಿ
Listen again and try another tile.|ಮತ್ತೆ ಕೇಳಿ, ಇನ್ನೊಂದು ತುಂಡು ಪ್ರಯತ್ನಿಸಿ.
Tap Kili to listen. Say your answer, then choose it.|ಕಿಲಿಯನ್ನು ಮುಟ್ಟಿ ಕೇಳಿ. ಉತ್ತರ ಹೇಳಿ, ಆಮೇಲೆ ಅದನ್ನು ಆರಿಸಿ.
Try a reply with {0}|{0} ಇರುವ ಉತ್ತರ ಪ್ರಯತ್ನಿಸಿ
Palm leaf found! {0}|ತಾಳೆಗರಿ ಸಿಕ್ಕಿತು! {0}
Great practice!|ಚೆನ್ನಾಗಿ ಅಭ್ಯಾಸ ಮಾಡಿದಿರಿ!
The manuscript is whole!|ಹಸ್ತಪ್ರತಿ ಪೂರ್ತಿಯಾಯಿತು!
Practise with family. Tap Kili to hear the question.|ಮನೆಯವರ ಜೊತೆ ಅಭ್ಯಾಸ ಮಾಡಿ. ಪ್ರಶ್ನೆ ಕೇಳಲು ಕಿಲಿಯನ್ನು ಮುಟ್ಟಿ.
The voice is unavailable right now. Keep playing by tapping.|ಈಗ ಧ್ವನಿ ಸಿಗುತ್ತಿಲ್ಲ. ಮುಟ್ಟುತ್ತಾ ಆಟ ಮುಂದುವರಿಸಿ.
See my village|ನನ್ನ ಹಳ್ಳಿ ನೋಡಿ
Continue adventure →|ಸಾಹಸ ಮುಂದುವರಿಸಿ →
Kili|ಕಿಲಿ
Egg|ಮೊಟ್ಟೆ
Baby|ಮರಿ
Talking|ಮಾತನಾಡುವ
Explorer|ಅನ್ವೇಷಕ
Scholar|ಪಂಡಿತ
Royal|ರಾಜ
Legendary|ದಂತಕಥೆ
discoveries|ಆವಿಷ್ಕಾರಗಳು
First wins earn 10 coins each|ಪ್ರತಿ ಮೊದಲ ಗೆಲುವಿಗೆ 10 ನಾಣ್ಯ
Guided|ಸಹಾಯದೊಂದಿಗೆ
Challenge|ಸವಾಲು
Picture and English hints|ಚಿತ್ರ ಮತ್ತು ಅರ್ಥದ ಸುಳಿವು
More choices with English clues|ಅರ್ಥದ ಸುಳಿವಿನೊಂದಿಗೆ ಇನ್ನೂ ಹೆಚ್ಚು ಆಯ್ಕೆ
Tamil practice with fewer hints|ಕಡಿಮೆ ಸುಳಿವಿನೊಂದಿಗೆ ತಮಿಳು ಅಭ್ಯಾಸ
← All activities|← ಎಲ್ಲ ಚಟುವಟಿಕೆ
Speak to Move|ಮಾತನಾಡಿ ನಡೆಸಿ
Market|ಮಾರುಕಟ್ಟೆ
Cook with Paatti|ಅಜ್ಜಿ ಜೊತೆ ಅಡುಗೆ
Family {0}/3|ಕುಟುಂಬ {0}/3
Village|ಹಳ್ಳಿ
Stop listening|ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ
Use mic once|ಮೈಕ್ ಒಮ್ಮೆ ಬಳಸಿ
on-device Tamil|ಫೋನಿನೊಳಗಿನ ತಮಿಳು
Local voice unavailable|ಫೋನಿನ ಧ್ವನಿ ಸಿಗುತ್ತಿಲ್ಲ
Say it aloud and tap. Mic off.|ಜೋರಾಗಿ ಹೇಳಿ, ಮುಟ್ಟಿ. ಮೈಕ್ ಆಫ್.
Practice complete!|ಅಭ್ಯಾಸ ಮುಗಿಯಿತು!
+{0} coins|+{0} ನಾಣ್ಯ
More family missions|ಇನ್ನಷ್ಟು ಕುಟುಂಬದ ಕೆಲಸಗಳು
Try another command.|ಇನ್ನೊಂದು ಆಜ್ಞೆ ಪ್ರಯತ್ನಿಸಿ.
Walk to the river|ನದಿಯವರೆಗೆ ನಡೆ
Jump over the river|ನದಿಯನ್ನು ಹಾರು
Run to the tree|ಮರದವರೆಗೆ ಓಡು
Stop by the nest|ಗೂಡಿನ ಹತ್ತಿರ ನಿಲ್ಲು
Pick up the key|ಕೀಲಿ ತೆಗೆದುಕೋ
Open the door|ಬಾಗಿಲು ತೆರೆ
₹{0} left|₹{0} ಉಳಿದಿದೆ
Use ₹100 in play money. Buy exactly what Kili asks for.|ಆಟದ ₹100 ಬಳಸಿ. ಕಿಲಿ ಕೇಳಿದ್ದನ್ನೇ ಸರಿಯಾಗಿ ಕೊಳ್ಳಿ.
Remove something first.|ಮೊದಲು ಏನಾದರೂ ತೆಗೆಯಿರಿ.
Checkout|ಹಣ ಕೊಡಿ
Check the quantities again.|ಪ್ರಮಾಣಗಳನ್ನು ಮತ್ತೆ ನೋಡಿ.
Sweet Pongal|ಸಿಹಿ ಪೊಂಗಲ್
Take rice|ಅಕ್ಕಿ ತೆಗೆದುಕೊಳ್ಳಿ
Pour water|ನೀರು ಸುರಿಯಿರಿ
Add milk|ಹಾಲು ಹಾಕಿ
Add jaggery|ಬೆಲ್ಲ ಹಾಕಿ
Stir well|ಚೆನ್ನಾಗಿ ಕಲಸಿ
Check Paatti’s instruction again.|ಅಜ್ಜಿ ಹೇಳಿದ್ದನ್ನು ಮತ್ತೆ ನೋಡಿ.
Try it with family|ಮನೆಯವರ ಜೊತೆ ಪ್ರಯತ್ನಿಸಿ
Ask for water|ನೀರು ಕೇಳಿ
Count five objects together|ಒಟ್ಟಿಗೆ ಐದು ವಸ್ತು ಎಣಿಸಿ
Ask about someone’s day|ಯಾರನ್ನಾದರೂ ದಿನ ಹೇಗಿತ್ತು ಎಂದು ಕೇಳಿ
Can I have water?|ನೀರು ಸಿಗುತ್ತಾ?
One to five|ಒಂದರಿಂದ ಐದು
How was today?|ಇವತ್ತು ಹೇಗಿತ್ತು?
Hand the device to a parent. Did you practise together?|ಫೋನ್ ಅನ್ನು ಅಪ್ಪ ಅಥವಾ ಅಮ್ಮನಿಗೆ ಕೊಡಿ. ಒಟ್ಟಿಗೆ ಅಭ್ಯಾಸ ಮಾಡಿದಿರಾ?
Parent · Yes, we did|ಅಪ್ಪ/ಅಮ್ಮ · ಹೌದು, ಮಾಡಿದೆವು
Practise again|ಮತ್ತೆ ಅಭ್ಯಾಸ ಮಾಡಿ
Ask a parent to confirm|ಖಚಿತಪಡಿಸಲು ಅಪ್ಪ ಅಥವಾ ಅಮ್ಮನನ್ನು ಕೇಳಿ
Select a plot, then buy or move a decoration. Replaced items stay yours.|ಒಂದು ಜಾಗ ಆರಿಸಿ, ಆಮೇಲೆ ಅಲಂಕಾರ ಕೊಳ್ಳಿ ಅಥವಾ ಸರಿಸಿ. ಬದಲಿಸಿದ ವಸ್ತುಗಳು ನಿಮ್ಮ ಬಳಿಯೇ ಇರುತ್ತವೆ.
Move|ಸರಿಸಿ
Buy|ಕೊಳ್ಳಿ
Clear plot|ಜಾಗ ಖಾಲಿ ಮಾಡಿ
Win a new activity for 10 coins.|10 ನಾಣ್ಯಕ್ಕಾಗಿ ಹೊಸ ಚಟುವಟಿಕೆ ಗೆಲ್ಲಿ.
Journey|ಪ್ರಯಾಣ
Grammar|ವ್ಯಾಕರಣ
Story|ಕಥೆ
Catch|ಹಿಡಿಯಿರಿ
Quiz|ಪ್ರಶ್ನೆಗಳು
Talk|ಮಾತು
Bank|ಬ್ಯಾಂಕ್
Family|ಕುಟುಂಬ
Me|ನಾನು
TODAY'S GOAL|ಇವತ್ತಿನ ಗುರಿ
You restored the lost verse!|ಕಳೆದುಹೋದ ಪದ್ಯವನ್ನು ಮತ್ತೆ ತಂದಿರಿ!
Review|ಮರುಅಭ್ಯಾಸ
Open the scroll|ಸುರುಳಿ ತೆರೆಯಿರಿ
Open the scroll →|ಸುರುಳಿ ತೆರೆಯಿರಿ →
Open the scroll: {0}|ಸುರುಳಿ ತೆರೆಯಿರಿ: {0}
Read the scroll again|ಸುರುಳಿಯನ್ನು ಮತ್ತೆ ಓದಿ
Scroll sealed|ಸುರುಳಿ ಮುಚ್ಚಿದೆ
{0} lesson to go|ಇನ್ನು {0} ಪಾಠ ಬಾಕಿ
{0} lessons to go|ಇನ್ನು {0} ಪಾಠಗಳು ಬಾಕಿ
Play|ಆಡಿ
Tap Kili for a funny Tamil pep talk!|ಕಿಲಿಯನ್ನು ಮುಟ್ಟಿ, ತಮಾಷೆಯ ತಮಿಳು ಉತ್ಸಾಹ ಪಡೆಯಿರಿ!
Vanakkam! Poke my belly for Tamil wisdom — or gossip about Paatti! 🦜|ವಣಕ್ಕಂ! ತಮಿಳು ಜ್ಞಾನಕ್ಕೋ, ಅಜ್ಜಿಯ ಸುದ್ದಿಗೋ ನನ್ನ ಹೊಟ್ಟೆ ಮುಟ್ಟಿ! 🦜
Breaking news: your cousin still only says 'Okay Paatti'. You’re winning!|ತಾಜಾ ಸುದ್ದಿ: ನಿಮ್ಮ ಕಸಿನ್ ಇನ್ನೂ ‘ಓಕೆ ಪಾಟ್ಟಿ’ ಅಂತ ಮಾತ್ರ ಹೇಳುತ್ತಾರೆ. ನೀವೇ ಮುಂದೆ!
If you mix up ல, ள, and ழ, blame Tamil’s 2,000-year-old tongue twisters 😂|ல, ள, ழ ಗೊಂದಲವಾದರೆ, 2,000 ವರ್ಷದ ತಮಿಳು ನಾಲಿಗೆ ತಿರುವುಗಳನ್ನು ಬೈಯಿರಿ 😂
Zero textbook tears here — only filter kaapi & sambar energy ☕|ಇಲ್ಲಿ ಪುಸ್ತಕದ ಕಣ್ಣೀರಿಲ್ಲ, ಫಿಲ್ಟರ್ ಕಾಫಿ ಮತ್ತು ಸಾಂಬಾರ್ ಶಕ್ತಿ ಮಾತ್ರ ☕
Rule #1: Say it in Tanglish if stuck. Rule #2: Pet Kili for extra luck!|ನಿಯಮ 1: ಸಿಕ್ಕಿಕೊಂಡರೆ ಇಂಗ್ಲಿಷ್ ಬೆರೆಸಿದ ತಮಿಳಿನಲ್ಲಿ ಹೇಳಿ. ನಿಯಮ 2: ಅದೃಷ್ಟಕ್ಕೆ ಕಿಲಿಯನ್ನು ಮುದ್ದಿಸಿ!
One Tamil phrase on Sunday call = instant favourite grandchild upgrade 🏆|ಭಾನುವಾರದ ಫೋನಿನಲ್ಲಿ ಒಂದು ತಮಿಳು ಮಾತು = ತಕ್ಷಣ ಅಜ್ಜಿಯ ಮುದ್ದಿನ ಮೊಮ್ಮಗು 🏆
🔁 Memory Boost: {0} due phrase →|🔁 ನೆನಪಿಗೆ ಬಲ: {0} ಮಾತು ಬಾಕಿ →
🔁 Memory Boost: {0} due phrases →|🔁 ನೆನಪಿಗೆ ಬಲ: {0} ಮಾತುಗಳು ಬಾಕಿ →
More to play|ಇನ್ನಷ್ಟು ಆಟಗಳು
Kili’s Adventure|ಕಿಲಿಯ ಸಾಹಸ
Finish {0} to find the way here|ಇಲ್ಲಿಗೆ ದಾರಿ ಸಿಗಲು {0} ಮುಗಿಸಿ
So far: {0}|ಇಲ್ಲಿಯವರೆಗೆ: {0}
Guide|ಸಹಾಯ
START|ಶುರು
First Alphabets (Uyir)|ಮೊದಲ ಅಕ್ಷರಗಳು (ಸ್ವರಗಳು)
Everyday Letters & Words|ದಿನನಿತ್ಯದ ಅಕ್ಷರ ಮತ್ತು ಪದ
Form Phrases from Your Words|ನಿಮ್ಮ ಪದಗಳಿಂದ ಮಾತು ಕಟ್ಟಿ
The mountain land|ಬೆಟ್ಟಗಳ ನೆಲ
Pongal and festivals|ಪೊಂಗಲ್ ಮತ್ತು ಹಬ್ಬಗಳು
The forest land|ಕಾಡಿನ ನೆಲ
Call Paatti|ಅಜ್ಜಿಗೆ ಫೋನ್ ಮಾಡಿ
The river land|ನದಿಯ ನೆಲ
At the dining table|ಊಟದ ಸಮಯ
The sea land|ಸಮುದ್ರದ ನೆಲ
Poompuhar market|ಪೂಂಪುಹಾರ್ ಸಂತೆ
Coming home|ಮನೆಗೆ ಮರಳುವುದು
The dry land|ಒಣ ನೆಲ
Speak with confidence|ಧೈರ್ಯವಾಗಿ ಮಾತನಾಡಿ
Living Thirukkural|ಬದುಕಿನಲ್ಲಿ ತಿರುಕ್ಕುರಳ್
Step {0}|ಹಂತ {0}
SRS Review|ಮರುಅಭ್ಯಾಸ
📖 GUIDEBOOK|📖 ಸಹಾಯ ಪುಸ್ತಕ
{0} SENTENCES|{0} ವಾಕ್ಯ
Tap a sentence to hear it.|ವಾಕ್ಯ ಮುಟ್ಟಿ ಕೇಳಿ.
a (as in America)|ಅ (ಅಮ್ಮ ಪದದ ಅ ಹಾಗೆ)
aa (long a, as in father)|ಆ (ದೀರ್ಘ ಆ, ಆನೆ ಪದದ ಹಾಗೆ)
i (as in pin)|ಇ (ಇಲಿ ಪದದ ಹಾಗೆ)
u (as in put)|ಉ (ಉಪ್ಪು ಪದದ ಹಾಗೆ)
e (as in pen)|ಎ (ಎಲೆ ಪದದ ಹಾಗೆ, ಹ್ರಸ್ವ)
va (lower lip near the upper teeth, softer than English v)|ವ (ಕೆಳತುಟಿ ಮೇಲಿನ ಹಲ್ಲಿನ ಹತ್ತಿರ, ಮೆಲ್ಲಗೆ)
na (soft dental n)|ನ (ನಾಲಿಗೆ ಹಲ್ಲಿನ ಮೇಲೆ, ಮೃದು ನ)
tha (a clean t with the tongue on the upper teeth, no hiss)|ತ (ನಾಲಿಗೆ ಮೇಲಿನ ಹಲ್ಲಿನ ಮೇಲೆ, ಶುದ್ಧ ತ)
paa (ப + ா long vowel)|ಪಾ (ப + ா ದೀರ್ಘ ಸ್ವರ)
zha (curl tongue gently back)|ಳ* (ನಾಲಿಗೆಯನ್ನು ಮೆಲ್ಲಗೆ ಹಿಂದಕ್ಕೆ ಮಡಚಿ)
Uyir|ಸ್ವರ
Uyirmei|ಗುಣಿತಾಕ್ಷರ
Vowel {0}|ಸ್ವರ {0}
Consonant + a|ವ್ಯಂಜನ + ಅ
Long aa|ದೀರ್ಘ ಆ
Special Tamil Letter|ವಿಶೇಷ ತಮಿಳು ಅಕ್ಷರ
Sound: {0}|ಧ್ವನಿ: {0}
👆 Tap letter to hear & pop!|👆 ಅಕ್ಷರ ಮುಟ್ಟಿ ಕೇಳಿ!
Tap the letter for “{0}”|“{0}” ಅಕ್ಷರ ಮುಟ್ಟಿ
Meet the alphabet|ಅಕ್ಷರವನ್ನು ಭೇಟಿ ಮಾಡಿ
Spot the Tamil alphabet|ತಮಿಳು ಅಕ್ಷರ ಹುಡುಕಿ
Word with “{0}”|“{0}” ಇರುವ ಪದ
New phrase|ಹೊಸ ಮಾತು
{0} sentences to know|ತಿಳಿಯಬೇಕಾದ {0} ವಾಕ್ಯ
What does this mean?|ಇದರ ಅರ್ಥ ಏನು?
Ears up! What did you hear?|ಕಿವಿ ಚುರುಕಾಗಲಿ! ಏನು ಕೇಳಿಸಿತು?
Form the word from letters|ಅಕ್ಷರಗಳಿಂದ ಪದ ಕಟ್ಟಿ
Build the Tamil sentence|ತಮಿಳು ವಾಕ್ಯ ಕಟ್ಟಿ
Paatti is on the phone!|ಅಜ್ಜಿ ಫೋನಿನಲ್ಲಿದ್ದಾರೆ!
Mic check! Your turn to speak|ಮೈಕ್ ಪರೀಕ್ಷೆ! ಈಗ ಮಾತನಾಡುವ ಸರದಿ ನಿಮ್ಮದು
Fill in the missing word|ಕಾಣೆಯಾದ ಪದ ತುಂಬಿ
Fill in the missing letter|ಕಾಣೆಯಾದ ಅಕ್ಷರ ತುಂಬಿ
Match the following|ಜೋಡಿಸಿ
Write the letter|ಅಕ್ಷರ ಬರೆಯಿರಿ
Write it in Tamil|ತಮಿಳಿನಲ್ಲಿ ಬರೆಯಿರಿ
One more try|ಇನ್ನೊಂದು ಪ್ರಯತ್ನ
Listen first, then say it aloud once with me.|ಮೊದಲು ಕೇಳಿ, ಆಮೇಲೆ ನನ್ನ ಜೊತೆ ಒಮ್ಮೆ ಜೋರಾಗಿ ಹೇಳಿ.
No rush! We’ll meet this one again soon.|ಆತುರ ಇಲ್ಲ! ಇದು ಬೇಗ ಮತ್ತೆ ಸಿಗುತ್ತದೆ.
Tap the giant “{0}” card to hear it pop!|ದೊಡ್ಡ “{0}” ಕಾರ್ಡನ್ನು ಮುಟ್ಟಿ ಕೇಳಿ!
Which Tamil letter makes the sound “{0}”?|“{0}” ಧ್ವನಿ ಯಾವ ತಮಿಳು ಅಕ್ಷರದ್ದು?
Look! “{0}” starts the real word “{1}” ({2})!|ನೋಡಿ! “{1}” ({2}) ಪದ “{0}” ದಿಂದ ಶುರುವಾಗುತ್ತದೆ!
Look! “{0}” is in the real word “{1}” ({2})!|ನೋಡಿ! “{1}” ({2}) ಪದದಲ್ಲಿ “{0}” ಇದೆ!
Shhh — my feathers are tuned in! Tap stop when done.|ಶ್ಶ್, ನನ್ನ ಕಿವಿ ಸಿದ್ಧವಾಗಿದೆ! ಮುಗಿದ ಮೇಲೆ ನಿಲ್ಲಿಸಲು ಮುಟ್ಟಿ.
No peeking! Tell Paatti in Tamil.|ನೋಡಬಾರದು! ಅಜ್ಜಿಗೆ ತಮಿಳಿನಲ್ಲಿ ಹೇಳಿ.
Trrring! Pick up, it’s Paatti!|ಟ್ರಿಂಗ್! ಫೋನ್ ಎತ್ತಿ, ಅಜ್ಜಿ ಮಾಡಿದ್ದಾರೆ!
Speak in Tamil or Tanglish — Kili never judges an accent!|ತಮಿಳಿನಲ್ಲಿ ಹೇಳಿ, ಇಂಗ್ಲಿಷ್ ಬೆರೆತರೂ ಸರಿ. ಕಿಲಿ ಯಾವತ್ತೂ ಉಚ್ಚಾರ ನೋಡಿ ನಗುವುದಿಲ್ಲ!
Snap the letters in order to form “{0}” ({1})!|“{0}” ({1}) ಆಗುವ ಹಾಗೆ ಅಕ್ಷರಗಳನ್ನು ಕ್ರಮವಾಗಿ ಜೋಡಿಸಿ!
Tap the word tiles in Tamil order (verb usually comes last!).|ಪದಗಳನ್ನು ತಮಿಳಿನ ಕ್ರಮದಲ್ಲಿ ಮುಟ್ಟಿ. ಕನ್ನಡದಂತೆಯೇ ಕ್ರಿಯಾಪದ ಸಾಮಾನ್ಯವಾಗಿ ಕೊನೆಯಲ್ಲಿ ಬರುತ್ತದೆ!
Trace it, then hide it and write it yourself!|ಅದರ ಮೇಲೆ ತಿದ್ದಿ, ಆಮೇಲೆ ಮುಚ್ಚಿ ನೀವೇ ಬರೆಯಿರಿ!
Now put the word on the palm leaf!|ಈಗ ಪದವನ್ನು ತಾಳೆಗರಿಯ ಮೇಲೆ ಬರೆಯಿರಿ!
The sea washed a piece away! Which one fits?|ಸಮುದ್ರ ಒಂದು ತುಂಡನ್ನು ಕೊಚ್ಚಿಕೊಂಡು ಹೋಯಿತು! ಯಾವುದು ಹೊಂದುತ್ತದೆ?
Tap each sentence to hear it. You will use them next!|ಪ್ರತಿ ವಾಕ್ಯ ಮುಟ್ಟಿ ಕೇಳಿ. ಮುಂದೆ ಅವನ್ನೇ ಬಳಸುತ್ತೀರಿ!
Tap a Tamil word, then its meaning.|ಒಂದು ತಮಿಳು ಪದ ಮುಟ್ಟಿ, ಆಮೇಲೆ ಅದರ ಅರ್ಥ ಮುಟ್ಟಿ.
Tap Play Tamil (or Slow turtle) and catch the meaning.|“ತಮಿಳು ಕೇಳಿ” (ಅಥವಾ ನಿಧಾನದ ಆಮೆ) ಮುಟ್ಟಿ, ಅರ್ಥ ಹಿಡಿಯಿರಿ.
Good effort! It will come back in review.|ಒಳ್ಳೆಯ ಪ್ರಯತ್ನ! ಇದು ಮರುಅಭ್ಯಾಸದಲ್ಲಿ ಮತ್ತೆ ಬರುತ್ತದೆ.
All matched, first try!|ಮೊದಲ ಸಲಕ್ಕೇ ಎಲ್ಲ ಜೋಡಿಯೂ ಸರಿ!
All matched!|ಎಲ್ಲ ಜೋಡಿಯೂ ಸರಿ!
Sarvam heard: “{0}”|Sarvam ಗೆ ಕೇಳಿಸಿದ್ದು: “{0}”
Try once more! 🦜|ಇನ್ನೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ! 🦜
Plot twist! 😂|ಕಥೆಯಲ್ಲಿ ತಿರುವು! 😂
So close! 🦜|ತುಂಬಾ ಹತ್ತಿರ! 🦜
Letter “{0}” unlocked! Now let’s see a word with it.|“{0}” ಅಕ್ಷರ ತೆರೆಯಿತು! ಈಗ ಅದಿರುವ ಒಂದು ಪದ ನೋಡೋಣ.
That sound is “{0}” ({1}).|ಆ ಧ್ವನಿ “{0}” ({1}).
Good reading! Now let’s use them.|ಚೆನ್ನಾಗಿ ಓದಿದಿರಿ! ಈಗ ಬಳಸೋಣ.
Word & meaning unlocked!|ಪದ, ಅರ್ಥ ತೆರೆದವು!
Meaning: “{0}”.|ಅರ್ಥ: “{0}”.
The missing piece is “{0}”.|ಕಾಣೆಯಾದದ್ದು “{0}”.
Correct build: {0}|ಸರಿಯಾದ ರೂಪ: {0}
Good effort! Say it aloud once more — it will come back in review.|ಒಳ್ಳೆಯ ಪ್ರಯತ್ನ! ಇನ್ನೊಮ್ಮೆ ಜೋರಾಗಿ ಹೇಳಿ, ಇದು ಮರುಅಭ್ಯಾಸದಲ್ಲಿ ಮತ್ತೆ ಬರುತ್ತದೆ.
Certified Paatti Favourite 🏆|ಅಜ್ಜಿ ಮೆಚ್ಚಿದ ಮುದ್ದಿನ ಮೊಮ್ಮಗು 🏆
Filter Kaapi Legend ☕|ಫಿಲ್ಟರ್ ಕಾಫಿ ವೀರ ☕
Grandmaster of ழ 🦜|ழ ಮಹಾಗುರು 🦜
Sunday Call Superstar 📞|ಭಾನುವಾರದ ಫೋನ್ ತಾರೆ 📞
Sema! +{0} XP! 🎉|ಸೂಪರ್! +{0} XP! 🎉
Heard|ಕೇಳಿದ್ದು
Said|ಹೇಳಿದ್ದು
Wrote|ಬರೆದದ್ದು
later|ಆಮೇಲೆ
📞 Your Paatti lines are ready|📞 ಅಜ್ಜಿಗೆ ಹೇಳುವ ಮಾತುಗಳು ಸಿದ್ಧ
Back to Tamilakam trail 🌿|ತಮಿಳಗಂ ದಾರಿಗೆ ಹಿಂತಿರುಗಿ 🌿
Hear letter|ಅಕ್ಷರ ಕೇಳಿ
Play Tamil|ತಮಿಳು ಕೇಳಿ
In class / written|ತರಗತಿಯಲ್ಲಿ / ಬರಹದಲ್ಲಿ
At home (spoken)|ಮನೆಯಲ್ಲಿ (ಮಾತಿನಲ್ಲಿ)
Tap letter tiles below in order!|ಕೆಳಗಿನ ಅಕ್ಷರಗಳನ್ನು ಕ್ರಮವಾಗಿ ಮುಟ್ಟಿ!
Tap word tiles below in order!|ಕೆಳಗಿನ ಪದಗಳನ್ನು ಕ್ರಮವಾಗಿ ಮುಟ್ಟಿ!
Speak now! Tap to stop, or it stops after 8 seconds.|ಈಗ ಮಾತನಾಡಿ! ನಿಲ್ಲಿಸಲು ಮುಟ್ಟಿ, ಇಲ್ಲದಿದ್ದರೆ 8 ಸೆಕೆಂಡ್ ನಂತರ ತಾನೇ ನಿಲ್ಲುತ್ತದೆ.
Tap the mic and answer Paatti.|ಮೈಕ್ ಮುಟ್ಟಿ ಅಜ್ಜಿಗೆ ಉತ್ತರಿಸಿ.
Tap the mic and repeat the phrase.|ಮೈಕ್ ಮುಟ್ಟಿ ಮಾತನ್ನು ಮತ್ತೆ ಹೇಳಿ.
✓ Caught: {0}|✓ ಸಿಕ್ಕಿತು: {0}
Focus next on: {0}|ಮುಂದೆ ಇದರ ಮೇಲೆ ಗಮನ: {0}
No mic here — say it aloud and continue →|ಇಲ್ಲಿ ಮೈಕ್ ಇಲ್ಲ. ಜೋರಾಗಿ ಹೇಳಿ ಮುಂದುವರಿಯಿರಿ →
Voice offline — continue lesson →|ಧ್ವನಿ ಸಿಗುತ್ತಿಲ್ಲ. ಪಾಠ ಮುಂದುವರಿಸಿ →
Continue →|ಮುಂದುವರಿಯಿರಿ →
Got it! ✨|ಗೊತ್ತಾಯಿತು! ✨
Check|ಪರೀಕ್ಷಿಸಿ
Paatti is calling…|ಅಜ್ಜಿ ಫೋನ್ ಮಾಡುತ್ತಿದ್ದಾರೆ…
Paatti · on the call|ಅಜ್ಜಿ · ಫೋನಿನಲ್ಲಿ
How do you say “{0}”?|“{0}” ತಮಿಳಿನಲ್ಲಿ ಹೇಗೆ ಹೇಳುವುದು?
📞 Answer|📞 ಫೋನ್ ಎತ್ತಿ
Hello dear! It’s Grandma. Have you eaten? Now, how would you say this in Tamil?|ಹಲೋ ಚಿನ್ನ! ಅಜ್ಜಿ ಮಾತನಾಡುತ್ತಿದ್ದೇನೆ. ಊಟ ಆಯ್ತಾ? ಸರಿ, ಇದನ್ನು ತಮಿಳಿನಲ್ಲಿ ಹೇಗೆ ಹೇಳುತ್ತೀಯ?
Oh, you picked up! Are you well, sweetheart? Come on, say this in Tamil, let me hear!|ಓ, ಫೋನ್ ಎತ್ತಿದೆಯಾ! ಚೆನ್ನಾಗಿದ್ದೀಯಾ ಬಂಗಾರ? ಬಾ, ಇದನ್ನು ತಮಿಳಿನಲ್ಲಿ ಹೇಳು, ಕೇಳುತ್ತೇನೆ!
Dear, I called just to hear your voice. How would you say this? Tell me!|ಚಿನ್ನ, ನಿನ್ನ ಧ್ವನಿ ಕೇಳೋಣ ಅಂತ ಫೋನ್ ಮಾಡಿದೆ. ಇದನ್ನು ಹೇಗೆ ಹೇಳುತ್ತೀಯ? ಹೇಳು!
Forgotten your Grandma, sweetheart? Only joking! Let’s hear this in Tamil.|ಅಜ್ಜಿಯನ್ನು ಮರೆತುಬಿಟ್ಟೆಯಾ ಬಂಗಾರ? ತಮಾಷೆ ಮಾಡಿದೆ! ಇದನ್ನು ತಮಿಳಿನಲ್ಲಿ ಹೇಳು, ಕೇಳೋಣ.
AND THEN…|ಆಮೇಲೆ…
What happens next?|ಮುಂದೆ ಏನಾಗುತ್ತದೆ?
Back to the map|ನಕ್ಷೆಗೆ ಹಿಂತಿರುಗಿ
`;

export const toKannada = translator(moreIn(3) + KANNADA_TEXT, KANNADA_JOURNEY);
