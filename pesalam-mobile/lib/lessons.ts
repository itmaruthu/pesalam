import type { DialectMode } from "./progress";

export type Phrase = {
  ta: string;
  roman: string;
  en: string;
  formalTa?: string;
  formalRoman?: string;
  note?: string;
  variants?: string[];
};

export type Unit = {
  id: string;
  tinai: string;
  title: string;
  sub: string;
  icon: string;
  phrases: Phrase[];
};

/** Returns the display/audio Tamil + Tanglish for the selected register ("spoken" vs "formal"). */
export function resolvePhraseRegister(
  ph: Phrase,
  dialect: DialectMode
): { ta: string; roman: string; altLabel?: string; altTa?: string; altRoman?: string } {
  if (dialect === "formal" && ph.formalTa) {
    return {
      ta: ph.formalTa,
      roman: ph.formalRoman ?? ph.roman,
      altLabel: "At home (spoken)",
      altTa: ph.ta,
      altRoman: ph.roman,
    };
  }
  return {
    ta: ph.ta,
    roman: ph.roman,
    altLabel: ph.formalTa ? "In class / written" : undefined,
    altTa: ph.formalTa,
    altRoman: ph.formalRoman,
  };
}

export const UNITS: Unit[] = [
  {
    id: "call-paatti",
    tinai: "Mullai",
    title: "Mullai · Call Paatti",
    sub: "Forest of waiting — greet, ask, keep the call going",
    icon: "📞",
    phrases: [
      {
        ta: "வணக்கம் பாட்டி",
        roman: "Vanakkam Paatti",
        en: "Hello, Grandma",
        formalTa: "வணக்கம் பாட்டி",
        formalRoman: "Vanakkam Paatti",
        note: "Vanakkam works warmly at any hour with elders.",
      },
      {
        ta: "சாப்பிட்டீங்களா?",
        roman: "Saaptingala?",
        en: "Have you eaten?",
        formalTa: "சாப்பிட்டீர்களா?",
        formalRoman: "Saappitteergalaa?",
        note: "Asking if someone has eaten is the classic Tamil way of saying 'I care about you'.",
        variants: ["சாப்டீங்களா", "saaptingala", "saapittingala"],
      },
      {
        ta: "நான் நல்லா இருக்கேன்",
        roman: "Naan nalla irukken",
        en: "I am doing well",
        formalTa: "நான் நன்றாக இருக்கிறேன்",
        formalRoman: "Naan nandraaga irukkiren",
        note: "நல்லா (spoken) corresponds to நன்றாக (written/formal); -ேன் marks 'I'.",
        variants: ["நல்லாருக்கேன்", "naan nalla iruken"],
      },
      {
        ta: "நீங்க எப்படி இருக்கீங்க?",
        roman: "Neenga eppadi irukkeenga?",
        en: "How are you?",
        formalTa: "நீங்கள் எப்படி இருக்கிறீர்கள்?",
        formalRoman: "Neengal eppadi irukkireergal?",
        note: "நீங்க + -ஈங்க shows polite respect for parents, elders, and teachers.",
        variants: ["neenga eppadi irukinga"],
      },
      {
        ta: "சீக்கிரம் பேசலாம்",
        roman: "Seekiram pesalam",
        en: "Let’s talk soon",
        formalTa: "விரைவில் பேசலாம்",
        formalRoman: "Viraivil pesalaam",
        note: "Adding -லாம் (-laam) to a verb root turns it into 'let's ...'.",
      },
    ],
  },
  {
    id: "dining-table",
    tinai: "Marutham",
    title: "Marutham · At the dining table",
    sub: "Farmland of home — food words you hear every day",
    icon: "🍛",
    phrases: [
      {
        ta: "சாப்பாடு ரொம்ப நல்லா இருக்கு",
        roman: "Saapadu romba nalla irukku",
        en: "The food is really good",
        formalTa: "உணவு மிகவும் நன்றாக உள்ளது",
        formalRoman: "Unavu migavum nandraaga ulladhu",
        note: "ரொம்ப ('very/a lot') is universal in spoken Tamil; மிகவும் is its textbook twin.",
        variants: ["சாப்பாடு நல்லாருக்கு", "saapadu romba nalla iruku"],
      },
      {
        ta: "இன்னும் கொஞ்சம் வேணும்",
        roman: "Innum konjam venum",
        en: "I want a little more",
        formalTa: "இன்னும் சிறிது வேண்டும்",
        formalRoman: "Innum siridhu vendum",
        note: "வேணும் (spoken) softens from written வேண்டும் ('want/need').",
      },
      {
        ta: "எனக்கு பசிக்குது",
        roman: "Enakku pasikkudhu",
        en: "I am hungry",
        formalTa: "எனக்கு பசிக்கிறது",
        formalRoman: "Enakku pasikkiradhu",
        note: "In Tamil, feelings 'happen to me' — எனக்கு ('to me') + பசிக்குது ('it hungers').",
      },
      {
        ta: "தண்ணி குடுங்க",
        roman: "Thanni kudunga",
        en: "Please give me water",
        formalTa: "தண்ணீர் கொடுங்கள்",
        formalRoman: "Thanneer kodungal",
        note: "Adding -ங்க (-nga) turns a request into a polite 'please'.",
        variants: ["தண்ணீர் கொடுங்க", "thanni kodunga"],
      },
      {
        ta: "நன்றி அம்மா",
        roman: "Nandri Amma",
        en: "Thank you, Mom",
        formalTa: "நன்றி அம்மா",
        formalRoman: "Nandri Amma",
        note: "Remember ன் (dental/alveolar n) vs ண் — நன்றி ends with -ri.",
      },
    ],
  },
  {
    id: "market-numbers",
    tinai: "Poompuhar",
    title: "Poompuhar · Market & numbers",
    sub: "Harbour trade — prices, polite requests, everyday errands",
    icon: "⛵",
    phrases: [
      {
        ta: "இது எவ்வளவு?",
        roman: "Idhu evvalavu?",
        en: "How much is this?",
        formalTa: "இதன் விலை என்ன?",
        formalRoman: "Idhan vilai enna?",
        note: "இது ('this') + எவ்வளவு ('how much') works in every shop and market.",
        variants: ["இது எவ்ளோ", "idhu evlo"],
      },
      {
        ta: "கொஞ்சம் கம்மி பண்ணுங்க",
        roman: "Konjam kammi pannunga",
        en: "Please lower it a little",
        formalTa: "சிறிது குறைத்துத் தாருங்கள்",
        formalRoman: "Siridhu kuraithu thaarungal",
        note: "பண்ணுங்க ('please do') pairs with Tamil or English nouns in Tanglish!",
      },
      {
        ta: "ரெண்டு கிலோ போதும்",
        roman: "Rendu kilo podhum",
        en: "Two kilos is enough",
        formalTa: "இரண்டு கிலோ போதும்",
        formalRoman: "Irandu kilo podhum",
        note: "Spoken ரெண்டு ('two') comes from written இரண்டு.",
      },
      {
        ta: "இன்னொண்ணு குடுங்க",
        roman: "Innonnu kudunga",
        en: "Please give one more",
        formalTa: "இன்னொன்று கொடுங்கள்",
        formalRoman: "Innondru kodungal",
        note: "இன்னொன்று ('one more') blends smoothly into இன்னொண்ணு in everyday speech.",
      },
      {
        ta: "ரொம்ப நன்றி அண்ணா",
        roman: "Romba nandri Anna",
        en: "Thank you very much, brother",
        formalTa: "மிக்க நன்றி அண்ணா",
        formalRoman: "Mikka nandri Anna",
        note: "Calling shopkeepers அண்ணா (older brother) or அக்கா (older sister) builds instant warmth.",
      },
    ],
  },
  {
    id: "pongal",
    tinai: "Kurinji",
    title: "Kurinji · Pongal & festivals",
    sub: "Mountain of celebration — wish family well, in Tamil",
    icon: "🌾",
    phrases: [
      {
        ta: "பொங்கல் வாழ்த்துகள்",
        roman: "Pongal vaazhthukkal",
        en: "Pongal greetings",
        formalTa: "இனிய பொங்கல் நல்வாழ்த்துகள்",
        formalRoman: "Iniya Pongal nalvaazhthukkal",
        note: "வாழ்த்துகள் uses the iconic Tamil ழ (zha) sound — curl the tongue back gently.",
      },
      {
        ta: "இனிய பொங்கல்",
        roman: "Iniya Pongal",
        en: "Happy Pongal",
        formalTa: "இனிய பொங்கல் திருநாள்",
        formalRoman: "Iniya Pongal thirunaal",
        note: "இனிய means 'sweet / happy' — useful for any festival or birthday wish.",
      },
      {
        ta: "பாட்டி வீட்டுக்கு வரேன்",
        roman: "Paatti veettukku varen",
        en: "I am coming to Grandma’s house",
        formalTa: "பாட்டி வீட்டிற்கு வருகிறேன்",
        formalRoman: "Paatti veettirku varugiren",
        note: "-க்கு (-kku) means 'to / towards': வீடு -> வீட்டுக்கு ('to the house').",
        variants: ["paatti veetuku varen"],
      },
      {
        ta: "எல்லாரும் நல்லா இருக்காங்களா?",
        roman: "Ellarum nalla irukkaangala?",
        en: "Is everyone doing well?",
        formalTa: "அனைவரும் நலமாக இருக்கிறார்களா?",
        formalRoman: "Anaivarum nalamaaga irukkiraargalaa?",
        note: "Adding -ஆ (-aa) at the end turns a statement into a yes/no question.",
      },
      {
        ta: "மறுபடியும் பேசலாம்",
        roman: "Marupadiyum pesalam",
        en: "Let’s talk again",
        formalTa: "மீண்டும் பேசலாம்",
        formalRoman: "Meendum pesalaam",
        note: "மறுபடியும் is warm and conversational; மீண்டும் is concise and literary.",
      },
    ],
  },
  {
    id: "neythal-journey",
    tinai: "Neythal",
    title: "Neythal · Coming home",
    sub: "Coast of journeys — airports, arrivals, diaspora life",
    icon: "🌊",
    phrases: [
      {
        ta: "நான் வீட்டுக்கு வரேன்",
        roman: "Naan veettukku varen",
        en: "I am coming home",
        formalTa: "நான் வீட்டிற்கு வருகிறேன்",
        formalRoman: "Naan veettirku varugiren",
        note: "Tamil often uses present tense வரேன் ('I come') for immediate arrival.",
      },
      {
        ta: "விமானம் தாமதம்",
        roman: "Vimaanam thaamadham",
        en: "The flight is delayed",
        formalTa: "விமானம் தாமதமாகிறது",
        formalRoman: "Vimaanam thaamadhamaagiradhu",
        note: "Tamil frequently omits 'is/are' between two nouns — clear and direct.",
      },
      {
        ta: "என்னை கூப்பிட வாங்க",
        roman: "Ennai kooppida vaanga",
        en: "Please come to pick me up",
        formalTa: "என்னை அழைக்க வாருங்கள்",
        formalRoman: "Ennai azhaikka vaarungal",
        note: "வாங்க is the polite spoken 'please come' from வாருங்கள்.",
      },
      {
        ta: "உங்களை ரொம்ப மிஸ் பண்ணினேன்",
        roman: "Ungalai romba miss panninen",
        en: "I missed you a lot",
        formalTa: "உங்களை மிகவும் நினைத்தேன்",
        formalRoman: "Ungalai migavum ninaithen",
        note: "Tanglish 'miss panninen' is completely natural at home — no shame!",
        variants: ["ungala romba miss panninen"],
      },
      {
        ta: "வீடு ரொம்ப அழகா இருக்கு",
        roman: "Veedu romba azhaga irukku",
        en: "The house looks beautiful",
        formalTa: "வீடு மிகவும் அழகாக உள்ளது",
        formalRoman: "Veedu migavum azhagaaga ulladhu",
        note: "அழகு ('beauty') + -ஆ ('-ly / looking') = அழகா ('beautiful').",
      },
    ],
  },
  {
    id: "palai-confidence",
    tinai: "Palai",
    title: "Palai · Speak with confidence",
    sub: "Dry land, strong voice — say it your way",
    icon: "🪔",
    phrases: [
      {
        ta: "எனக்கு தமிழ் கொஞ்சம் தெரியும்",
        roman: "Enakku Tamil konjam theriyum",
        en: "I know a little Tamil",
        formalTa: "எனக்கு தமிழ் சிறிது தெரியும்",
        formalRoman: "Enakku Tamil siridhu theriyum",
        note: "தெரியும் means 'is known' — literally 'To me, Tamil is known a little'.",
      },
      {
        ta: "மெதுவா பேசுங்க",
        roman: "Medhuva pesunga",
        en: "Please speak slowly",
        formalTa: "மெதுவாகப் பேசுங்கள்",
        formalRoman: "Medhuvaaga pesungal",
        note: "Your #1 superpower phrase on family calls when relatives speak fast!",
      },
      {
        ta: "மறுபடியும் சொல்லுங்க",
        roman: "Marupadiyum sollunga",
        en: "Please say it again",
        formalTa: "மீண்டும் சொல்லுங்கள்",
        formalRoman: "Meendum sollungal",
        note: "சொல்லு ('say') + -ங்க ('please') = சொல்லுங்க.",
      },
      {
        ta: "நான் கத்துக்கிட்டு இருக்கேன்",
        roman: "Naan kathukkittu irukken",
        en: "I am learning",
        formalTa: "நான் கற்றுக்கொண்டு இருக்கிறேன்",
        formalRoman: "Naan katrukkondu irukkiren",
        note: "-க்கிட்டு இருக்கேன் marks ongoing action ('am ...-ing') in spoken Tamil.",
      },
      {
        ta: "தப்பா பேசினாலும் பரவாயில்லை",
        roman: "Thappa pesinaalum paravaayillai",
        en: "It is okay even if I speak with mistakes",
        formalTa: "தவறாகப் பேசினாலும் பரவாயில்லை",
        formalRoman: "Thavaraaga pesinaalum paravaayillai",
        note: "-ஆலும் ('even if') + பரவாயில்லை ('it is okay') — Kili's golden rule!",
      },
    ],
  },
  {
    id: "thirukkural-wisdom",
    tinai: "Sangam",
    title: "Sangam · Living Thirukkural",
    sub: "Timeless two-line wisdom you can actually speak",
    icon: "📜",
    phrases: [
      {
        ta: "இனிய சொல் பேசுங்க",
        roman: "Iniya sol pesunga",
        en: "Speak kind, gentle words",
        formalTa: "இனிய உளவாக இன்னாத கூறல் (குறள் 100)",
        formalRoman: "Iniya ulavaaga innaadha kooral (Kural 100)",
        note: "Thiruvalluvar compares harsh speech when kind words exist to choosing unripe fruit over ripe.",
      },
      {
        ta: "நல்லா படிச்சு, அதன்படி நடங்க",
        roman: "Nalla padichu, adhanpadi nadanga",
        en: "Learn well, and live by what you learn",
        formalTa: "கற்க கசடறக் கற்பவை கற்றபின் நிற்க அதற்குத் தக (குறள் 391)",
        formalRoman: "Karka kasadara karpavai katrapin nirka adharku thaga (Kural 391)",
        note: "Kural 391 reminds us that learning without putting it into daily life is unfinished.",
      },
      {
        ta: "அன்போட பழகுங்க",
        roman: "Anboda pazhagunga",
        en: "Treat everyone with affection",
        formalTa: "அன்பின் வழியது உயிர்நிலை (குறள் 80)",
        formalRoman: "Anbin vazhiyadhu uyirnilai (Kural 80)",
        note: "அன்பு ('love/care') + -ஓட ('with') = அன்போட.",
      },
      {
        ta: "உழைச்சா உயரலாம்",
        roman: "Uzhaichaa uyaralaam",
        en: "With steady effort, we rise",
        formalTa: "முயற்சி திருவினை ஆக்கும் (குறள் 616)",
        formalRoman: "Muyarchi thiruvinai aakkum (Kural 616)",
        note: "Short -ஆ (-aa) at the end of a verb means 'if you ...' (conditional!).",
      },
      {
        ta: "தமிழ் என் அடையாளம்",
        roman: "Tamil en adaiyaalam",
        en: "Tamil is my identity",
        formalTa: "தமிழ் என் அடையாளம்",
        formalRoman: "Tamil en adaiyaalam",
        note: "Last Olai unlocked — speak your name and own your voice!",
      },
    ],
  },
];
