import { HINDI_JOURNEY } from "./hindiJourney.ts";
import { moreIn } from "./moreText.ts";
import { translator } from "./translate.ts";

/**
 * The Hindi pilot. Every line is: English as the app says it | Hindi. {0} and {1} stand for whatever changes.
 * Our own translations: a Hindi speaker should check them before they are called final.
 * Hindi verbs show gender, so the wording avoids guessing who the learner is.
 */
export const HINDI_TEXT = `
Close|बंद करें
Change avatar|पात्र बदलें
{0} left|{0} बाकी
Complete a land to change your avatar.|पात्र बदलने के लिए एक प्रदेश पूरा करें।
Rajaraja Cholan|राजराज चोल
Kundavai|कुंदवै
Rajendra Cholan|राजेंद्र चोल
Velu Nachiyar|वेलु नाचियार
Thiruvalluvar|तिरुवल्लुवर
Pegan|पेगन
Paari|पारि
Karikalan|करिकाल चोल
Manimekalai|मणिमेकलै
Kannagi|कण्णगी
Avvaiyar|औवैयार
Chola king who built the great temple at Thanjavur|तंजावुर का विशाल मंदिर बनवाने वाले चोल राजा
Chola princess, Rajaraja’s wise elder sister|चोल राजकुमारी, राजराज की समझदार बड़ी बहन
Chola king whose fleet crossed the ocean|चोल राजा, जिनका बेड़ा समुद्र पार गया
Queen of Sivaganga who fought the East India Company|शिवगंगा की रानी, जो ईस्ट इंडिया कंपनी से लड़ीं
Poet of the Thirukkural|तिरुक्कुरल के कवि
Hill chief who gave his shawl to a peacock|पहाड़ी सरदार, जिन्होंने मोर को अपनी शॉल दे दी
Chief who gave his chariot to a jasmine vine|सरदार, जिन्होंने चमेली की बेल को अपना रथ दे दिया
Early Chola king linked to the Kallanai dam|शुरुआती चोल राजा, जिनका नाम कल्लणै बाँध से जुड़ा है
Epic heroine who fed the hungry|महाकाव्य की नायिका, जिन्होंने भूखों को खिलाया
Epic heroine who stood up to a king for justice|महाकाव्य की नायिका, जो न्याय के लिए राजा के सामने डट गईं
Beloved poet, adviser to chiefs|सबकी प्रिय कवयित्री, सरदारों की सलाहकार
Meet them in {0}|इनसे {0} में मिलें
Talk with your family in Tamil|अपने परिवार से तमिल में बात करें
Practise real conversations aloud. Pesalam hears what you say and helps you fix it. You don’t need to know Tamil letters.|असली बातचीत बोलकर सीखें। पेसलाम आपकी बात सुनता है और सुधारने में मदद करता है। तमिल अक्षर जानना ज़रूरी नहीं।
Start speaking Tamil|तमिल बोलना शुरू करें
Free, with no sign-up.|मुफ़्त, साइन-अप के बिना।
Hear Paatti|पाट्टि को सुनें
You can answer|आप कह सकते हैं
I already have a profile|मेरी प्रोफ़ाइल पहले से है
When you speak, your recording goes to Sarvam to be turned into text.|जब आप बोलते हैं, आपकी रिकॉर्डिंग को लिखित रूप में बदलने के लिए Sarvam को भेजा जाता है।
Mom|माँ
Dad|पिता
Squirrel|गिलहरी
Rice|चावल
Love|प्यार
Goat|बकरी
Turtle|कछुआ
River / Six|नदी / छह
Owl|उल्लू
Banyan tree|बरगद का पेड़
Leaf|पत्ता
Idli|इडली
Sweet|मिठाई
Thunder|बादल की गरज
Night|रात
Housefly|मक्खी
Spear|भाला
Wetness|गीलापन
Date palm|खजूर का पेड़
Generosity|दानशीलता
Salt|नमक
Food|खाना
World|दुनिया
Lip|होंठ
Clothes|कपड़े
Swing|झूला
Needle|सुई
Town / Village|शहर / गाँव
Pickle|अचार
Purple|बैंगनी
Mouse|चूहा
Ant|चींटी
Lemon|नींबू
Eight|आठ
Oil|तेल
Ladder|सीढ़ी
Lake|झील
Seven|सात
Cardamom|इलायची
Plough|हल
One|एक
Camel|ऊँट
Sound|आवाज़
Light|रोशनी
Nine|नौ
Boat|नाव
Wolf|भेड़िया
Running|दौड़
Palm leaf|ताड़ का पत्ता
Painting|चित्र
Five|पाँच
Fifty|पचास
Doubt|शक
Five people|पाँच लोग
Tamil month (Oct–Nov)|तमिल महीना (अक्टूबर–नवंबर)
Poetess Avvaiyar|कवयित्री औवैयार
Medicine|दवा
Jealousy|जलन
Avvai|औवै
ஆ is அ with a curled tail, dragging out the sound.|ஆ वही அ है, बस एक मुड़ी हुई पूँछ के साथ, जो आवाज़ को लंबा खींचती है।
ஈ looks like a buzzing fly’s wings. Hold it: “eeee!”|ஈ मक्खी के पंखों जैसा दिखता है। खींचकर बोलें: “ईईई!”
ஊ adds a seat on top (ள), like swinging long on an ஊஞ்சல்.|ஊ में உ के ऊपर एक सीट (ள) जुड़ी है, जैसे ஊஞ்சல் (झूले) पर लंबी पेंग।
ஏ drops a long leg straight down, like a tall ladder.|ஏ का एक लंबा पैर सीधा नीचे जाता है, जैसे ऊँची सीढ़ी।
ஓ adds a wave loop at the bottom, like a boat on water.|ஓ के नीचे लहर जैसा घुमाव है, जैसे पानी पर नाव।
A wavy shape with no short twin. Always 2 beats.|लहराता हुआ अक्षर। इसका कोई छोटा जुड़वाँ नहीं। हमेशा 2 ताल।
ஒ and ள standing together. Always 2 beats.|ஒ और ள साथ-साथ खड़े हैं। हमेशा 2 ताल।
5 vowels are short: 1 beat. 7 vowels are long: 2 beats.|5 स्वर छोटे हैं: 1 ताल। 7 स्वर लंबे हैं: 2 ताल।
Short · 1 beat|छोटा · 1 ताल
Long · 2 beats|लंबा · 2 ताल
short · 1 beat|छोटा · 1 ताल
long · 2 beats|लंबा · 2 ताल
Listen: first the short one, then the long one. Now try again.|सुनिए: पहले छोटा, फिर लंबा। अब फिर कोशिश करें।
This one has no short twin. Listen to it stretch, then try again.|इसका छोटा जुड़वाँ नहीं है। इसे खिंचते हुए सुनें, फिर कोशिश करें।
Listen to the word. Is the first sound short or long?|शब्द सुनें। पहली आवाज़ छोटी है या लंबी?
Which one is its long twin?|इसका लंबा जुड़वाँ कौन सा है?
Curveball! Which vowel has NO short twin?|अब मुश्किल सवाल! किस स्वर का छोटा जुड़वाँ नहीं है?
Look for one of the two solo heroes.|दो अकेले हीरो में से एक को खोजें।

👂 Ear Duel|👂 कान की परीक्षा
🧱 Word Builder|🧱 शब्द बनाएँ
🔎 Tail Spotter|🔎 जुड़वाँ खोजें
🪣 Bucket Sort|🪣 बाल्टी में डालें
🎙️ Echo Check|🎙️ गूँज की जाँच
Start with அ and ஆ →|அ और ஆ से शुरू करें →
🎙️ Now you say them →|🎙️ अब आप बोलें →
🎙️ Say {0} and {1}|🎙️ {0} और {1} बोलें
Vowels · Beat & Stretch|स्वर · ताल और खिंचाव
12 vowels|12 स्वर
Next pair →|अगली जोड़ी →
Meet the heroes →|हीरो से मिलें →
{0} →|{0} →
அருமை! 12 Vowels Mastered!|அருமை! 12 स्वर सीख लिए!
5 Twins + 2 Heroes = 12 Vowels|5 जोड़ियाँ + 2 हीरो = 12 स्वर
🪙 Reward saved in your bank.|🪙 इनाम आपके बैंक में जमा हुआ।
Good practice!|बढ़िया अभ्यास!
Play again for a new set of words.|नए शब्दों के लिए फिर खेलें।
Back to grammar|वापस जाएँ
On to the consonants →|अब व्यंजन →
🔁 Play the games again|🔁 खेल फिर से खेलें
Beat & Stretch|ताल और खिंचाव
உயிரெழுத்துகள் · 12 vowels|உயிரெழுத்துகள் · 12 स्वर
குறில் · Tap|குறில் · छुएँ
நெடில் · Press and hold|நெடில் · दबाकर रखें
🦸 Two solo heroes: no short twin|🦸 दो अकेले हीरो: कोई छोटा जुड़वाँ नहीं
THE RULE|नियम
HOLD · 2 beats|दबाए रखें · 2 ताल
TAP · 1 beat|छुएँ · 1 ताल
📜 Book Tamil|📜 किताबी तमिल
🧠 REMEMBER IT|🧠 ऐसे याद रखें
Keep holding {0} until the bar is full.|पट्टी भरने तक {0} को दबाए रखें।
Hear them side by side|दोनों साथ सुनें
Hear both heroes|दोनों हीरो सुनें
🦸 The two solo heroes|🦸 दो अकेले हीरो
No short twin. Always hold for 2 beats.|छोटा जुड़वाँ नहीं। हमेशा 2 ताल तक खींचें।
SAY {0} OF {1}  ·  ⭐ {2}|बोलें {0}/{1}  ·  ⭐ {2}
ROUND {0} OF {1}  ·  ⭐ {2}|राउंड {0}/{1}  ·  ⭐ {2}
🔊 Listen first|🔊 पहले सुनें
🔊 Hear it again|🔊 फिर सुनें
How long was that sound?|वह आवाज़ कितनी लंबी थी?
Which vowel is missing?|कौन सा स्वर छूटा है?
Next game →|अगला खेल →
Next round →|अगला राउंड →
Next →|आगे →
Finish →|पूरा करें →
{0} is {1}.|{0}: {1}।
{0} is {1}. It will come back.|{0}: {1}। यह फिर आएगा।
{0}: {1}|{0}: {1}
{0} is a solo hero. Always 2 beats.|{0} अकेला हीरो है। हमेशा 2 ताल।
{0} OF 12 SORTED  ·  ⏱️ {1}s|{0}/12 सही जगह  ·  ⏱️ {1} से.
🪣 All 12 in {0}s!|🪣 सभी 12, {0} सेकंड में!
Tap the bucket it belongs in.|सही बाल्टी को छुएँ।
5 short and 7 long.|5 छोटे और 7 लंबे।
Short|छोटा
Long|लंबा
PAIR {0} OF {1}|जोड़ी {0}/{1}
Now say both: one short, then one long.|अब दोनों बोलें: एक छोटा, फिर एक लंबा।
Listening… tap to stop.|सुन रहे हैं… रोकने के लिए छुएँ।
Measuring your beats…|ताल नाप रहे हैं…
Working out what you said…|आपकी बात समझ रहे हैं…
Kili measures how long you hold each sound. Your ear checks the vowel.|किली नापती है कि आवाज़ कितनी देर रही। स्वर सही है या नहीं, यह आपका कान बताएगा।
🤫 Quiet mode: skip speaking|🤫 चुप मोड: बोलना छोड़ें
🤫 Quiet mode|🤫 चुप मोड
Skip this one|इसे छोड़ें
▶ Hear yourself|▶ अपनी आवाज़ सुनें
Tap the mic and say only {0}.|माइक छुएँ और सिर्फ़ {0} बोलें।
Tap the mic and say it.|माइक छुएँ और बोलें।
Kili heard: {0}|किली ने सुना: {0}
Kili listened|किली ने सुना
It starts with {0}.|यह {0} से शुरू होता है।
Well said!|बहुत बढ़िया!
Not quite. Listen once more, then try again.|अभी पूरा सही नहीं। एक बार और सुनें, फिर बोलें।
I did not hear you. Move closer and try again.|आवाज़ नहीं आई। माइक के पास आकर फिर बोलें।
I heard one sound. Leave a small gap between the two.|एक ही आवाज़ सुनाई दी। दोनों के बीच ज़रा रुकें।
Short, then long. You have the beat!|पहले छोटा, फिर लंबा। ताल पकड़ ली!
Hold the second one longer: two full beats.|दूसरी आवाज़ और खींचें: पूरे दो ताल।
I could not hear that. Try again, or skip.|सुनाई नहीं दिया। फिर बोलें, या छोड़ दें।
I could not catch a single vowel. Say only {0}.|स्वर साफ़ नहीं आया। सिर्फ़ {0} बोलें।
That sounded like {0}. Listen to {1}, then try again.|यह {0} जैसा लगा। {1} सुनें, फिर बोलें।
{0} or {1}|{0} या {1}
Right sound, but too short. Hold {0} for 2 beats.|आवाज़ सही है, पर छोटी। {0} को 2 ताल तक खींचें।
Right sound, but too long. Say {0} in 1 quick beat.|आवाज़ सही है, पर लंबी। {0} को झट से 1 ताल में बोलें।
Good beat! I could only check the length this time.|ताल सही है! इस बार सिर्फ़ लंबाई जाँची जा सकी।
Good! {0} and {1} sound alike to me, so the word will prove it.|अच्छा! {0} और {1} मुझे एक जैसे लगते हैं, अगला शब्द इसे पक्का करेगा।
I heard the sound of {0}.|{0} की आवाज़ सुनाई दी।
I heard {0}!|{0} साफ़ सुनाई दिया!
This recording could not be read. Try again, or skip.|यह रिकॉर्डिंग पढ़ी नहीं जा सकी। फिर कोशिश करें, या छोड़ दें।
The mic is off. Allow the microphone for this app in your phone's Settings, then tap the mic again.|माइक बंद है। फ़ोन की सेटिंग में इस ऐप को माइक की अनुमति दें, फिर माइक छुएँ।
The mic is blocked here. Allow the microphone for this page, or open it in Chrome or Safari, then tap the mic again.|यहाँ माइक बंद है। इस पेज को माइक की अनुमति दें, या Chrome या Safari में खोलें, फिर माइक छुएँ।
No audio captured. Tap the mic and try again.|कोई आवाज़ रिकॉर्ड नहीं हुई। माइक छूकर फिर बोलें।
Too many voice requests. Wait a moment and try again.|बहुत सारे अनुरोध हो गए। थोड़ा रुककर फिर कोशिश करें।
Did not catch any speech. Try speaking closer to the mic.|कुछ सुनाई नहीं दिया। माइक के पास आकर बोलें।

Watch|देखें
Learn|सीखें
Choose|चुनें
Act|निभाएँ
Write|लिखें
Watch the scene. You are the one with the red bag.|दृश्य देखें। लाल बैग वाला पात्र आप हैं।
Hear your line, tap each word, then say it.|अपनी पंक्ति सुनें, हर शब्द छुएँ, फिर बोलें।
What will you answer?|आपका जवाब क्या होगा?
Say your line. Your character will speak it.|अपनी पंक्ति बोलें। आपका पात्र उसे बोलेगा।
One word from this scene, in your own hand.|इस दृश्य का एक शब्द, अपने हाथ से।
Arriving at Grandma’s|दादी के घर पहुँचना
greet Grandma and settle in|दादी से मिलना और घर में रम जाना
Come in, dear! How are you?|आओ बेटा, आओ! कैसे हो?
I am well, Grandma|मैं ठीक हूँ, दादी
How was the journey?|सफ़र कैसा रहा?
It was good, I am a little tired|अच्छा रहा, थोड़ी थकान है
Do you want water or coffee?|पानी चाहिए या कॉफ़ी?
Please give me water, Grandma|पानी दीजिए, दादी
How many days will you stay?|कितने दिन रुकोगे?
I will stay ten days|दस दिन रुकना है
Please give me water|पानी दीजिए
Please give me coffee|कॉफ़ी दीजिए
Please give me milk|दूध दीजिए
water|पानी
Evening in Grandma’s village. Paatti stands at her door, watching the road. A small figure with a big bag comes round the corner…|दादी के गाँव में शाम। पाट्टि दरवाज़े पर खड़ी रास्ता देख रही हैं। मोड़ से बड़ा सा बैग लिए कोई छोटा सा मेहमान आ रहा है…
Paatti’s face lights up. She opens her arms.|पाट्टि का चेहरा खिल उठता है। वे बाँहें फैला देती हैं।
You put your palms together and greet her.|आप हाथ जोड़कर उन्हें नमस्ते करते हैं।
She leads you inside and rests a hand on your head.|वे आपको अंदर ले जाती हैं और सिर पर हाथ रखती हैं।
You let your shoulders drop.|आपके कंधे थकान से झुक जाते हैं।
She holds out a brass tumbler.|वे पीतल का गिलास आगे बढ़ाती हैं।
You reach for the water.|आप पानी लेने के लिए हाथ बढ़ाते हैं।
She is already planning what to cook.|वे अभी से सोच रही हैं कि क्या पकाएँ।
You show her with your fingers.|आप उँगलियों से गिनकर दिखाते हैं।
Paatti claps her hands. Ten days! She is already soaking rice for the dosai.|पाट्टि ताली बजाती हैं। दस दिन! वे डोसे के लिए चावल भिगोने भी लगीं।
அருமை! You did it!|அருமை! आपने कर दिखाया!
In Tamil, you can now {0}.|अब आपको तमिल में यह आता है: {0}।
After this scene you can {0} in Tamil.|इस दृश्य के बाद आपको तमिल में यह आ जाएगा: {0}।
🪙 +{0} kaasu saved|🪙 +{0} कासु जमा
{0}/{1} said aloud|{0}/{1} बोलकर कहे
SAME SENTENCE, NEW WORDS|वही वाक्य, नए शब्द
Tap to hear, then say it. Change one word and you can say much more.|छूकर सुनें, फिर बोलें। एक शब्द बदलें और बहुत कुछ कहें।
All conversations|सभी बातचीत
You|आप
Paatti|पाट्टि
YOU SAY|आपकी पंक्ति
YOU WANT TO SAY|आपको यह कहना है
🔊 Hear it|🔊 सुनें
🐢 Slowly|🐢 धीरे
🐢 மெதுவா பேசுங்க · Slower, please|🐢 மெதுவா பேசுங்க · धीरे बोलिए
✕ This means “{0}”|✕ इसका मतलब है “{0}”
💡 Show me the Tamil|💡 तमिल दिखाएँ
Listening with Sarvam…|Sarvam सुन रहा है…
Heard: “{0}”|सुना: “{0}”
Speak now. Tap to stop.|अब बोलें। रोकने के लिए छुएँ।
Tap the mic and reply.|माइक छुएँ और जवाब दें।
👂 Hear yourself|👂 अपनी आवाज़ सुनें
▶ Open the curtain|▶ पर्दा उठाएँ
▶ Play|▶ चलाएँ
⏸ Pause|⏸ रोकें
↶ Back|↶ पीछे
Learn my lines →|मेरी पंक्तियाँ सीखें →
Now I’ll choose →|अब मैं चुनूँ →
Act the scene →|दृश्य निभाएँ →
Write a word →|एक शब्द लिखें →
I can’t use the mic now|अभी माइक के बिना
Say it aloud with the voice.|आवाज़ के साथ-साथ बोलें।
Skip writing for now|लिखना अभी छोड़ें
Good try. Come back any time to write it again.|अच्छी कोशिश। फिर कभी आकर लिखें।
You wrote it yourself!|आपने ख़ुद लिखा!
You got it!|बिल्कुल सही!
You’re getting closer.|बस, क़रीब ही है।
Let’s listen and try again.|सुनकर फिर बोलते हैं।
No speech detected — tap the mic and speak clearly.|आवाज़ नहीं मिली। माइक छूकर साफ़ बोलें।
Spot on! Kili heard you loud and clear.|एकदम सही! किली ने साफ़ सुना।
Word understood! Kili wrote it with {0}. Listen once more for {1}.|शब्द समझ आया! किली ने इसे {0} से लिखा। {1} के लिए एक बार और सुनें।
Understood! Good Tamil effort. Try emphasizing: {0}.|समझ आया! इन पर ज़ोर दें: {0}।
Understood! Good Tamil effort.|समझ आया! अच्छी कोशिश।
So close! Kili heard “{0}”. Listen slowly for {1}, then try again.|बहुत क़रीब! किली ने सुना “{0}”। {1} धीरे से सुनें, फिर बोलें।
Almost there — tap Listen slowly, then try saying it once more.|बस थोड़ा सा और। धीरे सुनें, फिर एक बार बोलें।

✍️ Open the writing page|✍️ लिखने का पन्ना खोलें
🧠 Write it from memory|🧠 याद से लिखें
✍️ Write  {0}|✍️ लिखें  {0}
Look at every loop, line and dot. Does yours match?|हर घुमाव, रेखा और बिंदु देखें। क्या आपका अक्षर मिलता है?
✓ Beautiful! You wrote it the right way.|✓ सुंदर! सही तरीक़े से लिखा।
Watch how it is written…|देखिए, यह कैसे लिखा जाता है…
Now you! Listen, picture it, then write it.|अब आप! सुनें, मन में देखें, फिर लिखें।
Copy the letter.|अक्षर देखकर लिखें।
Tap the green dot to add the dot.|बिंदु लगाने के लिए हरे निशान को छुएँ।
Stroke {0} of {1} · {2}|रेखा {0}/{1} · {2}
Keep going {0}|चलते रहें {0}
Start at the green dot, go {0}|हरे निशान से शुरू करें, {0}
down ↓|नीचे ↓
up ↑|ऊपर ↑
right →|दाएँ →
left ←|बाएँ ←
up and right ↗|ऊपर दाएँ ↗
up and left ↖|ऊपर बाएँ ↖
down and right ↘|नीचे दाएँ ↘
down and left ↙|नीचे बाएँ ↙
along the arrows|तीरों के साथ
Put your finger on the green dot.|उँगली हरे निशान पर रखें।
Come back to the green dot and follow the arrows.|हरे निशान पर लौटें और तीरों के साथ चलें।
Model|नमूना
Write here|यहाँ लिखें
Try again|फिर कोशिश करें
Yes! Finish →|हाँ! पूरा →
Yes, it matches →|हाँ, मिलता है →
Write again|फिर लिखें
🔊 Hear|🔊 सुनें
▶ Show me|▶ दिखाएँ
Clear|मिटाएँ
Compare|मिलाएँ
Good effort! Practise this one later →|अच्छी कोशिश! इसका अभ्यास बाद में →

Who will you travel as?|किस रूप में यात्रा करनी है?
Choose a figure from Tamil history. You can change after you complete a whole land.|तमिल इतिहास से एक पात्र चुनें। पूरा एक प्रदेश पार करने के बाद इसे बदला जा सकता है।
This is me →|यही मैं हूँ →
Choose a figure|पात्र चुनें
Follow the footprints →|पैरों के निशान के पीछे →
And then?|फिर क्या हुआ?
Skip|छोड़ें
Legend says the sea once swallowed the first great academies of Tamil poets, and every poem inside them.|कहते हैं, एक बार समुद्र तमिल कवियों की पहली महान सभाओं को निगल गया, और उनकी हर कविता को भी।
One palm leaf floated free. Tonight Kili found it in Paatti’s old trunk. It is wet. It has been dry for fifty years.|ताड़ का एक पत्ता बहकर बच गया। आज रात किली को वह पाट्टि के पुराने संदूक में मिला। वह गीला है, जबकि पचास साल से सूखा था।
The words on it are washing away. Each of the five thinai, the lands of the old poems, still remembers one of them.|उस पर लिखे शब्द मिटते जा रहे हैं। पुरानी कविताओं के पाँच प्रदेश, यानी तिणै, हर एक को एक शब्द अब भी याद है।
And beside the trunk: small, wet footprints, leading out of the door…|और संदूक के पास: छोटे, गीले पैरों के निशान, जो दरवाज़े से बाहर जा रहे हैं…

Fly|मक्खी
Heart|दिल
Clothing|कपड़े
Town|शहर
Sir|महोदय
Poet Avvaiyar|कवयित्री औवैयार
Envy|ईर्ष्या
Older sister|दीदी
Page|पन्ना
Nose|नाक
Conch|शंख
Raw mango|कच्चा आम
Lion|शेर
Green|हरा
Swimming|तैराकी
Insect|कीड़ा
Ginger|अदरक
Rice porridge|चावल का दलिया
Yellow|पीला
Kite|पतंग
Plate|थाली
Circle|गोल घेरा
Eye|आँख
Soil|मिट्टी
Water|पानी
Duck|बत्तख
Knife|चाकू
Book|किताब
Ball|गेंद
Moon|चाँद
Ship|जहाज़
Tree|पेड़
Fruit|फल
Dog|कुत्ता
Mother|माँ
Coconut|नारियल
Flower|फूल
Car|कार
Milk|दूध
Stone|पत्थर
Tooth|दाँत
Chrysanthemum|गुलदाउदी
Mars|मंगल ग्रह
Bat|चमगादड़
Tamil|तमिल
Ancient harp|प्राचीन तार वाद्य
Petal|पंखुड़ी
School|स्कूल
White|सफ़ेद
Thorn|काँटा
Wind|हवा
Water spring|पानी का सोता
Victory|जीत
Fish|मछली
Deer|हिरण
Honey|शहद
Steel|इस्पात
That|वह
This|यह

A short open a. Keep it brief.|छोटा, खुला अ, जैसे “अब” में।
Hold the open a for two beats.|आ को दो ताल तक खींचें, जैसे “आम” में।
Smile a little for a short i.|हल्की मुस्कान के साथ छोटी इ, जैसे “इमली” में।
Stretch the sound in இ like ee.|இ को खींचें, जैसे “ईख” की ई।
Round your lips. Keep it short.|होंठ गोल करें और छोटा रखें, जैसे “उधर” में।
Keep lips rounded for two beats.|होंठ दो ताल तक गोल रखें, जैसे “ऊन” में।
A quick e as in bed.|छोटा ए। “एक” के ए को आधे समय में बोलें।
Hold the e without sliding into y.|लंबा ए, जैसे “एक” में। आख़िर में य की आवाज़ न आए।
Glide from a to i over two beats.|दो ताल में अ से इ तक जाएँ: अइ। यह “ऐसा” वाला ऐ नहीं है।
A short rounded o.|छोटा ओ, होंठ गोल। “ओस” के ओ को आधे समय में बोलें।
Hold ஒ for two beats.|ஒ को दो ताल तक खींचें, जैसे “ओस” में।
Glide from a to u. These are rare or literary words.|अ से उ तक जाएँ: अउ। ये शब्द कम मिलते हैं या किताबी हैं।
Stop air at the back of your mouth.|मुँह के पिछले हिस्से में हवा रोकें, जैसे “पक्का” के क में।
Use the ng at the end of sing.|“रंग” में ग से ठीक पहले वाली नाक की आवाज़।
Start with a short ch sound.|छोटे च से शुरू करें, जैसे “बच्चा” में।
Try the ny in canyon.|“पंजा” में ज से ठीक पहले वाली नाक की आवाज़, यानी ञ।
Curl the tongue tip back and release.|जीभ की नोक पीछे मोड़कर छोड़ें, जैसे “मिट्टी” का ट।
Curl the tongue tip back for n.|जीभ की नोक पीछे मोड़कर बोलें, जैसे “गुण” का ण।
Touch the back of the upper teeth.|जीभ ऊपर के दाँतों के पीछे लगाएँ, जैसे “पत्ता” का त।
Place the tongue gently against the upper teeth.|जीभ हल्के से ऊपर के दाँतों से लगाएँ, जैसे “संत” का न।
Close both lips for p.|दोनों होंठ बंद करके “प” की आवाज़ निकालें, जैसे “छप्पर” में।
Hum with lips together.|होंठ मिलाकर “म” गुनगुनाएँ, जैसे “आम” में।
Glide gently as in yes.|“य” हल्के से बोलें, जैसे “गाय” में।
Tap the tongue once behind the top teeth.|ऊपर के दाँतों के पीछे जीभ एक बार छुआएँ, जैसे “तार” का र।
Touch the ridge behind the teeth for l.|दाँतों के पीछे मसूड़े से जीभ लगाएँ, जैसे “फल” का ल।
Bring the lower lip near the upper teeth softly.|नीचे का होंठ हल्के से ऊपर के दाँतों के पास लाएँ, जैसे “नाव” का व।
Curl your tongue back without touching the roof.|जीभ पीछे मोड़ें, पर तालू को न छुएँ। हिन्दी में यह आवाज़ नहीं है।
Curl the tongue back and let air pass along its sides.|जीभ पीछे मोड़कर तालू से लगाएँ, हवा किनारों से निकले। यह मराठी के ळ जैसा है।
Doubled ற்ற sounds close to “tr”: tap the tongue firmly on the ridge.|दोहरा ற்ற लगभग “ट्र” जैसा है: जीभ को दाँतों के पीछे मसूड़े पर ज़ोर से लगाएँ।
Touch the gum ridge, a little behind the teeth. ந் is on the teeth; ன் is on the ridge.|जीभ दाँतों के थोड़ा पीछे, मसूड़े पर लगाएँ। ந் दाँतों पर है, ன் मसूड़े पर।
A special sign. Listen in context in these literary words.|ख़ास अक्षर। इसकी आवाज़ इन किताबी शब्दों में सुनें।

← Back|← वापस
← Map|← नक्शा
ABC|अ आ
{0} ✓|{0} ✓
Letter islands|अक्षरों के द्वीप
Win a star at every stop|हर पड़ाव पर एक सितारा जीतें
First sounds|पहली आवाज़ें
Long & short|लंबे और छोटे
Forest friends|जंगल के दोस्त
Village voices|गाँव की आवाज़ें
Poet’s garden|कवि का बगीचा
Vowels|स्वर
Consonants|व्यंजन
Consonants + ஃ|व्यंजन + ஃ
Match letters & sounds|अक्षर और आवाज़ मिलाएँ
Meet teachers|शिक्षकों से मिलें
PLAY|खेलें
← Previous|← पिछला
Next island →|अगला द्वीप →
Surprise review|अचानक दोहराव
Listen|सुनें
Audio unavailable|आवाज़ नहीं चल सकी
Try another tile.|दूसरा टुकड़ा छुएँ।
Start on either side. Listen for the same sound.|किसी भी तरफ़ से शुरू करें। एक जैसी आवाज़ खोजें।
Listen again. Try another match.|फिर सुनें। दूसरी जोड़ी आज़माएँ।
Find the sound on the right.|दाईं ओर इसकी आवाज़ खोजें।
Find its Tamil letter.|इसका तमिल अक्षर खोजें।
Letter echoes|अक्षरों की गूँज
அருமை! Every sound matched.|அருமை! सारी आवाज़ें मिल गईं।
Shuffle|फेंटें
Back to map|नक्शे पर वापस
Audio unavailable. Match the text to keep going.|आवाज़ नहीं चल सकी। आगे बढ़ने के लिए लिखा हुआ मिलाएँ।
1 of 2|1/2
2 of 2|2/2
Find the matching Tamil text.|ऐसा ही लिखा हुआ तमिल खोजें।
Which letter do you hear?|कौन सा अक्षर सुनाई दिया?
Which word do you hear?|कौन सा शब्द सुनाई दिया?
Loading…|आ रहा है…
▶ Replay|▶ फिर सुनें
▶ Listen|▶ सुनें
Slow|धीरे
Try Slow and listen again.|“धीरे” छुएँ और फिर सुनें।
Look closely at the letters and try again.|अक्षरों को ध्यान से देखें और फिर कोशिश करें।
Use text instead|सुने बिना, पढ़कर करें
Now tap its picture.|अब इसका चित्र छुएँ।
Now tap its Tamil word.|अब इसका तमिल शब्द छुएँ।
Try again. Listen to both and match the sounds.|फिर कोशिश करें। दोनों सुनें और आवाज़ मिलाएँ।
Listen first. Then it’s your turn to say it.|पहले सुनें। फिर बोलने की बारी आपकी।
Tap either side to listen. Match the word and picture.|सुनने के लिए किसी भी तरफ़ छुएँ। शब्द और चित्र मिलाएँ।
Which letter did you collect?|अभी कौन सा अक्षर सीखा?
Now write it on the palm leaf!|अब इसे ताड़ के पत्ते पर लिखें!
அருமை! You found all three.|அருமை! तीनों मिल गए।
Speak|बोलें
Word {0}/3|शब्द {0}/3
Vowel|स्वर
Consonant|व्यंजन
Special letter|ख़ास अक्षर
Hide sound guide ↑|उच्चारण की मदद छिपाएँ ↑
How do I read these sounds? ↓|ये आवाज़ें कैसे पढ़ें? ↓
← Listen again|← फिर सुनें
Previous|पिछला
Explore words →|शब्द देखें →
Match pictures →|चित्र मिलाएँ →
Next word →|अगला शब्द →
Practise|अभ्यास
Review examples|उदाहरण फिर देखें
Look again|फिर देखें
Star collected|सितारा मिला
Star polished|सितारा चमक गया
Great review!|बढ़िया दोहराव!
Tap a word to practise speaking again.|फिर बोलने के लिए कोई शब्द छुएँ।
See the map|नक्शा देखें
Next letter →|अगला अक्षर →
Play again|फिर खेलें

Hear the model, then say it yourself.|पहले सुनें, फिर ख़ुद बोलें।
Shared narrator|सामान्य आवाज़
Teacher voice unavailable.|शिक्षक की आवाज़ नहीं मिली।
Voice unavailable. Tap Hear feedback to retry.|आवाज़ नहीं चल सकी। फिर सुनने के लिए “जवाब सुनें” छुएँ।
Replay your voice and compare it with Slow.|अपनी आवाज़ सुनें और “धीरे” वाली आवाज़ से मिलाएँ।
Checking with Sarvam…|Sarvam से जाँच हो रही है…
Try one clear sound.|एक साफ़ आवाज़ में बोलें।
No speech recognised. Try one clear sound.|आवाज़ समझ नहीं आई। एक साफ़ आवाज़ में बोलें।
Sarvam is busy. Replay your attempt and retry shortly.|Sarvam अभी व्यस्त है। अपनी आवाज़ सुनें और थोड़ी देर में फिर कोशिश करें।
Couldn’t check this attempt. You can still replay it.|इसकी जाँच नहीं हो सकी। आप इसे सुन सकते हैं।
Couldn’t check this attempt. Try again.|इसकी जाँच नहीं हो सकी। फिर कोशिश करें।
No recording. Try again or practise aloud.|रिकॉर्डिंग नहीं हुई। फिर कोशिश करें या यूँ ही ज़ोर से बोलें।
Practice paused. Try again.|अभ्यास रुक गया। फिर कोशिश करें।
Preparing mic…|माइक तैयार हो रहा है…
Listening… Stop to send, or wait 4 seconds.|सुन रहे हैं… भेजने के लिए रोकें, या 4 सेकंड रुकें।
Recording locally|इसी फ़ोन में रिकॉर्ड हो रहा है
up to 4 seconds|ज़्यादा से ज़्यादा 4 सेकंड
Mic unavailable. Say it aloud and keep playing.|माइक नहीं मिला। ज़ोर से बोलें और खेलते रहें।
Your voice|आपकी आवाज़
try again whenever you like.|जब चाहें, फिर बोलें।
Your turn! Say it aloud.|आपकी बारी! ज़ोर से बोलें।
Audio unavailable. Use the sound guide and practise aloud.|आवाज़ नहीं चल सकी। लिखे उच्चारण को देखकर ज़ोर से बोलें।
Let’s explore the next letter! Come back to this one anytime.|चलिए, अगला अक्षर देखें! इस पर कभी भी लौट सकते हैं।
{0} of 3 tries · We’ll move on after three tries.|3 में से कोशिश {0} · तीन के बाद आगे बढ़ेंगे।
▶ Hear|▶ सुनें
■ Stop & send|■ रोकें और भेजें
■ Stop|■ रोकें
🎙 Speak & check|🎙 बोलें और जाँचें
Record locally|इसी फ़ोन में रिकॉर्ड करें
My voice|मेरी आवाज़
Discard recording|रिकॉर्डिंग हटाएँ
Recording discarded.|रिकॉर्डिंग हटा दी गई।
Sarvam heard “{0}”|Sarvam ने सुना “{0}”
Target|लक्ष्य
Speak & check sends up to 4 seconds to Sarvam and plays Tamil feedback. Record locally keeps it on this device.|“बोलें और जाँचें” आपकी 4 सेकंड तक की आवाज़ Sarvam को भेजता है और तमिल में जवाब सुनाता है। “इसी फ़ोन में रिकॉर्ड करें” उसे इसी फ़ोन में रखता है।
I didn’t catch that. Tap Slow and try again.|सुनाई नहीं दिया। “धीरे” छुएँ और फिर बोलें।
The letter matched! Try it in {0}.|अक्षर मिल गया! अब इसे {0} में बोलें।
The word matched! Try saying it again without looking.|शब्द मिल गया! अब बिना देखे बोलें।
Try just {0} once, without extra words.|सिर्फ़ {0} बोलें, एक बार, और कुछ नहीं।
Listen for {0}. Hold the vowel for two beats. Tap Slow and repeat.|{0} को ध्यान से सुनें। स्वर को दो ताल तक खींचें। “धीरे” छुएँ और दोहराएँ।
Listen for {0}. Keep the vowel short. Tap Slow and repeat.|{0} को ध्यान से सुनें। स्वर छोटा रखें। “धीरे” छुएँ और दोहराएँ।
{0} A single sound can be hard to recognise. Listen for {1} in {2}.|{0} अकेली आवाज़ पहचानना मुश्किल हो सकता है। {2} में {1} को सुनें।
Try {0} slowly. {1}|{0} धीरे-धीरे बोलें। {1}
Listen for {0} in {1}. Say it in parts, then join them. {2}|{1} में {0} को सुनें। टुकड़ों में बोलें, फिर जोड़ें। {2}

Matched|मिल गया
Almost|लगभग
Aasaan|गुरुजी
Ishita|इशिता
Warm and gentle|अपनापन भरी, कोमल आवाज़
Ratan|रतन
Calm and measured|शांत, ठहरी हुई आवाज़
▶ Hear feedback|▶ जवाब सुनें
Meet your teachers|अपने शिक्षकों से मिलें
Preview the responses you’ll hear after Speak & check.|“बोलें और जाँचें” के बाद जो जवाब मिलेंगे, उन्हें यहाँ सुनें।
Sarvam connected|Sarvam जुड़ा है
Two voices ready|दोनों आवाज़ें तैयार
Two voices need a server key. Playback uses the shared narrator.|दो आवाज़ों के लिए सर्वर की कुंजी चाहिए। अभी सामान्य आवाज़ चलेगी।
Local voice server offline. Using shared narration.|आवाज़ का सर्वर बंद है। अभी सामान्य आवाज़ चलेगी।
Another reaction|दूसरा जवाब
Loading Tamil feedback…|तमिल जवाब आ रहा है…
Playing the shared narrator.|सामान्य आवाज़ चल रही है।
Praise|शाबाशी
Encouragement|हौसला
Voice unavailable. The Tamil message is shown above.|आवाज़ नहीं चल सकी। तमिल संदेश ऊपर लिखा है।
Wonderful! You said it beautifully!|अरे वाह! बहुत सुंदर बोला!
Oh, how sweet that sounded, dear!|अरे, कितना मीठा लगा, बेटा!
Bravo! Grandma is so happy!|शाबाश! दादी बहुत ख़ुश हैं!
That’s it, sweetheart! Just right!|बस ऐसे ही, बेटा! एकदम सही!
So close, dear! Listen once more.|बहुत क़रीब, बेटा! एक बार और सुनो।
Almost there! Shall we say it together?|बस थोड़ा सा और! साथ में बोलें?
Almost right! Try it slowly.|लगभग सही! धीरे-धीरे बोलकर देखो।
Nearly there! Say it with Grandma.|बस हो ही गया! दादी के साथ बोलो।
That’s okay, good try! Say it with me.|कोई बात नहीं, अच्छी कोशिश! मेरे साथ बोलो।
That’s okay, dear. Listen first.|कोई बात नहीं, बेटा। पहले सुनो।
No hurry, dear. Let’s say it slowly.|कोई जल्दी नहीं, बेटा। धीरे-धीरे बोलते हैं।
Listen to Grandma, then you say it.|दादी को सुनो, फिर तुम बोलो।
Well done! You said it correctly!|बहुत अच्छे! सही बोला!
Very good! That sounded clear!|बहुत बढ़िया! साफ़ बोला!
Excellent! Your practice paid off!|उत्तम! मेहनत रंग लाई!
Congratulations! Let’s keep going!|बधाई! ऐसे ही आगे बढ़ते हैं!
You’re close to the sound. Listen again.|आवाज़ लगभग सही है। फिर से सुनो।
There’s a small difference. Listen closely.|थोड़ा सा फ़र्क़ है। ध्यान से सुनो।
One more step! Say it steadily.|बस एक क़दम और! आराम से बोलो।
Almost there. Compare the sounds.|बस पास ही है। दोनों आवाज़ें मिलाकर देखो।
Let’s try again. Listen carefully.|फिर कोशिश करते हैं। ध्यान से सुनो।
Listen first, then repeat.|पहले सुनो, फिर दोहराओ।
Notice each sound. Now say it.|हर आवाज़ पर ध्यान दो। अब बोलो।
Steady, dear student. Say it with me.|आराम से, प्रिय शिष्य। मेरे साथ बोलो।
Good effort, dear! Shall we try the next letter?|अच्छी कोशिश, बेटा! अगला अक्षर देखें?
Keep practising. Let’s go to the next letter.|अभ्यास जारी रखो। अगले अक्षर पर चलते हैं।

The Building Blocks: Letters|तमिल की नींव: अक्षर
Tamil is built from 12 vowels and 18 consonants. Put them together, add ஃ, and you have all 247 letters.|तमिल 12 स्वरों और 18 व्यंजनों से बनती है। इन्हें जोड़ें, ஃ मिलाएँ, और पूरे 247 अक्षर तैयार।
18 consonants combine with 12 vowels to form 216 compound letters.|18 व्यंजन 12 स्वरों से मिलकर 216 संयुक्त अक्षर बनाते हैं, जैसे क् + आ = का।
Tap any Tamil word to hear it. 🗣️ is how people say it at home.|सुनने के लिए कोई भी तमिल शब्द छुएँ। 🗣️ यानी घर में ऐसे बोलते हैं।
🎮 Go straight to the games|🎮 सीधे खेलों पर जाएँ
🎮 Play the games →|🎮 खेल खेलें →
Take the quiz →|प्रश्न हल करें →
Learn them in pairs →|जोड़ियों में सीखें →
🔁 Play the vowel path again|🔁 स्वरों का पाठ फिर से
Skip to the consonants|सीधे व्यंजनों पर जाएँ
QUICK TIP|काम की बात
See a dot on top? It is a pure consonant, and it lasts only half a beat (அரை மாத்திரை).|ऊपर बिंदु दिखा? यह हिन्दी के हलंत जैसा है: क् यानी க்। यह शुद्ध व्यंजन है और सिर्फ़ आधे ताल (அரை மாத்திரை) का होता है।
Vowels (12)|स्वर (12)
Short Vowels (5)|छोटे स्वर (5)
Long Vowels (7)|लंबे स्वर (7)
Consonants (18)|व्यंजन (18)
Consonants have a dot above them and take half a beat (அரை மாத்திரை) to pronounce.|व्यंजनों के ऊपर बिंदु होता है, और उन्हें बोलने में आधा ताल (அரை மாத்திரை) लगता है।
Hard (6)|कठोर (6)
Soft / Nasal (6)|कोमल / नासिक्य (6)
Medial (6)|मध्यम (6)
One special letter (1)|एक ख़ास अक्षर (1)
12 vowels + 18 consonants + 216 compound letters + ஃ = 247 letters. You will also meet guest letters in words like ஸ்கூல்.|12 स्वर + 18 व्यंजन + 216 संयुक्त अक्षर + ஃ = 247 अक्षर। ஸ்கூல் (स्कूल) जैसे शब्दों में मेहमान अक्षर भी मिलेंगे।
12 vowels + 18 consonants + 216 compound letters + ஃ = 247 letters.|12 स्वर + 18 व्यंजन + 216 संयुक्त अक्षर + ஃ = 247 अक्षर।
The special letter|ख़ास अक्षर
Guest letters, for borrowed words|मेहमान अक्षर, दूसरी भाषाओं के शब्दों के लिए
How your mouth moves|मुँह कैसे चलता है
Say each letter. Feel your lips and your tongue.|हर अक्षर बोलें। होंठ और जीभ पर ध्यान दें।
Open your mouth. Do not round or spread your lips.|मुँह खोलें। होंठ न गोल करें, न फैलाएँ।
Spread your lips a little, as if you smile.|होंठ थोड़े फैलाएँ, जैसे मुस्कुराते समय।
Round your lips.|होंठ गोल करें।
Bring your upper and lower lips together.|ऊपर और नीचे के होंठ मिलाएँ।
Bring your lower lip near your upper teeth, softly.|नीचे का होंठ हल्के से ऊपर के दाँतों के पास लाएँ।
Say l with the tongue tip on the ridge behind your top teeth.|जीभ की नोक ऊपर के दाँतों के पीछे मसूड़े पर रखकर “ल” की आवाज़ निकालें।
Say l with the tongue tip curled back, touching the roof of your mouth.|जीभ की नोक पीछे मोड़कर तालू से लगाएँ और “ळ” की आवाज़ निकालें।
Curl the tongue tip back, but touch nothing.|जीभ की नोक पीछे मोड़ें, पर कहीं न छुएँ।
Say n with the tongue tip against your upper teeth.|जीभ की नोक ऊपर के दाँतों से लगाकर “न” की आवाज़ निकालें।
Say n with the tongue tip on the ridge behind your top teeth.|जीभ की नोक ऊपर के दाँतों के पीछे मसूड़े पर रखकर “न” की आवाज़ निकालें।
Say n with the tongue tip curled back, touching the roof of your mouth.|जीभ की नोक पीछे मोड़कर तालू से लगाएँ और “ण” की आवाज़ निकालें।
When this letter is doubled, it sounds close to “tr”.|यह अक्षर दोहरा हो तो आवाज़ लगभग “ट्र” जैसी होती है।
அருமை! Module complete|அருமை! पाठ पूरा
Almost there!|बस थोड़ा सा और!
{0} of {1} right|{1} में से {0} सही
Look at the cards once more, then try new questions.|कार्ड एक बार और देखें, फिर नए प्रश्न हल करें।
See the cards again|कार्ड फिर देखें
🔁 New questions|🔁 नए प्रश्न
All grammar lessons|सभी व्याकरण पाठ

Listen and Pick|सुनें और चुनें
Sort It|छाँटें
Odd One Out|अलग कौन?
Fill the Gap|ख़ाली जगह भरें
Fix the Mistake|ग़लती सुधारें
Say It|बोलें
What does it mean?|इसका मतलब क्या है?
Listen once more, slowly.|एक बार और, धीरे से सुनें।
{0} OF {1} SORTED|{0}/{1} सही जगह
🪣 All sorted!|🪣 सब छँट गए!
Great sorting.|बढ़िया छँटाई।
{0} goes in {1}. It will come back.|{0} की जगह {1} में है। यह फिर आएगा।
Tap the one that does not belong.|जो बाकी से अलग है, उसे छुएँ।
Three of them share something. Which one does not?|तीन में कुछ एक जैसा है। कौन सा अलग है?
Which one fits?|यहाँ क्या आएगा?
The red word is wrong. Which word fixes it?|लाल शब्द ग़लत है। सही शब्द कौन सा है?
அருமை! All 6 games done!|அருமை! सभी 6 खेल पूरे!
YOU PRACTISED|आपका अभ्यास
tree|पेड़
fruit|फल
fish|मछली
dog|कुत्ता
cat|बिल्ली
house|घर
Hard|कठोर
Soft|कोमल
Medial|मध्यम
ம் is soft. The others are hard.|ம் कोमल है। बाकी कठोर हैं।
ர் is medial. The others are soft.|ர் मध्यम है। बाकी कोमल हैं।
ப் is hard. The others are medial.|ப் कठोर है। बाकी मध्यम हैं।
Curl your tongue back for ழ, but touch nothing.|ழ के लिए जीभ पीछे मोड़ें, पर कहीं न छुएँ।
ன் is soft. Hard letters never end a Tamil word.|ன் कोमल है। तमिल शब्द कभी कठोर अक्षर पर ख़त्म नहीं होता।
ய் is medial. Hard letters never end a Tamil word.|ய் मध्यम है। तमिल शब्द कभी कठोर अक्षर पर ख़त्म नहीं होता।
மரம்: ர is a medial letter.|மரம்: ர मध्यम अक्षर है।
பழம் has ழ. பலம் is strength, and பணம் is money.|பழம் में ழ है। பலம் यानी ताक़त, और பணம் यानी पैसा।
வீடு has ட, with the tongue curled back.|வீடு में ட है, जीभ पीछे मोड़कर।
பூனை is written with ன.|பூனை में ன लिखते हैं।

QUESTION {0} OF {1}|प्रश्न {0}/{1}
Which group does this letter belong to?|यह अक्षर किस समूह का है?
Short Vowels|छोटे स्वर
Long Vowels|लंबे स्वर
Soft / Nasal|कोमल / नासिक्य
Which letter is this? {0}|यह कौन सा अक्षर है? {0}
Which vowel has no short twin?|किस स्वर का छोटा जुड़वाँ नहीं है?
Which vowel is missing? {0}|कौन सा स्वर छूटा है? {0}
{0}: {1}. {2} lasts 1 beat.|{0}: {1}। {2} 1 ताल का है।
{0}: {1}. {2} lasts 2 beats.|{0}: {1}। {2} 2 ताल का है।
Fill in the blank.|ख़ाली जगह भरें।
18 consonants × 12 vowels = ___ compound letters|18 व्यंजन × 12 स्वर = ___ संयुक्त अक्षर
Fill in the letter that makes 247.|वह अक्षर भरें जिससे 247 पूरे होते हैं।
12 + 18 + 216 + ___ = 247 letters|12 + 18 + 216 + ___ = 247 अक्षर
How long is a consonant with a dot on top?|ऊपर बिंदु वाला व्यंजन कितना लंबा होता है?
Half a beat (அரை மாத்திரை)|आधा ताल (அரை மாத்திரை)
One beat|एक ताल
Two beats|दो ताल
சரி! Correct|சரி! सही
The answer is {0}|सही जवाब: {0}
Next question →|अगला प्रश्न →
See my score →|मेरे अंक देखें →

⚡ Speed Quiz Arcade|⚡ झटपट प्रश्न
Time up! ⏰|समय पूरा! ⏰
🔥 {0}x Combo!|🔥 लगातार {0} सही!
+10 XP! ✨|+10 XP! ✨
Aiyo! 🤭|अय्यो! 🤭
Beat the 12-second clock! Pick the right colour pad!|12 सेकंड में जवाब दें! सही रंगीन बटन चुनें!
Round {0}/{1}|राउंड {0}/{1}
Next Round →|अगला राउंड →
Claim Keezhadi Trophy 🏆|कीऴड़ि ट्रॉफ़ी लें 🏆
Arcade Clear! Score: {0}/{1}|सब पूरे! अंक: {0}/{1}
Play Again 🔄|फिर खेलें 🔄
Mass-uh! Even Paatti paused her filter kaapi to applaud! ☕👏|कमाल! पाट्टि ने भी फ़िल्टर कॉफ़ी छोड़कर ताली बजाई! ☕👏
Sema! That sounded straight out of Madurai!|ज़बरदस्त! एकदम मदुरै वाली बात!
BOOM! +100% Favourite Grandchild Energy! 🏆|धमाका! दादी का सबसे लाड़ला बच्चा! 🏆
Kili is doing a victory moonwalk on the mango branch! 🦜💃|किली आम की डाल पर नाच रही है! 🦜💃
Aiyo, look at you flexing Tamil like a movie hero!|अय्यो, तमिल तो फ़िल्मी हीरो जैसी निकली!
Aiyo! Kili accidentally ordered 47 idlis instead of water 😂 Try again!|अय्यो! किली ने पानी की जगह 47 इडली मँगा लीं 😂 फिर कोशिश करें!
Plot twist: wrong button, unstoppable Tamil spirit! Give it another whack!|बटन ग़लत था, पर हौसला पक्का है! एक बार और!
Oops! Even Kili’s beak slipped on that one — peek closely!|अरे! इस पर तो किली की चोंच भी फिसल गई। ध्यान से देखें!
No tension! Every mistake gives Kili an extra feather ✨|टेंशन नहीं! हर ग़लती पर किली को एक नया पंख मिलता है ✨
Letter hunt 🏺|अक्षर की खोज 🏺
Sound twin 🎧|मिलती-जुलती आवाज़ें 🎧
Letter math 🧩|अक्षरों का जोड़ 🧩
Build the word ✍️|शब्द बनाएँ ✍️
Grammar rescue 📚|व्याकरण 📚
Home ↔ Class 🌉|घर ↔ कक्षा 🌉
Dictation 🎧|श्रुतलेख 🎧
Keezhadi clue: which uyir (vowel) says “a” as in Amma?|कीऴड़ि का सुराग: “अम्मा” का अ किस स्वर (உயிர்) से लिखते हैं?
அ is the first uyir (vowel) — short 'a'.|அ पहला स्वर (உயிர்) है: छोटा अ।
Which letter is the special retroflex Tamil “zha”?|जीभ पीछे मोड़कर बोला जाने वाला ख़ास तमिल अक्षर ऴ कौन सा है?
ழ (zha) lives inside தமிழ் itself!|ழ (ऴ) तो ख़ुद தமிழ் (तमिऴ) शब्द में है!
“Pazham” (fruit) vs “Palam” (strength): pick the spelling for fruit (பழம்).|“पऴम” (फल) या “पलम” (ताक़त)? फल वाला शब्द चुनें।
பழம் (fruit) uses ழ; பலம் (strength) uses ல, tongue tip on the ridge.|பழம் (फल) में ழ है। பலம் (ताक़त) में ல है, जीभ की नोक मसूड़े पर।
Combine consonant க் + long vowel ஆ = ?|व्यंजन க் + लंबा स्वर ஆ = ?
Adding the துணைக்கால் (ா) stretches the vowel from க (ka) to கா (kaa).|துணைக்கால் (ா) जोड़ने से க (क) खिंचकर கா (का) बन जाता है, ठीक हिन्दी की ा मात्रा की तरह।
Combine ம் + long vowel ஈ = ?|ம் + लंबा स्वर ஈ = ?
The loop with a curl above (ீ) makes the long 'ee' sound: மீ (as in மீன், fish).|ऊपर का घुमावदार निशान (ீ) लंबी ई की आवाज़ देता है: மீ (मी), जैसे மீன் (मछली) में।
Choose the correct spelling for “amma” (mother)|“अम्मा” (माँ) को सही कैसे लिखेंगे?
அ + ம் + மா = அம்மா. The pulli (்) over ம் stops the extra vowel!|அ + ம் + மா = அம்மா। ம் के ऊपर का बिंदु (புள்ளி) हलंत की तरह स्वर को रोकता है!
Which is the right spelling of “water” (thaNNīr)?|“पानी” (तण्णीर) को सही कैसे लिखेंगे?
தண்ணீர் (water) uses the retroflex ண (double ண் + ணீ).|தண்ணீர் (पानी) में ண है, यानी ण (दोहरा: ண் + ணீ)।
Respectful way to ask Paatti “Have you eaten?”|पाट्टि से आदर के साथ कैसे पूछेंगे: “आपने खाना खाया?”
-ீங்க is the respectful ending for elders.|बड़ों के लिए क्रिया के अंत में -ீங்க लगता है।
“I am learning” — choose the matching verb ending for நான்|“मैं सीख रहा हूँ / सीख रही हूँ”: நான் के साथ सही क्रिया वाला वाक्य चुनें
நான் (I) always pairs with the -ேன் ending.|நான் (मैं) के साथ क्रिया हमेशा -ேன் पर ख़त्म होती है।
In class/textbooks, spoken “நல்லா இருக்கு” is written as:|बोलचाल का “நல்லா இருக்கு” (अच्छा है) किताबों में कैसे लिखते हैं?
Speak நல்லா at home, write நன்றாக in essays — both are real Tamil!|घर में நல்லா बोलें, निबंध में நன்றாக लिखें। दोनों असली तमिल हैं!
Hear in your head: “Vanakkam” — pick the correct script|मन में सुनें: “वणक्कम” (नमस्ते)। सही लिखा हुआ चुनें
வ + ண + க் + க + ம் = வணக்கம் (uses three-loop ண and double க்க).|வ + ண + க் + க + ம் = வணக்கம் (तीन घुमाव वाला ண और दोहरा க்க)।
Pick the exact spelling for “Nandri” (Thank you)|“नन्द्रि” (धन्यवाद) को सही कैसे लिखेंगे?
நன்றி uses initial ந, medial ன், and hard றி.|நன்றி में शुरू में ந, बीच में ன் और फिर றி है।

You restored the lost manuscript!|खोई हुई पांडुलिपि पूरी हो गई!
Kili and the Lost Tamil Treasure|किली और खोया हुआ तमिल ख़ज़ाना
Your village|आपका गाँव
Find eight palm leaves with Kili. Each one adds to your village.|किली के साथ ताड़ के आठ पत्ते खोजें। हर पत्ते से आपका गाँव बढ़ता है।
Letter Fusion Lab|अक्षर जोड़ने की प्रयोगशाला
Replay|फिर से
Arambam|आरंबम
Kurinji|कुरिंजि
Mullai|मुल्लइ
Marutham|मरुदम
Neithal|नॆय्दल
Paalai|पालइ
Madurai|मदुरै
Sangam|संगम
Find Kili’s nest|किली का घोंसला खोजें
Guide a lost deer home|भटके हिरण को घर पहुँचाएँ
Visit Grandma|दादी से मिलें
Bring milk for Pongal|पोंगल के लिए दूध लाएँ
Help a fisher sell the catch|मछुआरे की मछली बिकवाएँ
Find drinking water|पीने का पानी खोजें
Solve the poet’s riddle|कवि की पहेली सुलझाएँ
Restore the manuscript|पांडुलिपि पूरी करें
Nest|घोंसला
Grandma|दादी
Manuscript|पांडुलिपि
Here’s your nest!|यह रहा तुम्हारा घोंसला!
The deer got lost.|हिरण रास्ता भटक गया।
Let’s see Grandma.|दादी से मिलते हैं।
Let’s pour milk.|दूध डालते हैं।
Let’s buy fish.|मछली ख़रीदते हैं।
I’d like water.|पानी चाहिए।
A flower will bloom.|फूल खिलेगा।
I found the manuscript!|मुझे पांडुलिपि मिल गई!
← Adventure map|← खोज का नक्शा
Choose a pair|जोड़ी चुनें
{0} cards|{0} अक्षर
Tap the missing vowel|छूटा हुआ स्वर छुएँ
New card!|नया अक्षर!
Build the word →|शब्द बनाएँ →
🔊 Listen for the word|🔊 शब्द सुनें
Listen again and try another tile.|फिर सुनें और दूसरा टुकड़ा छुएँ।
Tap Kili to listen. Say your answer, then choose it.|सुनने के लिए किली को छुएँ। जवाब बोलें, फिर चुनें।
Try a reply with {0}|वह जवाब चुनें जिसमें यह शब्द है: {0}
Palm leaf found! {0}|ताड़ का पत्ता मिल गया! {0}
Great practice!|बढ़िया अभ्यास!
The manuscript is whole!|पांडुलिपि पूरी हो गई!
Practise with family. Tap Kili to hear the question.|परिवार के साथ बोलें। सवाल सुनने के लिए किली को छुएँ।
The voice is unavailable right now. Keep playing by tapping.|अभी आवाज़ नहीं चल सकी। छूकर खेलते रहें।
See my village|मेरा गाँव देखें
Continue adventure →|खोज जारी रखें →

Kili|किली
Egg|अंडा
Baby|नन्हा बच्चा
Talking|बोलने वाली
Explorer|खोजी
Scholar|विद्वान
Royal|राजसी
Legendary|महान
discoveries|खोजें
First wins earn 10 coins each|हर पहली जीत पर 10 सिक्के
Guided|आसान
Challenge|कठिन
Picture and English hints|चित्र और हिन्दी में मदद
More choices with English clues|ज़्यादा विकल्प, हिन्दी में सुराग
Tamil practice with fewer hints|कम मदद के साथ तमिल अभ्यास
← All activities|← सभी खेल
Speak to Move|बोलकर चलाएँ
Market|बाज़ार
Cook with Paatti|पाट्टि के साथ पकाएँ
Family {0}/3|परिवार {0}/3
Village|गाँव
Stop listening|सुनना रोकें
Use mic once|एक बार माइक चलाएँ
on-device Tamil|इसी फ़ोन पर तमिल
Local voice unavailable|इस फ़ोन पर आवाज़ की पहचान नहीं है
Say it aloud and tap. Mic off.|ज़ोर से बोलें और छुएँ। माइक बंद है।
Practice complete!|अभ्यास पूरा!
+{0} coins|+{0} सिक्के
More family missions|परिवार के और काम
Try another command.|दूसरा शब्द आज़माएँ।
Walk to the river|नदी तक चलें
Jump over the river|नदी के ऊपर से कूदें
Run to the tree|पेड़ तक दौड़ें
Stop by the nest|घोंसले के पास रुकें
Pick up the key|चाबी उठाएँ
Open the door|दरवाज़ा खोलें
₹{0} left|₹{0} बाकी
Use ₹100 in play money. Buy exactly what Kili asks for.|खेल के ₹100 से ख़रीदें। जो किली माँगे, ठीक वही लें।
Remove something first.|पहले कुछ हटाएँ।
Checkout|भुगतान करें
Check the quantities again.|गिनती फिर देखें।
Sweet Pongal|मीठा पोंगल
Take rice|चावल लें
Pour water|पानी डालें
Add milk|दूध मिलाएँ
Add jaggery|गुड़ डालें
Stir well|अच्छी तरह चलाएँ
Check Paatti’s instruction again.|पाट्टि की बात फिर से देखें।
Try it with family|परिवार के साथ करें
Ask for water|पानी माँगें
Count five objects together|साथ में पाँच चीज़ें गिनें
Ask about someone’s day|किसी से दिन का हाल पूछें
Can I have water?|मुझे पानी दे सकते हैं?
One to five|एक से पाँच तक
How was today?|आज का दिन कैसा रहा?
Hand the device to a parent. Did you practise together?|फ़ोन माता या पिता को दें। क्या साथ में अभ्यास हुआ?
Parent · Yes, we did|माता-पिता · हाँ, किया
Practise again|फिर अभ्यास करें
Ask a parent to confirm|माता या पिता से पुष्टि कराएँ
Select a plot, then buy or move a decoration. Replaced items stay yours.|एक जगह चुनें, फिर सजावट ख़रीदें या रखें। हटाई हुई चीज़ें आपकी ही रहती हैं।
Move|यहाँ रखें
Buy|ख़रीदें
Clear plot|जगह ख़ाली करें
Win a new activity for 10 coins.|10 सिक्कों के लिए कोई नया खेल जीतें।
Journey|सफ़र
Grammar|व्याकरण
Story|कहानी
Catch|पकड़ो
Quiz|प्रश्न
Talk|बातचीत
Bank|बैंक
Family|परिवार
Me|मैं
TODAY'S GOAL|आज का लक्ष्य
You restored the lost verse!|आपने खोया हुआ पद पूरा कर दिया!
Review|दोहराएँ
Open the scroll|पत्र खोलें
Open the scroll →|पत्र खोलें →
Open the scroll: {0}|पत्र खोलें: {0}
Read the scroll again|पत्र फिर पढ़ें
Scroll sealed|पत्र अभी बंद है
{0} lesson to go|{0} पाठ बाकी
{0} lessons to go|{0} पाठ बाकी
Play|खेलें
Tap Kili for a funny Tamil pep talk!|मज़ेदार बातों के लिए किली को छुएँ!
Vanakkam! Poke my belly for Tamil wisdom — or gossip about Paatti! 🦜|वणक्कम! तमिल का ज्ञान चाहिए या पाट्टि की गपशप? मेरा पेट गुदगुदाइए! 🦜
Breaking news: your cousin still only says 'Okay Paatti'. You’re winning!|ताज़ा ख़बर: बाकी सब अब भी सिर्फ़ “ओके पाट्टि” कहते हैं। आप आगे हैं!
If you mix up ல, ள, and ழ, blame Tamil’s 2,000-year-old tongue twisters 😂|ல, ள और ழ में उलझन हो, तो दोष तमिल के 2,000 साल पुराने जीभ-मरोड़ वाक्यों का है 😂
Zero textbook tears here — only filter kaapi & sambar energy ☕|यहाँ किताबों वाले आँसू नहीं, बस फ़िल्टर कॉफ़ी और सांभर का जोश ☕
Rule #1: Say it in Tanglish if stuck. Rule #2: Pet Kili for extra luck!|नियम 1: अटक जाएँ तो मिली-जुली तमिल में बोल दें। नियम 2: क़िस्मत के लिए किली को सहलाएँ!
One Tamil phrase on Sunday call = instant favourite grandchild upgrade 🏆|रविवार के फ़ोन पर तमिल का एक वाक्य = दादी की नज़र में सबसे आगे 🏆
🔁 Memory Boost: {0} due phrase →|🔁 याद ताज़ा करें: {0} वाक्य →
🔁 Memory Boost: {0} due phrases →|🔁 याद ताज़ा करें: {0} वाक्य →
More to play|और भी खेल
Kili’s Adventure|किली की खोज
Finish {0} to find the way here|यहाँ पहुँचने के लिए पहले {0} पूरा करें
So far: {0}|अब तक: {0}
Guide|गाइड
START|शुरू
First Alphabets (Uyir)|पहले अक्षर (स्वर)
Everyday Letters & Words|रोज़ के अक्षर और शब्द
Form Phrases from Your Words|अपने शब्दों से वाक्य बनाएँ
The mountain land|पहाड़ी भूमि
Pongal and festivals|पोंगल और त्योहार
The forest land|जंगल की भूमि
Call Paatti|पाट्टि को फ़ोन करें
The river land|नदी की भूमि
At the dining table|खाने पर
The sea land|समुद्र की भूमि
Poompuhar market|पूम्पुहार का बाज़ार
Coming home|घर वापसी
The dry land|सूखी भूमि
Speak with confidence|भरोसे से बोलें
Living Thirukkural|जीवन में तिरुक्कुरल
Step {0}|चरण {0}
SRS Review|दोहराना
📖 GUIDEBOOK|📖 गाइड
{0} SENTENCES|{0} वाक्य
Tap a sentence to hear it.|सुनने के लिए वाक्य छुएँ।
a (as in America)|छोटा अ, जैसे “अब” में
aa (long a, as in father)|लंबा आ, जैसे “आम” में
i (as in pin)|छोटी इ, जैसे “इधर” में
u (as in put)|छोटा उ, जैसे “उधर” में
e (as in pen)|छोटा ए, जैसे “ए” को आधे समय में बोलें
va (lower lip near the upper teeth, softer than English v)|व, जैसे “वह” में
na (soft dental n)|न, जैसे “नल” में, जीभ दाँतों पर
tha (a clean t with the tongue on the upper teeth, no hiss)|त, जैसे “तल” में (“थ” नहीं)
paa (ப + ா long vowel)|पा, जैसे “पानी” में (ப + ா)
zha (curl tongue gently back)|ऴ, जीभ को हल्के से पीछे मोड़कर, तालू को छुए बिना
Uyir|उयिर (स्वर)
Uyirmei|उयिर्मॆय (व्यंजन + स्वर)
Vowel {0}|स्वर {0}
Consonant + a|व्यंजन + अ
Long aa|लंबा आ
Special Tamil Letter|तमिल का ख़ास अक्षर
Sound: {0}|आवाज़: {0}
👆 Tap letter to hear & pop!|👆 सुनने के लिए अक्षर छुएँ!
Tap the letter for “{0}”|यह आवाज़ किस अक्षर की है? {0}
Meet the alphabet|अक्षर से मिलें
Spot the Tamil alphabet|तमिल अक्षर पहचानें
Word with “{0}”|“{0}” वाला शब्द
New phrase|नया वाक्य
{0} sentences to know|काम के {0} वाक्य
What does this mean?|इसका मतलब क्या है?
Ears up! What did you hear?|ध्यान से सुनें! आपने क्या सुना?
Form the word from letters|अक्षरों से शब्द बनाएँ
Build the Tamil sentence|तमिल वाक्य बनाएँ
Paatti is on the phone!|फ़ोन पर पाट्टि हैं!
Mic check! Your turn to speak|अब बोलने की बारी आपकी!
Fill in the missing word|छूटा हुआ शब्द भरें
Fill in the missing letter|छूटा हुआ अक्षर भरें
Match the following|जोड़ी मिलाएँ
Write the letter|अक्षर लिखें
Write it in Tamil|इसे तमिल में लिखें
One more try|एक और कोशिश
Listen first, then say it aloud once with me.|पहले सुनें, फिर मेरे साथ एक बार ज़ोर से बोलें।
No rush! We’ll meet this one again soon.|कोई जल्दी नहीं! यह फिर जल्दी ही मिलेगा।
Tap the giant “{0}” card to hear it pop!|बड़ा “{0}” कार्ड छूकर उसकी आवाज़ सुनें!
Which Tamil letter makes the sound “{0}”?|यह आवाज़ किस तमिल अक्षर की है: {0}?
Look! “{0}” starts the real word “{1}” ({2})!|देखें! असली शब्द “{1}” ({2}), “{0}” से शुरू होता है!
Look! “{0}” is in the real word “{1}” ({2})!|देखें! असली शब्द “{1}” ({2}) में “{0}” है!
Shhh — my feathers are tuned in! Tap stop when done.|श्श्श, किली कान लगाए बैठी है! बोलने के बाद रोकें छुएँ।
No peeking! Tell Paatti in Tamil.|देखना मना है! पाट्टि को तमिल में बताएँ।
Trrring! Pick up, it’s Paatti!|ट्रिंग! फ़ोन उठाएँ, पाट्टि हैं!
Speak in Tamil or Tanglish — Kili never judges an accent!|तमिल में बोलें। लहजा कैसा भी हो, किली को सब अच्छा लगता है!
Snap the letters in order to form “{0}” ({1})!|अक्षरों को क्रम से जोड़कर “{0}” ({1}) बनाएँ!
Tap the word tiles in Tamil order (verb usually comes last!).|शब्दों को तमिल के क्रम में छुएँ (हिन्दी की तरह क्रिया अक्सर अंत में आती है!)।
Trace it, then hide it and write it yourself!|पहले उस पर चलाएँ, फिर छिपाकर ख़ुद लिखें!
Now put the word on the palm leaf!|अब यह शब्द ताड़ के पत्ते पर लिखें!
The sea washed a piece away! Which one fits?|समुद्र एक टुकड़ा बहा ले गया! यहाँ कौन सा सही बैठेगा?
Tap each sentence to hear it. You will use them next!|हर वाक्य छूकर सुनें। आगे यही काम आएँगे!
Tap a Tamil word, then its meaning.|तमिल शब्द छुएँ, फिर उसका मतलब।
Tap Play Tamil (or Slow turtle) and catch the meaning.|तमिल सुनें (या धीरे वाला कछुआ छुएँ) और मतलब पकड़ें।
Good effort! It will come back in review.|अच्छी कोशिश! यह दोहराते समय फिर आएगा।
All matched, first try!|पहली ही बार में सब मिल गए!
All matched!|सब मिल गए!
Sarvam heard: “{0}”|Sarvam ने सुना: “{0}”
Try once more! 🦜|एक बार और! 🦜
Plot twist! 😂|कहानी में मोड़! 😂
So close! 🦜|बहुत क़रीब! 🦜
Letter “{0}” unlocked! Now let’s see a word with it.|अक्षर “{0}” खुल गया! अब इससे बना एक शब्द देखें।
That sound is “{0}” ({1}).|वह आवाज़ “{0}” की है ({1})।
Good reading! Now let’s use them.|बहुत अच्छे! अब इन्हें काम में लाएँ।
Word & meaning unlocked!|शब्द और मतलब खुल गए!
Meaning: “{0}”.|मतलब: “{0}”।
The missing piece is “{0}”.|छूटा हुआ टुकड़ा “{0}” है।
Correct build: {0}|सही जवाब: {0}
Good effort! Say it aloud once more — it will come back in review.|अच्छी कोशिश! एक बार और ज़ोर से बोलें। यह दोहराते समय फिर आएगा।
Certified Paatti Favourite 🏆|पाट्टि की पहली पसंद 🏆
Filter Kaapi Legend ☕|फ़िल्टर कॉफ़ी के उस्ताद ☕
Grandmaster of ழ 🦜|ழ के महारथी 🦜
Sunday Call Superstar 📞|रविवार के फ़ोन के सितारे 📞
Sema! +{0} XP! 🎉|सॆमा! +{0} XP! 🎉
Heard|सुना
Said|बोला
Wrote|लिखा
later|बाद में
📞 Your Paatti lines are ready|📞 पाट्टि से कहने के वाक्य तैयार हैं
Back to Tamilakam trail 🌿|नक्शे पर वापस 🌿
Hear letter|अक्षर सुनें
Play Tamil|तमिल सुनें
In class / written|कक्षा में / लिखित
At home (spoken)|घर में (बोलचाल)
Tap letter tiles below in order!|नीचे के अक्षर क्रम से छुएँ!
Tap word tiles below in order!|नीचे के शब्द क्रम से छुएँ!
Speak now! Tap to stop, or it stops after 8 seconds.|अब बोलें! रोकने के लिए छुएँ, या 8 सेकंड में अपने आप रुकेगा।
Tap the mic and answer Paatti.|माइक छुएँ और पाट्टि को जवाब दें।
Tap the mic and repeat the phrase.|माइक छुएँ और वाक्य दोहराएँ।
✓ Caught: {0}|✓ सही सुना: {0}
Focus next on: {0}|अब इन पर ध्यान दें: {0}
No mic here — say it aloud and continue →|यहाँ माइक नहीं है। ज़ोर से बोलें और आगे बढ़ें →
Voice offline — continue lesson →|आवाज़ की जाँच बंद है। पाठ जारी रखें →
Continue →|आगे →
Got it! ✨|समझ आया! ✨
Check|जाँचें
Paatti is calling…|पाट्टि का फ़ोन आ रहा है…
Paatti · on the call|पाट्टि · फ़ोन पर
How do you say “{0}”?|“{0}” को तमिल में कैसे कहेंगे?
📞 Answer|📞 फ़ोन उठाएँ
Hello dear! It’s Grandma. Have you eaten? Now, how would you say this in Tamil?|हैलो बेटा! दादी बोल रही हूँ। खाना खाया? अच्छा, इसे तमिल में कैसे कहोगे?
Oh, you picked up! Are you well, sweetheart? Come on, say this in Tamil, let me hear!|अरे, फ़ोन उठा लिया! सब ठीक है न, बेटा? चलो, इसे तमिल में बोलो, मैं भी सुनूँ!
Dear, I called just to hear your voice. How would you say this? Tell me!|बेटा, बस तुम्हारी आवाज़ सुनने के लिए फ़ोन किया। इसे कैसे कहोगे? बताओ!
Forgotten your Grandma, sweetheart? Only joking! Let’s hear this in Tamil.|क्या बेटा, दादी को भूल गए? मज़ाक कर रही हूँ! चलो, इसे तमिल में सुनाओ।
AND THEN…|और फिर…
What happens next?|आगे क्या होगा?
Back to the map|नक्शे पर वापस
`;

/** The Hindi for a sentence of the app. Anything without a translation stays as it was. */
export const toHindi = translator(moreIn(1) + HINDI_TEXT, HINDI_JOURNEY);
