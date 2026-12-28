import { TELUGU_JOURNEY } from "./teluguJourney.ts";
import { moreIn } from "./moreText.ts";
import { translator } from "./translate.ts";

/**
 * The app in Telugu. Every line is: English as the app says it | Telugu. {0} and {1} stand for whatever changes.
 * Our own translations: a Telugu speaker should check them before they are called final.
 */
export const TELUGU_TEXT = `
Close|మూసేయండి
Change avatar|పాత్ర మార్చండి
{0} left|{0} మిగిలి ఉన్నాయి
Complete a land to change your avatar.|పాత్ర మార్చడానికి ఒక నేల పూర్తి చేయండి.
Rajaraja Cholan|రాజరాజ చోళుడు
Kundavai|కుందవై
Rajendra Cholan|రాజేంద్ర చోళుడు
Velu Nachiyar|వేలు నాచియార్
Thiruvalluvar|తిరువళ్ళువర్
Pegan|పేగన్
Paari|పారి
Karikalan|కరికాల చోళుడు
Manimekalai|మణిమేఖల
Kannagi|కణ్ణగి
Avvaiyar|అవ్వైయార్
Chola king who built the great temple at Thanjavur|తంజావూరు పెద్ద గుడి కట్టించిన చోళ రాజు
Chola princess, Rajaraja’s wise elder sister|చోళ రాకుమారి, రాజరాజు తెలివైన అక్క
Chola king whose fleet crossed the ocean|సముద్రం దాటిన నౌకాదళం గల చోళ రాజు
Queen of Sivaganga who fought the East India Company|ఈస్ట్ ఇండియా కంపెనీతో పోరాడిన శివగంగ రాణి
Poet of the Thirukkural|తిరుక్కురళ్ కవి
Hill chief who gave his shawl to a peacock|నెమలికి తన శాలువా ఇచ్చిన కొండ నాయకుడు
Chief who gave his chariot to a jasmine vine|మల్లె తీగకు తన రథం ఇచ్చిన నాయకుడు
Early Chola king linked to the Kallanai dam|కల్లణై ఆనకట్టతో పేరు ముడిపడిన తొలి చోళ రాజు
Epic heroine who fed the hungry|ఆకలిగా ఉన్నవారికి అన్నం పెట్టిన కావ్య నాయిక
Epic heroine who stood up to a king for justice|న్యాయం కోసం రాజును ఎదిరించిన కావ్య నాయిక
Beloved poet, adviser to chiefs|అందరికీ ఇష్టమైన కవయిత్రి, నాయకుల సలహాదారు
Meet them in {0}|వీరిని {0} లో కలవండి
Talk with your family in Tamil|మీ కుటుంబంతో తమిళంలో మాట్లాడండి
Practise real conversations aloud. Pesalam hears what you say and helps you fix it. You don’t need to know Tamil letters.|నిజమైన సంభాషణలను పైకి మాట్లాడుతూ నేర్చుకోండి. పేసలాం మీ మాట విని, సరిదిద్దుకోవడానికి సాయం చేస్తుంది. తమిళ అక్షరాలు రాకపోయినా పర్వాలేదు.
Start speaking Tamil|తమిళం మాట్లాడటం మొదలుపెట్టండి
Free, with no sign-up.|ఉచితం, సైన్ అప్ అవసరం లేదు.
Hear Paatti|అమ్మమ్మ మాట వినండి
You can answer|మీరు ఇలా అనవచ్చు
I already have a profile|నాకు ముందే ప్రొఫైల్ ఉంది
When you speak, your recording goes to Sarvam to be turned into text.|మీరు మాట్లాడినప్పుడు, మీ రికార్డింగ్‌ను అక్షరాలుగా మార్చడానికి Sarvam కి పంపుతాం.
Mom|అమ్మ
Dad|నాన్న
Squirrel|ఉడుత
Rice|బియ్యం
Love|ప్రేమ
Goat|మేక
Turtle|తాబేలు
River / Six|నది / ఆరు
Owl|గుడ్లగూబ
Banyan tree|మర్రిచెట్టు
Leaf|ఆకు
Idli|ఇడ్లీ
Sweet|తీపి
Thunder|ఉరుము
Night|రాత్రి
Housefly|ఈగ
Spear|ఈటె
Wetness|తడి
Date palm|ఖర్జూరం
Generosity|దానగుణం
Salt|ఉప్పు
Food|ఆహారం
World|లోకం
Lip|పెదవి
Clothes|బట్టలు
Swing|ఊయల
Needle|సూది
Town / Village|ఊరు
Pickle|ఊరగాయ
Purple|ఊదా రంగు
Mouse|ఎలుక
Ant|చీమ
Lemon|నిమ్మకాయ
Eight|ఎనిమిది
Oil|నూనె
Ladder|నిచ్చెన
Lake|చెరువు
Seven|ఏడు
Cardamom|ఏలకులు
Plough|నాగలి
One|ఒకటి
Camel|ఒంటె
Sound|శబ్దం
Light|వెలుగు
Nine|తొమ్మిది
Boat|పడవ
Wolf|తోడేలు
Running|పరుగు
Palm leaf|తాటాకు
Painting|చిత్రం
Five|ఐదు
Fifty|యాభై
Doubt|సందేహం
Five people|ఐదుగురు
Tamil month (Oct–Nov)|తమిళ నెల (అక్టోబర్–నవంబర్)
Poetess Avvaiyar|కవయిత్రి అవ్వైయార్
Medicine|మందు
Jealousy|అసూయ
Avvai|అవ్వై
ஆ is அ with a curled tail, dragging out the sound.|ஆ అంటే చివర తోక చుట్టిన அ. ఆ తోక శబ్దాన్ని సాగదీస్తుంది.
ஈ looks like a buzzing fly’s wings. Hold it: “eeee!”|ஈ ఎగిరే ఈగ రెక్కల్లా కనిపిస్తుంది. సాగదీసి అనండి: “ఈఈఈ!”
ஊ adds a seat on top (ள), like swinging long on an ஊஞ்சல்.|ஊ లో உ మీద ఒక పీట (ள) ఉంటుంది, ஊஞ்சல் (ఊయల) మీద పొడవుగా ఊగినట్టు.
ஏ drops a long leg straight down, like a tall ladder.|ஏ కు ఒక పొడవైన కాలు నేరుగా కిందికి దిగుతుంది, ఎత్తైన నిచ్చెనలా.
ஓ adds a wave loop at the bottom, like a boat on water.|ஓ కింద అలలాంటి వంపు ఉంటుంది, నీటి మీద పడవలా.
A wavy shape with no short twin. Always 2 beats.|అలలా వంపులు తిరిగిన అక్షరం. దీనికి పొట్టి జంట లేదు. ఎప్పుడూ 2 తాళాలు.
ஒ and ள standing together. Always 2 beats.|ஒ, ள పక్కపక్కనే నిలబడ్డాయి. ఎప్పుడూ 2 తాళాలు.
5 vowels are short: 1 beat. 7 vowels are long: 2 beats.|5 అచ్చులు పొట్టివి: 1 తాళం. 7 అచ్చులు పొడవైనవి: 2 తాళాలు.
Short · 1 beat|పొట్టి · 1 తాళం
Long · 2 beats|పొడవు · 2 తాళాలు
short · 1 beat|పొట్టి · 1 తాళం
long · 2 beats|పొడవు · 2 తాళాలు
Listen: first the short one, then the long one. Now try again.|వినండి: ముందు పొట్టిది, తర్వాత పొడవైనది. ఇప్పుడు మళ్ళీ ప్రయత్నించండి.
This one has no short twin. Listen to it stretch, then try again.|దీనికి పొట్టి జంట లేదు. ఇది ఎలా సాగుతుందో విని, మళ్ళీ ప్రయత్నించండి.
Listen to the word. Is the first sound short or long?|పదం వినండి. మొదటి శబ్దం పొట్టిదా, పొడవైనదా?
Which one is its long twin?|దీని పొడవైన జంట ఏది?
Curveball! Which vowel has NO short twin?|మెలిక ప్రశ్న! ఏ అచ్చుకు పొట్టి జంట లేదు?
Look for one of the two solo heroes.|ఒంటరిగా ఉండే ఇద్దరు వీరుల్లో ఒకరిని వెతకండి.
👂 Ear Duel|👂 చెవుల పోటీ
🧱 Word Builder|🧱 పదం కట్టండి
🔎 Tail Spotter|🔎 తోక వెతకండి
🪣 Bucket Sort|🪣 బుట్టల్లో వేయండి
🎙️ Echo Check|🎙️ ప్రతిధ్వని పరీక్ష
Start with அ and ஆ →|அ, ஆ తో మొదలుపెట్టండి →
🎙️ Now you say them →|🎙️ ఇప్పుడు మీరు అనండి →
🎙️ Say {0} and {1}|🎙️ {0}, {1} అనండి
Vowels · Beat & Stretch|అచ్చులు · తాళం, సాగతీత
12 vowels|12 అచ్చులు
Next pair →|తర్వాతి జంట →
Meet the heroes →|వీరులను కలవండి →
{0} →|{0} →
அருமை! 12 Vowels Mastered!|அருமை! 12 అచ్చులు వచ్చేశాయి!
5 Twins + 2 Heroes = 12 Vowels|5 జంటలు + 2 వీరులు = 12 అచ్చులు
🪙 Reward saved in your bank.|🪙 బహుమతి మీ బ్యాంకులో చేరింది.
Good practice!|మంచి సాధన!
Play again for a new set of words.|కొత్త పదాల కోసం మళ్ళీ ఆడండి.
Back to grammar|వ్యాకరణానికి తిరిగి వెళ్ళండి
On to the consonants →|ఇక హల్లులు →
🔁 Play the games again|🔁 ఆటలు మళ్ళీ ఆడండి
Beat & Stretch|తాళం, సాగతీత
உயிரெழுத்துகள் · 12 vowels|உயிரெழுத்துகள் · 12 అచ్చులు
குறில் · Tap|குறில் · ఒకసారి తట్టండి
நெடில் · Press and hold|நெடில் · నొక్కి పట్టుకోండి
🦸 Two solo heroes: no short twin|🦸 ఇద్దరు ఒంటరి వీరులు: పొట్టి జంట లేదు
THE RULE|నియమం
HOLD · 2 beats|పట్టుకోండి · 2 తాళాలు
TAP · 1 beat|తట్టండి · 1 తాళం
📜 Book Tamil|📜 పుస్తక తమిళం
🧠 REMEMBER IT|🧠 ఇలా గుర్తుంచుకోండి
Keep holding {0} until the bar is full.|పట్టీ నిండే వరకు {0} ని నొక్కి పట్టుకోండి.
Hear them side by side|రెండిటినీ పక్కపక్కన వినండి
Hear both heroes|ఇద్దరు వీరులనూ వినండి
🦸 The two solo heroes|🦸 ఇద్దరు ఒంటరి వీరులు
No short twin. Always hold for 2 beats.|పొట్టి జంట లేదు. ఎప్పుడూ 2 తాళాలు పట్టుకోండి.
SAY {0} OF {1}  ·  ⭐ {2}|అనండి {0}/{1}  ·  ⭐ {2}
ROUND {0} OF {1}  ·  ⭐ {2}|రౌండ్ {0}/{1}  ·  ⭐ {2}
🔊 Listen first|🔊 ముందు వినండి
🔊 Hear it again|🔊 మళ్ళీ వినండి
How long was that sound?|ఆ శబ్దం ఎంత పొడవుగా ఉంది?
Which vowel is missing?|ఏ అచ్చు లేదు?
Next game →|తర్వాతి ఆట →
Next round →|తర్వాతి రౌండ్ →
Next →|తర్వాత →
Finish →|ముగించండి →
{0} is {1}.|{0} అంటే {1}.
{0} is {1}. It will come back.|{0} అంటే {1}. ఇది మళ్ళీ వస్తుంది.
{0}: {1}|{0}: {1}
{0} is a solo hero. Always 2 beats.|{0} ఒంటరి వీరుడు. ఎప్పుడూ 2 తాళాలు.
{0} OF 12 SORTED  ·  ⏱️ {1}s|12 లో {0} సర్దారు  ·  ⏱️ {1} సె
🪣 All 12 in {0}s!|🪣 {0} సెకన్లలో మొత్తం 12!
Tap the bucket it belongs in.|ఇది ఏ బుట్టలోదో దాన్ని తాకండి.
5 short and 7 long.|5 పొట్టివి, 7 పొడవైనవి.
Short|పొట్టి
Long|పొడవు
PAIR {0} OF {1}|జంట {0}/{1}
Now say both: one short, then one long.|ఇప్పుడు రెండూ అనండి: ఒకటి పొట్టిగా, ఒకటి పొడవుగా.
Listening… tap to stop.|వింటున్నాం… ఆపడానికి తాకండి.
Measuring your beats…|మీ తాళాలు కొలుస్తున్నాం…
Working out what you said…|మీరు ఏమన్నారో చూస్తున్నాం…
Kili measures how long you hold each sound. Your ear checks the vowel.|మీరు ప్రతి శబ్దాన్ని ఎంతసేపు పట్టుకున్నారో కిలి కొలుస్తుంది. అచ్చు సరైనదో కాదో మీ చెవి చెబుతుంది.
🤫 Quiet mode: skip speaking|🤫 నిశ్శబ్ద పద్ధతి: మాట్లాడటం వదిలేయండి
🤫 Quiet mode|🤫 నిశ్శబ్ద పద్ధతి
Skip this one|దీన్ని వదిలేయండి
▶ Hear yourself|▶ మీ గొంతు వినండి
Tap the mic and say only {0}.|మైక్ తాకి {0} మాత్రమే అనండి.
Tap the mic and say it.|మైక్ తాకి అనండి.
Kili heard: {0}|కిలికి వినిపించింది: {0}
Kili listened|కిలి విన్నది
It starts with {0}.|ఇది {0} తో మొదలవుతుంది.
Well said!|చక్కగా అన్నారు!
Not quite. Listen once more, then try again.|ఇంకా కుదరలేదు. మరోసారి విని, మళ్ళీ ప్రయత్నించండి.
I did not hear you. Move closer and try again.|మీ మాట వినిపించలేదు. దగ్గరగా వచ్చి మళ్ళీ అనండి.
I heard one sound. Leave a small gap between the two.|ఒక్క శబ్దమే వినిపించింది. రెండిటి మధ్య కొంచెం ఆగండి.
Short, then long. You have the beat!|ముందు పొట్టి, తర్వాత పొడవు. తాళం కుదిరింది!
Hold the second one longer: two full beats.|రెండోదాన్ని ఇంకాసేపు పట్టుకోండి: పూర్తిగా రెండు తాళాలు.
I could not hear that. Try again, or skip.|అది వినిపించలేదు. మళ్ళీ ప్రయత్నించండి, లేదా వదిలేయండి.
I could not catch a single vowel. Say only {0}.|ఒక్క అచ్చు కూడా స్పష్టంగా వినిపించలేదు. {0} మాత్రమే అనండి.
That sounded like {0}. Listen to {1}, then try again.|అది {0} లా వినిపించింది. {1} విని, మళ్ళీ అనండి.
{0} or {1}|{0} లేదా {1}
Right sound, but too short. Hold {0} for 2 beats.|శబ్దం సరైనదే, కానీ మరీ పొట్టిగా ఉంది. {0} ని 2 తాళాలు పట్టుకోండి.
Right sound, but too long. Say {0} in 1 quick beat.|శబ్దం సరైనదే, కానీ మరీ పొడవుగా ఉంది. {0} ని చటుక్కున 1 తాళంలో అనండి.
Good beat! I could only check the length this time.|తాళం బాగుంది! ఈసారి పొడవును మాత్రమే చూడగలిగాను.
Good! {0} and {1} sound alike to me, so the word will prove it.|బాగుంది! {0}, {1} నాకు ఒకేలా వినిపిస్తాయి, తర్వాతి పదం దాన్ని తేలుస్తుంది.
I heard the sound of {0}.|{0} శబ్దం వినిపించింది.
I heard {0}!|{0} వినిపించింది!
This recording could not be read. Try again, or skip.|ఈ రికార్డింగ్ చదవలేకపోయాం. మళ్ళీ ప్రయత్నించండి, లేదా వదిలేయండి.
The mic is off. Allow the microphone for this app in your phone's Settings, then tap the mic again.|మైక్ ఆపి ఉంది. ఫోన్ సెట్టింగ్స్‌లో ఈ యాప్‌కు మైక్ అనుమతి ఇచ్చి, మళ్ళీ మైక్ తాకండి.
The mic is blocked here. Allow the microphone for this page, or open it in Chrome or Safari, then tap the mic again.|ఇక్కడ మైక్ ఆపబడింది. ఈ పేజీకి మైక్ అనుమతి ఇవ్వండి, లేదా Chrome లేదా Safari లో తెరిచి, మళ్ళీ మైక్ తాకండి.
No audio captured. Tap the mic and try again.|ఏమీ రికార్డ్ కాలేదు. మైక్ తాకి మళ్ళీ ప్రయత్నించండి.
Too many voice requests. Wait a moment and try again.|ఒకేసారి చాలా అభ్యర్థనలు వచ్చాయి. కాసేపు ఆగి మళ్ళీ ప్రయత్నించండి.
Did not catch any speech. Try speaking closer to the mic.|మాటలేవీ వినిపించలేదు. మైక్‌కు దగ్గరగా మాట్లాడండి.
Watch|చూడండి
Learn|నేర్చుకోండి
Choose|ఎంచుకోండి
Act|నటించండి
Write|రాయండి
Watch the scene. You are the one with the red bag.|దృశ్యం చూడండి. ఎర్ర సంచి ఉన్నది మీరే.
Hear your line, tap each word, then say it.|మీ మాట విని, ఒక్కో పదాన్ని తాకి, తర్వాత అనండి.
What will you answer?|మీరు ఏమని జవాబిస్తారు?
Say your line. Your character will speak it.|మీ మాట అనండి. మీ పాత్ర దాన్ని పలుకుతుంది.
One word from this scene, in your own hand.|ఈ దృశ్యంలోని ఒక పదం, మీ చేతిరాతలో.
Arriving at Grandma’s|అమ్మమ్మ ఇంటికి చేరడం
greet Grandma and settle in|అమ్మమ్మను పలకరించి కుదురుకోవడం
Come in, dear! How are you?|లోపలికి రా కన్నా! ఎలా ఉన్నావు?
I am well, Grandma|నేను బాగున్నాను అమ్మమ్మా
How was the journey?|ప్రయాణం ఎలా జరిగింది?
It was good, I am a little tired|బాగా జరిగింది, కొంచెం అలసటగా ఉంది
Do you want water or coffee?|నీళ్ళు కావాలా, కాఫీ కావాలా?
Please give me water, Grandma|నీళ్ళు ఇవ్వండి అమ్మమ్మా
How many days will you stay?|ఎన్ని రోజులు ఉంటావు?
I will stay ten days|పది రోజులు ఉంటాను
Please give me water|నీళ్ళు ఇవ్వండి
Please give me coffee|కాఫీ ఇవ్వండి
Please give me milk|పాలు ఇవ్వండి
water|నీళ్ళు
Evening in Grandma’s village. Paatti stands at her door, watching the road. A small figure with a big bag comes round the corner…|అమ్మమ్మ ఊళ్ళో సాయంత్రం. అమ్మమ్మ గుమ్మం దగ్గర నిలబడి దారి చూస్తోంది. పెద్ద సంచితో ఒక చిన్న ఆకారం మలుపు తిరిగి వస్తోంది…
Paatti’s face lights up. She opens her arms.|అమ్మమ్మ ముఖం వెలిగిపోతుంది. చేతులు చాస్తుంది.
You put your palms together and greet her.|మీరు చేతులు జోడించి ఆమెకు నమస్కరిస్తారు.
She leads you inside and rests a hand on your head.|ఆమె మిమ్మల్ని లోపలికి తీసుకెళ్ళి, తల మీద చేయి వేస్తుంది.
You let your shoulders drop.|మీరు హాయిగా ఊపిరి పీల్చుకుంటారు.
She holds out a brass tumbler.|ఆమె ఇత్తడి గ్లాసు అందిస్తుంది.
You reach for the water.|మీరు నీళ్ళ కోసం చేయి చాస్తారు.
She is already planning what to cook.|ఏం వండాలా అని ఆమె అప్పుడే ఆలోచిస్తోంది.
You show her with your fingers.|మీరు వేళ్ళతో చూపిస్తారు.
Paatti claps her hands. Ten days! She is already soaking rice for the dosai.|అమ్మమ్మ చప్పట్లు కొడుతుంది. పది రోజులా! దోశల కోసం అప్పుడే బియ్యం నానబెడుతోంది.
அருமை! You did it!|அருமை! మీరు సాధించారు!
In Tamil, you can now {0}.|ఇప్పుడు తమిళంలో మీకు ఇది వచ్చు: {0}.
After this scene you can {0} in Tamil.|ఈ దృశ్యం తర్వాత తమిళంలో మీకు ఇది వస్తుంది: {0}.
🪙 +{0} kaasu saved|🪙 +{0} కాసులు దాచారు
{0}/{1} said aloud|{1} లో {0} పైకి అన్నారు
SAME SENTENCE, NEW WORDS|అదే వాక్యం, కొత్త పదాలు
Tap to hear, then say it. Change one word and you can say much more.|విని, తర్వాత అనండి. ఒక్క పదం మారిస్తే ఇంకెన్నో చెప్పగలరు.
All conversations|అన్ని సంభాషణలు
You|మీరు
Paatti|అమ్మమ్మ
YOU SAY|మీరు అనాల్సింది
YOU WANT TO SAY|మీరు చెప్పాలనుకున్నది
🔊 Hear it|🔊 వినండి
🐢 Slowly|🐢 నెమ్మదిగా
🐢 மெதுவா பேசுங்க · Slower, please|🐢 மெதுவா பேசுங்க · నెమ్మదిగా మాట్లాడండి
✕ This means “{0}”|✕ దీని అర్థం “{0}”
💡 Show me the Tamil|💡 తమిళం చూపించు
Listening with Sarvam…|Sarvam తో వింటున్నాం…
Heard: “{0}”|వినిపించింది: “{0}”
Speak now. Tap to stop.|ఇప్పుడు మాట్లాడండి. ఆపడానికి తాకండి.
Tap the mic and reply.|మైక్ తాకి జవాబివ్వండి.
👂 Hear yourself|👂 మీ గొంతు వినండి
▶ Open the curtain|▶ తెర తీయండి
▶ Play|▶ నడిపించు
⏸ Pause|⏸ ఆపు
↶ Back|↶ వెనక్కి
Learn my lines →|నా మాటలు నేర్చుకుంటాను →
Now I’ll choose →|ఇక ఎంచుకుంటాను →
Act the scene →|దృశ్యంలో నటించండి →
Write a word →|ఒక పదం రాయండి →
I can’t use the mic now|ఇప్పుడు మైక్ వాడలేను
Say it aloud with the voice.|గొంతుతో కలిసి పైకి అనండి.
Skip writing for now|ప్రస్తుతానికి రాయడం వదిలేయండి
Good try. Come back any time to write it again.|మంచి ప్రయత్నం. ఎప్పుడైనా వచ్చి మళ్ళీ రాయవచ్చు.
You wrote it yourself!|మీ అంతట మీరే రాశారు!
You got it!|మీకు వచ్చేసింది!
You’re getting closer.|మీరు దగ్గరికి వస్తున్నారు.
Let’s listen and try again.|విని, మళ్ళీ ప్రయత్నిద్దాం.
No speech detected — tap the mic and speak clearly.|మాట వినిపించలేదు. మైక్ తాకి స్పష్టంగా మాట్లాడండి.
Spot on! Kili heard you loud and clear.|అద్భుతం! కిలికి స్పష్టంగా వినిపించింది.
Word understood! Kili wrote it with {0}. Listen once more for {1}.|పదం అర్థమైంది! కిలి దాన్ని {0} తో రాసింది. {1} కోసం మరోసారి వినండి.
Understood! Good Tamil effort. Try emphasizing: {0}.|అర్థమైంది! మంచి తమిళం. దీని మీద దృష్టి పెట్టండి: {0}.
Understood! Good Tamil effort.|అర్థమైంది! మంచి తమిళం.
So close! Kili heard “{0}”. Listen slowly for {1}, then try again.|చాలా దగ్గరికి వచ్చారు! కిలికి “{0}” వినిపించింది. {1} కోసం నెమ్మదిగా విని, మళ్ళీ అనండి.
Almost there — tap Listen slowly, then try saying it once more.|దాదాపు వచ్చేసింది. నెమ్మదిగా విని, మరోసారి అనండి.
✍️ Open the writing page|✍️ రాసే పేజీ తెరవండి
🧠 Write it from memory|🧠 చూడకుండా రాయండి
✍️ Write  {0}|✍️ రాయండి  {0}
Look at every loop, line and dot. Does yours match?|ప్రతి వంపు, గీత, చుక్క చూడండి. మీది అలాగే ఉందా?
✓ Beautiful! You wrote it the right way.|✓ చాలా బాగుంది! సరైన పద్ధతిలో రాశారు.
Watch how it is written…|ఎలా రాస్తారో చూడండి…
Now you! Listen, picture it, then write it.|ఇప్పుడు మీరు! విని, మనసులో ఊహించి, రాయండి.
Copy the letter.|అక్షరాన్ని చూసి రాయండి.
Tap the green dot to add the dot.|చుక్క పెట్టడానికి ఆకుపచ్చ చుక్కను తాకండి.
Stroke {0} of {1} · {2}|గీత {0}/{1} · {2}
Keep going {0}|ఇలాగే కొనసాగండి {0}
Start at the green dot, go {0}|ఆకుపచ్చ చుక్క దగ్గర మొదలుపెట్టి, ఇటు వెళ్ళండి {0}
down ↓|కిందికి ↓
up ↑|పైకి ↑
right →|కుడికి →
left ←|ఎడమకు ←
up and right ↗|పైకి, కుడికి ↗
up and left ↖|పైకి, ఎడమకు ↖
down and right ↘|కిందికి, కుడికి ↘
down and left ↙|కిందికి, ఎడమకు ↙
along the arrows|బాణాల వెంట
Put your finger on the green dot.|ఆకుపచ్చ చుక్క మీద వేలు పెట్టండి.
Come back to the green dot and follow the arrows.|ఆకుపచ్చ చుక్క దగ్గరికి తిరిగి వచ్చి, బాణాల వెంట వెళ్ళండి.
Model|నమూనా
Write here|ఇక్కడ రాయండి
Try again|మళ్ళీ ప్రయత్నించండి
Yes! Finish →|అవును! ముగించండి →
Yes, it matches →|అవును, సరిపోయింది →
Write again|మళ్ళీ రాయండి
🔊 Hear|🔊 వినండి
▶ Show me|▶ చూపించు
Clear|చెరిపేయండి
Compare|పోల్చండి
Good effort! Practise this one later →|మంచి ప్రయత్నం! దీన్ని తర్వాత సాధన చేయండి →
Who will you travel as?|మీరు ఎవరిగా ప్రయాణిస్తారు?
Choose a figure from Tamil history. You can change after you complete a whole land.|తమిళ చరిత్ర నుండి ఒకరిని ఎంచుకోండి. ఒక నేల మొత్తం పూర్తి చేశాక మార్చుకోవచ్చు.
This is me →|ఇది నేనే →
Choose a figure|ఒకరిని ఎంచుకోండి
Follow the footprints →|అడుగుజాడల వెంట వెళ్ళండి →
And then?|ఆ తర్వాత?
Skip|వదిలేయండి
Legend says the sea once swallowed the first great academies of Tamil poets, and every poem inside them.|తమిళ కవుల తొలి మహా సభలను, వాటిలోని ప్రతి కవితను ఒకప్పుడు సముద్రం మింగేసిందని కథ.
One palm leaf floated free. Tonight Kili found it in Paatti’s old trunk. It is wet. It has been dry for fifty years.|ఒక తాటాకు మాత్రం తేలి బయటపడింది. ఈ రాత్రి కిలికి అది అమ్మమ్మ పాత పెట్టెలో దొరికింది. అది తడిగా ఉంది. యాభై ఏళ్ళుగా పొడిగా ఉన్న ఆకు.
The words on it are washing away. Each of the five thinai, the lands of the old poems, still remembers one of them.|దాని మీది పదాలు చెరిగిపోతున్నాయి. పాత కవితల్లోని ఐదు నేలల్లో, ఒక్కో నేలకు ఇంకా ఒక్కో పదం గుర్తుంది.
And beside the trunk: small, wet footprints, leading out of the door…|పెట్టె పక్కన: చిన్న చిన్న తడి అడుగుజాడలు, గుమ్మం దాటి బయటికి వెళ్తూ…
Fly|ఈగ
Heart|గుండె
Clothing|వస్త్రం
Town|ఊరు
Sir|అయ్యా
Poet Avvaiyar|కవయిత్రి అవ్వైయార్
Envy|అసూయ
Older sister|అక్క
Page|పేజీ
Nose|ముక్కు
Conch|శంఖం
Raw mango|పచ్చి మామిడికాయ
Lion|సింహం
Green|ఆకుపచ్చ
Swimming|ఈత
Insect|పురుగు
Ginger|అల్లం
Rice porridge|గంజి
Yellow|పసుపు రంగు
Kite|గాలిపటం
Plate|పళ్ళెం
Circle|వృత్తం
Eye|కన్ను
Soil|మట్టి
Water|నీళ్ళు
Duck|బాతు
Knife|కత్తి
Book|పుస్తకం
Ball|బంతి
Moon|చంద్రుడు
Ship|ఓడ
Tree|చెట్టు
Fruit|పండు
Dog|కుక్క
Mother|అమ్మ
Coconut|కొబ్బరికాయ
Flower|పువ్వు
Car|కారు
Milk|పాలు
Stone|రాయి
Tooth|పన్ను
Chrysanthemum|చామంతి
Mars|అంగారకుడు
Bat|గబ్బిలం
Tamil|తమిళం
Ancient harp|ప్రాచీన వీణ
Petal|పూరేకు
School|బడి
White|తెలుపు
Thorn|ముల్లు
Wind|గాలి
Water spring|నీటి ఊట
Victory|విజయం
Fish|చేప
Deer|జింక
Honey|తేనె
Steel|ఉక్కు
That|అది
This|ఇది
A short open a. Keep it brief.|నోరు తెరిచి పొట్టి అ. చటుక్కున ఆపండి.
Hold the open a for two beats.|నోరు తెరిచి ఆ ని రెండు తాళాలు పట్టుకోండి.
Smile a little for a short i.|కొంచెం నవ్వుతూ పొట్టి ఇ అనండి.
Stretch the sound in இ like ee.|இ లోని శబ్దాన్ని సాగదీయండి, “ఈగ” లోని ఈ లా.
Round your lips. Keep it short.|పెదవులు గుండ్రంగా చేయండి. పొట్టిగా ఉంచండి.
Keep lips rounded for two beats.|పెదవులను రెండు తాళాలు గుండ్రంగానే ఉంచండి.
A quick e as in bed.|పొట్టి ఎ, “ఎలుక” లో లా.
Hold the e without sliding into y.|ఏ ని చివర య్ చేర్చకుండా పట్టుకోండి.
Glide from a to i over two beats.|అ నుండి ఇ కి రెండు తాళాల్లో జారండి.
A short rounded o.|గుండ్రని పెదవులతో పొట్టి ఒ.
Hold ஒ for two beats.|ஒ ని రెండు తాళాలు పట్టుకోండి.
Glide from a to u. These are rare or literary words.|అ నుండి ఉ కి జారండి. ఇవి అరుదైన లేదా సాహిత్య పదాలు.
Stop air at the back of your mouth.|నోటి వెనుక భాగంలో గాలిని ఆపండి.
Use the ng at the end of sing.|“అఙ్క” లో క కు ముందు వచ్చే ముక్కు శబ్దం పలకండి.
Start with a short ch sound.|చిన్న చ శబ్దంతో మొదలుపెట్టండి.
Try the ny in canyon.|“జ్ఞాపకం” పలికేటప్పుడు వచ్చే ఞ శబ్దం ప్రయత్నించండి.
Curl the tongue tip back and release.|నాలుక కొనను వెనక్కి మడిచి వదలండి.
Curl the tongue tip back for n.|ణ కోసం నాలుక కొనను వెనక్కి మడవండి.
Touch the back of the upper teeth.|పై పళ్ళ వెనుక భాగాన్ని తాకండి.
Place the tongue gently against the upper teeth.|నాలుకను మెల్లగా పై పళ్ళకు ఆనించండి.
Close both lips for p.|ప కోసం రెండు పెదవులూ మూయండి.
Hum with lips together.|పెదవులు మూసి గుంజినట్టు అనండి.
Glide gently as in yes.|“యాత్ర” లోని య లా మెల్లగా జారండి.
Tap the tongue once behind the top teeth.|పై పళ్ళ వెనుక నాలుకతో ఒకసారి తట్టండి.
Touch the ridge behind the teeth for l.|ల కోసం పళ్ళ వెనుక చిగురును తాకండి.
Bring the lower lip near the upper teeth softly.|కింది పెదవిని పై పళ్ళ దగ్గరికి మెల్లగా తీసుకురండి.
Curl your tongue back without touching the roof.|నాలుకను వెనక్కి మడవండి, కానీ అంగిలిని తాకవద్దు.
Curl the tongue back and let air pass along its sides.|నాలుకను వెనక్కి మడిచి, పక్కల నుండి గాలి వెళ్ళనివ్వండి.
Doubled ற்ற sounds close to “tr”: tap the tongue firmly on the ridge.|జంట ற்ற దాదాపు “ట్ర” లా వినిపిస్తుంది: నాలుకను చిగురు మీద గట్టిగా తట్టండి.
Touch the gum ridge, a little behind the teeth. ந் is on the teeth; ன் is on the ridge.|పళ్ళకు కొంచెం వెనుక చిగురును తాకండి. ந் పళ్ళ మీద; ன் చిగురు మీద.
A special sign. Listen in context in these literary words.|ఒక ప్రత్యేక గుర్తు. ఈ సాహిత్య పదాల్లో దాన్ని వినండి.
← Back|← వెనక్కి
← Map|← పటం
ABC|అ ఆ ఇ
{0} ✓|{0} ✓
Letter islands|అక్షరాల దీవులు
Win a star at every stop|ప్రతి మజిలీలో ఒక నక్షత్రం గెలవండి
First sounds|మొదటి శబ్దాలు
Long & short|పొట్టి, పొడవు
Forest friends|అడవి స్నేహితులు
Village voices|పల్లె గొంతులు
Poet’s garden|కవి తోట
Vowels|అచ్చులు
Consonants|హల్లులు
Consonants + ஃ|హల్లులు + ஃ
Match letters & sounds|అక్షరాలను శబ్దాలతో జత చేయండి
Meet teachers|గురువులను కలవండి
PLAY|ఆడండి
← Previous|← ముందుది
Next island →|తర్వాతి దీవి →
Surprise review|అనుకోని పునశ్చరణ
Listen|వినండి
Audio unavailable|శబ్దం అందుబాటులో లేదు
Try another tile.|ఇంకో పలక ప్రయత్నించండి.
Start on either side. Listen for the same sound.|ఏ వైపు నుండైనా మొదలుపెట్టండి. ఒకే శబ్దం కోసం వినండి.
Listen again. Try another match.|మళ్ళీ వినండి. ఇంకో జత ప్రయత్నించండి.
Find the sound on the right.|కుడి వైపు ఆ శబ్దాన్ని వెతకండి.
Find its Tamil letter.|దాని తమిళ అక్షరాన్ని వెతకండి.
Letter echoes|అక్షరాల ప్రతిధ్వనులు
அருமை! Every sound matched.|அருமை! శబ్దాలన్నీ జతపడ్డాయి.
Shuffle|కలపండి
Back to map|పటానికి తిరిగి
Audio unavailable. Match the text to keep going.|శబ్దం అందుబాటులో లేదు. రాతను జత చేస్తూ కొనసాగండి.
1 of 2|2 లో 1
2 of 2|2 లో 2
Find the matching Tamil text.|సరిపోయే తమిళ రాతను వెతకండి.
Which letter do you hear?|మీకు ఏ అక్షరం వినిపిస్తోంది?
Which word do you hear?|మీకు ఏ పదం వినిపిస్తోంది?
Loading…|వస్తోంది…
▶ Replay|▶ మళ్ళీ
▶ Listen|▶ వినండి
Slow|నెమ్మదిగా
Try Slow and listen again.|నెమ్మదిగా నొక్కి మళ్ళీ వినండి.
Look closely at the letters and try again.|అక్షరాలను దగ్గరగా చూసి మళ్ళీ ప్రయత్నించండి.
Use text instead|రాతనే వాడతాను
Now tap its picture.|ఇప్పుడు దాని బొమ్మను తాకండి.
Now tap its Tamil word.|ఇప్పుడు దాని తమిళ పదాన్ని తాకండి.
Try again. Listen to both and match the sounds.|మళ్ళీ ప్రయత్నించండి. రెండూ విని శబ్దాలను జత చేయండి.
Listen first. Then it’s your turn to say it.|ముందు వినండి. తర్వాత అనడం మీ వంతు.
Tap either side to listen. Match the word and picture.|వినడానికి ఏ వైపైనా తాకండి. పదాన్ని, బొమ్మను జత చేయండి.
Which letter did you collect?|మీరు ఏ అక్షరం సేకరించారు?
Now write it on the palm leaf!|ఇప్పుడు దాన్ని తాటాకు మీద రాయండి!
அருமை! You found all three.|அருமை! మూడూ దొరికాయి.
Speak|మాట్లాడండి
Word {0}/3|పదం {0}/3
Vowel|అచ్చు
Consonant|హల్లు
Special letter|ప్రత్యేక అక్షరం
Hide sound guide ↑|శబ్దాల సహాయం దాచు ↑
How do I read these sounds? ↓|ఈ శబ్దాలను ఎలా చదవాలి? ↓
← Listen again|← మళ్ళీ వినండి
Previous|ముందుది
Explore words →|పదాలు చూడండి →
Match pictures →|బొమ్మలు జత చేయండి →
Next word →|తర్వాతి పదం →
Practise|సాధన
Review examples|ఉదాహరణలు మళ్ళీ చూడండి
Look again|మళ్ళీ చూడండి
Star collected|నక్షత్రం దొరికింది
Star polished|నక్షత్రం మెరిసింది
Great review!|చక్కటి పునశ్చరణ!
Tap a word to practise speaking again.|మళ్ళీ పలకడానికి ఒక పదాన్ని తాకండి.
See the map|పటం చూడండి
Next letter →|తర్వాతి అక్షరం →
Play again|మళ్ళీ ఆడండి
Hear the model, then say it yourself.|నమూనా విని, మీరే అనండి.
Shared narrator|అందరికీ ఒకే గొంతు
Teacher voice unavailable.|గురువు గొంతు అందుబాటులో లేదు.
Voice unavailable. Tap Hear feedback to retry.|గొంతు అందుబాటులో లేదు. మళ్ళీ ప్రయత్నించడానికి స్పందన వినండి నొక్కండి.
Replay your voice and compare it with Slow.|మీ గొంతును మళ్ళీ విని, నెమ్మది గొంతుతో పోల్చండి.
Checking with Sarvam…|Sarvam తో చూస్తున్నాం…
Try one clear sound.|ఒక స్పష్టమైన శబ్దం ప్రయత్నించండి.
No speech recognised. Try one clear sound.|మాట గుర్తించలేదు. ఒక స్పష్టమైన శబ్దం ప్రయత్నించండి.
Sarvam is busy. Replay your attempt and retry shortly.|Sarvam తీరిక లేకుండా ఉంది. మీ ప్రయత్నం విని, కాసేపట్లో మళ్ళీ చేయండి.
Couldn’t check this attempt. You can still replay it.|ఈ ప్రయత్నాన్ని చూడలేకపోయాం. అయినా మీరు దాన్ని వినవచ్చు.
Couldn’t check this attempt. Try again.|ఈ ప్రయత్నాన్ని చూడలేకపోయాం. మళ్ళీ ప్రయత్నించండి.
No recording. Try again or practise aloud.|రికార్డింగ్ లేదు. మళ్ళీ ప్రయత్నించండి, లేదా పైకి అని సాధన చేయండి.
Practice paused. Try again.|సాధన ఆగింది. మళ్ళీ ప్రయత్నించండి.
Preparing mic…|మైక్ సిద్ధమవుతోంది…
Listening… Stop to send, or wait 4 seconds.|వింటున్నాం… పంపడానికి ఆపండి, లేదా 4 సెకన్లు ఆగండి.
Recording locally|ఫోన్‌లోనే రికార్డ్ అవుతోంది
up to 4 seconds|4 సెకన్ల వరకు
Mic unavailable. Say it aloud and keep playing.|మైక్ అందుబాటులో లేదు. పైకి అని ఆట కొనసాగించండి.
Your voice|మీ గొంతు
try again whenever you like.|ఎప్పుడు కావాలంటే అప్పుడు మళ్ళీ ప్రయత్నించండి.
Your turn! Say it aloud.|మీ వంతు! పైకి అనండి.
Audio unavailable. Use the sound guide and practise aloud.|శబ్దం అందుబాటులో లేదు. శబ్దాల సహాయం చూసి పైకి అనండి.
Let’s explore the next letter! Come back to this one anytime.|తర్వాతి అక్షరం చూద్దాం! దీనికి ఎప్పుడైనా తిరిగి రావచ్చు.
{0} of 3 tries · We’ll move on after three tries.|3 లో {0} ప్రయత్నాలు · మూడు ప్రయత్నాల తర్వాత ముందుకు వెళ్దాం.
▶ Hear|▶ వినండి
■ Stop & send|■ ఆపి పంపండి
■ Stop|■ ఆపండి
🎙 Speak & check|🎙 అని చూసుకోండి
Record locally|ఫోన్‌లోనే రికార్డ్ చేయండి
My voice|నా గొంతు
Discard recording|రికార్డింగ్ తీసేయండి
Recording discarded.|రికార్డింగ్ తీసేశాం.
Sarvam heard “{0}”|Sarvam కు వినిపించింది “{0}”
Target|లక్ష్యం
Speak & check sends up to 4 seconds to Sarvam and plays Tamil feedback. Record locally keeps it on this device.|అని చూసుకోండి 4 సెకన్ల వరకు Sarvam కు పంపి, తమిళంలో స్పందన వినిపిస్తుంది. ఫోన్‌లోనే రికార్డ్ చేస్తే అది ఈ ఫోన్‌లోనే ఉంటుంది.
I didn’t catch that. Tap Slow and try again.|అది వినిపించలేదు. నెమ్మదిగా నొక్కి మళ్ళీ ప్రయత్నించండి.
The letter matched! Try it in {0}.|అక్షరం సరిపోయింది! ఇప్పుడు దాన్ని {0} లో ప్రయత్నించండి.
The word matched! Try saying it again without looking.|పదం సరిపోయింది! ఇప్పుడు చూడకుండా మళ్ళీ అనండి.
Try just {0} once, without extra words.|వేరే పదాలు లేకుండా {0} మాత్రమే ఒకసారి అనండి.
Listen for {0}. Hold the vowel for two beats. Tap Slow and repeat.|{0} కోసం వినండి. అచ్చును రెండు తాళాలు పట్టుకోండి. నెమ్మదిగా నొక్కి మళ్ళీ అనండి.
Listen for {0}. Keep the vowel short. Tap Slow and repeat.|{0} కోసం వినండి. అచ్చును పొట్టిగా ఉంచండి. నెమ్మదిగా నొక్కి మళ్ళీ అనండి.
{0} A single sound can be hard to recognise. Listen for {1} in {2}.|{0} ఒక్క శబ్దాన్ని గుర్తించడం కష్టం కావచ్చు. {2} లో {1} కోసం వినండి.
Try {0} slowly. {1}|{0} ని నెమ్మదిగా అనండి. {1}
Listen for {0} in {1}. Say it in parts, then join them. {2}|{1} లో {0} కోసం వినండి. ముక్కలుగా అని, తర్వాత కలపండి. {2}
Matched|సరిపోయింది
Almost|దాదాపు
Aasaan|గురువుగారు
Ishita|ఇషిత
Warm and gentle|ఆప్యాయంగా, మృదువుగా
Ratan|రతన్
Calm and measured|ప్రశాంతంగా, నిదానంగా
▶ Hear feedback|▶ స్పందన వినండి
Meet your teachers|మీ గురువులను కలవండి
Preview the responses you’ll hear after Speak & check.|అని చూసుకున్నాక వినిపించే స్పందనలను ముందే వినండి.
Sarvam connected|Sarvam కలిసింది
Two voices ready|రెండు గొంతులు సిద్ధం
Two voices need a server key. Playback uses the shared narrator.|రెండు గొంతులకు సర్వర్ తాళం కావాలి. ఇప్పుడు ఒకే గొంతు వినిపిస్తుంది.
Local voice server offline. Using shared narration.|ఈ కంప్యూటర్ గొంతు సర్వర్ ఆగింది. ఒకే గొంతు వినిపిస్తుంది.
Another reaction|ఇంకో స్పందన
Loading Tamil feedback…|తమిళ స్పందన వస్తోంది…
Playing the shared narrator.|అందరి గొంతు వినిపిస్తోంది.
Praise|మెప్పు
Encouragement|ప్రోత్సాహం
Voice unavailable. The Tamil message is shown above.|గొంతు అందుబాటులో లేదు. తమిళ మాట పైన ఉంది.
Wonderful! You said it beautifully!|అద్భుతం! ఎంత చక్కగా అన్నావు!
Oh, how sweet that sounded, dear!|అబ్బ, ఎంత తీయగా ఉంది కన్నా!
Bravo! Grandma is so happy!|శభాష్! అమ్మమ్మకు ఎంత సంతోషమో!
That’s it, sweetheart! Just right!|అదే బంగారం! సరిగ్గా అలాగే!
So close, dear! Listen once more.|చాలా దగ్గరికి వచ్చావు కన్నా! మరోసారి విను.
Almost there! Shall we say it together?|దాదాపు వచ్చేసింది! కలిసి అందామా?
Almost right! Try it slowly.|దాదాపు సరే! నెమ్మదిగా ప్రయత్నించు.
Nearly there! Say it with Grandma.|ఇంకొంచెమే! అమ్మమ్మతో కలిసి అను.
That’s okay, good try! Say it with me.|పరవాలేదు, మంచి ప్రయత్నం! నాతో కలిసి అను.
That’s okay, dear. Listen first.|పరవాలేదు కన్నా. ముందు విను.
No hurry, dear. Let’s say it slowly.|తొందరేం లేదు కన్నా. నెమ్మదిగా అందాం.
Listen to Grandma, then you say it.|అమ్మమ్మ అనేది విను, తర్వాత నువ్వు అను.
Well done! You said it correctly!|బాగా చేశావు! సరిగ్గా అన్నావు!
Very good! That sounded clear!|చాలా బాగుంది! స్పష్టంగా వినిపించింది!
Excellent! Your practice paid off!|అమోఘం! నీ సాధన ఫలించింది!
Congratulations! Let’s keep going!|అభినందనలు! ఇలాగే ముందుకు సాగుదాం!
You’re close to the sound. Listen again.|ఆ శబ్దానికి దగ్గరగా ఉన్నావు. మళ్ళీ విను.
There’s a small difference. Listen closely.|చిన్న తేడా ఉంది. శ్రద్ధగా విను.
One more step! Say it steadily.|ఇంకొక్క అడుగు! నిలకడగా అను.
Almost there. Compare the sounds.|దాదాపు వచ్చేసింది. శబ్దాలను పోల్చి చూడు.
Let’s try again. Listen carefully.|మళ్ళీ ప్రయత్నిద్దాం. జాగ్రత్తగా విను.
Listen first, then repeat.|ముందు విను, తర్వాత అను.
Notice each sound. Now say it.|ఒక్కో శబ్దాన్ని గమనించు. ఇప్పుడు అను.
Steady, dear student. Say it with me.|నిదానం, శిష్యా. నాతో కలిసి అను.
Good effort, dear! Shall we try the next letter?|మంచి ప్రయత్నం కన్నా! తర్వాతి అక్షరం చూద్దామా?
Keep practising. Let’s go to the next letter.|సాధన కొనసాగించు. తర్వాతి అక్షరానికి వెళ్దాం.
The Building Blocks: Letters|పునాది రాళ్ళు: అక్షరాలు
Tamil is built from 12 vowels and 18 consonants. Put them together, add ஃ, and you have all 247 letters.|తమిళం 12 అచ్చులు, 18 హల్లులతో కట్టబడింది. వాటిని కలిపి, ஃ చేరిస్తే మొత్తం 247 అక్షరాలు.
18 consonants combine with 12 vowels to form 216 compound letters.|18 హల్లులు 12 అచ్చులతో కలిసి 216 గుణింతాక్షరాలు అవుతాయి.
Tap any Tamil word to hear it. 🗣️ is how people say it at home.|వినడానికి ఏ తమిళ పదాన్నైనా తాకండి. 🗣️ అంటే ఇంట్లో అనే తీరు.
🎮 Go straight to the games|🎮 నేరుగా ఆటలకు వెళ్ళండి
🎮 Play the games →|🎮 ఆటలు ఆడండి →
Take the quiz →|ప్రశ్నలకు జవాబివ్వండి →
Learn them in pairs →|జంటలుగా నేర్చుకోండి →
🔁 Play the vowel path again|🔁 అచ్చుల పాఠం మళ్ళీ చూడండి
Skip to the consonants|హల్లులకు వెళ్ళండి
QUICK TIP|చిన్న చిట్కా
See a dot on top? It is a pure consonant, and it lasts only half a beat (அரை மாத்திரை).|పైన చుక్క కనిపించిందా? అది తెలుగు పొల్లు లాంటిది: க் అంటే క్. అది శుద్ధ హల్లు, అర తాళం (அரை மாத்திரை) మాత్రమే ఉంటుంది.
Vowels (12)|అచ్చులు (12)
Short Vowels (5)|పొట్టి అచ్చులు (5)
Long Vowels (7)|పొడవైన అచ్చులు (7)
Consonants (18)|హల్లులు (18)
Consonants have a dot above them and take half a beat (அரை மாத்திரை) to pronounce.|హల్లుల మీద చుక్క ఉంటుంది. వాటిని పలకడానికి అర తాళం (அரை மாத்திரை) పడుతుంది.
Hard (6)|పరుషాలు (6)
Soft / Nasal (6)|అనునాసికాలు (6)
Medial (6)|అంతస్థాలు (6)
One special letter (1)|ఒక ప్రత్యేక అక్షరం (1)
12 vowels + 18 consonants + 216 compound letters + ஃ = 247 letters. You will also meet guest letters in words like ஸ்கூல்.|12 అచ్చులు + 18 హల్లులు + 216 గుణింతాక్షరాలు + ஃ = 247 అక్షరాలు. ஸ்கூல் (స్కూల్) లాంటి పదాల్లో అతిథి అక్షరాలు కూడా కనిపిస్తాయి.
12 vowels + 18 consonants + 216 compound letters + ஃ = 247 letters.|12 అచ్చులు + 18 హల్లులు + 216 గుణింతాక్షరాలు + ஃ = 247 అక్షరాలు.
The special letter|ప్రత్యేక అక్షరం
Guest letters, for borrowed words|అరువు పదాల కోసం అతిథి అక్షరాలు
How your mouth moves|మీ నోరు ఎలా కదులుతుంది
Say each letter. Feel your lips and your tongue.|ఒక్కో అక్షరం అనండి. పెదవులను, నాలుకను గమనించండి.
Open your mouth. Do not round or spread your lips.|నోరు తెరవండి. పెదవులను గుండ్రంగా చేయవద్దు, సాగదీయవద్దు.
Spread your lips a little, as if you smile.|నవ్వుతున్నట్టు పెదవులను కొంచెం సాగదీయండి.
Round your lips.|పెదవులు గుండ్రంగా చేయండి.
Bring your upper and lower lips together.|పై పెదవిని, కింది పెదవిని కలపండి.
Bring your lower lip near your upper teeth, softly.|కింది పెదవిని పై పళ్ళ దగ్గరికి మెత్తగా తీసుకురండి.
Say l with the tongue tip on the ridge behind your top teeth.|పై పళ్ళ వెనుక చిగురు మీద నాలుక కొన ఉంచి ల అనండి.
Say l with the tongue tip curled back, touching the roof of your mouth.|నాలుక కొనను వెనక్కి మడిచి అంగిలిని తాకుతూ ళ అనండి.
Curl the tongue tip back, but touch nothing.|నాలుక కొనను వెనక్కి మడవండి, కానీ దేన్నీ తాకవద్దు.
Say n with the tongue tip against your upper teeth.|నాలుక కొనను పై పళ్ళకు ఆనించి న అనండి.
Say n with the tongue tip on the ridge behind your top teeth.|పై పళ్ళ వెనుక చిగురు మీద నాలుక కొన ఉంచి న అనండి.
Say n with the tongue tip curled back, touching the roof of your mouth.|నాలుక కొనను వెనక్కి మడిచి అంగిలిని తాకుతూ ణ అనండి.
When this letter is doubled, it sounds close to “tr”.|ఈ అక్షరం జంటగా వస్తే దాదాపు “ట్ర” లా వినిపిస్తుంది.
அருமை! Module complete|அருமை! పాఠం పూర్తయింది
Almost there!|దాదాపు వచ్చేసింది!
{0} of {1} right|{1} లో {0} సరైనవి
Look at the cards once more, then try new questions.|కార్డులను మరోసారి చూసి, కొత్త ప్రశ్నలు ప్రయత్నించండి.
See the cards again|కార్డులు మళ్ళీ చూడండి
🔁 New questions|🔁 కొత్త ప్రశ్నలు
All grammar lessons|అన్ని వ్యాకరణ పాఠాలు
Listen and Pick|విని ఎంచుకోండి
Sort It|సర్దండి
Odd One Out|వేరైనది వెతకండి
Fill the Gap|ఖాళీ పూరించండి
Fix the Mistake|తప్పు సరిచేయండి
Say It|పలకండి
What does it mean?|దీని అర్థం ఏమిటి?
Listen once more, slowly.|మరోసారి నెమ్మదిగా వినండి.
{0} OF {1} SORTED|{1} లో {0} సర్దారు
🪣 All sorted!|🪣 అన్నీ సర్దేశారు!
Great sorting.|చక్కగా సర్దారు.
{0} goes in {1}. It will come back.|{0} వెళ్ళేది {1} లోకి. ఇది మళ్ళీ వస్తుంది.
Tap the one that does not belong.|ఇక్కడ చెందనిదాన్ని తాకండి.
Three of them share something. Which one does not?|మూడిటికి ఒక పోలిక ఉంది. దేనికి లేదు?
Which one fits?|ఏది సరిపోతుంది?
The red word is wrong. Which word fixes it?|ఎర్ర పదం తప్పు. దాన్ని ఏ పదం సరిచేస్తుంది?
அருமை! All 6 games done!|அருமை! 6 ఆటలూ పూర్తయ్యాయి!
YOU PRACTISED|మీరు సాధన చేసినవి
tree|చెట్టు
fruit|పండు
fish|చేప
dog|కుక్క
cat|పిల్లి
house|ఇల్లు
Hard|పరుషం
Soft|అనునాసికం
Medial|అంతస్థం
ம் is soft. The others are hard.|ம் అనునాసికం. మిగతావి పరుషాలు.
ர் is medial. The others are soft.|ர் అంతస్థం. మిగతావి అనునాసికాలు.
ப் is hard. The others are medial.|ப் పరుషం. మిగతావి అంతస్థాలు.
Curl your tongue back for ழ, but touch nothing.|ழ కోసం నాలుకను వెనక్కి మడవండి, కానీ దేన్నీ తాకవద్దు.
ன் is soft. Hard letters never end a Tamil word.|ன் అనునాసికం. తమిళ పదం ఎప్పుడూ పరుషంతో ముగియదు.
ய் is medial. Hard letters never end a Tamil word.|ய் అంతస్థం. తమిళ పదం ఎప్పుడూ పరుషంతో ముగియదు.
மரம்: ர is a medial letter.|மரம்: ர అంతస్థ అక్షరం.
பழம் has ழ. பலம் is strength, and பணம் is money.|பழம் లో ழ ఉంది. பலம் అంటే బలం, பணம் అంటే డబ్బు.
வீடு has ட, with the tongue curled back.|வீடு లో ட ఉంది, నాలుక వెనక్కి మడిచి.
பூனை is written with ன.|பூனை ని ன తో రాస్తారు.
QUESTION {0} OF {1}|ప్రశ్న {0}/{1}
Which group does this letter belong to?|ఈ అక్షరం ఏ గుంపుకు చెందింది?
Short Vowels|పొట్టి అచ్చులు
Long Vowels|పొడవైన అచ్చులు
Soft / Nasal|అనునాసికాలు
Which letter is this? {0}|ఇది ఏ అక్షరం? {0}
Which vowel has no short twin?|ఏ అచ్చుకు పొట్టి జంట లేదు?
Which vowel is missing? {0}|ఏ అచ్చు లేదు? {0}
{0}: {1}. {2} lasts 1 beat.|{0}: {1}. {2} 1 తాళం ఉంటుంది.
{0}: {1}. {2} lasts 2 beats.|{0}: {1}. {2} 2 తాళాలు ఉంటుంది.
Fill in the blank.|ఖాళీని పూరించండి.
18 consonants × 12 vowels = ___ compound letters|18 హల్లులు × 12 అచ్చులు = ___ గుణింతాక్షరాలు
Fill in the letter that makes 247.|247 అయ్యేలా చేసే అక్షరాన్ని పూరించండి.
12 + 18 + 216 + ___ = 247 letters|12 + 18 + 216 + ___ = 247 అక్షరాలు
How long is a consonant with a dot on top?|పైన చుక్క ఉన్న హల్లు ఎంతసేపు ఉంటుంది?
Half a beat (அரை மாத்திரை)|అర తాళం (அரை மாத்திரை)
One beat|ఒక తాళం
Two beats|రెండు తాళాలు
சரி! Correct|சரி! సరైనది
The answer is {0}|జవాబు {0}
Next question →|తర్వాతి ప్రశ్న →
See my score →|నా మార్కులు చూడండి →
⚡ Speed Quiz Arcade|⚡ వేగపు ప్రశ్నల ఆట
Time up! ⏰|సమయం అయిపోయింది! ⏰
🔥 {0}x Combo!|🔥 వరుసగా {0}!
+10 XP! ✨|+10 XP! ✨
Aiyo! 🤭|అయ్యో! 🤭
Beat the 12-second clock! Pick the right colour pad!|12 సెకన్ల గడియారాన్ని ఓడించండి! సరైన రంగు పలకను ఎంచుకోండి!
Round {0}/{1}|రౌండ్ {0}/{1}
Next Round →|తర్వాతి రౌండ్ →
Claim Keezhadi Trophy 🏆|కీళడి ట్రోఫీ అందుకోండి 🏆
Arcade Clear! Score: {0}/{1}|ఆట గెలిచారు! మార్కులు: {0}/{1}
Play Again 🔄|మళ్ళీ ఆడండి 🔄
Mass-uh! Even Paatti paused her filter kaapi to applaud! ☕👏|అదరహో! అమ్మమ్మ కూడా ఫిల్టర్ కాఫీ పక్కన పెట్టి చప్పట్లు కొట్టింది! ☕👏
Sema! That sounded straight out of Madurai!|సూపర్! అచ్చం మదురై వాళ్ళలా అన్నారు!
BOOM! +100% Favourite Grandchild Energy! 🏆|ధమాకా! అమ్మమ్మకు అందరికన్నా ముద్దైన మనవడు/మనవరాలు మీరే! 🏆
Kili is doing a victory moonwalk on the mango branch! 🦜💃|కిలి మామిడి కొమ్మ మీద విజయ నృత్యం చేస్తోంది! 🦜💃
Aiyo, look at you flexing Tamil like a movie hero!|అబ్బో, సినిమా హీరోలా తమిళం దంచేస్తున్నారు!
Aiyo! Kili accidentally ordered 47 idlis instead of water 😂 Try again!|అయ్యో! కిలి నీళ్ళకు బదులు 47 ఇడ్లీలు తెప్పించింది 😂 మళ్ళీ ప్రయత్నించండి!
Plot twist: wrong button, unstoppable Tamil spirit! Give it another whack!|కథలో మలుపు: బటన్ తప్పు, ఉత్సాహం మాత్రం అదుర్స్! ఇంకోసారి కానివ్వండి!
Oops! Even Kili’s beak slipped on that one — peek closely!|అరరే! దీనికి కిలి ముక్కు కూడా జారింది. దగ్గరగా చూడండి!
No tension! Every mistake gives Kili an extra feather ✨|దిగులు వద్దు! ప్రతి తప్పుకు కిలికి ఒక కొత్త ఈక వస్తుంది ✨
Letter hunt 🏺|అక్షరాల వేట 🏺
Sound twin 🎧|శబ్దాల జంట 🎧
Letter math 🧩|అక్షరాల లెక్క 🧩
Build the word ✍️|పదం కట్టండి ✍️
Grammar rescue 📚|వ్యాకరణ రక్షణ 📚
Home ↔ Class 🌉|ఇల్లు ↔ తరగతి 🌉
Dictation 🎧|విని రాయడం 🎧
Keezhadi clue: which uyir (vowel) says “a” as in Amma?|కీళడి ఆధారం: “అమ్మ” లోని అ ని ఏ అచ్చుతో (உயிர்) రాస్తారు?
அ is the first uyir (vowel) — short 'a'.|அ మొదటి అచ్చు (உயிர்), పొట్టి అ.
Which letter is the special retroflex Tamil “zha”?|నాలుక వెనక్కి మడిచి పలికే తమిళ ప్రత్యేక అక్షరం ఏది?
ழ (zha) lives inside தமிழ் itself!|தமிழ் అనే పదంలోనే ழ ఉంది!
“Pazham” (fruit) vs “Palam” (strength): pick the spelling for fruit (பழம்).|పండు (பழம்) కు, బలానికి (பலம்) తేడా ఉంది: “పండు” కు సరైన రాత ఎంచుకోండి.
பழம் (fruit) uses ழ; பலம் (strength) uses ல, tongue tip on the ridge.|பழம் (పండు) లో ழ; பலம் (బలం) లో ல, నాలుక కొన చిగురు మీద.
Combine consonant க் + long vowel ஆ = ?|హల్లు க் + పొడవైన అచ్చు ஆ = ?
Adding the துணைக்கால் (ா) stretches the vowel from க (ka) to கா (kaa).|துணைக்கால் (ா) చేరిస్తే க (క) సాగి கா (కా) అవుతుంది.
Combine ம் + long vowel ஈ = ?|ம் + పొడవైన అచ్చు ஈ = ?
The loop with a curl above (ீ) makes the long 'ee' sound: மீ (as in மீன், fish).|పైన ఉన్న వంపు గుర్తు (ீ) పొడవైన ఈ శబ్దాన్ని ఇస్తుంది: மீ (మీ), மீன் (చేప) లో లా.
Choose the correct spelling for “amma” (mother)|“అమ్మ” కు సరైన రాత ఎంచుకోండి
அ + ம் + மா = அம்மா. The pulli (்) over ம் stops the extra vowel!|அ + ம் + மா = அம்மா. ம் మీది చుక్క (்) అదనపు అచ్చును ఆపుతుంది!
Which is the right spelling of “water” (thaNNīr)?|“నీళ్ళు” కు తమిళంలో సరైన రాత ఏది?
தண்ணீர் (water) uses the retroflex ண (double ண் + ணீ).|தண்ணீர் (నీళ్ళు) లో నాలుక మడిచే ண ఉంటుంది (జంట ண் + ணீ).
Respectful way to ask Paatti “Have you eaten?”|“తిన్నారా?” అని అమ్మమ్మను మర్యాదగా ఎలా అడగాలి?
-ீங்க is the respectful ending for elders.|-ீங்க పెద్దల కోసం వాడే మర్యాద ముగింపు.
“I am learning” — choose the matching verb ending for நான்|“నేను నేర్చుకుంటున్నాను”: நான் కు సరిపోయే క్రియ ముగింపు ఎంచుకోండి
நான் (I) always pairs with the -ேன் ending.|நான் (నేను) ఎప్పుడూ -ேன் ముగింపుతో వస్తుంది.
In class/textbooks, spoken “நல்லா இருக்கு” is written as:|తరగతిలో, పుస్తకాల్లో “நல்லா இருக்கு” ని ఇలా రాస్తారు:
Speak நல்லா at home, write நன்றாக in essays — both are real Tamil!|ఇంట్లో நல்லா అనండి, వ్యాసాల్లో நன்றாக రాయండి. రెండూ నిజమైన తమిళమే!
Hear in your head: “Vanakkam” — pick the correct script|మనసులో వినండి: “వణక్కం”. సరైన తమిళ రాత ఎంచుకోండి
வ + ண + க் + க + ம் = வணக்கம் (uses three-loop ண and double க்க).|வ + ண + க் + க + ம் = வணக்கம் (మూడు సున్నాల ண, జంట க்க).
Pick the exact spelling for “Nandri” (Thank you)|“నండ్రి” (ధన్యవాదాలు) కు సరైన రాత ఎంచుకోండి
நன்றி uses initial ந, medial ன், and hard றி.|நன்றி లో మొదట ந, మధ్యలో ன், చివర గట్టి றி.
You restored the lost manuscript!|పోయిన తాళపత్రాన్ని మీరు తిరిగి కూర్చారు!
Kili and the Lost Tamil Treasure|కిలి, పోయిన తమిళ నిధి
Your village|మీ పల్లె
Find eight palm leaves with Kili. Each one adds to your village.|కిలితో కలిసి ఎనిమిది తాటాకులు వెతకండి. ఒక్కోటి మీ పల్లెకు కొత్తది చేరుస్తుంది.
Letter Fusion Lab|అక్షరాల ప్రయోగశాల
Replay|మళ్ళీ
Arambam|ఆరంభం
Kurinji|కురింజి
Mullai|ముల్లై
Marutham|మరుదం
Neithal|నెయ్దల్
Paalai|పాలై
Madurai|మదురై
Sangam|సంగం
Find Kili’s nest|కిలి గూడు వెతకండి
Guide a lost deer home|దారి తప్పిన జింకను ఇంటికి చేర్చండి
Visit Grandma|అమ్మమ్మ దగ్గరికి వెళ్ళండి
Bring milk for Pongal|పొంగల్ కోసం పాలు తెండి
Help a fisher sell the catch|చేపలు అమ్మడానికి జాలరికి సాయం చేయండి
Find drinking water|తాగే నీళ్ళు వెతకండి
Solve the poet’s riddle|కవి పొడుపుకథ విప్పండి
Restore the manuscript|తాళపత్రాన్ని తిరిగి కూర్చండి
Nest|గూడు
Grandma|అమ్మమ్మ
Manuscript|తాళపత్రం
Here’s your nest!|ఇదిగో మీ గూడు!
The deer got lost.|జింక దారి తప్పింది.
Let’s see Grandma.|అమ్మమ్మను చూద్దాం.
Let’s pour milk.|పాలు పోద్దాం.
Let’s buy fish.|చేపలు కొందాం.
I’d like water.|నీళ్ళు కావాలి.
A flower will bloom.|ఒక పువ్వు పూస్తుంది.
I found the manuscript!|తాళపత్రం దొరికింది!
← Adventure map|← సాహస పటం
Choose a pair|ఒక జత ఎంచుకోండి
{0} cards|{0} కార్డులు
Tap the missing vowel|లేని అచ్చును తాకండి
New card!|కొత్త కార్డు!
Build the word →|పదం కట్టండి →
🔊 Listen for the word|🔊 పదం వినండి
Listen again and try another tile.|మళ్ళీ విని ఇంకో పలక ప్రయత్నించండి.
Tap Kili to listen. Say your answer, then choose it.|వినడానికి కిలిని తాకండి. జవాబు అని, తర్వాత దాన్ని ఎంచుకోండి.
Try a reply with {0}|{0} తో ఒక జవాబు ప్రయత్నించండి
Palm leaf found! {0}|తాటాకు దొరికింది! {0}
Great practice!|చక్కటి సాధన!
The manuscript is whole!|తాళపత్రం పూర్తయింది!
Practise with family. Tap Kili to hear the question.|కుటుంబంతో సాధన చేయండి. ప్రశ్న వినడానికి కిలిని తాకండి.
The voice is unavailable right now. Keep playing by tapping.|ఇప్పుడు గొంతు అందుబాటులో లేదు. తాకుతూ ఆట కొనసాగించండి.
See my village|నా పల్లె చూడండి
Continue adventure →|సాహసం కొనసాగించండి →
Kili|కిలి
Egg|గుడ్డు
Baby|పిల్ల
Talking|మాటలు వచ్చిన చిలుక
Explorer|అన్వేషి
Scholar|పండితుడు
Royal|రాజసం
Legendary|పురాణ పురుషుడు
discoveries|కనుగొన్నవి
First wins earn 10 coins each|మొదటి విజయానికి 10 నాణేలు
Guided|సహాయంతో
Challenge|సవాలు
Picture and English hints|బొమ్మలు, తెలుగులో సహాయం
More choices with English clues|ఎక్కువ ఎంపికలు, తెలుగులో ఆధారాలు
Tamil practice with fewer hints|తక్కువ సహాయంతో తమిళ సాధన
← All activities|← అన్ని ఆటలు
Speak to Move|మాటతో కదిలించండి
Market|బజారు
Cook with Paatti|అమ్మమ్మతో వంట
Family {0}/3|కుటుంబం {0}/3
Village|పల్లె
Stop listening|వినడం ఆపండి
Use mic once|మైక్ ఒకసారి వాడండి
on-device Tamil|ఫోన్‌లోని తమిళం
Local voice unavailable|ఫోన్ గొంతు అందుబాటులో లేదు
Say it aloud and tap. Mic off.|పైకి అని తాకండి. మైక్ ఆపి ఉంది.
Practice complete!|సాధన పూర్తయింది!
+{0} coins|+{0} నాణేలు
More family missions|మరిన్ని కుటుంబ పనులు
Try another command.|ఇంకో ఆజ్ఞ ప్రయత్నించండి.
Walk to the river|నది దగ్గరికి నడవండి
Jump over the river|నది దాటి దూకండి
Run to the tree|చెట్టు దగ్గరికి పరుగెత్తండి
Stop by the nest|గూడు దగ్గర ఆగండి
Pick up the key|తాళంచెవి తీసుకోండి
Open the door|తలుపు తెరవండి
₹{0} left|₹{0} మిగిలింది
Use ₹100 in play money. Buy exactly what Kili asks for.|ఆట డబ్బు ₹100 వాడండి. కిలి అడిగినవే సరిగ్గా కొనండి.
Remove something first.|ముందు ఏదైనా తీసేయండి.
Checkout|డబ్బు కట్టండి
Check the quantities again.|ఎన్ని ఉన్నాయో మళ్ళీ చూడండి.
Sweet Pongal|తీపి పొంగల్
Take rice|బియ్యం తీసుకోండి
Pour water|నీళ్ళు పోయండి
Add milk|పాలు చేర్చండి
Add jaggery|బెల్లం వేయండి
Stir well|బాగా కలపండి
Check Paatti’s instruction again.|అమ్మమ్మ చెప్పింది మళ్ళీ చూడండి.
Try it with family|కుటుంబంతో ప్రయత్నించండి
Ask for water|నీళ్ళు అడగండి
Count five objects together|కలిసి ఐదు వస్తువులు లెక్కపెట్టండి
Ask about someone’s day|ఒకరి రోజు ఎలా గడిచిందో అడగండి
Can I have water?|నీళ్ళు ఇస్తారా?
One to five|ఒకటి నుండి ఐదు
How was today?|ఈరోజు ఎలా గడిచింది?
Hand the device to a parent. Did you practise together?|ఫోన్‌ను అమ్మకో నాన్నకో ఇవ్వండి. మీరు కలిసి సాధన చేశారా?
Parent · Yes, we did|అమ్మ/నాన్న · అవును, చేశాం
Practise again|మళ్ళీ సాధన చేయండి
Ask a parent to confirm|అమ్మనో నాన్ననో ఖాయం చేయమనండి
Select a plot, then buy or move a decoration. Replaced items stay yours.|ఒక చోటు ఎంచుకుని, అలంకరణ కొనండి లేదా జరపండి. మార్చినవి మీ దగ్గరే ఉంటాయి.
Move|జరపండి
Buy|కొనండి
Clear plot|చోటు ఖాళీ చేయండి
Win a new activity for 10 coins.|కొత్త ఆట గెలిస్తే 10 నాణేలు.
Journey|ప్రయాణం
Grammar|వ్యాకరణం
Story|కథ
Catch|పట్టుకో
Quiz|ప్రశ్నలు
Talk|మాటలు
Bank|బ్యాంకు
Family|కుటుంబం
Me|నేను
TODAY'S GOAL|ఈరోజు లక్ష్యం
You restored the lost verse!|పోయిన పద్యాన్ని మీరు పూర్తి చేశారు!
Review|పునశ్చరణ
Open the scroll|పత్రం తెరవండి
Open the scroll →|పత్రం తెరవండి →
Open the scroll: {0}|పత్రం తెరవండి: {0}
Read the scroll again|పత్రం మళ్ళీ చదవండి
Scroll sealed|పత్రానికి ముద్ర ఉంది
{0} lesson to go|ఇంకా {0} పాఠం
{0} lessons to go|ఇంకా {0} పాఠాలు
Play|ఆడండి
Tap Kili for a funny Tamil pep talk!|సరదా మాటల కోసం కిలిని తాకండి!
Vanakkam! Poke my belly for Tamil wisdom — or gossip about Paatti! 🦜|వణక్కం! తమిళ జ్ఞానం కావాలా, అమ్మమ్మ కబుర్లు కావాలా? నా పొట్ట గిల్లండి! 🦜
Breaking news: your cousin still only says 'Okay Paatti'. You’re winning!|తాజా వార్త: మీ కజిన్ ఇంకా ‘సరే అమ్మమ్మా’ మాత్రమే అంటున్నారు. మీరే ముందున్నారు!
If you mix up ல, ள, and ழ, blame Tamil’s 2,000-year-old tongue twisters 😂|ல, ள, ழ కలిసిపోతే, 2,000 ఏళ్ళ తమిళ నాలుక మెలికలదే తప్పు 😂
Zero textbook tears here — only filter kaapi & sambar energy ☕|ఇక్కడ పుస్తకాల ఏడుపు లేదు. ఫిల్టర్ కాఫీ, సాంబార్ జోరే ☕
Rule #1: Say it in Tanglish if stuck. Rule #2: Pet Kili for extra luck!|నియమం 1: ఆగిపోతే, కలిపి మాట్లాడేయండి. నియమం 2: అదృష్టం కోసం కిలిని నిమరండి!
One Tamil phrase on Sunday call = instant favourite grandchild upgrade 🏆|ఆదివారం ఫోన్‌లో ఒక్క తమిళ మాట = వెంటనే అందరికన్నా ముద్దైన మనవడు/మనవరాలు 🏆
🔁 Memory Boost: {0} due phrase →|🔁 జ్ఞాపకానికి బలం: {0} వాక్యం →
🔁 Memory Boost: {0} due phrases →|🔁 జ్ఞాపకానికి బలం: {0} వాక్యాలు →
More to play|ఇంకా ఆడటానికి
Kili’s Adventure|కిలి సాహసం
Finish {0} to find the way here|ఇక్కడికి దారి దొరకాలంటే {0} పూర్తి చేయండి
So far: {0}|ఇప్పటివరకు: {0}
Guide|గైడ్
START|మొదలు
First Alphabets (Uyir)|మొదటి అక్షరాలు (அ–ஔ)
Everyday Letters & Words|రోజువారీ అక్షరాలు, పదాలు
Form Phrases from Your Words|మీ పదాలతో వాక్యాలు
The mountain land|కొండల నేల
Pongal and festivals|పొంగల్, పండుగలు
The forest land|అడవుల నేల
Call Paatti|అమ్మమ్మకు ఫోన్
The river land|నదుల నేల
At the dining table|భోజనాల దగ్గర
The sea land|సముద్రపు నేల
Poompuhar market|పూంపుహార్ బజారు
Coming home|ఇంటికి రాక
The dry land|ఎండిన నేల
Speak with confidence|ధైర్యంగా మాట్లాడండి
Living Thirukkural|జీవితంలో తిరుక్కురళ్
Step {0}|మెట్టు {0}
SRS Review|పునశ్చరణ
📖 GUIDEBOOK|📖 గైడ్
{0} SENTENCES|{0} వాక్యాలు
Tap a sentence to hear it.|వినడానికి వాక్యాన్ని తాకండి.
a (as in America)|పొట్టి అ, “అల” లో లా
aa (long a, as in father)|పొడవైన ఆ, “ఆట” లో లా
i (as in pin)|పొట్టి ఇ, “ఇల్లు” లో లా
u (as in put)|పొట్టి ఉ, “ఉడుత” లో లా
e (as in pen)|పొట్టి ఎ, “ఎలుక” లో లా
va (lower lip near the upper teeth, softer than English v)|వ, “వల” లో లా
na (soft dental n)|న (పళ్ళ మీద నాలుక, మెత్తగా)
tha (a clean t with the tongue on the upper teeth, no hiss)|త, “తల” లో లా
paa (ப + ா long vowel)|పా (ப + ா, పొడవైన ఆ)
zha (curl tongue gently back)|ழ (నాలుక మెల్లగా వెనక్కి మడిచి)
Uyir|உயிர் (అచ్చు)
Uyirmei|உயிர்மெய் (గుణింతం)
Vowel {0}|అచ్చు {0}
Consonant + a|హల్లు + అ
Long aa|పొడవైన ఆ
Special Tamil Letter|తమిళ ప్రత్యేక అక్షరం
Sound: {0}|శబ్దం: {0}
👆 Tap letter to hear & pop!|👆 వినడానికి అక్షరాన్ని తాకండి!
Tap the letter for “{0}”|“{0}” శబ్దం ఉన్న అక్షరాన్ని తాకండి
Meet the alphabet|అక్షరాన్ని కలవండి
Spot the Tamil alphabet|తమిళ అక్షరాన్ని గుర్తించండి
Word with “{0}”|“{0}” ఉన్న పదం
New phrase|కొత్త వాక్యం
{0} sentences to know|పనికొచ్చే {0} వాక్యాలు
What does this mean?|దీని అర్థం ఏమిటి?
Ears up! What did you hear?|చెవులు రిక్కించండి! ఏం వినిపించింది?
Form the word from letters|అక్షరాలతో పదం కట్టండి
Build the Tamil sentence|తమిళ వాక్యం కట్టండి
Paatti is on the phone!|అమ్మమ్మ ఫోన్ చేస్తోంది!
Mic check! Your turn to speak|మైక్ సిద్ధం! మీరు మాట్లాడే వంతు
Fill in the missing word|లేని పదాన్ని పూరించండి
Fill in the missing letter|లేని అక్షరాన్ని పూరించండి
Match the following|జత చేయండి
Write the letter|అక్షరం రాయండి
Write it in Tamil|తమిళంలో రాయండి
One more try|ఇంకొక్కసారి
Listen first, then say it aloud once with me.|ముందు విని, నాతో కలిసి ఒకసారి పైకి అనండి.
No rush! We’ll meet this one again soon.|తొందర లేదు! ఇది త్వరలో మళ్ళీ వస్తుంది.
Tap the giant “{0}” card to hear it pop!|పెద్ద “{0}” కార్డును తాకి వినండి!
Which Tamil letter makes the sound “{0}”?|“{0}” శబ్దాన్ని ఇచ్చే తమిళ అక్షరం ఏది?
Look! “{0}” starts the real word “{1}” ({2})!|చూడండి! “{1}” ({2}) అనే అసలు పదం “{0}” తో మొదలవుతుంది!
Look! “{0}” is in the real word “{1}” ({2})!|చూడండి! “{1}” ({2}) అనే అసలు పదంలో “{0}” ఉంది!
Shhh — my feathers are tuned in! Tap stop when done.|ష్… నా ఈకలు కూడా వింటున్నాయి! అయ్యాక ఆపండి నొక్కండి.
No peeking! Tell Paatti in Tamil.|చూడకూడదు! అమ్మమ్మకు తమిళంలో చెప్పండి.
Trrring! Pick up, it’s Paatti!|ట్రింగ్ ట్రింగ్! ఎత్తండి, అమ్మమ్మ ఫోన్!
Speak in Tamil or Tanglish — Kili never judges an accent!|తమిళంలో చెప్పండి, మధ్యలో వేరే మాట వచ్చినా పరవాలేదు. కిలి ఎవరి యాసనూ తప్పుపట్టదు!
Snap the letters in order to form “{0}” ({1})!|అక్షరాలను వరుసగా పెట్టి “{0}” ({1}) చేయండి!
Tap the word tiles in Tamil order (verb usually comes last!).|పదాలను తమిళ వరుసలో తాకండి (తెలుగులో లాగే క్రియ ఎక్కువగా చివర వస్తుంది!).
Trace it, then hide it and write it yourself!|గీత మీద రాసి, దాన్ని దాచి, మీ అంతట మీరే రాయండి!
Now put the word on the palm leaf!|ఇప్పుడు పదాన్ని తాటాకు మీద పెట్టండి!
The sea washed a piece away! Which one fits?|సముద్రం ఒక ముక్కను కొట్టుకుపోయింది! ఏది సరిపోతుంది?
Tap each sentence to hear it. You will use them next!|ప్రతి వాక్యాన్ని తాకి వినండి. తర్వాత ఇవే వాడతారు!
Tap a Tamil word, then its meaning.|ఒక తమిళ పదాన్ని తాకి, తర్వాత దాని అర్థాన్ని తాకండి.
Tap Play Tamil (or Slow turtle) and catch the meaning.|తమిళం వినండి (లేదా నెమ్మది తాబేలు) నొక్కి, అర్థం పట్టుకోండి.
Good effort! It will come back in review.|మంచి ప్రయత్నం! ఇది పునశ్చరణలో మళ్ళీ వస్తుంది.
All matched, first try!|మొదటిసారే అన్నీ జతపడ్డాయి!
All matched!|అన్నీ జతపడ్డాయి!
Sarvam heard: “{0}”|Sarvam కు వినిపించింది: “{0}”
Try once more! 🦜|మరోసారి ప్రయత్నించండి! 🦜
Plot twist! 😂|కథలో మలుపు! 😂
So close! 🦜|చాలా దగ్గరికి వచ్చారు! 🦜
Letter “{0}” unlocked! Now let’s see a word with it.|“{0}” అక్షరం తెరుచుకుంది! ఇప్పుడు దానితో ఒక పదం చూద్దాం.
That sound is “{0}” ({1}).|ఆ శబ్దం “{0}” ({1}).
Good reading! Now let’s use them.|బాగా చదివారు! ఇప్పుడు వాటిని వాడదాం.
Word & meaning unlocked!|పదం, అర్థం తెరుచుకున్నాయి!
Meaning: “{0}”.|అర్థం: “{0}”.
The missing piece is “{0}”.|లేని ముక్క “{0}”.
Correct build: {0}|సరైన జవాబు: {0}
Good effort! Say it aloud once more — it will come back in review.|మంచి ప్రయత్నం! ఇంకోసారి పైకి అనండి. ఇది పునశ్చరణలో మళ్ళీ వస్తుంది.
Certified Paatti Favourite 🏆|అమ్మమ్మ ముద్దుబిడ్డ 🏆
Filter Kaapi Legend ☕|ఫిల్టర్ కాఫీ దిగ్గజం ☕
Grandmaster of ழ 🦜|ழ మహా నిపుణులు 🦜
Sunday Call Superstar 📞|ఆదివారం ఫోన్ సూపర్‌స్టార్ 📞
Sema! +{0} XP! 🎉|సూపర్! +{0} XP! 🎉
Heard|విన్నారు
Said|అన్నారు
Wrote|రాశారు
later|తర్వాత
📞 Your Paatti lines are ready|📞 అమ్మమ్మతో మాటలు సిద్ధం
Back to Tamilakam trail 🌿|తమిళ దారికి తిరిగి 🌿
Hear letter|అక్షరం వినండి
Play Tamil|తమిళం వినండి
In class / written|తరగతిలో / రాతలో
At home (spoken)|ఇంట్లో (మాటల్లో)
Tap letter tiles below in order!|కింది అక్షరాలను వరుసగా తాకండి!
Tap word tiles below in order!|కింది పదాలను వరుసగా తాకండి!
Speak now! Tap to stop, or it stops after 8 seconds.|ఇప్పుడు మాట్లాడండి! ఆపడానికి తాకండి, లేదా 8 సెకన్ల తర్వాత అదే ఆగుతుంది.
Tap the mic and answer Paatti.|మైక్ తాకి అమ్మమ్మకు జవాబివ్వండి.
Tap the mic and repeat the phrase.|మైక్ తాకి వాక్యాన్ని మళ్ళీ అనండి.
✓ Caught: {0}|✓ పట్టుకున్నాం: {0}
Focus next on: {0}|ఇక దీని మీద దృష్టి: {0}
No mic here — say it aloud and continue →|ఇక్కడ మైక్ లేదు. పైకి అని కొనసాగించండి →
Voice offline — continue lesson →|గొంతు లేదు. పాఠం కొనసాగించండి →
Continue →|కొనసాగించండి →
Got it! ✨|అర్థమైంది! ✨
Check|చూడండి
Paatti is calling…|అమ్మమ్మ ఫోన్ చేస్తోంది…
Paatti · on the call|అమ్మమ్మ · ఫోన్‌లో
How do you say “{0}”?|“{0}” ని ఎలా అంటారు?
📞 Answer|📞 ఎత్తండి
Hello dear! It’s Grandma. Have you eaten? Now, how would you say this in Tamil?|హలో కన్నా! నేను అమ్మమ్మని. తిన్నావా? సరే, దీన్ని తమిళంలో ఎలా అంటావు?
Oh, you picked up! Are you well, sweetheart? Come on, say this in Tamil, let me hear!|ఓ, ఎత్తావా! బాగున్నావా బంగారం? రా, దీన్ని తమిళంలో చెప్పు, వింటాను!
Dear, I called just to hear your voice. How would you say this? Tell me!|కన్నా, నీ గొంతు వినాలనే ఫోన్ చేశాను. దీన్ని ఎలా అంటావు? చెప్పు!
Forgotten your Grandma, sweetheart? Only joking! Let’s hear this in Tamil.|అమ్మమ్మను మర్చిపోయావా బంగారం? ఊరికే అన్నాలే! దీన్ని తమిళంలో వినిపించు.
AND THEN…|ఆ తర్వాత…
What happens next?|తర్వాత ఏం జరుగుతుంది?
Back to the map|పటానికి తిరిగి
`;

export const toTelugu = translator(moreIn(2) + TELUGU_TEXT, TELUGU_JOURNEY);
