import { MALAYALAM_JOURNEY } from "./malayalamJourney.ts";
import { moreIn } from "./moreText.ts";
import { translator } from "./translate.ts";

/**
 * The app in Malayalam. Every line is: English as the app says it | Malayalam. {0} and {1} stand for whatever changes.
 * Our own translations: a Malayalam speaker should check them before they are called final.
 */
export const MALAYALAM_TEXT = `
Close|അടയ്ക്കുക
Change avatar|കഥാപാത്രം മാറ്റുക
{0} left|{0} ബാക്കി
Complete a land to change your avatar.|കഥാപാത്രം മാറ്റാൻ ഒരു ദേശം പൂർത്തിയാക്കൂ.
Rajaraja Cholan|രാജരാജ ചോളൻ
Kundavai|കുന്ദവൈ
Rajendra Cholan|രാജേന്ദ്ര ചോളൻ
Velu Nachiyar|വേലു നാച്ചിയാർ
Thiruvalluvar|തിരുവള്ളുവർ
Pegan|പേഗൻ
Paari|പാരി
Karikalan|കരികാലൻ
Manimekalai|മണിമേഖല
Kannagi|കണ്ണകി
Avvaiyar|ഔവയാർ
Chola king who built the great temple at Thanjavur|തഞ്ചാവൂരിലെ വലിയ ക്ഷേത്രം പണിത ചോള രാജാവ്
Chola princess, Rajaraja’s wise elder sister|ചോള രാജകുമാരി, രാജരാജന്റെ ബുദ്ധിമതിയായ ചേച്ചി
Chola king whose fleet crossed the ocean|കടൽ കടന്ന കപ്പൽപ്പടയുള്ള ചോള രാജാവ്
Queen of Sivaganga who fought the East India Company|ഈസ്റ്റ് ഇന്ത്യാ കമ്പനിയോടു പൊരുതിയ ശിവഗംഗയിലെ റാണി
Poet of the Thirukkural|തിരുക്കുറളിന്റെ കവി
Hill chief who gave his shawl to a peacock|മയിലിന് സ്വന്തം പുതപ്പു കൊടുത്ത മലനാട്ടു തലവൻ
Chief who gave his chariot to a jasmine vine|മുല്ലവള്ളിക്ക് സ്വന്തം തേരു കൊടുത്ത തലവൻ
Early Chola king linked to the Kallanai dam|കല്ലണൈ അണക്കെട്ടുമായി പേരു ചേർന്ന ആദ്യകാല ചോള രാജാവ്
Epic heroine who fed the hungry|വിശന്നവരെ ഊട്ടിയ ഇതിഹാസ നായിക
Epic heroine who stood up to a king for justice|നീതിക്കായി രാജാവിനെ നേരിട്ട ഇതിഹാസ നായിക
Beloved poet, adviser to chiefs|പ്രിയപ്പെട്ട കവയിത്രി, തലവന്മാരുടെ ഉപദേശക
Meet them in {0}|ഇവരെ {0} യിൽ കാണാം
Talk with your family in Tamil|കുടുംബത്തോട് തമിഴിൽ സംസാരിക്കൂ
Practise real conversations aloud. Pesalam hears what you say and helps you fix it. You don’t need to know Tamil letters.|യഥാർത്ഥ സംഭാഷണങ്ങൾ ഉറക്കെ പറഞ്ഞു പഠിക്കൂ. പേസലാം നിങ്ങൾ പറയുന്നത് കേട്ട് തിരുത്താൻ സഹായിക്കും. തമിഴ് അക്ഷരങ്ങൾ അറിയേണ്ടതില്ല.
Start speaking Tamil|തമിഴ് സംസാരിച്ചു തുടങ്ങൂ
Free, with no sign-up.|സൗജന്യം, സൈൻ അപ്പ് വേണ്ട.
Hear Paatti|അമ്മൂമ്മ പറയുന്നത് കേൾക്കൂ
You can answer|നിങ്ങൾക്ക് ഇങ്ങനെ പറയാം
I already have a profile|എനിക്ക് മുമ്പേ പ്രൊഫൈൽ ഉണ്ട്
When you speak, your recording goes to Sarvam to be turned into text.|നിങ്ങൾ സംസാരിക്കുമ്പോൾ, റെക്കോർഡിംഗ് എഴുത്താക്കി മാറ്റാൻ Sarvam ലേക്ക് അയയ്ക്കുന്നു.
Mom|അമ്മ
Dad|അച്ഛൻ
Squirrel|അണ്ണാൻ
Rice|അരി
Love|സ്നേഹം
Goat|ആട്
Turtle|ആമ
River / Six|നദി / ആറ്
Owl|മൂങ്ങ
Banyan tree|ആൽമരം
Leaf|ഇല
Idli|ഇഡ്ഡലി
Sweet|മധുരം
Thunder|ഇടി
Night|രാത്രി
Housefly|ഈച്ച
Spear|കുന്തം
Wetness|ഈർപ്പം
Date palm|ഈന്തപ്പന
Generosity|ഉദാരത
Salt|ഉപ്പ്
Food|ഭക്ഷണം
World|ലോകം
Lip|ചുണ്ട്
Clothes|ഉടുപ്പ്
Swing|ഊഞ്ഞാൽ
Needle|സൂചി
Town / Village|നാട്
Pickle|അച്ചാർ
Purple|ഊതനിറം
Mouse|എലി
Ant|ഉറുമ്പ്
Lemon|ചെറുനാരങ്ങ
Eight|എട്ട്
Oil|എണ്ണ
Ladder|ഏണി
Lake|തടാകം
Seven|ഏഴ്
Cardamom|ഏലക്ക
Plough|കലപ്പ
One|ഒന്ന്
Camel|ഒട്ടകം
Sound|ശബ്ദം
Light|വെളിച്ചം
Nine|ഒമ്പത്
Boat|ഓടം
Wolf|ചെന്നായ
Running|ഓട്ടം
Palm leaf|താളിയോല
Painting|ചിത്രം
Five|അഞ്ച്
Fifty|അമ്പത്
Doubt|സംശയം
Five people|അഞ്ചുപേർ
Tamil month (Oct–Nov)|തമിഴ് മാസം (ഒക്ടോബർ–നവംബർ)
Poetess Avvaiyar|കവയിത്രി ഔവയാർ
Medicine|മരുന്ന്
Jealousy|അസൂയ
Avvai|ഔവൈ
ஆ is அ with a curled tail, dragging out the sound.|ஆ എന്നാൽ ചുരുണ്ട വാലുള്ള அ, അത് ശബ്ദം നീട്ടുന്നു.
ஈ looks like a buzzing fly’s wings. Hold it: “eeee!”|ஈ പറക്കുന്ന ഈച്ചയുടെ ചിറകുപോലെ. നീട്ടൂ: “ഈഈഈ!”
ஊ adds a seat on top (ள), like swinging long on an ஊஞ்சல்.|ஊ തലയിൽ ഒരു ഇരിപ്പിടം (ள) വെച്ചിരിക്കുന്നു, ஊஞ்சல் ൽ നീട്ടി ആടുന്നതുപോലെ.
ஏ drops a long leg straight down, like a tall ladder.|ஏ നീണ്ട ഏണിപോലെ ഒരു കാൽ നേരെ താഴേക്ക് ഇറക്കുന്നു.
ஓ adds a wave loop at the bottom, like a boat on water.|ஓ താഴെ ഒരു തിരച്ചുഴി ചേർക്കുന്നു, വെള്ളത്തിലെ ഓടം പോലെ.
A wavy shape with no short twin. Always 2 beats.|തിരപോലുള്ള രൂപം, ഇതിന് ഹ്രസ്വ ജോഡിയില്ല. എപ്പോഴും 2 താളം.
ஒ and ள standing together. Always 2 beats.|ஒ യും ள യും അടുത്തടുത്ത് നിൽക്കുന്നു. എപ്പോഴും 2 താളം.
5 vowels are short: 1 beat. 7 vowels are long: 2 beats.|5 സ്വരങ്ങൾ ഹ്രസ്വം: 1 താളം. 7 സ്വരങ്ങൾ ദീർഘം: 2 താളം.
Short · 1 beat|ഹ്രസ്വം · 1 താളം
Long · 2 beats|ദീർഘം · 2 താളം
short · 1 beat|ഹ്രസ്വം · 1 താളം
long · 2 beats|ദീർഘം · 2 താളം
Listen: first the short one, then the long one. Now try again.|കേൾക്കൂ: ആദ്യം ഹ്രസ്വം, പിന്നെ ദീർഘം. ഇനി വീണ്ടും ശ്രമിക്കൂ.
This one has no short twin. Listen to it stretch, then try again.|ഇതിന് ഹ്രസ്വ ജോഡിയില്ല. അത് നീളുന്നത് കേട്ട് വീണ്ടും ശ്രമിക്കൂ.
Listen to the word. Is the first sound short or long?|വാക്ക് കേൾക്കൂ. ആദ്യ ശബ്ദം ഹ്രസ്വമോ ദീർഘമോ?
Which one is its long twin?|ഇതിന്റെ ദീർഘ ജോഡി ഏതാണ്?
Curveball! Which vowel has NO short twin?|കുഴപ്പിക്കുന്ന ചോദ്യം! ഹ്രസ്വ ജോഡിയില്ലാത്ത സ്വരം ഏതാണ്?
Look for one of the two solo heroes.|ഒറ്റയ്ക്കുള്ള രണ്ടു വീരന്മാരിൽ ഒരാളെ കണ്ടെത്തൂ.
👂 Ear Duel|👂 ചെവിപ്പോര്
🧱 Word Builder|🧱 വാക്കുണ്ടാക്കൽ
🔎 Tail Spotter|🔎 വാൽ കണ്ടെത്തൽ
🪣 Bucket Sort|🪣 തൊട്ടിക്കളി
🎙️ Echo Check|🎙️ പ്രതിധ്വനി പരീക്ഷ
Start with அ and ஆ →|அ, ஆ എന്നിവയിൽ തുടങ്ങൂ →
🎙️ Now you say them →|🎙️ ഇനി നിങ്ങൾ പറയൂ →
🎙️ Say {0} and {1}|🎙️ {0}, {1} എന്നിവ പറയൂ
Vowels · Beat & Stretch|സ്വരങ്ങൾ · താളവും നീട്ടലും
12 vowels|12 സ്വരങ്ങൾ
Next pair →|അടുത്ത ജോഡി →
Meet the heroes →|വീരന്മാരെ കാണൂ →
{0} →|{0} →
அருமை! 12 Vowels Mastered!|அருமை! 12 സ്വരങ്ങളും നിങ്ങൾ പഠിച്ചു!
5 Twins + 2 Heroes = 12 Vowels|5 ജോഡി + 2 വീരന്മാർ = 12 സ്വരങ്ങൾ
🪙 Reward saved in your bank.|🪙 സമ്മാനം നിങ്ങളുടെ ബാങ്കിലെത്തി.
Good practice!|നല്ല പരിശീലനം!
Play again for a new set of words.|പുതിയ വാക്കുകൾക്കായി വീണ്ടും കളിക്കൂ.
Back to grammar|വ്യാകരണത്തിലേക്ക് മടങ്ങൂ
On to the consonants →|ഇനി വ്യഞ്ജനങ്ങളിലേക്ക് →
🔁 Play the games again|🔁 കളികൾ വീണ്ടും കളിക്കൂ
Beat & Stretch|താളവും നീട്ടലും
உயிரெழுத்துகள் · 12 vowels|உயிரெழுத்துகள் · 12 സ്വരങ്ങൾ
குறில் · Tap|குறில் · തൊടൂ
நெடில் · Press and hold|நெடில் · അമർത്തിപ്പിടിക്കൂ
🦸 Two solo heroes: no short twin|🦸 ഒറ്റയ്ക്കുള്ള രണ്ടു വീരന്മാർ: ഹ്രസ്വ ജോഡിയില്ല
THE RULE|നിയമം
HOLD · 2 beats|പിടിക്കൂ · 2 താളം
TAP · 1 beat|തൊടൂ · 1 താളം
📜 Book Tamil|📜 പുസ്തകത്തിലെ തമിഴ്
🧠 REMEMBER IT|🧠 ഓർത്തുവെക്കൂ
Keep holding {0} until the bar is full.|പട്ട നിറയുന്നതുവരെ {0} പിടിച്ചുനിൽക്കൂ.
Hear them side by side|രണ്ടും അടുത്തടുത്ത് കേൾക്കൂ
Hear both heroes|രണ്ടു വീരന്മാരെയും കേൾക്കൂ
🦸 The two solo heroes|🦸 ഒറ്റയ്ക്കുള്ള രണ്ടു വീരന്മാർ
No short twin. Always hold for 2 beats.|ഹ്രസ്വ ജോഡിയില്ല. എപ്പോഴും 2 താളം പിടിക്കൂ.
SAY {0} OF {1}  ·  ⭐ {2}|{1} ൽ {0} പറയൂ  ·  ⭐ {2}
ROUND {0} OF {1}  ·  ⭐ {2}|{1} ൽ {0} ആം റൗണ്ട്  ·  ⭐ {2}
🔊 Listen first|🔊 ആദ്യം കേൾക്കൂ
🔊 Hear it again|🔊 വീണ്ടും കേൾക്കൂ
How long was that sound?|ആ ശബ്ദത്തിന് എത്ര നീളമുണ്ടായിരുന്നു?
Which vowel is missing?|ഏത് സ്വരമാണ് കാണാത്തത്?
Next game →|അടുത്ത കളി →
Next round →|അടുത്ത റൗണ്ട് →
Next →|അടുത്തത് →
Finish →|പൂർത്തിയാക്കൂ →
{0} is {1}.|{0} എന്നാൽ {1}.
{0} is {1}. It will come back.|{0} എന്നാൽ {1}. ഇത് വീണ്ടും വരും.
{0}: {1}|{0}: {1}
{0} is a solo hero. Always 2 beats.|{0} ഒറ്റയ്ക്കുള്ള വീരനാണ്. എപ്പോഴും 2 താളം.
{0} OF 12 SORTED  ·  ⏱️ {1}s|12 ൽ {0} തരംതിരിച്ചു  ·  ⏱️ {1} സെ
🪣 All 12 in {0}s!|🪣 {0} സെക്കൻഡിൽ 12 ഉം!
Tap the bucket it belongs in.|അത് ചേരുന്ന തൊട്ടിയിൽ തൊടൂ.
5 short and 7 long.|5 ഹ്രസ്വം, 7 ദീർഘം.
Short|ഹ്രസ്വം
Long|ദീർഘം
PAIR {0} OF {1}|{1} ൽ {0} ആം ജോഡി
Now say both: one short, then one long.|ഇനി രണ്ടും പറയൂ: ഒരു ഹ്രസ്വം, പിന്നെ ഒരു ദീർഘം.
Listening… tap to stop.|കേൾക്കുന്നു… നിർത്താൻ തൊടൂ.
Measuring your beats…|നിങ്ങളുടെ താളം അളക്കുന്നു…
Working out what you said…|നിങ്ങൾ പറഞ്ഞത് മനസ്സിലാക്കുന്നു…
Kili measures how long you hold each sound. Your ear checks the vowel.|ഓരോ ശബ്ദവും എത്ര നേരം പിടിക്കുന്നുവെന്ന് കിളി അളക്കും. സ്വരം നിങ്ങളുടെ ചെവി പരിശോധിക്കും.
🤫 Quiet mode: skip speaking|🤫 നിശ്ശബ്ദ രീതി: സംസാരം ഒഴിവാക്കൂ
🤫 Quiet mode|🤫 നിശ്ശബ്ദ രീതി
Skip this one|ഇത് ഒഴിവാക്കൂ
▶ Hear yourself|▶ നിങ്ങളുടെ ശബ്ദം കേൾക്കൂ
Tap the mic and say only {0}.|മൈക്കിൽ തൊട്ട് {0} മാത്രം പറയൂ.
Tap the mic and say it.|മൈക്കിൽ തൊട്ട് പറയൂ.
Kili heard: {0}|കിളി കേട്ടത്: {0}
Kili listened|കിളി കേട്ടു
It starts with {0}.|ഇത് {0} ൽ തുടങ്ങുന്നു.
Well said!|നന്നായി പറഞ്ഞു!
Not quite. Listen once more, then try again.|ശരിയായില്ല. ഒന്നുകൂടി കേട്ട് വീണ്ടും ശ്രമിക്കൂ.
I did not hear you. Move closer and try again.|നിങ്ങളുടെ ശബ്ദം കേട്ടില്ല. അടുത്തു വന്ന് വീണ്ടും ശ്രമിക്കൂ.
I heard one sound. Leave a small gap between the two.|ഒരു ശബ്ദമേ കേട്ടുള്ളൂ. രണ്ടിനുമിടയിൽ ചെറിയ ഇടവേള വിടൂ.
Short, then long. You have the beat!|ഹ്രസ്വം, പിന്നെ ദീർഘം. താളം കിട്ടി!
Hold the second one longer: two full beats.|രണ്ടാമത്തേത് കൂടുതൽ നീട്ടൂ: മുഴുവൻ രണ്ടു താളം.
I could not hear that. Try again, or skip.|അത് കേട്ടില്ല. വീണ്ടും ശ്രമിക്കൂ, അല്ലെങ്കിൽ ഒഴിവാക്കൂ.
I could not catch a single vowel. Say only {0}.|ഒരു സ്വരവും വ്യക്തമായി കേട്ടില്ല. {0} മാത്രം പറയൂ.
That sounded like {0}. Listen to {1}, then try again.|അത് {0} പോലെ കേട്ടു. {1} കേട്ട് വീണ്ടും ശ്രമിക്കൂ.
{0} or {1}|{0} അല്ലെങ്കിൽ {1}
Right sound, but too short. Hold {0} for 2 beats.|ശബ്ദം ശരി, പക്ഷേ തീരെ ചെറുത്. {0} 2 താളം പിടിക്കൂ.
Right sound, but too long. Say {0} in 1 quick beat.|ശബ്ദം ശരി, പക്ഷേ നീണ്ടുപോയി. {0} 1 താളത്തിൽ വേഗം പറയൂ.
Good beat! I could only check the length this time.|താളം നന്നായി! ഇത്തവണ നീളം മാത്രമേ പരിശോധിക്കാൻ കഴിഞ്ഞുള്ളൂ.
Good! {0} and {1} sound alike to me, so the word will prove it.|നന്നായി! {0}, {1} എന്നിവ എനിക്ക് ഒരുപോലെ കേൾക്കുന്നു, വാക്ക് അത് തെളിയിക്കും.
I heard the sound of {0}.|{0} എന്ന ശബ്ദം ഞാൻ കേട്ടു.
I heard {0}!|{0} ഞാൻ കേട്ടു!
This recording could not be read. Try again, or skip.|ഈ റെക്കോർഡിങ് വായിക്കാൻ കഴിഞ്ഞില്ല. വീണ്ടും ശ്രമിക്കൂ, അല്ലെങ്കിൽ ഒഴിവാക്കൂ.
The mic is off. Allow the microphone for this app in your phone's Settings, then tap the mic again.|മൈക്ക് ഓഫാണ്. ഫോണിന്റെ സെറ്റിങ്സിൽ ഈ ആപ്പിന് മൈക്ക് അനുവദിക്കൂ, എന്നിട്ട് മൈക്കിൽ വീണ്ടും തൊടൂ.
The mic is blocked here. Allow the microphone for this page, or open it in Chrome or Safari, then tap the mic again.|ഇവിടെ മൈക്ക് തടഞ്ഞിരിക്കുന്നു. ഈ പേജിന് മൈക്ക് അനുവദിക്കൂ, അല്ലെങ്കിൽ Chrome അല്ലെങ്കിൽ Safari യിൽ തുറക്കൂ, എന്നിട്ട് മൈക്കിൽ വീണ്ടും തൊടൂ.
No audio captured. Tap the mic and try again.|ശബ്ദമൊന്നും റെക്കോർഡായില്ല. മൈക്കിൽ തൊട്ട് വീണ്ടും ശ്രമിക്കൂ.
Too many voice requests. Wait a moment and try again.|ഒരുപാട് ശബ്ദ അഭ്യർത്ഥനകൾ വന്നു. അൽപം കാത്ത് വീണ്ടും ശ്രമിക്കൂ.
Did not catch any speech. Try speaking closer to the mic.|സംസാരം കേട്ടില്ല. മൈക്കിനടുത്ത് സംസാരിച്ചുനോക്കൂ.
Watch|കാണൂ
Learn|പഠിക്കൂ
Choose|തിരഞ്ഞെടുക്കൂ
Act|അഭിനയിക്കൂ
Write|എഴുതൂ
Watch the scene. You are the one with the red bag.|രംഗം കാണൂ. ചുവന്ന സഞ്ചിയുള്ളയാൾ നിങ്ങളാണ്.
Hear your line, tap each word, then say it.|നിങ്ങളുടെ വാചകം കേൾക്കൂ, ഓരോ വാക്കിലും തൊടൂ, എന്നിട്ട് പറയൂ.
What will you answer?|നിങ്ങൾ എന്തു മറുപടി പറയും?
Say your line. Your character will speak it.|നിങ്ങളുടെ വാചകം പറയൂ. നിങ്ങളുടെ കഥാപാത്രം അത് പറയും.
One word from this scene, in your own hand.|ഈ രംഗത്തിലെ ഒരു വാക്ക്, നിങ്ങളുടെ കൈപ്പടയിൽ.
Arriving at Grandma’s|അമ്മൂമ്മയുടെ വീട്ടിലെത്തുന്നു
greet Grandma and settle in|അമ്മൂമ്മയോട് നമസ്കാരം പറഞ്ഞ് വീട്ടിൽ കയറുക
Come in, dear! How are you?|അകത്തു വാ കണ്ണേ! സുഖമാണോ?
I am well, Grandma|എനിക്ക് സുഖമാണ് അമ്മൂമ്മേ
How was the journey?|യാത്ര എങ്ങനെയുണ്ടായിരുന്നു?
It was good, I am a little tired|നന്നായിരുന്നു, അൽപം ക്ഷീണമുണ്ട്
Do you want water or coffee?|വെള്ളം വേണോ, കാപ്പി വേണോ?
Please give me water, Grandma|വെള്ളം തരൂ അമ്മൂമ്മേ
How many days will you stay?|എത്ര ദിവസം ഉണ്ടാകും?
I will stay ten days|പത്തു ദിവസം ഉണ്ടാകും
Please give me water|വെള്ളം തരൂ
Please give me coffee|കാപ്പി തരൂ
Please give me milk|പാൽ തരൂ
water|വെള്ളം
Evening in Grandma’s village. Paatti stands at her door, watching the road. A small figure with a big bag comes round the corner…|അമ്മൂമ്മയുടെ ഗ്രാമത്തിൽ സന്ധ്യ. അമ്മൂമ്മ വാതിൽക്കൽ നിന്ന് വഴിയിലേക്ക് നോക്കുന്നു. വലിയ സഞ്ചിയുമായി ഒരു ചെറിയ രൂപം വളവു തിരിഞ്ഞു വരുന്നു…
Paatti’s face lights up. She opens her arms.|അമ്മൂമ്മയുടെ മുഖം വിടരുന്നു. അവർ കൈകൾ നീട്ടുന്നു.
You put your palms together and greet her.|നിങ്ങൾ കൈകൂപ്പി നമസ്കരിക്കുന്നു.
She leads you inside and rests a hand on your head.|അവർ നിങ്ങളെ അകത്തേക്ക് കൊണ്ടുപോയി തലയിൽ കൈവെക്കുന്നു.
You let your shoulders drop.|നിങ്ങളുടെ തോളുകൾ അയയുന്നു.
She holds out a brass tumbler.|അവർ ഒരു പിച്ചള ഗ്ലാസ് നീട്ടുന്നു.
You reach for the water.|നിങ്ങൾ വെള്ളത്തിനായി കൈ നീട്ടുന്നു.
She is already planning what to cook.|എന്തു പാചകം ചെയ്യണമെന്ന് അവർ ഇപ്പോഴേ ആലോചിക്കുന്നു.
You show her with your fingers.|നിങ്ങൾ വിരൽ കൊണ്ട് കാണിക്കുന്നു.
Paatti claps her hands. Ten days! She is already soaking rice for the dosai.|അമ്മൂമ്മ കൈകൊട്ടുന്നു. പത്തു ദിവസം! ദോശയ്ക്ക് അരി കുതിർക്കാൻ തുടങ്ങിക്കഴിഞ്ഞു.
அருமை! You did it!|அருமை! നിങ്ങൾ സാധിച്ചു!
In Tamil, you can now {0}.|ഇപ്പോൾ തമിഴിൽ നിങ്ങൾക്ക് ഇതറിയാം: {0}.
After this scene you can {0} in Tamil.|ഈ രംഗം കഴിഞ്ഞാൽ തമിഴിൽ നിങ്ങൾക്ക് ഇതറിയാം: {0}.
🪙 +{0} kaasu saved|🪙 +{0} കാശ് ചേർത്തു
{0}/{1} said aloud|{0}/{1} ഉറക്കെ പറഞ്ഞു
SAME SENTENCE, NEW WORDS|അതേ വാക്യം, പുതിയ വാക്കുകൾ
Tap to hear, then say it. Change one word and you can say much more.|തൊട്ട് കേൾക്കൂ, എന്നിട്ട് പറയൂ. ഒരു വാക്ക് മാറ്റിയാൽ ഇനിയും ഒരുപാട് പറയാം.
All conversations|എല്ലാ സംഭാഷണങ്ങളും
You|നിങ്ങൾ
Paatti|അമ്മൂമ്മ
YOU SAY|നിങ്ങൾ പറയുന്നത്
YOU WANT TO SAY|നിങ്ങൾക്ക് പറയേണ്ടത്
🔊 Hear it|🔊 കേൾക്കൂ
🐢 Slowly|🐢 പതുക്കെ
🐢 மெதுவா பேசுங்க · Slower, please|🐢 மெதுவா பேசுங்க · പതുക്കെ സംസാരിക്കൂ
✕ This means “{0}”|✕ ഇതിന്റെ അർത്ഥം “{0}”
💡 Show me the Tamil|💡 തമിഴ് കാണിക്കൂ
Listening with Sarvam…|Sarvam കേൾക്കുന്നു…
Heard: “{0}”|കേട്ടത്: “{0}”
Speak now. Tap to stop.|ഇനി സംസാരിക്കൂ. നിർത്താൻ തൊടൂ.
Tap the mic and reply.|മൈക്കിൽ തൊട്ട് മറുപടി പറയൂ.
👂 Hear yourself|👂 നിങ്ങളുടെ ശബ്ദം കേൾക്കൂ
▶ Open the curtain|▶ തിരശ്ശീല ഉയർത്തൂ
▶ Play|▶ തുടങ്ങൂ
⏸ Pause|⏸ നിർത്തൂ
↶ Back|↶ പിന്നോട്ട്
Learn my lines →|എന്റെ വാചകങ്ങൾ പഠിക്കാം →
Now I’ll choose →|ഇനി ഞാൻ തിരഞ്ഞെടുക്കാം →
Act the scene →|രംഗം അഭിനയിക്കൂ →
Write a word →|ഒരു വാക്ക് എഴുതൂ →
I can’t use the mic now|ഇപ്പോൾ മൈക്ക് ഉപയോഗിക്കാൻ പറ്റില്ല
Say it aloud with the voice.|ശബ്ദത്തിനൊപ്പം ഉറക്കെ പറയൂ.
Skip writing for now|ഇപ്പോൾ എഴുത്ത് വേണ്ട
Good try. Come back any time to write it again.|നല്ല ശ്രമം. എപ്പോൾ വേണമെങ്കിലും വന്ന് വീണ്ടും എഴുതൂ.
You wrote it yourself!|നിങ്ങൾ തന്നെ എഴുതി!
You got it!|ശരിയായി പറഞ്ഞു!
You’re getting closer.|അടുത്തെത്തുന്നുണ്ട്.
Let’s listen and try again.|വരൂ, കേട്ട് വീണ്ടും ശ്രമിക്കാം.
No speech detected — tap the mic and speak clearly.|സംസാരം കേട്ടില്ല — മൈക്കിൽ തൊട്ട് വ്യക്തമായി സംസാരിക്കൂ.
Spot on! Kili heard you loud and clear.|കൃത്യം! കിളി വ്യക്തമായി കേട്ടു.
Word understood! Kili wrote it with {0}. Listen once more for {1}.|വാക്ക് മനസ്സിലായി! കിളി അത് {0} ഉപയോഗിച്ചാണ് എഴുതിയത്. {1} നായി ഒന്നുകൂടി കേൾക്കൂ.
Understood! Good Tamil effort. Try emphasizing: {0}.|മനസ്സിലായി! തമിഴിൽ നല്ല ശ്രമം. ഇതിന് അൽപം ഊന്നൽ കൊടുക്കൂ: {0}.
Understood! Good Tamil effort.|മനസ്സിലായി! തമിഴിൽ നല്ല ശ്രമം.
So close! Kili heard “{0}”. Listen slowly for {1}, then try again.|വളരെ അടുത്ത്! കിളി കേട്ടത് “{0}”. {1} നായി പതുക്കെ കേട്ട് വീണ്ടും ശ്രമിക്കൂ.
Almost there — tap Listen slowly, then try saying it once more.|ഏതാണ്ട് എത്തി — പതുക്കെ കേൾക്കൂ, എന്നിട്ട് ഒന്നുകൂടി പറയൂ.
✍️ Open the writing page|✍️ എഴുതാനുള്ള പേജ് തുറക്കൂ
🧠 Write it from memory|🧠 ഓർമ്മയിൽ നിന്ന് എഴുതൂ
✍️ Write  {0}|✍️ {0} എഴുതൂ
Look at every loop, line and dot. Does yours match?|ഓരോ ചുഴിയും വരയും പുള്ളിയും നോക്കൂ. നിങ്ങളുടേതും അങ്ങനെ തന്നെയാണോ?
✓ Beautiful! You wrote it the right way.|✓ മനോഹരം! ശരിയായ രീതിയിൽ എഴുതി.
Watch how it is written…|ഇത് എഴുതുന്നത് എങ്ങനെയെന്ന് കാണൂ…
Now you! Listen, picture it, then write it.|ഇനി നിങ്ങളുടെ ഊഴം! കേട്ട്, മനസ്സിൽ കണ്ട്, എഴുതൂ.
Copy the letter.|അക്ഷരം നോക്കി എഴുതൂ.
Tap the green dot to add the dot.|പുള്ളിയിടാൻ പച്ച പുള്ളിയിൽ തൊടൂ.
Stroke {0} of {1} · {2}|{1} ൽ {0} ആം വര · {2}
Keep going {0}|തുടരൂ {0}
Start at the green dot, go {0}|പച്ച പുള്ളിയിൽ തുടങ്ങി {0} പോകൂ
down ↓|താഴേക്ക് ↓
up ↑|മുകളിലേക്ക് ↑
right →|വലത്തേക്ക് →
left ←|ഇടത്തേക്ക് ←
up and right ↗|മുകളിലേക്കും വലത്തേക്കും ↗
up and left ↖|മുകളിലേക്കും ഇടത്തേക്കും ↖
down and right ↘|താഴേക്കും വലത്തേക്കും ↘
down and left ↙|താഴേക്കും ഇടത്തേക്കും ↙
along the arrows|അമ്പുകൾക്കൊപ്പം
Put your finger on the green dot.|പച്ച പുള്ളിയിൽ വിരൽ വെക്കൂ.
Come back to the green dot and follow the arrows.|പച്ച പുള്ളിയിലേക്ക് മടങ്ങി അമ്പുകൾ പിന്തുടരൂ.
Model|മാതൃക
Write here|ഇവിടെ എഴുതൂ
Try again|വീണ്ടും ശ്രമിക്കൂ
Yes! Finish →|അതെ! പൂർത്തിയാക്കൂ →
Yes, it matches →|അതെ, ഒരുപോലെയുണ്ട് →
Write again|വീണ്ടും എഴുതൂ
🔊 Hear|🔊 കേൾക്കൂ
▶ Show me|▶ കാണിക്കൂ
Clear|മായ്ക്കൂ
Compare|താരതമ്യം ചെയ്യൂ
Good effort! Practise this one later →|നല്ല ശ്രമം! ഇത് പിന്നീട് പരിശീലിക്കൂ →
Who will you travel as?|നിങ്ങൾ ആരായി യാത്ര ചെയ്യും?
Choose a figure from Tamil history. You can change after you complete a whole land.|തമിഴ് ചരിത്രത്തിൽ നിന്ന് ഒരാളെ തിരഞ്ഞെടുക്കൂ. ഒരു ദേശം മുഴുവൻ പൂർത്തിയാക്കിയാൽ മാറ്റാം.
This is me →|ഇത് ഞാൻ തന്നെ →
Choose a figure|ഒരാളെ തിരഞ്ഞെടുക്കൂ
Follow the footprints →|കാൽപ്പാടുകൾ പിന്തുടരൂ →
And then?|എന്നിട്ട്?
Skip|ഒഴിവാക്കൂ
Legend says the sea once swallowed the first great academies of Tamil poets, and every poem inside them.|തമിഴ് കവികളുടെ ആദ്യത്തെ മഹാസഭകളെയും അവയിലെ ഓരോ കവിതയെയും ഒരിക്കൽ കടൽ വിഴുങ്ങിയെന്ന് ഐതിഹ്യം പറയുന്നു.
One palm leaf floated free. Tonight Kili found it in Paatti’s old trunk. It is wet. It has been dry for fifty years.|ഒരു താളിയോല ഒഴുകി രക്ഷപ്പെട്ടു. ഇന്നു രാത്രി കിളി അത് അമ്മൂമ്മയുടെ പഴയ പെട്ടിയിൽ കണ്ടെത്തി. അത് നനഞ്ഞിരിക്കുന്നു. അമ്പതു വർഷമായി അത് ഉണങ്ങിയിരുന്നതാണ്.
The words on it are washing away. Each of the five thinai, the lands of the old poems, still remembers one of them.|അതിലെ വാക്കുകൾ മാഞ്ഞുപോകുന്നു. പഴയ കവിതകളിലെ അഞ്ചു തിണകളിൽ ഓരോന്നിനും ഇപ്പോഴും ഓരോ വാക്ക് ഓർമ്മയുണ്ട്.
And beside the trunk: small, wet footprints, leading out of the door…|പെട്ടിക്കരികിൽ: ചെറിയ, നനഞ്ഞ കാൽപ്പാടുകൾ, വാതിലിനു പുറത്തേക്ക് പോകുന്നു…
Fly|ഈച്ച
Heart|ഹൃദയം
Clothing|വസ്ത്രം
Town|നാട്
Sir|സാർ
Poet Avvaiyar|കവയിത്രി ഔവയാർ
Envy|കുശുമ്പ്
Older sister|ചേച്ചി
Page|താൾ
Nose|മൂക്ക്
Conch|ശംഖ്
Raw mango|പച്ചമാങ്ങ
Lion|സിംഹം
Green|പച്ച
Swimming|നീന്തൽ
Insect|പ്രാണി
Ginger|ഇഞ്ചി
Rice porridge|അരിക്കഞ്ഞി
Yellow|മഞ്ഞ
Kite|പട്ടം
Plate|തളിക
Circle|വട്ടം
Eye|കണ്ണ്
Soil|മണ്ണ്
Water|വെള്ളം
Duck|താറാവ്
Knife|കത്തി
Book|പുസ്തകം
Ball|പന്ത്
Moon|ചന്ദ്രൻ
Ship|കപ്പൽ
Tree|മരം
Fruit|പഴം
Dog|നായ
Mother|അമ്മ
Coconut|തേങ്ങ
Flower|പൂവ്
Car|കാർ
Milk|പാൽ
Stone|കല്ല്
Tooth|പല്ല്
Chrysanthemum|ജമന്തി
Mars|ചൊവ്വ
Bat|വവ്വാൽ
Tamil|തമിഴ്
Ancient harp|പുരാതന വീണ (യാഴ്)
Petal|പൂവിതൾ
School|പള്ളിക്കൂടം
White|വെള്ള
Thorn|മുള്ള്
Wind|കാറ്റ്
Water spring|നീരുറവ
Victory|വിജയം
Fish|മീൻ
Deer|മാൻ
Honey|തേൻ
Steel|ഉരുക്ക്
That|അത്
This|ഇത്
A short open a. Keep it brief.|വായ തുറന്ന ഹ്രസ്വമായ അ. വേഗം തീർക്കൂ.
Hold the open a for two beats.|വായ തുറന്ന് ആ രണ്ടു താളം പിടിക്കൂ.
Smile a little for a short i.|ചെറുതായി പുഞ്ചിരിച്ച് ഹ്രസ്വമായ ഇ പറയൂ.
Stretch the sound in இ like ee.|இ എന്ന ശബ്ദം ഈ പോലെ നീട്ടൂ.
Round your lips. Keep it short.|ചുണ്ടുകൾ ഉരുട്ടൂ. ചുരുക്കിപ്പറയൂ.
Keep lips rounded for two beats.|ചുണ്ടുകൾ രണ്ടു താളം ഉരുട്ടിപ്പിടിക്കൂ.
A quick e as in bed.|എലി എന്ന വാക്കിലെ എ പോലെ വേഗം.
Hold the e without sliding into y.|ഏ പിടിക്കൂ, അവസാനം യ് വരാതെ നോക്കൂ.
Glide from a to i over two beats.|രണ്ടു താളത്തിൽ അ യിൽ നിന്ന് ഇ യിലേക്ക് നീങ്ങൂ.
A short rounded o.|ചുണ്ടുരുട്ടി ഹ്രസ്വമായ ഒ.
Hold ஒ for two beats.|ஒ രണ്ടു താളം പിടിക്കൂ.
Glide from a to u. These are rare or literary words.|അ യിൽ നിന്ന് ഉ യിലേക്ക് നീങ്ങൂ. ഇവ അപൂർവമായ, സാഹിത്യത്തിലെ വാക്കുകളാണ്.
Stop air at the back of your mouth.|വായുടെ പിൻഭാഗത്ത് വായു തടയൂ.
Use the ng at the end of sing.|മാങ്ങ എന്ന വാക്കിലെ ങ്ങ പോലെ മൂക്കിലൂടെ.
Start with a short ch sound.|ചുരുങ്ങിയ ച ശബ്ദത്തിൽ തുടങ്ങൂ.
Try the ny in canyon.|ഞാൻ എന്ന വാക്കിലെ ഞ തന്നെ.
Curl the tongue tip back and release.|നാവിന്റെ അറ്റം പിന്നോട്ട് വളച്ച് വിടൂ.
Curl the tongue tip back for n.|ണ യ്ക്കായി നാവിന്റെ അറ്റം പിന്നോട്ട് വളയ്ക്കൂ.
Touch the back of the upper teeth.|മേൽപ്പല്ലിന്റെ പിൻഭാഗത്ത് തൊടൂ.
Place the tongue gently against the upper teeth.|നാവ് മേൽപ്പല്ലിൽ മെല്ലെ വെക്കൂ.
Close both lips for p.|പ യ്ക്കായി രണ്ടു ചുണ്ടും അടയ്ക്കൂ.
Hum with lips together.|ചുണ്ടുകൾ ചേർത്ത് മൂളൂ.
Glide gently as in yes.|യ പോലെ മെല്ലെ നീങ്ങൂ.
Tap the tongue once behind the top teeth.|മേൽപ്പല്ലിനു പിന്നിൽ നാവ് ഒരിക്കൽ തട്ടൂ.
Touch the ridge behind the teeth for l.|ല യ്ക്കായി പല്ലിനു പിന്നിലെ മോണയിൽ തൊടൂ.
Bring the lower lip near the upper teeth softly.|കീഴ്ച്ചുണ്ട് മേൽപ്പല്ലിനടുത്തേക്ക് മെല്ലെ കൊണ്ടുവരൂ.
Curl your tongue back without touching the roof.|നാവ് പിന്നോട്ട് വളയ്ക്കൂ, അണ്ണാക്കിൽ തൊടരുത്. മലയാളത്തിലെ ഴ തന്നെ!
Curl the tongue back and let air pass along its sides.|നാവ് പിന്നോട്ട് വളച്ച് വായു വശങ്ങളിലൂടെ വിടൂ.
Doubled ற்ற sounds close to “tr”: tap the tongue firmly on the ridge.|ഇരട്ട ற்ற ഏതാണ്ട് “ട്ര” പോലെ കേൾക്കും: മോണയിൽ നാവ് ബലമായി തട്ടൂ.
Touch the gum ridge, a little behind the teeth. ந் is on the teeth; ன் is on the ridge.|പല്ലിന് അൽപം പിന്നിലെ മോണയിൽ തൊടൂ. ந் പല്ലിൽ; ன் മോണയിൽ.
A special sign. Listen in context in these literary words.|ഒരു പ്രത്യേക ചിഹ്നം. ഈ സാഹിത്യ വാക്കുകളിൽ അത് എങ്ങനെ കേൾക്കുന്നുവെന്ന് ശ്രദ്ധിക്കൂ.
← Back|← പിന്നോട്ട്
← Map|← ഭൂപടം
ABC|അ ആ ഇ
{0} ✓|{0} ✓
Letter islands|അക്ഷര ദ്വീപുകൾ
Win a star at every stop|ഓരോ നിർത്തിലും ഒരു നക്ഷത്രം നേടൂ
First sounds|ആദ്യ ശബ്ദങ്ങൾ
Long & short|ഹ്രസ്വവും ദീർഘവും
Forest friends|കാട്ടിലെ കൂട്ടുകാർ
Village voices|ഗ്രാമത്തിന്റെ ശബ്ദങ്ങൾ
Poet’s garden|കവിയുടെ പൂന്തോട്ടം
Vowels|സ്വരങ്ങൾ
Consonants|വ്യഞ്ജനങ്ങൾ
Consonants + ஃ|വ്യഞ്ജനങ്ങൾ + ஃ
Match letters & sounds|അക്ഷരവും ശബ്ദവും ചേർക്കൂ
Meet teachers|ഗുരുക്കന്മാരെ കാണൂ
PLAY|കളിക്കൂ
← Previous|← മുമ്പത്തേത്
Next island →|അടുത്ത ദ്വീപ് →
Surprise review|അപ്രതീക്ഷിത ആവർത്തനം
Listen|കേൾക്കൂ
Audio unavailable|ശബ്ദം ലഭ്യമല്ല
Try another tile.|മറ്റൊരു കട്ട പരീക്ഷിക്കൂ.
Start on either side. Listen for the same sound.|ഏതു വശത്തുനിന്നും തുടങ്ങാം. അതേ ശബ്ദം കേട്ട് കണ്ടെത്തൂ.
Listen again. Try another match.|വീണ്ടും കേൾക്കൂ. മറ്റൊരു ജോഡി പരീക്ഷിക്കൂ.
Find the sound on the right.|വലതുവശത്തെ ശബ്ദം കണ്ടെത്തൂ.
Find its Tamil letter.|ഇതിന്റെ തമിഴ് അക്ഷരം കണ്ടെത്തൂ.
Letter echoes|അക്ഷര പ്രതിധ്വനി
அருமை! Every sound matched.|அருமை! എല്ലാ ശബ്ദങ്ങളും ചേർന്നു.
Shuffle|കലക്കൂ
Back to map|ഭൂപടത്തിലേക്ക് മടങ്ങൂ
Audio unavailable. Match the text to keep going.|ശബ്ദം ലഭ്യമല്ല. എഴുത്ത് ചേർത്ത് തുടരൂ.
1 of 2|2 ൽ 1
2 of 2|2 ൽ 2
Find the matching Tamil text.|ചേരുന്ന തമിഴ് എഴുത്ത് കണ്ടെത്തൂ.
Which letter do you hear?|ഏത് അക്ഷരമാണ് കേൾക്കുന്നത്?
Which word do you hear?|ഏത് വാക്കാണ് കേൾക്കുന്നത്?
Loading…|തുറക്കുന്നു…
▶ Replay|▶ വീണ്ടും കേൾക്കൂ
▶ Listen|▶ കേൾക്കൂ
Slow|പതുക്കെ
Try Slow and listen again.|“പതുക്കെ” തൊട്ട് വീണ്ടും കേൾക്കൂ.
Look closely at the letters and try again.|അക്ഷരങ്ങൾ ശ്രദ്ധിച്ചു നോക്കി വീണ്ടും ശ്രമിക്കൂ.
Use text instead|ശബ്ദത്തിനു പകരം എഴുത്ത് ഉപയോഗിക്കൂ
Now tap its picture.|ഇനി അതിന്റെ ചിത്രത്തിൽ തൊടൂ.
Now tap its Tamil word.|ഇനി അതിന്റെ തമിഴ് വാക്കിൽ തൊടൂ.
Try again. Listen to both and match the sounds.|വീണ്ടും ശ്രമിക്കൂ. രണ്ടും കേട്ട് ശബ്ദങ്ങൾ ചേർക്കൂ.
Listen first. Then it’s your turn to say it.|ആദ്യം കേൾക്കൂ. പിന്നെ പറയാനുള്ള ഊഴം നിങ്ങളുടേത്.
Tap either side to listen. Match the word and picture.|ഏതു വശത്തും തൊട്ട് കേൾക്കൂ. വാക്കും ചിത്രവും ചേർക്കൂ.
Which letter did you collect?|നിങ്ങൾ ശേഖരിച്ച അക്ഷരം ഏതാണ്?
Now write it on the palm leaf!|ഇനി അത് താളിയോലയിൽ എഴുതൂ!
அருமை! You found all three.|அருமை! മൂന്നും കണ്ടെത്തി.
Speak|സംസാരിക്കൂ
Word {0}/3|വാക്ക് {0}/3
Vowel|സ്വരം
Consonant|വ്യഞ്ജനം
Special letter|പ്രത്യേക അക്ഷരം
Hide sound guide ↑|ഉച്ചാരണ സഹായം മറയ്ക്കൂ ↑
How do I read these sounds? ↓|ഈ ശബ്ദങ്ങൾ എങ്ങനെ വായിക്കും? ↓
← Listen again|← വീണ്ടും കേൾക്കൂ
Previous|മുമ്പത്തേത്
Explore words →|വാക്കുകൾ കാണൂ →
Match pictures →|ചിത്രങ്ങൾ ചേർക്കൂ →
Next word →|അടുത്ത വാക്ക് →
Practise|പരിശീലനം
Review examples|ഉദാഹരണങ്ങൾ വീണ്ടും കാണൂ
Look again|വീണ്ടും നോക്കൂ
Star collected|നക്ഷത്രം കിട്ടി
Star polished|നക്ഷത്രം തിളങ്ങി
Great review!|ആവർത്തനം നന്നായി!
Tap a word to practise speaking again.|വീണ്ടും പറഞ്ഞു പരിശീലിക്കാൻ ഒരു വാക്കിൽ തൊടൂ.
See the map|ഭൂപടം കാണൂ
Next letter →|അടുത്ത അക്ഷരം →
Play again|വീണ്ടും കളിക്കൂ
Hear the model, then say it yourself.|മാതൃക കേട്ട് നിങ്ങൾ തന്നെ പറയൂ.
Shared narrator|എല്ലാവർക്കും ഒരേ ശബ്ദം
Teacher voice unavailable.|ഗുരുവിന്റെ ശബ്ദം ലഭ്യമല്ല.
Voice unavailable. Tap Hear feedback to retry.|ശബ്ദം ലഭ്യമല്ല. വീണ്ടും ശ്രമിക്കാൻ “പ്രതികരണം കേൾക്കൂ” തൊടൂ.
Replay your voice and compare it with Slow.|നിങ്ങളുടെ ശബ്ദം വീണ്ടും കേട്ട് “പതുക്കെ” യുമായി താരതമ്യം ചെയ്യൂ.
Checking with Sarvam…|Sarvam പരിശോധിക്കുന്നു…
Try one clear sound.|വ്യക്തമായ ഒരു ശബ്ദം പറഞ്ഞുനോക്കൂ.
No speech recognised. Try one clear sound.|സംസാരം തിരിച്ചറിഞ്ഞില്ല. വ്യക്തമായ ഒരു ശബ്ദം പറഞ്ഞുനോക്കൂ.
Sarvam is busy. Replay your attempt and retry shortly.|Sarvam ഇപ്പോൾ തിരക്കിലാണ്. നിങ്ങളുടെ ശ്രമം കേട്ട് അൽപം കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കൂ.
Couldn’t check this attempt. You can still replay it.|ഈ ശ്രമം പരിശോധിക്കാൻ കഴിഞ്ഞില്ല. എങ്കിലും അത് വീണ്ടും കേൾക്കാം.
Couldn’t check this attempt. Try again.|ഈ ശ്രമം പരിശോധിക്കാൻ കഴിഞ്ഞില്ല. വീണ്ടും ശ്രമിക്കൂ.
No recording. Try again or practise aloud.|റെക്കോർഡിങ് ഇല്ല. വീണ്ടും ശ്രമിക്കൂ, അല്ലെങ്കിൽ ഉറക്കെ പറഞ്ഞു പരിശീലിക്കൂ.
Practice paused. Try again.|പരിശീലനം നിന്നു. വീണ്ടും ശ്രമിക്കൂ.
Preparing mic…|മൈക്ക് ഒരുങ്ങുന്നു…
Listening… Stop to send, or wait 4 seconds.|കേൾക്കുന്നു… അയയ്ക്കാൻ നിർത്തൂ, അല്ലെങ്കിൽ 4 സെക്കൻഡ് കാക്കൂ.
Recording locally|ഈ ഫോണിൽ തന്നെ റെക്കോർഡ് ചെയ്യുന്നു
up to 4 seconds|4 സെക്കൻഡ് വരെ
Mic unavailable. Say it aloud and keep playing.|മൈക്ക് ലഭ്യമല്ല. ഉറക്കെ പറഞ്ഞ് കളി തുടരൂ.
Your voice|നിങ്ങളുടെ ശബ്ദം
try again whenever you like.|ഇഷ്ടമുള്ളപ്പോൾ വീണ്ടും ശ്രമിക്കൂ.
Your turn! Say it aloud.|ഇനി നിങ്ങളുടെ ഊഴം! ഉറക്കെ പറയൂ.
Audio unavailable. Use the sound guide and practise aloud.|ശബ്ദം ലഭ്യമല്ല. ഉച്ചാരണ സഹായം നോക്കി ഉറക്കെ പരിശീലിക്കൂ.
Let’s explore the next letter! Come back to this one anytime.|അടുത്ത അക്ഷരം നോക്കാം! ഇതിലേക്ക് എപ്പോൾ വേണമെങ്കിലും മടങ്ങിവരൂ.
{0} of 3 tries · We’ll move on after three tries.|3 ൽ {0} ശ്രമം · മൂന്നു ശ്രമം കഴിഞ്ഞാൽ മുന്നോട്ടു പോകാം.
▶ Hear|▶ കേൾക്കൂ
■ Stop & send|■ നിർത്തി അയയ്ക്കൂ
■ Stop|■ നിർത്തൂ
🎙 Speak & check|🎙 പറഞ്ഞു പരിശോധിക്കൂ
Record locally|ഈ ഫോണിൽ തന്നെ റെക്കോർഡ് ചെയ്യൂ
My voice|എന്റെ ശബ്ദം
Discard recording|റെക്കോർഡിങ് കളയൂ
Recording discarded.|റെക്കോർഡിങ് കളഞ്ഞു.
Sarvam heard “{0}”|Sarvam കേട്ടത് “{0}”
Target|ലക്ഷ്യം
Speak & check sends up to 4 seconds to Sarvam and plays Tamil feedback. Record locally keeps it on this device.|“പറഞ്ഞു പരിശോധിക്കൂ” 4 സെക്കൻഡ് വരെയുള്ള ശബ്ദം Sarvam ന് അയച്ച് തമിഴിൽ പ്രതികരണം കേൾപ്പിക്കും. “ഈ ഫോണിൽ തന്നെ റെക്കോർഡ് ചെയ്യൂ” അത് ഈ ഫോണിൽ തന്നെ സൂക്ഷിക്കും.
I didn’t catch that. Tap Slow and try again.|അത് വ്യക്തമായി കേട്ടില്ല. “പതുക്കെ” തൊട്ട് വീണ്ടും ശ്രമിക്കൂ.
The letter matched! Try it in {0}.|അക്ഷരം ശരിയായി! ഇനി {0} എന്ന വാക്കിൽ പറഞ്ഞുനോക്കൂ.
The word matched! Try saying it again without looking.|വാക്ക് ശരിയായി! നോക്കാതെ വീണ്ടും പറഞ്ഞുനോക്കൂ.
Try just {0} once, without extra words.|മറ്റു വാക്കുകളില്ലാതെ {0} മാത്രം ഒരിക്കൽ പറയൂ.
Listen for {0}. Hold the vowel for two beats. Tap Slow and repeat.|{0} ശ്രദ്ധിച്ചു കേൾക്കൂ. സ്വരം രണ്ടു താളം പിടിക്കൂ. “പതുക്കെ” തൊട്ട് ആവർത്തിക്കൂ.
Listen for {0}. Keep the vowel short. Tap Slow and repeat.|{0} ശ്രദ്ധിച്ചു കേൾക്കൂ. സ്വരം ഹ്രസ്വമാക്കൂ. “പതുക്കെ” തൊട്ട് ആവർത്തിക്കൂ.
{0} A single sound can be hard to recognise. Listen for {1} in {2}.|{0} ഒറ്റ ശബ്ദം തിരിച്ചറിയാൻ പ്രയാസമാകാം. {2} എന്ന വാക്കിൽ {1} കേൾക്കൂ.
Try {0} slowly. {1}|{0} പതുക്കെ പറയൂ. {1}
Listen for {0} in {1}. Say it in parts, then join them. {2}|{1} എന്ന വാക്കിൽ {0} കേൾക്കൂ. ഭാഗങ്ങളായി പറഞ്ഞ് പിന്നെ ചേർക്കൂ. {2}
Matched|ശരിയായി
Almost|ഏതാണ്ട്
Aasaan|ഗുരുനാഥൻ
Ishita|ഇഷിത
Warm and gentle|സ്നേഹമുള്ള, മൃദുവായ ശബ്ദം
Ratan|രത്തൻ
Calm and measured|ശാന്തമായ, സാവധാന ശബ്ദം
▶ Hear feedback|▶ പ്രതികരണം കേൾക്കൂ
Meet your teachers|നിങ്ങളുടെ ഗുരുക്കന്മാരെ കാണൂ
Preview the responses you’ll hear after Speak & check.|“പറഞ്ഞു പരിശോധിക്കൂ” കഴിഞ്ഞ് കേൾക്കുന്ന പ്രതികരണങ്ങൾ മുൻകൂട്ടി കേൾക്കൂ.
Sarvam connected|Sarvam ബന്ധിപ്പിച്ചു
Two voices ready|രണ്ടു ശബ്ദങ്ങൾ തയ്യാർ
Two voices need a server key. Playback uses the shared narrator.|രണ്ടു ശബ്ദങ്ങൾക്ക് സെർവർ താക്കോൽ വേണം. ഇപ്പോൾ ഒരേ ശബ്ദം കേൾക്കും.
Local voice server offline. Using shared narration.|ഈ കമ്പ്യൂട്ടറിലെ ശബ്ദ സെർവർ നിന്നു. ഒരേ ശബ്ദം കേൾക്കും.
Another reaction|മറ്റൊരു പ്രതികരണം
Loading Tamil feedback…|തമിഴ് പ്രതികരണം വരുന്നു…
Playing the shared narrator.|പൊതുവായ ശബ്ദം കേൾപ്പിക്കുന്നു.
Praise|അഭിനന്ദനം
Encouragement|പ്രോത്സാഹനം
Voice unavailable. The Tamil message is shown above.|ശബ്ദം ലഭ്യമല്ല. തമിഴ് സന്ദേശം മുകളിലുണ്ട്.
Wonderful! You said it beautifully!|അത്ഭുതം! എത്ര ഭംഗിയായി പറഞ്ഞു!
Oh, how sweet that sounded, dear!|ഹായ്, എന്തൊരു മധുരം കണ്ണേ!
Bravo! Grandma is so happy!|മിടുക്ക്! അമ്മൂമ്മയ്ക്ക് എന്തു സന്തോഷം!
That’s it, sweetheart! Just right!|അതു തന്നെ പൊന്നേ! കൃത്യം!
So close, dear! Listen once more.|വളരെ അടുത്തെത്തി കണ്ണേ! ഒന്നുകൂടി കേൾക്ക്.
Almost there! Shall we say it together?|ഏതാണ്ട് എത്തി! ഒരുമിച്ച് പറയാമോ?
Almost right! Try it slowly.|ഏതാണ്ട് ശരിയായി! പതുക്കെ പറഞ്ഞുനോക്ക്.
Nearly there! Say it with Grandma.|അടുത്തെത്തി! അമ്മൂമ്മയ്ക്കൊപ്പം പറയ്.
That’s okay, good try! Say it with me.|സാരമില്ല, നല്ല ശ്രമം! എനിക്കൊപ്പം പറയ്.
That’s okay, dear. Listen first.|സാരമില്ല കണ്ണേ. ആദ്യം കേൾക്ക്.
No hurry, dear. Let’s say it slowly.|തിടുക്കം വേണ്ട കണ്ണേ. പതുക്കെ പറയാം.
Listen to Grandma, then you say it.|അമ്മൂമ്മ പറയുന്നത് കേൾക്ക്, പിന്നെ നീ പറയ്.
Well done! You said it correctly!|നന്നായി! ശരിയായി പറഞ്ഞു!
Very good! That sounded clear!|വളരെ നന്നായി! വ്യക്തമായി കേട്ടു!
Excellent! Your practice paid off!|ഗംഭീരം! നിന്റെ പരിശീലനം ഫലിച്ചു!
Congratulations! Let’s keep going!|അഭിനന്ദനങ്ങൾ! നമുക്ക് തുടരാം!
You’re close to the sound. Listen again.|ശബ്ദത്തിന് അടുത്തെത്തി. വീണ്ടും കേൾക്ക്.
There’s a small difference. Listen closely.|ചെറിയൊരു വ്യത്യാസമുണ്ട്. ശ്രദ്ധിച്ചു കേൾക്ക്.
One more step! Say it steadily.|ഒരു പടി കൂടി! ഉറപ്പോടെ പറയ്.
Almost there. Compare the sounds.|ഏതാണ്ട് എത്തി. ശബ്ദങ്ങൾ താരതമ്യം ചെയ്യ്.
Let’s try again. Listen carefully.|വീണ്ടും ശ്രമിക്കാം. ശ്രദ്ധിച്ചു കേൾക്ക്.
Listen first, then repeat.|ആദ്യം കേൾക്ക്, പിന്നെ പറയ്.
Notice each sound. Now say it.|ഓരോ ശബ്ദവും ശ്രദ്ധിക്ക്. ഇനി പറയ്.
Steady, dear student. Say it with me.|പതുക്കെ, പ്രിയ കുട്ടീ. എനിക്കൊപ്പം പറയ്.
Good effort, dear! Shall we try the next letter?|നല്ല ശ്രമം കണ്ണേ! അടുത്ത അക്ഷരം നോക്കിയാലോ?
Keep practising. Let’s go to the next letter.|പരിശീലനം തുടര്. അടുത്ത അക്ഷരത്തിലേക്ക് പോകാം.
The Building Blocks: Letters|അടിത്തറ: അക്ഷരങ്ങൾ
Tamil is built from 12 vowels and 18 consonants. Put them together, add ஃ, and you have all 247 letters.|തമിഴ് 12 സ്വരങ്ങളും 18 വ്യഞ്ജനങ്ങളും ചേർന്നതാണ്. അവ ചേർത്ത് ஃ കൂടി കൂട്ടിയാൽ 247 അക്ഷരങ്ങളുമായി.
18 consonants combine with 12 vowels to form 216 compound letters.|18 വ്യഞ്ജനങ്ങൾ 12 സ്വരങ്ങളോട് ചേർന്ന് 216 കൂട്ടക്ഷരങ്ങളുണ്ടാകുന്നു.
Tap any Tamil word to hear it. 🗣️ is how people say it at home.|ഏതു തമിഴ് വാക്കിലും തൊട്ട് കേൾക്കൂ. 🗣️ എന്നാൽ വീട്ടിൽ പറയുന്ന രീതി.
🎮 Go straight to the games|🎮 നേരെ കളികളിലേക്ക്
🎮 Play the games →|🎮 കളികൾ കളിക്കൂ →
Take the quiz →|ചോദ്യങ്ങൾക്ക് ഉത്തരം പറയൂ →
Learn them in pairs →|ജോഡികളായി പഠിക്കൂ →
🔁 Play the vowel path again|🔁 സ്വരങ്ങളുടെ പാഠം വീണ്ടും
Skip to the consonants|വ്യഞ്ജനങ്ങളിലേക്ക് പോകൂ
QUICK TIP|ചെറിയ സൂത്രം
See a dot on top? It is a pure consonant, and it lasts only half a beat (அரை மாத்திரை).|മുകളിൽ പുള്ളിയുണ്ടോ? അത് ശുദ്ധ വ്യഞ്ജനമാണ്, അര താളമേ നിൽക്കൂ (அரை மாத்திரை).
Vowels (12)|സ്വരങ്ങൾ (12)
Short Vowels (5)|ഹ്രസ്വ സ്വരങ്ങൾ (5)
Long Vowels (7)|ദീർഘ സ്വരങ്ങൾ (7)
Consonants (18)|വ്യഞ്ജനങ്ങൾ (18)
Consonants have a dot above them and take half a beat (அரை மாத்திரை) to pronounce.|വ്യഞ്ജനങ്ങൾക്ക് മുകളിൽ പുള്ളിയുണ്ട്, പറയാൻ അര താളം (அரை மாத்திரை) മതി.
Hard (6)|കടുപ്പം (6)
Soft / Nasal (6)|മൃദു / അനുനാസികം (6)
Medial (6)|മധ്യമം (6)
One special letter (1)|ഒരു പ്രത്യേക അക്ഷരം (1)
12 vowels + 18 consonants + 216 compound letters + ஃ = 247 letters. You will also meet guest letters in words like ஸ்கூல்.|12 സ്വരം + 18 വ്യഞ്ജനം + 216 കൂട്ടക്ഷരം + ஃ = 247 അക്ഷരം. ஸ்கூல் പോലുള്ള വാക്കുകളിൽ അതിഥി അക്ഷരങ്ങളും കാണാം.
12 vowels + 18 consonants + 216 compound letters + ஃ = 247 letters.|12 സ്വരം + 18 വ്യഞ്ജനം + 216 കൂട്ടക്ഷരം + ஃ = 247 അക്ഷരം.
The special letter|പ്രത്യേക അക്ഷരം
Guest letters, for borrowed words|കടമെടുത്ത വാക്കുകൾക്കുള്ള അതിഥി അക്ഷരങ്ങൾ
How your mouth moves|നിങ്ങളുടെ വായ എങ്ങനെ ചലിക്കുന്നു
Say each letter. Feel your lips and your tongue.|ഓരോ അക്ഷരവും പറയൂ. ചുണ്ടും നാവും ശ്രദ്ധിക്കൂ.
Open your mouth. Do not round or spread your lips.|വായ തുറക്കൂ. ചുണ്ടുകൾ ഉരുട്ടുകയോ വിടർത്തുകയോ ചെയ്യരുത്.
Spread your lips a little, as if you smile.|പുഞ്ചിരിക്കുന്നതുപോലെ ചുണ്ടുകൾ അൽപം വിടർത്തൂ.
Round your lips.|ചുണ്ടുകൾ ഉരുട്ടൂ.
Bring your upper and lower lips together.|മേൽച്ചുണ്ടും കീഴ്ച്ചുണ്ടും ചേർക്കൂ.
Bring your lower lip near your upper teeth, softly.|കീഴ്ച്ചുണ്ട് മേൽപ്പല്ലിനടുത്തേക്ക് മെല്ലെ കൊണ്ടുവരൂ.
Say l with the tongue tip on the ridge behind your top teeth.|നാവിന്റെ അറ്റം മേൽപ്പല്ലിനു പിന്നിലെ മോണയിൽ വെച്ച് ല പറയൂ.
Say l with the tongue tip curled back, touching the roof of your mouth.|നാവിന്റെ അറ്റം പിന്നോട്ട് വളച്ച് അണ്ണാക്കിൽ തൊട്ട് ള പറയൂ.
Curl the tongue tip back, but touch nothing.|നാവിന്റെ അറ്റം പിന്നോട്ട് വളയ്ക്കൂ, പക്ഷേ എവിടെയും തൊടരുത്.
Say n with the tongue tip against your upper teeth.|നാവിന്റെ അറ്റം മേൽപ്പല്ലിൽ വെച്ച് ന പറയൂ.
Say n with the tongue tip on the ridge behind your top teeth.|നാവിന്റെ അറ്റം മേൽപ്പല്ലിനു പിന്നിലെ മോണയിൽ വെച്ച് ന പറയൂ.
Say n with the tongue tip curled back, touching the roof of your mouth.|നാവിന്റെ അറ്റം പിന്നോട്ട് വളച്ച് അണ്ണാക്കിൽ തൊട്ട് ണ പറയൂ.
When this letter is doubled, it sounds close to “tr”.|ഈ അക്ഷരം ഇരട്ടിച്ചാൽ ഏതാണ്ട് “ട്ര” പോലെ കേൾക്കും.
அருமை! Module complete|அருமை! പാഠം പൂർത്തിയായി
Almost there!|ഏതാണ്ട് എത്തി!
{0} of {1} right|{1} ൽ {0} ശരി
Look at the cards once more, then try new questions.|കാർഡുകൾ ഒന്നുകൂടി നോക്കി പുതിയ ചോദ്യങ്ങൾ പരീക്ഷിക്കൂ.
See the cards again|കാർഡുകൾ വീണ്ടും കാണൂ
🔁 New questions|🔁 പുതിയ ചോദ്യങ്ങൾ
All grammar lessons|എല്ലാ വ്യാകരണ പാഠങ്ങളും
Listen and Pick|കേട്ട് തിരഞ്ഞെടുക്കൂ
Sort It|തരംതിരിക്കൂ
Odd One Out|കൂട്ടത്തിൽ ചേരാത്തത്
Fill the Gap|വിട്ടഭാഗം പൂരിപ്പിക്കൂ
Fix the Mistake|തെറ്റു തിരുത്തൂ
Say It|പറയൂ
What does it mean?|ഇതിന്റെ അർത്ഥം എന്താണ്?
Listen once more, slowly.|ഒന്നുകൂടി പതുക്കെ കേൾക്കൂ.
{0} OF {1} SORTED|{1} ൽ {0} തരംതിരിച്ചു
🪣 All sorted!|🪣 എല്ലാം തരംതിരിച്ചു!
Great sorting.|നന്നായി തരംതിരിച്ചു.
{0} goes in {1}. It will come back.|{0} ചേരുന്നത് {1} കൂട്ടത്തിലാണ്. ഇത് വീണ്ടും വരും.
Tap the one that does not belong.|കൂട്ടത്തിൽ ചേരാത്തതിൽ തൊടൂ.
Three of them share something. Which one does not?|മൂന്നെണ്ണത്തിന് ഒരു പൊതുസ്വഭാവമുണ്ട്. ഏതിനാണ് ഇല്ലാത്തത്?
Which one fits?|ഏതാണ് ചേരുന്നത്?
The red word is wrong. Which word fixes it?|ചുവന്ന വാക്ക് തെറ്റാണ്. ഏത് വാക്ക് അത് ശരിയാക്കും?
அருமை! All 6 games done!|அருமை! 6 കളികളും കഴിഞ്ഞു!
YOU PRACTISED|നിങ്ങൾ പരിശീലിച്ചത്
tree|മരം
fruit|പഴം
fish|മീൻ
dog|നായ
cat|പൂച്ച
house|വീട്
Hard|കടുപ്പം
Soft|മൃദു
Medial|മധ്യമം
ம் is soft. The others are hard.|ம் മൃദുവാണ്. മറ്റുള്ളവ കടുപ്പം.
ர் is medial. The others are soft.|ர் മധ്യമമാണ്. മറ്റുള്ളവ മൃദു.
ப் is hard. The others are medial.|ப் കടുപ്പമാണ്. മറ്റുള്ളവ മധ്യമം.
Curl your tongue back for ழ, but touch nothing.|ழ യ്ക്കായി നാവ് പിന്നോട്ട് വളയ്ക്കൂ, പക്ഷേ എവിടെയും തൊടരുത്.
ன் is soft. Hard letters never end a Tamil word.|ன் മൃദുവാണ്. തമിഴ് വാക്ക് ഒരിക്കലും കടുപ്പമുള്ള അക്ഷരത്തിൽ അവസാനിക്കില്ല.
ய் is medial. Hard letters never end a Tamil word.|ய் മധ്യമമാണ്. തമിഴ് വാക്ക് ഒരിക്കലും കടുപ്പമുള്ള അക്ഷരത്തിൽ അവസാനിക്കില്ല.
மரம்: ர is a medial letter.|மரம்: ர മധ്യമ അക്ഷരമാണ്.
பழம் has ழ. பலம் is strength, and பணம் is money.|பழம் ൽ ழ ഉണ്ട്. பலம் എന്നാൽ ബലം, பணம் എന്നാൽ പണം.
வீடு has ட, with the tongue curled back.|வீடு വിൽ ட ഉണ്ട്, നാവ് പിന്നോട്ട് വളച്ച്.
பூனை is written with ன.|பூனை എഴുതുന്നത് ன കൊണ്ടാണ്.
QUESTION {0} OF {1}|{1} ൽ {0} ആം ചോദ്യം
Which group does this letter belong to?|ഈ അക്ഷരം ഏത് കൂട്ടത്തിലാണ്?
Short Vowels|ഹ്രസ്വ സ്വരങ്ങൾ
Long Vowels|ദീർഘ സ്വരങ്ങൾ
Soft / Nasal|മൃദു / അനുനാസികം
Which letter is this? {0}|ഇത് ഏത് അക്ഷരമാണ്? {0}
Which vowel has no short twin?|ഹ്രസ്വ ജോഡിയില്ലാത്ത സ്വരം ഏതാണ്?
Which vowel is missing? {0}|ഏത് സ്വരമാണ് കാണാത്തത്? {0}
{0}: {1}. {2} lasts 1 beat.|{0}: {1}. {2} 1 താളം നിൽക്കും.
{0}: {1}. {2} lasts 2 beats.|{0}: {1}. {2} 2 താളം നിൽക്കും.
Fill in the blank.|വിട്ടഭാഗം പൂരിപ്പിക്കൂ.
18 consonants × 12 vowels = ___ compound letters|18 വ്യഞ്ജനം × 12 സ്വരം = ___ കൂട്ടക്ഷരം
Fill in the letter that makes 247.|247 ആക്കുന്ന അക്ഷരം പൂരിപ്പിക്കൂ.
12 + 18 + 216 + ___ = 247 letters|12 + 18 + 216 + ___ = 247 അക്ഷരം
How long is a consonant with a dot on top?|മുകളിൽ പുള്ളിയുള്ള വ്യഞ്ജനം എത്ര നേരം നിൽക്കും?
Half a beat (அரை மாத்திரை)|അര താളം (அரை மாத்திரை)
One beat|ഒരു താളം
Two beats|രണ്ടു താളം
சரி! Correct|சரி! ശരി
The answer is {0}|ഉത്തരം {0}
Next question →|അടുത്ത ചോദ്യം →
See my score →|എന്റെ മാർക്ക് കാണൂ →
⚡ Speed Quiz Arcade|⚡ അതിവേഗ ചോദ്യക്കളി
Time up! ⏰|സമയം കഴിഞ്ഞു! ⏰
🔥 {0}x Combo!|🔥 തുടർച്ചയായി {0}!
+10 XP! ✨|+10 XP! ✨
Aiyo! 🤭|അയ്യോ! 🤭
Beat the 12-second clock! Pick the right colour pad!|12 സെക്കൻഡ് ഘടികാരത്തെ തോൽപ്പിക്കൂ! ശരിയായ നിറത്തിലുള്ള കട്ട തിരഞ്ഞെടുക്കൂ!
Round {0}/{1}|റൗണ്ട് {0}/{1}
Next Round →|അടുത്ത റൗണ്ട് →
Claim Keezhadi Trophy 🏆|കീഴടി ട്രോഫി നേടൂ 🏆
Arcade Clear! Score: {0}/{1}|കളി ജയിച്ചു! മാർക്ക്: {0}/{1}
Play Again 🔄|വീണ്ടും കളിക്കൂ 🔄
Mass-uh! Even Paatti paused her filter kaapi to applaud! ☕👏|പൊളിച്ചു! അമ്മൂമ്മ പോലും ഫിൽറ്റർ കാപ്പി മാറ്റിവെച്ച് കൈയടിച്ചു! ☕👏
Sema! That sounded straight out of Madurai!|സൂപ്പർ! ശരിക്കും മധുരക്കാരെപ്പോലെ പറഞ്ഞു!
BOOM! +100% Favourite Grandchild Energy! 🏆|ധമാക്ക! അമ്മൂമ്മയുടെ ഏറ്റവും പ്രിയപ്പെട്ട പേരക്കുട്ടി നിങ്ങൾ തന്നെ! 🏆
Kili is doing a victory moonwalk on the mango branch! 🦜💃|കിളി മാങ്കൊമ്പിൽ വിജയനൃത്തം ചെയ്യുന്നു! 🦜💃
Aiyo, look at you flexing Tamil like a movie hero!|അമ്പമ്പോ, സിനിമാ നായകരെപ്പോലെ തമിഴ് പറയുന്നല്ലോ!
Aiyo! Kili accidentally ordered 47 idlis instead of water 😂 Try again!|അയ്യോ! കിളി വെള്ളത്തിനു പകരം 47 ഇഡ്ഡലി വരുത്തി 😂 വീണ്ടും ശ്രമിക്കൂ!
Plot twist: wrong button, unstoppable Tamil spirit! Give it another whack!|കഥയിൽ വഴിത്തിരിവ്: ബട്ടൺ തെറ്റി, ആവേശം മാത്രം കിടിലൻ! ഒന്നുകൂടി ആകട്ടെ!
Oops! Even Kili’s beak slipped on that one — peek closely!|അയ്യയ്യോ! ഇതിൽ കിളിയുടെ കൊക്കും വഴുതി. അടുത്തു നോക്കൂ!
No tension! Every mistake gives Kili an extra feather ✨|വിഷമിക്കേണ്ട! ഓരോ തെറ്റിനും കിളിക്ക് ഒരു പുതിയ തൂവൽ കിട്ടും ✨
Letter hunt 🏺|അക്ഷരവേട്ട 🏺
Sound twin 🎧|ശബ്ദ ജോഡി 🎧
Letter math 🧩|അക്ഷരക്കണക്ക് 🧩
Build the word ✍️|വാക്കുണ്ടാക്കൂ ✍️
Grammar rescue 📚|വ്യാകരണ രക്ഷ 📚
Home ↔ Class 🌉|വീട് ↔ ക്ലാസ് 🌉
Dictation 🎧|കേട്ടെഴുത്ത് 🎧
Keezhadi clue: which uyir (vowel) says “a” as in Amma?|കീഴടി സൂചന: “അമ്മ” യിലെ അ ഏത് സ്വരമാണ് (உயிர்)?
அ is the first uyir (vowel) — short 'a'.|அ ആദ്യത്തെ സ്വരം (உயிர்), ഹ്രസ്വമായ അ.
Which letter is the special retroflex Tamil “zha”?|നാവ് പിന്നോട്ട് വളച്ചു പറയുന്ന തമിഴിന്റെ പ്രത്യേക അക്ഷരം ഏതാണ്?
ழ (zha) lives inside தமிழ் itself!|தமிழ் എന്ന വാക്കിൽ തന്നെ ழ ഉണ്ട്!
“Pazham” (fruit) vs “Palam” (strength): pick the spelling for fruit (பழம்).|പഴവും (பழம்) ബലവും (பலம்) വേറെ: “പഴം” എന്നതിന്റെ ശരിയായ എഴുത്ത് തിരഞ്ഞെടുക്കൂ.
பழம் (fruit) uses ழ; பலம் (strength) uses ல, tongue tip on the ridge.|பழம் (പഴം) ൽ ழ; பலம் (ബലം) ൽ ல, നാവിന്റെ അറ്റം മോണയിൽ.
Combine consonant க் + long vowel ஆ = ?|വ്യഞ്ജനം க் + ദീർഘ സ്വരം ஆ = ?
Adding the துணைக்கால் (ா) stretches the vowel from க (ka) to கா (kaa).|துணைக்கால் (ா) ചേർത്താൽ க (ക) നീണ്ട് கா (കാ) ആകും.
Combine ம் + long vowel ஈ = ?|ம் + ദീർഘ സ്വരം ஈ = ?
The loop with a curl above (ீ) makes the long 'ee' sound: மீ (as in மீன், fish).|മുകളിലെ ചുരുൾ ചിഹ്നം (ீ) ദീർഘമായ ഈ ശബ്ദം തരുന്നു: மீ (മീ), மீன் (മീൻ) എന്ന വാക്കിലെ പോലെ.
Choose the correct spelling for “amma” (mother)|“അമ്മ” എന്നതിന്റെ ശരിയായ എഴുത്ത് തിരഞ്ഞെടുക്കൂ
அ + ம் + மா = அம்மா. The pulli (்) over ம் stops the extra vowel!|அ + ம் + மா = அம்மா. ம യുടെ മുകളിലെ പുള്ളി (்) അധിക സ്വരം തടയുന്നു!
Which is the right spelling of “water” (thaNNīr)?|“വെള്ളം” (തണ്ണീർ) എന്നതിന്റെ ശരിയായ എഴുത്ത് ഏതാണ്?
தண்ணீர் (water) uses the retroflex ண (double ண் + ணீ).|தண்ணீர் (വെള്ളം) ൽ നാവു വളയ്ക്കുന്ന ண ഉണ്ട് (ഇരട്ട ண் + ணீ).
Respectful way to ask Paatti “Have you eaten?”|അമ്മൂമ്മയോട് ബഹുമാനത്തോടെ “കഴിച്ചോ?” എന്ന് എങ്ങനെ ചോദിക്കും?
-ீங்க is the respectful ending for elders.|-ீங்க മുതിർന്നവരോട് ബഹുമാനം കാണിക്കുന്ന അവസാനമാണ്.
“I am learning” — choose the matching verb ending for நான்|“ഞാൻ പഠിക്കുകയാണ്”: நான் നോട് ചേരുന്ന ക്രിയയുടെ അവസാനം തിരഞ്ഞെടുക്കൂ
நான் (I) always pairs with the -ேன் ending.|நான் (ഞാൻ) വന്നാൽ എപ്പോഴും -ேன் അവസാനം വരും.
In class/textbooks, spoken “நல்லா இருக்கு” is written as:|സംസാരത്തിലെ “நல்லா இருக்கு” ക്ലാസിലും പുസ്തകത്തിലും ഇങ്ങനെ എഴുതും:
Speak நல்லா at home, write நன்றாக in essays — both are real Tamil!|വീട്ടിൽ நல்லா പറയൂ, ഉപന്യാസത്തിൽ நன்றாக എഴുതൂ. രണ്ടും യഥാർത്ഥ തമിഴ് തന്നെ!
Hear in your head: “Vanakkam” — pick the correct script|മനസ്സിൽ കേൾക്കൂ: “വണക്കം”. ശരിയായ എഴുത്ത് തിരഞ്ഞെടുക്കൂ
வ + ண + க் + க + ம் = வணக்கம் (uses three-loop ண and double க்க).|வ + ண + க் + க + ம் = வணக்கம் (മൂന്നു ചുഴിയുള്ള ண, ഇരട്ട க்க).
Pick the exact spelling for “Nandri” (Thank you)|“നന്ദി” (നൻറി) എന്നതിന്റെ ശരിയായ എഴുത്ത് തിരഞ്ഞെടുക്കൂ
நன்றி uses initial ந, medial ன், and hard றி.|நன்றி യിൽ ആദ്യം ந, നടുവിൽ ன், അവസാനം കടുപ്പമുള്ള றி.
You restored the lost manuscript!|നഷ്ടപ്പെട്ട താളിയോല നിങ്ങൾ വീണ്ടെടുത്തു!
Kili and the Lost Tamil Treasure|കിളിയും നഷ്ടപ്പെട്ട തമിഴ് നിധിയും
Your village|നിങ്ങളുടെ ഗ്രാമം
Find eight palm leaves with Kili. Each one adds to your village.|കിളിക്കൊപ്പം എട്ട് താളിയോലകൾ കണ്ടെത്തൂ. ഓരോന്നും നിങ്ങളുടെ ഗ്രാമത്തിലേക്ക് എന്തെങ്കിലും ചേർക്കും.
Letter Fusion Lab|അക്ഷര സംയോജന ശാല
Replay|വീണ്ടും കളിക്കൂ
Arambam|ആരംഭം
Kurinji|കുറിഞ്ചി
Mullai|മുല്ലൈ
Marutham|മരുതം
Neithal|നെയ്തൽ
Paalai|പാലൈ
Madurai|മധുര
Sangam|സംഘം
Find Kili’s nest|കിളിയുടെ കൂട് കണ്ടെത്തൂ
Guide a lost deer home|വഴിതെറ്റിയ മാനിനെ വീട്ടിലെത്തിക്കൂ
Visit Grandma|അമ്മൂമ്മയെ കാണാൻ പോകൂ
Bring milk for Pongal|പൊങ്കലിന് പാൽ കൊണ്ടുവരൂ
Help a fisher sell the catch|മീൻ വിൽക്കാൻ മീൻപിടിത്തക്കാരനെ സഹായിക്കൂ
Find drinking water|കുടിവെള്ളം കണ്ടെത്തൂ
Solve the poet’s riddle|കവിയുടെ കടങ്കഥയ്ക്ക് ഉത്തരം പറയൂ
Restore the manuscript|താളിയോല ശരിയാക്കൂ
Nest|കൂട്
Grandma|അമ്മൂമ്മ
Manuscript|താളിയോലക്കെട്ട്
Here’s your nest!|ഇതാ നിന്റെ കൂട്!
The deer got lost.|മാനിന് വഴിതെറ്റി.
Let’s see Grandma.|അമ്മൂമ്മയെ കാണാം.
Let’s pour milk.|പാൽ ഒഴിക്കാം.
Let’s buy fish.|മീൻ വാങ്ങാം.
I’d like water.|എനിക്ക് വെള്ളം വേണം.
A flower will bloom.|പൂവ് വിരിയും.
I found the manuscript!|താളിയോല കിട്ടി!
← Adventure map|← സാഹസ ഭൂപടം
Choose a pair|ഒരു ജോഡി തിരഞ്ഞെടുക്കൂ
{0} cards|{0} കാർഡുകൾ
Tap the missing vowel|കാണാത്ത സ്വരത്തിൽ തൊടൂ
New card!|പുതിയ കാർഡ്!
Build the word →|വാക്കുണ്ടാക്കൂ →
🔊 Listen for the word|🔊 വാക്ക് കേൾക്കൂ
Listen again and try another tile.|വീണ്ടും കേട്ട് മറ്റൊരു കട്ട പരീക്ഷിക്കൂ.
Tap Kili to listen. Say your answer, then choose it.|കിളിയെ തൊട്ട് കേൾക്കൂ. ഉത്തരം പറയൂ, എന്നിട്ട് തിരഞ്ഞെടുക്കൂ.
Try a reply with {0}|{0} ഉള്ള മറുപടി പരീക്ഷിക്കൂ
Palm leaf found! {0}|താളിയോല കിട്ടി! {0}
Great practice!|നന്നായി പരിശീലിച്ചു!
The manuscript is whole!|താളിയോലക്കെട്ട് പൂർണ്ണമായി!
Practise with family. Tap Kili to hear the question.|വീട്ടുകാർക്കൊപ്പം പരിശീലിക്കൂ. ചോദ്യം കേൾക്കാൻ കിളിയെ തൊടൂ.
The voice is unavailable right now. Keep playing by tapping.|ഇപ്പോൾ ശബ്ദം ലഭ്യമല്ല. തൊട്ട് കളി തുടരൂ.
See my village|എന്റെ ഗ്രാമം കാണൂ
Continue adventure →|സാഹസം തുടരൂ →
Kili|കിളി
Egg|മുട്ട
Baby|കുഞ്ഞ്
Talking|സംസാരിക്കുന്ന
Explorer|പര്യവേക്ഷകൻ
Scholar|പണ്ഡിതൻ
Royal|രാജകീയം
Legendary|ഇതിഹാസം
discoveries|കണ്ടെത്തലുകൾ
First wins earn 10 coins each|ആദ്യ വിജയം ഓരോന്നിനും 10 നാണയം
Guided|സഹായത്തോടെ
Challenge|വെല്ലുവിളി
Picture and English hints|ചിത്രവും അർത്ഥ സൂചനയും
More choices with English clues|അർത്ഥ സൂചനയോടെ കൂടുതൽ തിരഞ്ഞെടുപ്പുകൾ
Tamil practice with fewer hints|കുറഞ്ഞ സൂചനയോടെ തമിഴ് പരിശീലനം
← All activities|← എല്ലാ പ്രവർത്തനങ്ങളും
Speak to Move|പറഞ്ഞു നടത്തൂ
Market|ചന്ത
Cook with Paatti|അമ്മൂമ്മയ്ക്കൊപ്പം പാചകം
Family {0}/3|കുടുംബം {0}/3
Village|ഗ്രാമം
Stop listening|കേൾക്കുന്നത് നിർത്തൂ
Use mic once|മൈക്ക് ഒരിക്കൽ ഉപയോഗിക്കൂ
on-device Tamil|ഫോണിനുള്ളിലെ തമിഴ്
Local voice unavailable|ഫോണിലെ ശബ്ദം ലഭ്യമല്ല
Say it aloud and tap. Mic off.|ഉറക്കെ പറഞ്ഞ് തൊടൂ. മൈക്ക് ഓഫ്.
Practice complete!|പരിശീലനം പൂർത്തിയായി!
+{0} coins|+{0} നാണയം
More family missions|കൂടുതൽ കുടുംബ ദൗത്യങ്ങൾ
Try another command.|മറ്റൊരു കൽപന പരീക്ഷിക്കൂ.
Walk to the river|പുഴയിലേക്ക് നടക്കൂ
Jump over the river|പുഴ ചാടിക്കടക്കൂ
Run to the tree|മരത്തിലേക്ക് ഓടൂ
Stop by the nest|കൂടിനടുത്ത് നിൽക്കൂ
Pick up the key|താക്കോൽ എടുക്കൂ
Open the door|വാതിൽ തുറക്കൂ
₹{0} left|₹{0} ബാക്കി
Use ₹100 in play money. Buy exactly what Kili asks for.|കളിപ്പണമായ ₹100 ഉപയോഗിക്കൂ. കിളി ചോദിക്കുന്നത് കൃത്യമായി വാങ്ങൂ.
Remove something first.|ആദ്യം എന്തെങ്കിലും മാറ്റൂ.
Checkout|പണം കൊടുക്കൂ
Check the quantities again.|അളവുകൾ വീണ്ടും നോക്കൂ.
Sweet Pongal|മധുര പൊങ്കൽ
Take rice|അരി എടുക്കൂ
Pour water|വെള്ളം ഒഴിക്കൂ
Add milk|പാൽ ചേർക്കൂ
Add jaggery|ശർക്കര ചേർക്കൂ
Stir well|നന്നായി ഇളക്കൂ
Check Paatti’s instruction again.|അമ്മൂമ്മ പറഞ്ഞത് വീണ്ടും നോക്കൂ.
Try it with family|വീട്ടുകാർക്കൊപ്പം പരീക്ഷിക്കൂ
Ask for water|വെള്ളം ചോദിക്കൂ
Count five objects together|ഒരുമിച്ച് അഞ്ചു സാധനങ്ങൾ എണ്ണൂ
Ask about someone’s day|ആരോടെങ്കിലും ദിവസം എങ്ങനെയുണ്ടായിരുന്നുവെന്ന് ചോദിക്കൂ
Can I have water?|വെള്ളം കിട്ടുമോ?
One to five|ഒന്നു മുതൽ അഞ്ചു വരെ
How was today?|ഇന്ന് എങ്ങനെയുണ്ടായിരുന്നു?
Hand the device to a parent. Did you practise together?|ഫോൺ അച്ഛനോ അമ്മയ്ക്കോ കൊടുക്കൂ. നിങ്ങൾ ഒരുമിച്ച് പരിശീലിച്ചോ?
Parent · Yes, we did|അച്ഛൻ/അമ്മ · അതെ, പരിശീലിച്ചു
Practise again|വീണ്ടും പരിശീലിക്കൂ
Ask a parent to confirm|ഉറപ്പിക്കാൻ അച്ഛനോടോ അമ്മയോടോ പറയൂ
Select a plot, then buy or move a decoration. Replaced items stay yours.|ഒരു സ്ഥലം തിരഞ്ഞെടുത്ത് അലങ്കാരം വാങ്ങുകയോ നീക്കുകയോ ചെയ്യൂ. മാറ്റിയ സാധനങ്ങൾ നിങ്ങളുടേതായി തുടരും.
Move|നീക്കൂ
Buy|വാങ്ങൂ
Clear plot|സ്ഥലം ഒഴിക്കൂ
Win a new activity for 10 coins.|10 നാണയത്തിനായി പുതിയൊരു പ്രവർത്തനം ജയിക്കൂ.
Journey|യാത്ര
Grammar|വ്യാകരണം
Story|കഥ
Catch|പിടിക്കൂ
Quiz|ചോദ്യങ്ങൾ
Talk|സംസാരം
Bank|ബാങ്ക്
Family|കുടുംബം
Me|ഞാൻ
TODAY'S GOAL|ഇന്നത്തെ ലക്ഷ്യം
You restored the lost verse!|നഷ്ടപ്പെട്ട പദ്യം നിങ്ങൾ വീണ്ടെടുത്തു!
Review|ആവർത്തനം
Open the scroll|ചുരുൾ തുറക്കൂ
Open the scroll →|ചുരുൾ തുറക്കൂ →
Open the scroll: {0}|ചുരുൾ തുറക്കൂ: {0}
Read the scroll again|ചുരുൾ വീണ്ടും വായിക്കൂ
Scroll sealed|ചുരുൾ മുദ്രവെച്ചിരിക്കുന്നു
{0} lesson to go|ഇനി {0} പാഠം ബാക്കി
{0} lessons to go|ഇനി {0} പാഠങ്ങൾ ബാക്കി
Play|കളിക്കൂ
Tap Kili for a funny Tamil pep talk!|കിളിയെ തൊട്ട് രസകരമായ തമിഴ് പ്രോത്സാഹനം കേൾക്കൂ!
Vanakkam! Poke my belly for Tamil wisdom — or gossip about Paatti! 🦜|വണക്കം! തമിഴ് ജ്ഞാനത്തിനോ അമ്മൂമ്മയുടെ വിശേഷത്തിനോ എന്റെ വയറ്റിൽ തൊടൂ! 🦜
Breaking news: your cousin still only says 'Okay Paatti'. You’re winning!|പുതിയ വാർത്ത: നിങ്ങളുടെ കസിൻ ഇപ്പോഴും ‘ഓക്കെ പാട്ടി’ എന്നേ പറയൂ. നിങ്ങളാണ് മുന്നിൽ!
If you mix up ல, ள, and ழ, blame Tamil’s 2,000-year-old tongue twisters 😂|ல, ள, ழ കുഴങ്ങിയാൽ, 2,000 വർഷം പഴക്കമുള്ള തമിഴ് നാവുളുക്കികളെ പഴിക്കൂ 😂
Zero textbook tears here — only filter kaapi & sambar energy ☕|ഇവിടെ പാഠപുസ്തക കണ്ണീരില്ല, ഫിൽറ്റർ കാപ്പിയും സാമ്പാർ ഊർജവും മാത്രം ☕
Rule #1: Say it in Tanglish if stuck. Rule #2: Pet Kili for extra luck!|നിയമം 1: കുടുങ്ങിയാൽ ഇംഗ്ലീഷ് കലർന്ന തമിഴിൽ പറയൂ. നിയമം 2: ഭാഗ്യത്തിന് കിളിയെ തലോടൂ!
One Tamil phrase on Sunday call = instant favourite grandchild upgrade 🏆|ഞായറാഴ്ച ഫോണിൽ ഒരു തമിഴ് വാചകം = ഉടൻ അമ്മൂമ്മയുടെ പ്രിയ പേരക്കുട്ടി 🏆
🔁 Memory Boost: {0} due phrase →|🔁 ഓർമ്മയ്ക്ക് കരുത്ത്: {0} വാചകം ബാക്കി →
🔁 Memory Boost: {0} due phrases →|🔁 ഓർമ്മയ്ക്ക് കരുത്ത്: {0} വാചകങ്ങൾ ബാക്കി →
More to play|ഇനിയും കളികൾ
Kili’s Adventure|കിളിയുടെ സാഹസം
Finish {0} to find the way here|ഇവിടേക്കുള്ള വഴി കിട്ടാൻ {0} പൂർത്തിയാക്കൂ
So far: {0}|ഇതുവരെ: {0}
Guide|സഹായി
START|തുടങ്ങൂ
First Alphabets (Uyir)|ആദ്യ അക്ഷരങ്ങൾ (സ്വരങ്ങൾ)
Everyday Letters & Words|നിത്യജീവിതത്തിലെ അക്ഷരങ്ങളും വാക്കുകളും
Form Phrases from Your Words|നിങ്ങളുടെ വാക്കുകൾ കൊണ്ട് വാചകമുണ്ടാക്കൂ
The mountain land|മലകളുടെ ദേശം
Pongal and festivals|പൊങ്കലും ഉത്സവങ്ങളും
The forest land|കാടിന്റെ ദേശം
Call Paatti|അമ്മൂമ്മയെ വിളിക്കൂ
The river land|പുഴയുടെ ദേശം
At the dining table|ഊണുമേശയിൽ
The sea land|കടലിന്റെ ദേശം
Poompuhar market|പൂംപുഹാർ ചന്ത
Coming home|വീട്ടിലേക്ക് മടക്കം
The dry land|വരണ്ട ദേശം
Speak with confidence|ധൈര്യത്തോടെ സംസാരിക്കൂ
Living Thirukkural|ജീവിതത്തിലെ തിരുക്കുറൾ
Step {0}|പടി {0}
SRS Review|ആവർത്തനം
📖 GUIDEBOOK|📖 സഹായപുസ്തകം
{0} SENTENCES|{0} വാക്യങ്ങൾ
Tap a sentence to hear it.|വാക്യത്തിൽ തൊട്ട് കേൾക്കൂ.
a (as in America)|അ (അമ്മ എന്നതിലെ പോലെ)
aa (long a, as in father)|ആ (ദീർഘം, ആന എന്നതിലെ പോലെ)
i (as in pin)|ഇ (ഇല എന്നതിലെ പോലെ)
u (as in put)|ഉ (ഉപ്പ് എന്നതിലെ പോലെ)
e (as in pen)|എ (എലി എന്നതിലെ പോലെ, ഹ്രസ്വം)
va (lower lip near the upper teeth, softer than English v)|വ (കീഴ്ച്ചുണ്ട് മേൽപ്പല്ലിനടുത്ത്, മെല്ലെ)
na (soft dental n)|ന (നാവ് പല്ലിൽ, മൃദുവായ ന)
tha (a clean t with the tongue on the upper teeth, no hiss)|ത (നാവ് മേൽപ്പല്ലിൽ, ശുദ്ധമായ ത)
paa (ப + ா long vowel)|പാ (ப + ா ദീർഘ സ്വരം)
zha (curl tongue gently back)|ഴ (മലയാളത്തിലെ ഴ തന്നെ)
Uyir|സ്വരം
Uyirmei|കൂട്ടക്ഷരം
Vowel {0}|സ്വരം {0}
Consonant + a|വ്യഞ്ജനം + അ
Long aa|ദീർഘമായ ആ
Special Tamil Letter|പ്രത്യേക തമിഴ് അക്ഷരം
Sound: {0}|ശബ്ദം: {0}
👆 Tap letter to hear & pop!|👆 അക്ഷരത്തിൽ തൊട്ട് കേൾക്കൂ!
Tap the letter for “{0}”|“{0}” എന്ന അക്ഷരത്തിൽ തൊടൂ
Meet the alphabet|അക്ഷരത്തെ പരിചയപ്പെടൂ
Spot the Tamil alphabet|തമിഴ് അക്ഷരം കണ്ടെത്തൂ
Word with “{0}”|“{0}” ഉള്ള വാക്ക്
New phrase|പുതിയ വാചകം
{0} sentences to know|അറിയേണ്ട {0} വാക്യങ്ങൾ
What does this mean?|ഇതിന്റെ അർത്ഥം എന്താണ്?
Ears up! What did you hear?|ചെവി കൂർപ്പിക്കൂ! എന്താണ് കേട്ടത്?
Form the word from letters|അക്ഷരങ്ങൾ കൊണ്ട് വാക്കുണ്ടാക്കൂ
Build the Tamil sentence|തമിഴ് വാക്യമുണ്ടാക്കൂ
Paatti is on the phone!|അമ്മൂമ്മ ഫോണിലുണ്ട്!
Mic check! Your turn to speak|മൈക്ക് പരിശോധന! ഇനി പറയാനുള്ള ഊഴം നിങ്ങളുടേത്
Fill in the missing word|കാണാത്ത വാക്ക് പൂരിപ്പിക്കൂ
Fill in the missing letter|കാണാത്ത അക്ഷരം പൂരിപ്പിക്കൂ
Match the following|ചേരുംപടി ചേർക്കൂ
Write the letter|അക്ഷരം എഴുതൂ
Write it in Tamil|തമിഴിൽ എഴുതൂ
One more try|ഒരു ശ്രമം കൂടി
Listen first, then say it aloud once with me.|ആദ്യം കേൾക്കൂ, പിന്നെ എനിക്കൊപ്പം ഒരിക്കൽ ഉറക്കെ പറയൂ.
No rush! We’ll meet this one again soon.|തിടുക്കമില്ല! ഇത് വൈകാതെ വീണ്ടും കാണാം.
Tap the giant “{0}” card to hear it pop!|വലിയ “{0}” കാർഡിൽ തൊട്ട് കേൾക്കൂ!
Which Tamil letter makes the sound “{0}”?|“{0}” എന്ന ശബ്ദം ഏത് തമിഴ് അക്ഷരത്തിന്റേതാണ്?
Look! “{0}” starts the real word “{1}” ({2})!|നോക്കൂ! “{1}” ({2}) എന്ന വാക്ക് “{0}” ൽ തുടങ്ങുന്നു!
Look! “{0}” is in the real word “{1}” ({2})!|നോക്കൂ! “{1}” ({2}) എന്ന വാക്കിൽ “{0}” ഉണ്ട്!
Shhh — my feathers are tuned in! Tap stop when done.|ശ്ശ്, എന്റെ ചെവി തയ്യാർ! കഴിഞ്ഞാൽ നിർത്താൻ തൊടൂ.
No peeking! Tell Paatti in Tamil.|ഒളിഞ്ഞുനോക്കരുത്! അമ്മൂമ്മയോട് തമിഴിൽ പറയൂ.
Trrring! Pick up, it’s Paatti!|ട്രിങ്! ഫോൺ എടുക്കൂ, അമ്മൂമ്മയാണ്!
Speak in Tamil or Tanglish — Kili never judges an accent!|തമിഴിൽ പറയൂ, ഇംഗ്ലീഷ് കലർന്നാലും കുഴപ്പമില്ല. കിളി ഒരിക്കലും ഉച്ചാരണം കേട്ട് ചിരിക്കില്ല!
Snap the letters in order to form “{0}” ({1})!|“{0}” ({1}) ആകാൻ അക്ഷരങ്ങൾ ക്രമത്തിൽ ചേർക്കൂ!
Tap the word tiles in Tamil order (verb usually comes last!).|വാക്കുകളിൽ തമിഴ് ക്രമത്തിൽ തൊടൂ. മലയാളത്തിലെ പോലെ ക്രിയ സാധാരണ അവസാനം വരും!
Trace it, then hide it and write it yourself!|അതിനു മുകളിലൂടെ വരയ്ക്കൂ, പിന്നെ മറച്ച് നിങ്ങൾ തന്നെ എഴുതൂ!
Now put the word on the palm leaf!|ഇനി വാക്ക് താളിയോലയിൽ എഴുതൂ!
The sea washed a piece away! Which one fits?|കടൽ ഒരു കഷണം ഒഴുക്കിക്കൊണ്ടുപോയി! ഏതാണ് ചേരുന്നത്?
Tap each sentence to hear it. You will use them next!|ഓരോ വാക്യത്തിലും തൊട്ട് കേൾക്കൂ. അടുത്തതായി അവ ഉപയോഗിക്കും!
Tap a Tamil word, then its meaning.|ഒരു തമിഴ് വാക്കിൽ തൊടൂ, പിന്നെ അതിന്റെ അർത്ഥത്തിൽ.
Tap Play Tamil (or Slow turtle) and catch the meaning.|“തമിഴ് കേൾക്കൂ” (അല്ലെങ്കിൽ പതുക്കെയുള്ള ആമ) തൊട്ട് അർത്ഥം പിടിക്കൂ.
Good effort! It will come back in review.|നല്ല ശ്രമം! ഇത് ആവർത്തനത്തിൽ വീണ്ടും വരും.
All matched, first try!|ആദ്യ ശ്രമത്തിൽ തന്നെ എല്ലാം ചേർന്നു!
All matched!|എല്ലാം ചേർന്നു!
Sarvam heard: “{0}”|Sarvam കേട്ടത്: “{0}”
Try once more! 🦜|ഒന്നുകൂടി ശ്രമിക്കൂ! 🦜
Plot twist! 😂|കഥയിൽ വഴിത്തിരിവ്! 😂
So close! 🦜|വളരെ അടുത്ത്! 🦜
Letter “{0}” unlocked! Now let’s see a word with it.|“{0}” അക്ഷരം തുറന്നു! ഇനി അതുള്ള ഒരു വാക്ക് കാണാം.
That sound is “{0}” ({1}).|ആ ശബ്ദം “{0}” ({1}) ആണ്.
Good reading! Now let’s use them.|നന്നായി വായിച്ചു! ഇനി ഉപയോഗിക്കാം.
Word & meaning unlocked!|വാക്കും അർത്ഥവും തുറന്നു!
Meaning: “{0}”.|അർത്ഥം: “{0}”.
The missing piece is “{0}”.|കാണാതായ കഷണം “{0}” ആണ്.
Correct build: {0}|ശരിയായ രൂപം: {0}
Good effort! Say it aloud once more — it will come back in review.|നല്ല ശ്രമം! ഒന്നുകൂടി ഉറക്കെ പറയൂ, ഇത് ആവർത്തനത്തിൽ വീണ്ടും വരും.
Certified Paatti Favourite 🏆|അമ്മൂമ്മ അംഗീകരിച്ച പ്രിയ പേരക്കുട്ടി 🏆
Filter Kaapi Legend ☕|ഫിൽറ്റർ കാപ്പി വീരൻ ☕
Grandmaster of ழ 🦜|ழ മഹാഗുരു 🦜
Sunday Call Superstar 📞|ഞായറാഴ്ച ഫോൺ താരം 📞
Sema! +{0} XP! 🎉|സൂപ്പർ! +{0} XP! 🎉
Heard|കേട്ടത്
Said|പറഞ്ഞത്
Wrote|എഴുതിയത്
later|പിന്നീട്
📞 Your Paatti lines are ready|📞 അമ്മൂമ്മയോട് പറയാനുള്ള വാചകങ്ങൾ തയ്യാർ
Back to Tamilakam trail 🌿|തമിഴകം പാതയിലേക്ക് മടങ്ങൂ 🌿
Hear letter|അക്ഷരം കേൾക്കൂ
Play Tamil|തമിഴ് കേൾക്കൂ
In class / written|ക്ലാസിൽ / എഴുത്തിൽ
At home (spoken)|വീട്ടിൽ (സംസാരത്തിൽ)
Tap letter tiles below in order!|താഴെയുള്ള അക്ഷരങ്ങളിൽ ക്രമത്തിൽ തൊടൂ!
Tap word tiles below in order!|താഴെയുള്ള വാക്കുകളിൽ ക്രമത്തിൽ തൊടൂ!
Speak now! Tap to stop, or it stops after 8 seconds.|ഇനി സംസാരിക്കൂ! നിർത്താൻ തൊടൂ, അല്ലെങ്കിൽ 8 സെക്കൻഡ് കഴിഞ്ഞ് തനിയെ നിൽക്കും.
Tap the mic and answer Paatti.|മൈക്കിൽ തൊട്ട് അമ്മൂമ്മയ്ക്ക് മറുപടി പറയൂ.
Tap the mic and repeat the phrase.|മൈക്കിൽ തൊട്ട് വാചകം ആവർത്തിക്കൂ.
✓ Caught: {0}|✓ കിട്ടി: {0}
Focus next on: {0}|ഇനി ശ്രദ്ധിക്കേണ്ടത്: {0}
No mic here — say it aloud and continue →|ഇവിടെ മൈക്കില്ല. ഉറക്കെ പറഞ്ഞ് തുടരൂ →
Voice offline — continue lesson →|ശബ്ദം ലഭ്യമല്ല. പാഠം തുടരൂ →
Continue →|തുടരൂ →
Got it! ✨|മനസ്സിലായി! ✨
Check|പരിശോധിക്കൂ
Paatti is calling…|അമ്മൂമ്മ വിളിക്കുന്നു…
Paatti · on the call|അമ്മൂമ്മ · ഫോണിൽ
How do you say “{0}”?|“{0}” തമിഴിൽ എങ്ങനെ പറയും?
📞 Answer|📞 ഫോൺ എടുക്കൂ
Hello dear! It’s Grandma. Have you eaten? Now, how would you say this in Tamil?|ഹലോ കണ്ണേ! അമ്മൂമ്മയാണ്. ഊണു കഴിച്ചോ? ശരി, ഇത് തമിഴിൽ എങ്ങനെ പറയും?
Oh, you picked up! Are you well, sweetheart? Come on, say this in Tamil, let me hear!|ഓ, ഫോൺ എടുത്തല്ലോ! സുഖമാണോ പൊന്നേ? വാ, ഇത് തമിഴിൽ പറയ്, കേൾക്കട്ടെ!
Dear, I called just to hear your voice. How would you say this? Tell me!|കണ്ണേ, നിന്റെ ശബ്ദം കേൾക്കാൻ വിളിച്ചതാ. ഇത് എങ്ങനെ പറയും? പറയ്!
Forgotten your Grandma, sweetheart? Only joking! Let’s hear this in Tamil.|അമ്മൂമ്മയെ മറന്നോ പൊന്നേ? വെറുതെ പറഞ്ഞതാ! ഇത് തമിഴിൽ പറയ്, കേൾക്കട്ടെ.
AND THEN…|എന്നിട്ട്…
What happens next?|അടുത്തത് എന്താകും?
Back to the map|ഭൂപടത്തിലേക്ക് തിരികെ
`;

export const toMalayalam = translator(moreIn(4) + MALAYALAM_TEXT, MALAYALAM_JOURNEY);
