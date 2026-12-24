export type Phrase = { ta: string; roman: string; en: string };
export type Unit = { id: string; title: string; sub: string; icon: string; phrases: Phrase[] };

export const UNITS: Unit[] = [
  { id: "call-paatti", title: "Mullai · Call Paatti", sub: "Forest of waiting — greet, ask, keep the call going", icon: "📞", phrases: [
    { ta: "வணக்கம் பாட்டி", roman: "Vanakkam Paatti", en: "Hello, Grandma" },
    { ta: "சாப்பிட்டீங்களா?", roman: "Saaptingala?", en: "Have you eaten?" },
    { ta: "நான் நல்லா இருக்கேன்", roman: "Naan nalla irukken", en: "I am doing well" },
    { ta: "நீங்க எப்படி இருக்கீங்க?", roman: "Neenga eppadi irukkeenga?", en: "How are you?" },
    { ta: "சீக்கிரம் பேசலாம்", roman: "Seekiram pesalam", en: "Let’s talk soon" } ] },
  { id: "dining-table", title: "Marutham · At the dining table", sub: "Farmland of home — food words you hear every day", icon: "🍛", phrases: [
    { ta: "சாப்பாடு ரொம்ப நல்லா இருக்கு", roman: "Saapadu romba nalla irukku", en: "The food is really good" },
    { ta: "இன்னும் கொஞ்சம் வேணும்", roman: "Innum konjam venum", en: "I want a little more" },
    { ta: "எனக்கு பசிக்குது", roman: "Enakku pasikkudhu", en: "I am hungry" },
    { ta: "தண்ணி குடுங்க", roman: "Thanni kudunga", en: "Please give me water" },
    { ta: "நன்றி அம்மா", roman: "Nandri Amma", en: "Thank you, Mom" } ] },
  { id: "pongal", title: "Kurinji · Pongal & festivals", sub: "Mountain of celebration — wish family well, in Tamil", icon: "🌾", phrases: [
    { ta: "பொங்கல் வாழ்த்துகள்", roman: "Pongal vaazhthukkal", en: "Pongal greetings" },
    { ta: "இனிய பொங்கல்", roman: "Iniya Pongal", en: "Happy Pongal" },
    { ta: "பாட்டி வீட்டுக்கு வரேன்", roman: "Paatti veettukku varen", en: "I am coming to Grandma’s house" },
    { ta: "எல்லாரும் நல்லா இருக்காங்களா?", roman: "Ellarum nalla irukkaangala?", en: "Is everyone doing well?" },
    { ta: "மறுபடியும் பேசலாம்", roman: "Marupadiyum pesalam", en: "Let’s talk again" } ] },
  { id: "neythal-journey", title: "Neythal · Coming home", sub: "Coast of journeys — airports, arrivals, diaspora life", icon: "🌊", phrases: [
    { ta: "நான் வீட்டுக்கு வரேன்", roman: "Naan veettukku varen", en: "I am coming home" },
    { ta: "விமானம் தாமதம்", roman: "Vimaanam thaamadham", en: "The flight is delayed" },
    { ta: "என்னை கூப்பிட வாங்க", roman: "Ennai kooppida vaanga", en: "Please come to pick me up" },
    { ta: "உங்களை ரொம்ப மிஸ் பண்ணினேன்", roman: "Ungalai romba miss panninen", en: "I missed you a lot" },
    { ta: "வீடு ரொம்ப அழகா இருக்கு", roman: "Veedu romba azhaga irukku", en: "The house looks beautiful" } ] },
  { id: "palai-confidence", title: "Palai · Speak with confidence", sub: "Dry land, strong voice — say it your way", icon: "🪔", phrases: [
    { ta: "எனக்கு தமிழ் கொஞ்சம் தெரியும்", roman: "Enakku Tamil konjam theriyum", en: "I know a little Tamil" },
    { ta: "மெதுவா பேசுங்க", roman: "Medhuva pesunga", en: "Please speak slowly" },
    { ta: "மறுபடியும் சொல்லுங்க", roman: "Marupadiyum sollunga", en: "Please say it again" },
    { ta: "நான் கத்துக்கிட்டு இருக்கேன்", roman: "Naan kathukkittu irukken", en: "I am learning" },
    { ta: "தப்பா பேசினாலும் பரவாயில்லை", roman: "Thappa pesinaalum paravaayillai", en: "It is okay even if I speak with mistakes" } ] },
];
