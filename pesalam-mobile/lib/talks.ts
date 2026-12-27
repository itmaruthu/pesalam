import type { Phrase } from "./lessons";
import { guide } from "./roman.ts";

/**
 * Daily conversations in everyday spoken Tamil. Each is a complete little scene of four exchanges:
 * the other person speaks, the learner replies. Every reply is short enough to say in one breath.
 */
export type Line = { ta: string; roman: string; en: string };
export type Talk = {
  id: string;
  title: string;
  can: string; // what the learner will be able to do
  icon: string;
  who: string;
  voice: "avvai" | "akka" | "anna"; // Grandma, a woman, a man
  turns: { them: Line; me: Line }[];
  swap: Line[]; // the same sentence with other useful words
};
export type TalkGroup = { id: string; title: string; ta: string; icon: string; talks: Talk[] };

type Row = [string, string, string];
const line = ([ta, roman, en]: Row): Line => ({ ta, roman: guide(ta, roman), en });
const talk = (
  id: string, icon: string, title: string, can: string, who: string, voice: Talk["voice"], rows: Row[], swap: Row[],
): Talk => ({
  id, icon, title, can, who, voice, swap: swap.map(line),
  turns: rows.flatMap((r, i) => (i % 2 ? [] : [{ them: line(r), me: line(rows[i + 1]) }])),
});

export const TALK_GROUPS: TalkGroup[] = [
  { id: "family", title: "Family", ta: "குடும்பம்", icon: "🏠", talks: [
    talk("visit", "👵", "Arriving at Grandma’s", "greet Grandma and settle in", "Paatti", "avvai", [
      ["வா கண்ணு, வா! எப்படி இருக்க?", "Vaa kannu, vaa! Eppadi irukka?", "Come in, dear! How are you?"],
      ["நான் நல்லா இருக்கேன் பாட்டி", "Naan nalla irukken Paatti", "I am well, Grandma"],
      ["பயணம் எப்படி இருந்துச்சு?", "Payanam eppadi irundhuchu?", "How was the journey?"],
      ["நல்லா இருந்துச்சு, கொஞ்சம் களைப்பா இருக்கு", "Nalla irundhuchu, konjam kalaippaa irukku", "It was good, I am a little tired"],
      ["தண்ணி வேணுமா, காபி வேணுமா?", "Thanni venuma, kaapi venuma?", "Do you want water or coffee?"],
      ["தண்ணி குடுங்க பாட்டி", "Thanni kudunga Paatti", "Please give me water, Grandma"],
      ["எத்தன நாள் இருப்ப?", "Ethana naal iruppa?", "How many days will you stay?"],
      ["பத்து நாள் இருப்பேன்", "Pathu naal iruppen", "I will stay ten days"],
    ], [
      ["தண்ணி குடுங்க", "Thanni kudunga", "Please give me water"],
      ["காபி குடுங்க", "Kaapi kudunga", "Please give me coffee"],
      ["பால் குடுங்க", "Paal kudunga", "Please give me milk"],
    ]),
    talk("dinner", "🍛", "Dinner at home", "talk about food at the table", "Amma", "akka", [
      ["சாப்பிட வா! பசிக்குதா?", "Saapida vaa! Pasikkudha?", "Come and eat! Are you hungry?"],
      ["ஆமா, ரொம்ப பசிக்குது", "Aama, romba pasikkudhu", "Yes, I am very hungry"],
      ["தோசை எப்படி இருக்கு?", "Dosai eppadi irukku?", "How is the dosai?"],
      ["ரொம்ப நல்லா இருக்கு அம்மா", "Romba nalla irukku Amma", "It is very good, Mom"],
      ["இன்னொரு தோசை வேணுமா?", "Innoru dosai venuma?", "Do you want another dosai?"],
      ["போதும், வயிறு நிறைஞ்சிடுச்சு", "Podhum, vayiru niranjiduchu", "Enough, I am full"],
      ["சரி, கை கழுவிட்டு வா", "Sari, kai kazhuvittu vaa", "OK, wash your hands and come"],
      ["இதோ வரேன் அம்மா", "Idho varen Amma", "Coming right away, Mom"],
    ], [
      ["எனக்கு தோசை வேணும்", "Enakku dosai venum", "I want dosai"],
      ["எனக்கு இட்லி வேணும்", "Enakku idli venum", "I want idli"],
      ["எனக்கு சாதம் வேணும்", "Enakku saadham venum", "I want rice"],
    ]),
    talk("phone", "📞", "Calling Grandma", "have a real phone call", "Paatti", "avvai", [
      ["ஹலோ, யாரு பேசுறது?", "Hello, yaaru pesuradhu?", "Hello, who is speaking?"],
      ["பாட்டி, நான் தான் பேசுறேன்", "Paatti, naan dhaan pesuren", "Grandma, it’s me"],
      ["அட, கண்ணு! சாப்டியா?", "Ada, kannu! Saaptiya?", "Oh, dear! Have you eaten?"],
      ["சாப்பிட்டேன், நீங்க சாப்பிட்டீங்களா?", "Saapitten, neenga saapitteengala?", "I have eaten, have you eaten?"],
      ["ஆச்சு கண்ணு. எப்போ ஊருக்கு வர்ற?", "Aachu kannu. Eppo oorukku varra?", "Yes, dear. When are you coming home?"],
      ["அடுத்த மாசம் வரேன்", "Adutha maasam varen", "I am coming next month"],
      ["சரி, உடம்ப பாத்துக்கோ", "Sari, udamba paathukko", "OK, take care of yourself"],
      ["நீங்களும் பாத்துக்கோங்க", "Neengalum paathukkonga", "You take care too"],
    ], [
      ["நாளைக்கு வரேன்", "Naalaikku varen", "I am coming tomorrow"],
      ["அடுத்த வாரம் வரேன்", "Adutha vaaram varen", "I am coming next week"],
      ["அடுத்த மாசம் வரேன்", "Adutha maasam varen", "I am coming next month"],
    ]),
  ] },
  { id: "people", title: "Meeting people", ta: "அறிமுகம்", icon: "👋", talks: [
    talk("hello", "🙏", "Introducing yourself", "say who you are and where you live", "Priya", "akka", [
      ["வணக்கம்! உங்க பேர் என்ன?", "Vanakkam! Unga per enna?", "Hello! What is your name?"],
      ["என் பேர்…", "En per…", "My name is… (add your name)"],
      ["நீங்க எங்க இருக்கீங்க?", "Neenga enga irukkeenga?", "Where do you live?"],
      ["நான் லண்டன்ல இருக்கேன்", "Naan London-la irukken", "I live in London"],
      ["உங்களுக்கு தமிழ் தெரியுமா?", "Ungalukku Tamil theriyuma?", "Do you know Tamil?"],
      ["கொஞ்சம் தெரியும், கத்துக்கிட்டு இருக்கேன்", "Konjam theriyum, kathukittu irukken", "I know a little, I am learning"],
      ["ரொம்ப நல்லா பேசுறீங்க!", "Romba nalla pesureenga!", "You speak very well!"],
      ["ரொம்ப நன்றி", "Romba nandri", "Thank you very much"],
    ], [
      ["நான் லண்டன்ல இருக்கேன்", "Naan London-la irukken", "I live in London"],
      ["நான் சென்னைல இருக்கேன்", "Naan Chennai-la irukken", "I live in Chennai"],
      ["நான் சிங்கப்பூர்ல இருக்கேன்", "Naan Singapore-la irukken", "I live in Singapore"],
    ]),
    talk("neighbour", "🏡", "Chatting with a neighbour", "make friendly small talk", "Neighbour", "akka", [
      ["என்ன, வெளிய கிளம்பிட்டீங்களா?", "Enna, veliya kelambitteengala?", "Oh, are you going out?"],
      ["ஆமா, கடைக்கு போறேன்", "Aama, kadaikku poren", "Yes, I am going to the shop"],
      ["மழை வர்ற மாதிரி இருக்கு", "Mazhai varra maadhiri irukku", "It looks like rain"],
      ["அப்படியா? குடை எடுத்துட்டு போறேன்", "Appadiyaa? Kudai eduthuttu poren", "Really? I will take an umbrella"],
      ["வீட்டுல எல்லாரும் நல்லா இருக்காங்களா?", "Veettula ellaarum nalla irukkaangala?", "Is everyone at home well?"],
      ["எல்லாரும் நல்லா இருக்காங்க", "Ellaarum nalla irukkaanga", "Everyone is well"],
      ["ஒரு நாள் வீட்டுக்கு வாங்க!", "Oru naal veettukku vaanga!", "Come to our house one day!"],
      ["கண்டிப்பா வரேன்", "Kandippaa varen", "I will definitely come"],
    ], [
      ["கடைக்கு போறேன்", "Kadaikku poren", "I am going to the shop"],
      ["வேலைக்கு போறேன்", "Velaikku poren", "I am going to work"],
      ["ஸ்கூலுக்கு போறேன்", "School-ukku poren", "I am going to school"],
    ]),
    talk("plan", "🏖️", "Making a plan", "agree on a time and place with a friend", "Arun", "anna", [
      ["நாளைக்கு ஃப்ரீயா?", "Naalaikku free-aa?", "Are you free tomorrow?"],
      ["ஃப்ரீ தான், என்ன பண்ணலாம்?", "Free dhaan, enna pannalaam?", "I am free, what shall we do?"],
      ["பீச்சுக்கு போலாமா?", "Beach-ukku polaama?", "Shall we go to the beach?"],
      ["போலாம், எத்தன மணிக்கு?", "Polaam, ethana manikku?", "Let’s go, at what time?"],
      ["அஞ்சு மணிக்கு வந்துடு", "Anju manikku vandhudu", "Come at five o’clock"],
      ["சரி, எங்க பாக்கலாம்?", "Sari, enga paakkalaam?", "OK, where shall we meet?"],
      ["பஸ் ஸ்டாப்ல பாக்கலாம்", "Bus stop-la paakkalaam", "Let’s meet at the bus stop"],
      ["சரி, நாளைக்கு பாக்கலாம்", "Sari, naalaikku paakkalaam", "OK, see you tomorrow"],
    ], [
      ["பீச்சுக்கு போலாமா?", "Beach-ukku polaama?", "Shall we go to the beach?"],
      ["சினிமாவுக்கு போலாமா?", "Cinema-vukku polaama?", "Shall we go to the cinema?"],
      ["கோயிலுக்கு போலாமா?", "Koyilukku polaama?", "Shall we go to the temple?"],
    ]),
  ] },
  { id: "shopping", title: "Shopping", ta: "கடை", icon: "🛍️", talks: [
    talk("market", "🍅", "Vegetable market", "ask the price and bargain", "Seller", "anna", [
      ["வாங்க, என்ன வேணும்?", "Vaanga, enna venum?", "Welcome, what do you need?"],
      ["தக்காளி இருக்கா?", "Thakkaali irukka?", "Do you have tomatoes?"],
      ["இருக்கு, ரொம்ப ஃப்ரெஷ்ஷா இருக்கு", "Irukku, romba fresh-aa irukku", "Yes, they are very fresh"],
      ["ஒரு கிலோ எவ்வளவு?", "Oru kilo evvalavu?", "How much is one kilo?"],
      ["ஒரு கிலோ அம்பது ரூபா", "Oru kilo ambadhu roobaa", "One kilo is fifty rupees"],
      ["கொஞ்சம் கம்மி பண்ணுங்க", "Konjam kammi pannunga", "Please lower it a little"],
      ["சரி, நாப்பது ரூபா குடுங்க", "Sari, naappadhu roobaa kudunga", "OK, give me forty rupees"],
      ["சரி, ஒரு கிலோ குடுங்க", "Sari, oru kilo kudunga", "OK, please give me one kilo"],
    ], [
      ["தக்காளி இருக்கா?", "Thakkaali irukka?", "Do you have tomatoes?"],
      ["வெங்காயம் இருக்கா?", "Vengaayam irukka?", "Do you have onions?"],
      ["மாம்பழம் இருக்கா?", "Maambazham irukka?", "Do you have mangoes?"],
    ]),
    talk("clothes", "👕", "Buying clothes", "ask for a colour and a size", "Shop assistant", "akka", [
      ["வாங்க, என்ன பாக்குறீங்க?", "Vaanga, enna paakkureenga?", "Welcome, what are you looking for?"],
      ["ஒரு சட்டை வேணும்", "Oru sattai venum", "I want a shirt"],
      ["என்ன கலர் வேணும்?", "Enna colour venum?", "What colour do you want?"],
      ["நீல கலர் இருக்கா?", "Neela colour irukka?", "Do you have blue?"],
      ["இருக்கு. இந்த சைஸ் சரியா இருக்கா?", "Irukku. Indha size sariyaa irukka?", "Yes. Is this size right?"],
      ["பெருசா இருக்கு, சின்னது இருக்கா?", "Perusaa irukku, chinnadhu irukka?", "It is big, do you have a small one?"],
      ["இதோ, இது நல்லா இருக்கு!", "Idho, idhu nalla irukku!", "Here, this looks good!"],
      ["சரி, இத எடுத்துக்கிறேன்", "Sari, idha eduthukkiren", "OK, I will take this"],
    ], [
      ["ஒரு சட்டை வேணும்", "Oru sattai venum", "I want a shirt"],
      ["ஒரு புடவை வேணும்", "Oru pudavai venum", "I want a saree"],
      ["ஒரு பை வேணும்", "Oru pai venum", "I want a bag"],
    ]),
    talk("grocery", "🏪", "Grocery shop", "buy the basics and pay", "Shopkeeper", "anna", [
      ["சொல்லுங்க, என்ன வேணும்?", "Sollunga, enna venum?", "Tell me, what do you need?"],
      ["ரெண்டு கிலோ அரிசி குடுங்க", "Rendu kilo arisi kudunga", "Please give me two kilos of rice"],
      ["வேற என்ன வேணும்?", "Vera enna venum?", "What else do you need?"],
      ["ஒரு பாக்கெட் பால் குடுங்க", "Oru packet paal kudunga", "Please give me a packet of milk"],
      ["பை வேணுமா?", "Pai venuma?", "Do you need a bag?"],
      ["வேண்டாம், என்கிட்ட பை இருக்கு", "Vendaam, enkitta pai irukku", "No, I have a bag"],
      ["மொத்தம் நூத்தி அம்பது ரூபா", "Motham noothi ambadhu roobaa", "The total is one hundred and fifty rupees"],
      ["கார்டுல குடுக்கலாமா?", "Card-la kudukkalaama?", "Can I pay by card?"],
    ], [
      ["ரெண்டு கிலோ அரிசி குடுங்க", "Rendu kilo arisi kudunga", "Please give me two kilos of rice"],
      ["ஒரு கிலோ சக்கரை குடுங்க", "Oru kilo sakkarai kudunga", "Please give me one kilo of sugar"],
      ["அரை கிலோ பருப்பு குடுங்க", "Arai kilo paruppu kudunga", "Please give me half a kilo of lentils"],
    ]),
  ] },
  { id: "travel", title: "Travelling", ta: "பயணம்", icon: "🧳", talks: [
    talk("auto", "🛺", "Taking an auto", "say where to go and ask the fare", "Auto driver", "anna", [
      ["எங்க போகணும்?", "Enga poganum?", "Where do you need to go?"],
      ["ரயில்வே ஸ்டேஷன் போகணும்", "Railway station poganum", "I need to go to the railway station"],
      ["சரி, போலாம் வாங்க", "Sari, polaam vaanga", "OK, come, let’s go"],
      ["எவ்வளவு ஆகும்?", "Evvalavu aagum?", "How much will it be?"],
      ["நூறு ரூபா ஆகும்", "Nooru roobaa aagum", "It will be one hundred rupees"],
      ["மீட்டர் போடுங்க அண்ணா", "Meter podunga anna", "Please use the meter, brother"],
      ["சரி. ஸ்டேஷன் கிட்ட வந்துட்டோம்", "Sari. Station kitta vandhuttom", "OK. We are near the station now"],
      ["இங்க நிறுத்துங்க அண்ணா", "Inga niruthunga anna", "Please stop here, brother"],
    ], [
      ["ஸ்டேஷன் போகணும்", "Station poganum", "I need to go to the station"],
      ["ஏர்போர்ட் போகணும்", "Airport poganum", "I need to go to the airport"],
      ["மார்க்கெட் போகணும்", "Market poganum", "I need to go to the market"],
    ]),
    talk("bus", "🚌", "On the bus", "buy a ticket and get off at the right stop", "Conductor", "anna", [
      ["டிக்கெட், டிக்கெட்! எங்க போறீங்க?", "Ticket, ticket! Enga poreenga?", "Tickets, tickets! Where are you going?"],
      ["மதுரைக்கு ஒரு டிக்கெட் குடுங்க", "Maduraikku oru ticket kudunga", "One ticket to Madurai, please"],
      ["முப்பது ரூபா. சில்லறை இருக்கா?", "Muppadhu roobaa. Chillarai irukka?", "Thirty rupees. Do you have change?"],
      ["இருக்கு, இந்தாங்க", "Irukku, indhaanga", "Yes, here you go"],
      ["உள்ள போங்க, சீட் இருக்கு", "Ulla ponga, seat irukku", "Go inside, there is a seat"],
      ["மதுரை வந்தா சொல்லுங்க", "Madurai vandhaa sollunga", "Please tell me when we reach Madurai"],
      ["சரி, அடுத்த ஸ்டாப் தான்", "Sari, adutha stop dhaan", "OK, it is the next stop"],
      ["ரொம்ப நன்றி அண்ணா", "Romba nandri anna", "Thank you very much, brother"],
    ], [
      ["ஒரு டிக்கெட் குடுங்க", "Oru ticket kudunga", "One ticket, please"],
      ["ரெண்டு டிக்கெட் குடுங்க", "Rendu ticket kudunga", "Two tickets, please"],
      ["மூணு டிக்கெட் குடுங்க", "Moonu ticket kudunga", "Three tickets, please"],
    ]),
    talk("train", "🚆", "Train tickets", "book a train for tomorrow", "Ticket clerk", "akka", [
      ["சொல்லுங்க, எந்த ஊருக்கு?", "Sollunga, endha oorukku?", "Tell me, to which town?"],
      ["சென்னைக்கு ரெண்டு டிக்கெட் வேணும்", "Chennaikku rendu ticket venum", "I need two tickets to Chennai"],
      ["எப்போ போறீங்க?", "Eppo poreenga?", "When are you going?"],
      ["நாளைக்கு காலைல", "Naalaikku kaalaila", "Tomorrow morning"],
      ["காலைல ஆறு மணிக்கு ட்ரெயின் இருக்கு", "Kaalaila aaru manikku train irukku", "There is a train at six in the morning"],
      ["எந்த பிளாட்ஃபார்ம்ல வரும்?", "Endha platform-la varum?", "Which platform will it come to?"],
      ["ரெண்டாவது பிளாட்ஃபார்ம்ல வரும்", "Rendaavadhu platform-la varum", "It will come to platform two"],
      ["சரி, டிக்கெட் குடுங்க", "Sari, ticket kudunga", "OK, please give me the tickets"],
    ], [
      ["நாளைக்கு காலைல", "Naalaikku kaalaila", "Tomorrow morning"],
      ["நாளைக்கு சாயங்காலம்", "Naalaikku saayangaalam", "Tomorrow evening"],
      ["நாளைக்கு ராத்திரி", "Naalaikku raathiri", "Tomorrow night"],
    ]),
    talk("directions", "🧭", "Asking the way", "find a place on foot", "Passer-by", "anna", [
      ["என்ன தேடுறீங்க?", "Enna thedureenga?", "What are you looking for?"],
      ["பஸ் ஸ்டாண்ட் எங்க இருக்கு?", "Bus stand enga irukku?", "Where is the bus stand?"],
      ["நேரா போய் ரைட்ல திரும்புங்க", "Neraa poi right-la thirumbunga", "Go straight and turn right"],
      ["ரொம்ப தூரமா?", "Romba dhooramaa?", "Is it very far?"],
      ["இல்ல, அஞ்சு நிமிஷம் தான்", "Illa, anju nimisham dhaan", "No, only five minutes"],
      ["நடந்து போலாமா?", "Nadandhu polaama?", "Can I walk there?"],
      ["போலாம். கோயில் பக்கத்துல இருக்கு", "Polaam. Koyil pakkathula irukku", "You can. It is next to the temple"],
      ["சரி, ரொம்ப நன்றி", "Sari, romba nandri", "OK, thank you very much"],
    ], [
      ["பஸ் ஸ்டாண்ட் எங்க இருக்கு?", "Bus stand enga irukku?", "Where is the bus stand?"],
      ["கோயில் எங்க இருக்கு?", "Koyil enga irukku?", "Where is the temple?"],
      ["பாத்ரூம் எங்க இருக்கு?", "Bathroom enga irukku?", "Where is the bathroom?"],
    ]),
  ] },
  { id: "eating", title: "Eating out", ta: "ஹோட்டல்", icon: "🍽️", talks: [
    talk("tiffin", "🥞", "At a restaurant", "order a meal the way you like it", "Waiter", "anna", [
      ["வாங்க, எத்தன பேர்?", "Vaanga, ethana per?", "Welcome, how many people?"],
      ["ரெண்டு பேர்", "Rendu per", "Two people"],
      ["என்ன சாப்பிடுறீங்க?", "Enna saapidureenga?", "What will you eat?"],
      ["ஒரு மசால் தோசை குடுங்க", "Oru masaal dosai kudunga", "One masala dosai, please"],
      ["காரம் பரவால்லயா?", "Kaaram paravaallaya?", "Is spicy OK?"],
      ["காரம் கம்மியா போடுங்க", "Kaaram kammiyaa podunga", "Please make it less spicy"],
      ["வேற ஏதாவது வேணுமா?", "Vera edhaavadhu venuma?", "Do you want anything else?"],
      ["போதும், பில் குடுங்க", "Podhum, bill kudunga", "That’s enough, the bill please"],
    ], [
      ["ஒரு மசால் தோசை குடுங்க", "Oru masaal dosai kudunga", "One masala dosai, please"],
      ["ரெண்டு இட்லி குடுங்க", "Rendu idli kudunga", "Two idlis, please"],
      ["ஒரு சாப்பாடு குடுங்க", "Oru saapaadu kudunga", "One full meal, please"],
    ]),
    talk("tea", "☕", "At the tea shop", "order tea and a snack", "Tea master", "anna", [
      ["என்ன வேணும், டீயா காபியா?", "Enna venum, tea-yaa kaapiyaa?", "What would you like, tea or coffee?"],
      ["ஒரு டீ குடுங்க அண்ணா", "Oru tea kudunga anna", "One tea, please, brother"],
      ["சக்கரை போடவா?", "Sakkarai podavaa?", "Shall I add sugar?"],
      ["சக்கரை கம்மியா போடுங்க", "Sakkarai kammiyaa podunga", "Just a little sugar, please"],
      ["பஜ்ஜி சூடா இருக்கு, வேணுமா?", "Bajji soodaa irukku, venuma?", "The bajji is hot, want some?"],
      ["சரி, ரெண்டு பஜ்ஜி குடுங்க", "Sari, rendu bajji kudunga", "OK, two bajjis, please"],
      ["இந்தாங்க. டீ எப்படி இருக்கு?", "Indhaanga. Tea eppadi irukku?", "Here you go. How is the tea?"],
      ["சூப்பரா இருக்கு, எவ்வளவு ஆச்சு?", "Super-aa irukku, evvalavu aachu?", "It is super, how much is it?"],
    ], [
      ["ஒரு டீ குடுங்க", "Oru tea kudunga", "One tea, please"],
      ["ஒரு காபி குடுங்க", "Oru kaapi kudunga", "One coffee, please"],
      ["ஒரு மோர் குடுங்க", "Oru mor kudunga", "One buttermilk, please"],
    ]),
  ] },
  { id: "help", title: "Health and help", ta: "உதவி", icon: "🩺", talks: [
    talk("doctor", "👩‍⚕️", "At the doctor", "say what hurts and for how long", "Doctor", "akka", [
      ["வாங்க, உடம்புக்கு என்ன?", "Vaanga, udambukku enna?", "Come in, what is the trouble?"],
      ["எனக்கு காய்ச்சல் இருக்கு", "Enakku kaaichal irukku", "I have a fever"],
      ["எத்தன நாளா இருக்கு?", "Ethana naalaa irukku?", "For how many days?"],
      ["ரெண்டு நாளா இருக்கு", "Rendu naalaa irukku", "For two days"],
      ["எங்கயாவது வலிக்குதா?", "Engayaavadhu valikkudha?", "Does it hurt anywhere?"],
      ["தலை வலிக்குது", "Thalai valikkudhu", "My head hurts"],
      ["இந்த மாத்திரை சாப்பிடுங்க", "Indha maathirai saapidunga", "Take this tablet"],
      ["ஒரு நாளைக்கு எத்தன தடவ?", "Oru naalaikku ethana thadava?", "How many times a day?"],
    ], [
      ["தலை வலிக்குது", "Thalai valikkudhu", "My head hurts"],
      ["வயிறு வலிக்குது", "Vayiru valikkudhu", "My stomach hurts"],
      ["கால் வலிக்குது", "Kaal valikkudhu", "My leg hurts"],
    ]),
    talk("pharmacy", "💊", "At the pharmacy", "buy medicine and understand how to take it", "Pharmacist", "anna", [
      ["சொல்லுங்க, என்ன வேணும்?", "Sollunga, enna venum?", "Tell me, what do you need?"],
      ["இந்த மருந்து இருக்கா?", "Indha marundhu irukka?", "Do you have this medicine?"],
      ["இருக்கு, எத்தன வேணும்?", "Irukku, ethana venum?", "Yes, how many do you need?"],
      ["பத்து மாத்திரை குடுங்க", "Pathu maathirai kudunga", "Ten tablets, please"],
      ["சாப்பிட்டதுக்கு அப்புறம் போடுங்க", "Saapittadhukku appuram podunga", "Take it after eating"],
      ["காலைலயும் ராத்திரியுமா?", "Kaalailayum raathiriyumaa?", "In the morning and at night?"],
      ["ஆமா, மூணு நாளைக்கு", "Aama, moonu naalaikku", "Yes, for three days"],
      ["புரிஞ்சுது, நன்றி", "Purinjudhu, nandri", "I understand, thank you"],
    ], [
      ["பத்து மாத்திரை குடுங்க", "Pathu maathirai kudunga", "Ten tablets, please"],
      ["இருமல் மருந்து குடுங்க", "Irumal marundhu kudunga", "Cough medicine, please"],
      ["ஒரு பேண்டேஜ் குடுங்க", "Oru bandage kudunga", "One bandage, please"],
    ]),
    talk("lost", "🙋", "Asking for help", "explain a problem and ask for help", "Passer-by", "anna", [
      ["என்ன ஆச்சு?", "Enna aachu?", "What happened?"],
      ["என் ஃபோன காணோம்", "En phone-a kaanom", "I can’t find my phone"],
      ["எங்க வெச்சீங்க?", "Enga vecheenga?", "Where did you put it?"],
      ["தெரியல, பஸ்ல இருக்கலாம்", "Theriyala, bus-la irukkalaam", "I don’t know, it may be on the bus"],
      ["நான் கூப்பிட்டு பாக்கவா?", "Naan kooppittu paakkavaa?", "Shall I try calling it?"],
      ["ஆமா, கொஞ்சம் உதவி பண்ணுங்க", "Aama, konjam udhavi pannunga", "Yes, please help me"],
      ["கவலப்படாதீங்க, கிடைச்சிடும்", "Kavalappadaadheenga, kidaichidum", "Don’t worry, you will find it"],
      ["ரொம்ப நன்றிங்க", "Romba nandringa", "Thank you so much"],
    ], [
      ["என் ஃபோன காணோம்", "En phone-a kaanom", "I can’t find my phone"],
      ["என் பைய காணோம்", "En paiya kaanom", "I can’t find my bag"],
      ["என் சாவிய காணோம்", "En saaviya kaanom", "I can’t find my key"],
    ]),
  ] },
  { id: "day", title: "Everyday life", ta: "தினமும்", icon: "☀️", talks: [
    talk("myday", "🌙", "Talking about your day", "say what you did today", "Appa", "anna", [
      ["இன்னைக்கு நாள் எப்படி இருந்துச்சு?", "Innaikku naal eppadi irundhuchu?", "How was your day today?"],
      ["நல்லா இருந்துச்சு அப்பா", "Nalla irundhuchu Appa", "It was good, Dad"],
      ["என்ன பண்ண?", "Enna panna?", "What did you do?"],
      ["ஃப்ரெண்ட்ஸோட விளையாடுனேன்", "Friends-oda vilaiyaadunen", "I played with my friends"],
      ["நாளைக்கு எப்போ எந்திரிக்கணும்?", "Naalaikku eppo endhirikkanum?", "When must you get up tomorrow?"],
      ["ஆறு மணிக்கு எந்திரிக்கணும்", "Aaru manikku endhirikkanum", "I must get up at six"],
      ["சரி, சீக்கிரம் தூங்கு", "Sari, seekiram thoongu", "OK, go to sleep early"],
      ["சரி, தூங்க போறேன்", "Sari, thoonga poren", "OK, I am going to sleep"],
    ], [
      ["ஃப்ரெண்ட்ஸோட விளையாடுனேன்", "Friends-oda vilaiyaadunen", "I played with my friends"],
      ["ஃப்ரெண்ட்ஸோட படிச்சேன்", "Friends-oda padichen", "I studied with my friends"],
      ["ஃப்ரெண்ட்ஸோட சாப்பிட்டேன்", "Friends-oda saapitten", "I ate with my friends"],
    ]),
    talk("delivery", "📦", "Someone at the door", "receive a parcel", "Delivery person", "anna", [
      ["வணக்கம், பார்சல் வந்திருக்கு", "Vanakkam, parcel vandhirukku", "Hello, a parcel has come"],
      ["யாருக்கு வந்திருக்கு?", "Yaarukku vandhirukku?", "Who is it for?"],
      ["உங்க அம்மாவுக்கு. இருக்காங்களா?", "Unga ammaavukku. Irukkaangala?", "For your mother. Is she in?"],
      ["இல்ல, வெளிய போயிருக்காங்க", "Illa, veliya poyirukkaanga", "No, she has gone out"],
      ["நீங்க வாங்கிக்கிறீங்களா?", "Neenga vaangikkireengala?", "Will you take it?"],
      ["சரி, என்கிட்ட குடுங்க", "Sari, enkitta kudunga", "OK, give it to me"],
      ["இங்க கையெழுத்து போடுங்க", "Inga kaiyezhuthu podunga", "Please sign here"],
      ["பேனா இருக்கா?", "Pena irukka?", "Do you have a pen?"],
    ], [
      ["அம்மா வெளிய போயிருக்காங்க", "Amma veliya poyirukkaanga", "Mom has gone out"],
      ["அப்பா வெளிய போயிருக்காங்க", "Appa veliya poyirukkaanga", "Dad has gone out"],
      ["அக்கா வெளிய போயிருக்காங்க", "Akka veliya poyirukkaanga", "My elder sister has gone out"],
    ]),
    talk("festival", "🪔", "A festival visit", "greet relatives at a festival", "Athai (aunt)", "akka", [
      ["வா, வா! பொங்கல் வாழ்த்துகள்!", "Vaa, vaa! Pongal vaazhthukkal!", "Come in! Happy Pongal!"],
      ["உங்களுக்கும் பொங்கல் வாழ்த்துகள்", "Ungalukkum Pongal vaazhthukkal", "Happy Pongal to you too"],
      ["புது டிரஸ் ரொம்ப அழகா இருக்கு!", "Pudhu dress romba azhagaa irukku!", "Your new outfit is very pretty!"],
      ["நன்றி அத்தை, அம்மா வாங்கி குடுத்தாங்க", "Nandri athai, Amma vaangi kuduthaanga", "Thank you, aunt, Mom bought it for me"],
      ["சக்கரை பொங்கல் சாப்பிடுறியா?", "Sakkarai pongal saapiduriya?", "Will you have some sweet pongal?"],
      ["கொஞ்சம் குடுங்க அத்தை", "Konjam kudunga athai", "Please give me a little, aunt"],
      ["எல்லாரும் ஃபோட்டோ எடுக்கலாமா?", "Ellaarum photo edukkalaama?", "Shall we all take a photo?"],
      ["எடுக்கலாம், வாங்க", "Edukkalaam, vaanga", "Yes, let’s, come"],
    ], [
      ["பொங்கல் வாழ்த்துகள்", "Pongal vaazhthukkal", "Happy Pongal"],
      ["தீபாவளி வாழ்த்துகள்", "Deepaavali vaazhthukkal", "Happy Deepavali"],
      ["பிறந்தநாள் வாழ்த்துகள்", "Pirandhanaal vaazhthukkal", "Happy birthday"],
    ]),
  ] },
];

export const TALKS = TALK_GROUPS.flatMap((g) => g.talks);
export const talkNode = (id: string) => `talk:${id}`;
/** What learners say in the conversations, for spaced review. */
export const TALK_PHRASES: Phrase[] = TALKS.flatMap((t) => t.turns.map((turn) => turn.me)).filter((l) => !l.ta.endsWith("…"));

/** The right reply with two others from the same scene, in a steady but unpredictable order. */
export function replyChoices(t: Talk, turn: number): Line[] {
  const n = t.turns.length;
  const picks = [t.turns[turn].me, t.turns[(turn + 1) % n].me, t.turns[(turn + 2) % n].me];
  const shift = (t.id.length + turn * 2) % 3;
  return [...picks.slice(shift), ...picks.slice(0, shift)];
}

/** One useful word from each conversation to write by hand. */
export const TALK_WORDS: Record<string, Line> = Object.fromEntries(([
  ["visit", "தண்ணி", "thanni", "water"], ["hello", "பேர்", "per", "name"], ["dinner", "அம்மா", "Amma", "Mom"],
  ["neighbour", "ஆமா", "aama", "yes"], ["clothes", "நீல", "neela", "blue"], ["festival", "பொங்கல்", "Pongal", "the harvest festival"],
  ["delivery", "பேனா", "pena", "pen"], ["phone", "பாட்டி", "Paatti", "Grandma"], ["myday", "அப்பா", "Appa", "Dad"],
  ["grocery", "பால்", "paal", "milk"], ["tiffin", "காரம்", "kaaram", "spicy"], ["tea", "சக்கரை", "sakkarai", "sugar"],
  ["plan", "எங்க", "enga", "where"], ["market", "தக்காளி", "thakkaali", "tomato"], ["train", "காலைல", "kaalaila", "in the morning"],
  ["lost", "உதவி", "udhavi", "help"], ["doctor", "தலை", "thalai", "head"], ["pharmacy", "மருந்து", "marundhu", "medicine"],
  ["bus", "மதுரை", "Madurai", "the city of Madurai"], ["directions", "நன்றி", "nandri", "thank you"], ["auto", "இங்க", "inga", "here"],
] as const).map(([id, ta, roman, en]) => [id, { ta, roman: guide(ta, roman), en }]));

/** Every sentence of a conversation, for the guidebook. */
export const talkLines = (t: Talk): Line[] => {
  const all = [...t.turns.flatMap((x) => [x.them, x.me]), ...t.swap];
  return all.filter((l, i) => all.findIndex((x) => x.ta === l.ta) === i);
};

/** The first unfinished conversation, to suggest what to do next. */
export const nextTalk = (done: string[], after?: string): Talk | null => {
  const from = after ? TALKS.findIndex((t) => t.id === after) + 1 : 0;
  return [...TALKS.slice(from), ...TALKS.slice(0, from)].find((t) => !done.includes(t.id)) ?? null;
};
