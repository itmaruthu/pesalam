import { UNITS, type Unit } from "./lessons.ts";

/**
 * "The Leaf the Sea Forgot": one story from the first letter to the last lesson.
 * The journey, Kili and the traveller are made up. Each reading scroll retells a real
 * Tamil tradition and says where it comes from, so learners can tell the two apart.
 */
export type Line = { ta: string; en: string };
export type Question = Line & { options: Line[]; answer: number };
export type Scroll = { title: string; kind: "History" | "Literature" | "Tradition"; source: string; lines: Line[]; questions: Question[] };
export type Chapter = {
  id: string;
  tinai: string;
  name: string;
  ta: string;
  icon: string;
  land: string;
  units: string[];
  arrival: string;
  found: { ta: string; roman: string; en: string };
  scroll: Scroll;
  ending: string; // What pulls the learner into the next chapter.
};

export const PROLOGUE = [
  "Legend says the sea once swallowed the first great academies of Tamil poets, and every poem inside them.",
  "One palm leaf floated free. Tonight Kili found it in Paatti’s old trunk. It is wet. It has been dry for fifty years.",
  "The words on it are washing away. Each of the five thinai, the lands of the old poems, still remembers one of them.",
  "And beside the trunk: small, wet footprints, leading out of the door…",
];

export const CHAPTERS: Chapter[] = [
  {
    id: "keezhadi", tinai: "Keezhadi", name: "Keezhadi", ta: "கீழடி", icon: "🏺",
    land: "An ancient town beside the Vaigai",
    units: ["uyir-letters", "word-builder-letters", "first-combos"],
    arrival: "The footprints stop at a dig beside the river Vaigai. Under the soil lies a town more than two thousand years old. To follow the leaf, you must first read its letters.",
    found: { ta: "ஓலை", roman: "olai", en: "the palm leaf" },
    scroll: {
      title: "The pots that could talk", kind: "History", source: "Excavations at Keezhadi, near Madurai",
      lines: [
        { ta: "கீழடி ஒரு பழைய ஊர்.", en: "Keezhadi is an old town." },
        { ta: "அது வைகை ஆற்றின் பக்கம் இருக்கிறது.", en: "It is beside the river Vaigai." },
        { ta: "அங்கே பழைய பானைகள் கிடைத்தன.", en: "Old pots were found there." },
        { ta: "சில பானைகளில் தமிழ் எழுத்துகள் இருக்கின்றன.", en: "Some pots have Tamil letters on them." },
      ],
      questions: [
        { ta: "கீழடி எங்கே இருக்கிறது?", en: "Where is Keezhadi?", answer: 1, options: [
          { ta: "கடல் பக்கம்", en: "Beside the sea" }, { ta: "வைகை ஆற்றின் பக்கம்", en: "Beside the river Vaigai" }, { ta: "மலை மேல்", en: "On a mountain" }] },
        { ta: "அங்கே என்ன கிடைத்தது?", en: "What was found there?", answer: 0, options: [
          { ta: "பழைய பானைகள்", en: "Old pots" }, { ta: "ஒரு கப்பல்", en: "A ship" }, { ta: "ஒரு மயில்", en: "A peacock" }] },
        { ta: "பானைகளில் என்ன இருக்கிறது?", en: "What is on the pots?", answer: 2, options: [
          { ta: "தேன்", en: "Honey" }, { ta: "தண்ணீர்", en: "Water" }, { ta: "தமிழ் எழுத்துகள்", en: "Tamil letters" }] },
      ],
    },
    ending: "You press the leaf against the oldest pot. A map glows on it: five lands, five missing words. Far away, on a blue mountain, someone rings an anklet bell.",
  },
  {
    id: "kurinji", tinai: "Kurinji", name: "Kurinji", ta: "குறிஞ்சி", icon: "⛰️",
    land: "The mountains, land of meeting",
    units: ["kurinji-land", "pongal"],
    arrival: "Cold mist and wild honey. In the old poems, Kurinji is where people meet for the first time. Its god is Murugan, who lives on the hilltops.",
    found: { ta: "யாதும்", roman: "yaadhum", en: "every, all" },
    scroll: {
      title: "The peacock and the shawl", kind: "Literature", source: "Pegan, praised in Purananuru 145",
      lines: [
        { ta: "பேகன் ஒரு மலை நாட்டுத் தலைவர்.", en: "Pegan was the chief of a mountain country." },
        { ta: "ஒரு நாள் அவர் ஒரு மயிலைப் பார்த்தார்.", en: "One day he saw a peacock." },
        { ta: "மயிலுக்குக் குளிர்கிறது என்று அவர் நினைத்தார்.", en: "He thought the peacock was cold." },
        { ta: "அவர் தன் போர்வையை மயிலுக்குக் கொடுத்தார்.", en: "He gave his shawl to the peacock." },
      ],
      questions: [
        { ta: "பேகன் யாரைப் பார்த்தார்?", en: "Whom did Pegan see?", answer: 0, options: [
          { ta: "ஒரு மயிலை", en: "A peacock" }, { ta: "ஒரு மீனை", en: "A fish" }, { ta: "ஒரு மாட்டை", en: "A cow" }] },
        { ta: "பேகன் என்ன நினைத்தார்?", en: "What did Pegan think?", answer: 2, options: [
          { ta: "மயிலுக்குப் பசிக்கிறது", en: "The peacock is hungry" }, { ta: "மயில் பேசுகிறது", en: "The peacock is talking" }, { ta: "மயிலுக்குக் குளிர்கிறது", en: "The peacock is cold" }] },
        { ta: "அவர் எதைக் கொடுத்தார்?", en: "What did he give?", answer: 1, options: [
          { ta: "தேன்", en: "Honey" }, { ta: "தன் போர்வையை", en: "His shawl" }, { ta: "ஒரு வீடு", en: "A house" }] },
      ],
    },
    ending: "The peacock lifts Pegan’s shawl. Stitched under it is the first word: யாதும். And one long white hair. It smells of jasmine, which grows only in the forest below…",
  },
  {
    id: "mullai", tinai: "Mullai", name: "Mullai", ta: "முல்லை", icon: "🌿",
    land: "The forest, land of patient waiting",
    units: ["mullai-land", "call-paatti"],
    arrival: "Rain on leaves, cowbells at dusk. In Mullai, people wait at home for someone they love. Its god is Mayon, the dark one, who watches over the herds.",
    found: { ta: "ஊரே", roman: "oore", en: "is our town" },
    scroll: {
      title: "The chariot in the forest", kind: "Literature", source: "Paari, praised in Purananuru 200",
      lines: [
        { ta: "பாரி ஒரு வள்ளல். அவர் பறம்பு மலையின் தலைவர்.", en: "Paari was a generous giver. He was the chief of Parambu hill." },
        { ta: "ஒரு நாள் அவர் தேரில் காட்டுக்குப் போனார்.", en: "One day he went to the forest in a chariot." },
        { ta: "அங்கே ஒரு முல்லைக் கொடி இருந்தது. அது ஏற இடம் இல்லை.", en: "There was a jasmine vine. It had nothing to climb." },
        { ta: "பாரி தன் தேரை முல்லைக்குக் கொடுத்தார்.", en: "Paari gave his chariot to the jasmine." },
      ],
      questions: [
        { ta: "பாரி எங்கே போனார்?", en: "Where did Paari go?", answer: 1, options: [
          { ta: "கடலுக்கு", en: "To the sea" }, { ta: "காட்டுக்கு", en: "To the forest" }, { ta: "சந்தைக்கு", en: "To the market" }] },
        { ta: "முல்லைக் கொடிக்கு என்ன இல்லை?", en: "What did the vine not have?", answer: 2, options: [
          { ta: "தண்ணீர்", en: "Water" }, { ta: "பூ", en: "Flowers" }, { ta: "ஏற இடம்", en: "Something to climb" }] },
        { ta: "பாரி எதைக் கொடுத்தார்?", en: "What did Paari give?", answer: 0, options: [
          { ta: "தன் தேரை", en: "His chariot" }, { ta: "தன் மாட்டை", en: "His cow" }, { ta: "பால்", en: "Milk" }] },
      ],
    },
    ending: "Under the jasmine, the second word: ஊரே. But the vine has been watered this very morning. Someone was here before you. A flooded river blocks the way they went.",
  },
  {
    id: "marutham", tinai: "Marutham", name: "Marutham", ta: "மருதம்", icon: "🌾",
    land: "The river fields, land of plenty",
    units: ["marutham-land", "dining-table"],
    arrival: "Green rice to the horizon and buffaloes in the water. Marutham feeds everyone. Its god is Vendhan, lord of rain. Tonight the river is rising.",
    found: { ta: "யாவரும்", roman: "yaavarum", en: "everyone" },
    scroll: {
      title: "The king and the wild river", kind: "Tradition", source: "Kallanai, by tradition built by King Karikalan",
      lines: [
        { ta: "காவிரி ஒரு பெரிய ஆறு.", en: "The Kaveri is a big river." },
        { ta: "நிறைய மழை வந்தால், தண்ணீர் வயலுக்குள் வரும்.", en: "If a lot of rain comes, water enters the fields." },
        { ta: "கரிகாலன் ஒரு சோழ மன்னர். அவர் கல்லால் ஒரு அணை கட்டினார்.", en: "Karikalan was a Chola king. He built a dam with stone." },
        { ta: "அதன் பெயர் கல்லணை. அது இன்றும் இருக்கிறது.", en: "Its name is Kallanai. It is there even today." },
      ],
      questions: [
        { ta: "காவிரி என்ன?", en: "What is the Kaveri?", answer: 2, options: [
          { ta: "ஒரு மலை", en: "A mountain" }, { ta: "ஒரு ஊர்", en: "A town" }, { ta: "ஒரு ஆறு", en: "A river" }] },
        { ta: "கரிகாலன் என்ன கட்டினார்?", en: "What did Karikalan build?", answer: 0, options: [
          { ta: "ஒரு அணை", en: "A dam" }, { ta: "ஒரு கப்பல்", en: "A ship" }, { ta: "ஒரு தேர்", en: "A chariot" }] },
        { ta: "அணை இன்றும் இருக்கிறதா?", en: "Is the dam still there today?", answer: 1, options: [
          { ta: "இல்லை", en: "No" }, { ta: "ஆம், இருக்கிறது", en: "Yes, it is" }, { ta: "தெரியாது", en: "Not known" }] },
      ],
    },
    ending: "Cut into the dam, the third word: யாவரும். Below it, a small wet handprint, still dripping. The river carries you both to where all rivers go: the sea that took the poems.",
  },
  {
    id: "neythal", tinai: "Neythal", name: "Neythal", ta: "நெய்தல்", icon: "🌊",
    land: "The seashore, land of longing",
    units: ["neythal-land", "market-numbers", "neythal-journey"],
    arrival: "Salt wind and a hundred sails at Poompuhar, the old Chola harbour. On this shore people look out to sea and miss someone. Its god is Varunan, and he does not give things back easily.",
    found: { ta: "கேளிர்", roman: "kelir", en: "our kin, our family" },
    scroll: {
      title: "The bowl that never emptied", kind: "Literature", source: "The epic Manimekalai",
      lines: [
        { ta: "மணிமேகலை புகார் நகரத்துப் பெண்.", en: "Manimekalai was a young woman from the city of Puhar." },
        { ta: "அவளிடம் ஒரு அதிசயப் பாத்திரம் இருந்தது. அதன் பெயர் அமுதசுரபி.", en: "She had a magic bowl. Its name was Amudhasurabhi." },
        { ta: "பாத்திரத்தில் சோறு குறையவே இல்லை.", en: "The rice in the bowl never became less." },
        { ta: "பசித்த எல்லாருக்கும் அவள் சோறு கொடுத்தாள்.", en: "She gave rice to everyone who was hungry." },
      ],
      questions: [
        { ta: "மணிமேகலையிடம் என்ன இருந்தது?", en: "What did Manimekalai have?", answer: 1, options: [
          { ta: "ஒரு தேர்", en: "A chariot" }, { ta: "ஒரு அதிசயப் பாத்திரம்", en: "A magic bowl" }, { ta: "ஒரு மயில்", en: "A peacock" }] },
        { ta: "பாத்திரத்தில் எது குறையவில்லை?", en: "What never became less?", answer: 0, options: [
          { ta: "சோறு", en: "Rice" }, { ta: "மீன்", en: "Fish" }, { ta: "உப்பு", en: "Salt" }] },
        { ta: "அவள் யாருக்குச் சோறு கொடுத்தாள்?", en: "Whom did she feed?", answer: 2, options: [
          { ta: "மன்னருக்கு மட்டும்", en: "Only the king" }, { ta: "யாருக்கும் இல்லை", en: "Nobody" }, { ta: "பசித்த எல்லாருக்கும்", en: "Everyone who was hungry" }] },
      ],
    },
    ending: "At the bottom of the bowl, the fourth word: கேளிர். The verse is almost whole. Then the wind turns hot, the leaf cracks, and the footprints lead away from the water, into the desert.",
  },
  {
    id: "paalai", tinai: "Paalai", name: "Paalai", ta: "பாலை", icon: "🏜️",
    land: "The dry land, where courage is tested",
    units: ["paalai-land", "palai-confidence"],
    arrival: "Cracked earth, white sky. Hills and forests turn into Paalai when the rain fails. Its goddess is Kotravai, who gives courage. No one crosses it without finding their voice.",
    found: { ta: "கணியன்", roman: "Kaniyan", en: "the poet’s name" },
    scroll: {
      title: "The road to Madurai", kind: "Literature", source: "The epic Silappathikaram",
      lines: [
        { ta: "கண்ணகியும் கோவலனும் மதுரைக்கு நடந்தார்கள்.", en: "Kannagi and Kovalan walked to Madurai." },
        { ta: "வழி மிகவும் தூரம். வெயில் அதிகம்.", en: "The way was very long. The sun was fierce." },
        { ta: "கண்ணகியிடம் ஒரு சிலம்பு இருந்தது.", en: "Kannagi had an anklet." },
        { ta: "சிலம்புக்குள் மாணிக்கக் கற்கள் இருந்தன.", en: "Inside the anklet there were rubies." },
      ],
      questions: [
        { ta: "அவர்கள் எங்கே நடந்தார்கள்?", en: "Where were they walking to?", answer: 0, options: [
          { ta: "மதுரைக்கு", en: "To Madurai" }, { ta: "கீழடிக்கு", en: "To Keezhadi" }, { ta: "புகாருக்கு", en: "To Puhar" }] },
        { ta: "வழி எப்படி இருந்தது?", en: "What was the way like?", answer: 1, options: [
          { ta: "மிகவும் குளிர்", en: "Very cold" }, { ta: "மிகவும் தூரம்", en: "Very long" }, { ta: "மிகவும் அருகில்", en: "Very near" }] },
        { ta: "சிலம்புக்குள் என்ன இருந்தது?", en: "What was inside the anklet?", answer: 2, options: [
          { ta: "மணல்", en: "Sand" }, { ta: "முத்து", en: "Pearls" }, { ta: "மாணிக்கக் கற்கள்", en: "Rubies" }] },
      ],
    },
    ending: "Scratched on a milestone is the poet’s name: கணியன். A small traveller stands beside it and turns round at last. You know that smile. You have seen it in a photograph at home…",
  },
  {
    id: "sangam", tinai: "Sangam", name: "Sangam Madurai", ta: "சங்கம்", icon: "📜",
    land: "The hall of poets",
    units: ["thirukkural-wisdom"],
    arrival: "A thousand lamps on the water. In the hall of the Sangam every poet has fallen silent. One seat is empty, and your name is on it.",
    found: { ta: "யாதும் ஊரே யாவரும் கேளிர்", roman: "Yaadhum oore, yaavarum kelir", en: "Every town is ours, everyone is our kin" },
    scroll: {
      title: "The fruit of long life", kind: "Literature", source: "Adhiyaman and Avvaiyar, Purananuru 91",
      lines: [
        { ta: "அதியமானுக்கு ஒரு அரிய நெல்லிக்கனி கிடைத்தது.", en: "Adhiyaman got a rare gooseberry." },
        { ta: "அதைச் சாப்பிட்டால் நீண்ட காலம் வாழலாம்.", en: "Whoever eats it can live for a long time." },
        { ta: "ஆனால் அவர் அதைச் சாப்பிடவில்லை.", en: "But he did not eat it." },
        { ta: "அவர் அதைப் புலவர் ஔவையாருக்குக் கொடுத்தார்.", en: "He gave it to the poet Avvaiyar." },
      ],
      questions: [
        { ta: "அதியமானுக்கு என்ன கிடைத்தது?", en: "What did Adhiyaman get?", answer: 1, options: [
          { ta: "ஒரு சிலம்பு", en: "An anklet" }, { ta: "ஒரு நெல்லிக்கனி", en: "A gooseberry" }, { ta: "ஒரு போர்வை", en: "A shawl" }] },
        { ta: "கனியைச் சாப்பிட்டால் என்ன ஆகும்?", en: "What happens if you eat the fruit?", answer: 0, options: [
          { ta: "நீண்ட காலம் வாழலாம்", en: "You can live long" }, { ta: "பசிக்கும்", en: "You get hungry" }, { ta: "குளிரும்", en: "You feel cold" }] },
        { ta: "அவர் கனியை யாருக்குக் கொடுத்தார்?", en: "To whom did he give the fruit?", answer: 2, options: [
          { ta: "மயிலுக்கு", en: "To a peacock" }, { ta: "மன்னருக்கு", en: "To a king" }, { ta: "ஔவையாருக்கு", en: "To Avvaiyar" }] },
      ],
    },
    ending: "You read the whole leaf aloud: யாதும் ஊரே யாவரும் கேளிர். Kaniyan Poongundranar wrote it about two thousand years ago (Purananuru 192). The sea grows still. Paatti closes your fingers around the leaf. “Now it is yours. Call me, and tell me everything. In Tamil.”",
  },
];

/** One moment of the story for every lesson, revealed when the lesson is finished. */
export const BEATS: Record<string, string[]> = {
  "uyir-letters": [
    "The leaf shivers. A single அ glows at its edge, like an eye opening. Kili whispers, “It heard you.”",
    "ஆ appears beside it. The ink is fresh. But nobody has written on palm leaf for a hundred years.",
    "You ask, “Is anyone there?” A voice under the soil answers in one word: இல்ல. Then it giggles.",
    "Kili digs with her beak and finds half a clay pot. Something inside is knocking to be let out: உதவி!",
    "The pot cracks. Out rolls a glass bead, blue as the sea, and in it you see a tiny moving light. என்ன?",
  ],
  "word-builder-letters": [
    "You greet the bead: வணக்கம். The light bows back. It is a lamp, carried by someone very small.",
    "“நன்றி,” says the light, and draws a line in the sand. It points down, to a brick well.",
    "The well should be dry. Lower the bucket and it comes up full: தண்ணி. It tastes of salt. The sea is a day’s walk away.",
    "Scratched on the well is a name you did not expect in an ancient town: பாட்டி.",
    "Beside it, the word தமிழ். When you say the ழ just right, the bricks slide open.",
  ],
  "first-combos": [
    "Steps lead down. At the bottom, a kitchen, still warm. Two cups are set out. Someone was expecting you.",
    "You thank the empty room. A shutter opens by itself, and wet footprints cross the floor.",
    "You offer the leaf some water. Foolish? The letters drink it, and three more appear.",
    "From far off, a girl’s voice sings the tune Paatti hums when she cooks. How can that be?",
    "“தமிழ் தெரியும்,” you tell the dark. The last wall turns. Behind it stands the oldest pot of all, covered in writing.",
  ],
  "kurinji-land": [
    "The path climbs into cloud. Halfway up the மலை, Kili stops: “Somebody has left us breakfast.”",
    "A comb of தேன் on a leaf plate. Pressed into the wax is a child’s thumbprint.",
    "A மயில் steps out of the mist. Round its neck, on a red thread, hangs a brass bell. It will not come closer.",
    "It dances on the highest rock, calling rain. Drops fall upward. This hill does not follow ordinary rules.",
    "Night falls and the peacock shivers. You have one warm shawl. So did a chief who stood here long ago…",
  ],
  pongal: [
    "Drums! The hill people are boiling the first rice of the year. They have kept an empty place in the circle for you.",
    "The pot boils over and everyone shouts. In the steam, for a second, you read half a word.",
    "“பாட்டி வீட்டுக்கு வரேன்,” sings a girl beyond the fire. You run round it. Only the song is there.",
    "The elders count the guests and frown. “One more than yesterday. One less than tomorrow.”",
    "They hand you a folded shawl to return. “Its owner,” they say, “was in a hurry to be kind.”",
  ],
  "mullai-land": [
    "The காடு closes behind you. Every tree has a mark cut at the height of a child.",
    "A lost மாடு with one white ear follows you. It seems to know the way much better than Kili does.",
    "It leads you to a hut and a pail of warm பால். On the wall hangs a calendar with no years.",
    "Rain drums on the leaves. In one flash of lightning you see a chariot with no horse and no driver.",
    "A jasmine vine has climbed right over it, the way it did two thousand years ago. Its buds are about to open.",
  ],
  "call-paatti": [
    "Among the flowers hangs a brass bell on a long string. You pull it. Far away, a telephone rings.",
    "“சாப்பிட்டீங்களா?” you ask. A long silence. Then the voice says, “That is what I always asked her.”",
    "“Asked whom?” The line crackles. “You are doing well,” it says. “Better than I did.”",
    "You ask how she is. “Older than this morning,” she laughs, “and younger than this evening.”",
    "“சீக்கிரம் பேசலாம்,” she says, and the bell goes quiet. All the jasmine opens at once.",
  ],
  "marutham-land": [
    "You step out into a sea of green வயல். A scarecrow wears Paatti’s old blue shawl.",
    "The ஆறு is brown and loud, and climbing its banks. Farmers point at your leaf, then at the water.",
    "They give you a handful of நெல். “Plant one grain for each word you have found,” says the oldest.",
    "The bank breaks. ஆத்துல தண்ணி ஓடுது, straight towards the village and its lamps!",
    "“அணை கட்டலாம்!” you shout. Hundreds of hands start passing stones. A man with a burnt foot takes the heaviest.",
  ],
  "dining-table": [
    "The water holds. Everyone eats together on banana leaves. The man with the burnt foot sits on the floor, like all the rest.",
    "“இன்னும் கொஞ்சம்?” The girl serving you never lifts her head. She has a blue bead at her neck.",
    "Your stomach growls louder than the river. When you look up, she has gone, and your leaf plate is full again.",
    "She has left her water pot. It is empty, yet you can hear waves in it.",
    "An old cook winks. “She said to tell you the food is from a recipe you already know.”",
  ],
  "neythal-land": [
    "The கடல். So this is what swallowed the poems. It is quiet today, as if it were listening.",
    "A fisherman pulls in a net of silver மீன். Caught among them is a wooden writing pen.",
    "He rubs உப்பு on its tip and it begins to write by itself: “Do not be late.”",
    "A கப்பல் turns towards the shore. It has no flag, and only one passenger.",
    "She holds a bowl that never empties, and feeds the whole beach. When you reach her, she says your name.",
  ],
  "market-numbers": [
    "In Poompuhar’s night market, a trader is selling a word in a glass jar. இது எவ்வளவு?",
    "“For you? One secret.” You bargain him down to half a secret. You tell him about Paatti’s trunk.",
    "He turns pale. “Two people have come looking for that trunk,” he says. “You are the second.”",
    "“Who was the first?” He puts one more jar on the counter. In it is a photograph, face down.",
    "You turn it over. A girl on this very shore, with a blue bead at her neck, and Kili on her shoulder!",
  ],
  "neythal-journey": [
    "“Kili,” you ask, “how old are you?” Kili suddenly becomes very interested in a coconut.",
    "Everything is late today: the ship, the tide, the moon. As if time itself were waiting for someone.",
    "“I made a promise,” Kili says at last. “I was asked to come and fetch you, when you were ready.”",
    "“She missed you a lot,” Kili adds. “She missed you before you were born.”",
    "A small house stands on the sand. It is your grandmother’s house, as it looked when it was new.",
  ],
  "paalai-land": [
    "The வெயில் presses down like a hand. Your shadow walks ahead of you, and it is shorter than you are.",
    "The மணல் has swallowed the road. But here and there lies a jasmine flower, still fresh.",
    "Two roads. One is easy and has no name. The other is marked with one word: வழி.",
    "The leaf is brittle now. If it breaks, the verse is lost for good. And it is still a long way.",
    "A dust storm. Somebody small takes your hand: “பயப்படாதீங்க, நான் கூட வரேன்.”",
  ],
  "palai-confidence": [
    "“You speak Tamil!” says the voice in the dust. “A little,” you answer. “A little is how I began too.”",
    "She talks fast when she is excited. You ask her to slow down. She laughs exactly like Paatti.",
    "“Say it again,” you ask. She does. It is the lullaby your family has always sung.",
    "“I crossed this desert once,” she says, “learning one word a day. I could not read the last line.”",
    "“I was afraid of making mistakes. You are not.” She puts the blue bead in your palm. The storm drops.",
  ],
  "thirukkural-wisdom": [
    "The girl walks beside you into the hall, older with each lamp you pass. By the tenth, her hair is silver.",
    "It is Paatti. “I followed this leaf when I was your age,” she says. “The sea got here before me.”",
    "“So I kept it in a trunk, and I waited. Not for a scholar. For someone who would call me on Sundays.”",
    "The poets rise. One by one they lay down their pens and look at you.",
    "Paatti nods at the empty seat. “Go on, கண்ணு. Read it to them.” The leaf is warm in your hand.",
  ],
};

export type StoryState = { doneNodes: string[]; doneUnits: string[]; scrolls: string[] };
export type NextStep =
  | { kind: "lesson"; chapter: Chapter; unit: Unit; index: number }
  | { kind: "scroll"; chapter: Chapter }
  | null;

export const chapterUnits = (c: Chapter) => c.units.map((id) => UNITS.find((u) => u.id === id)!);
export const chapterOf = (unitId: string) => CHAPTERS.find((c) => c.units.includes(unitId))!;
export const nodeDone = (p: StoryState, unitId: string, i: number) =>
  p.doneUnits.includes(unitId) || p.doneNodes.includes(`${unitId}:${i}`);
/** Lessons of a land: how many there are, and how many are done. */
export function landCount(p: StoryState, c: Chapter) {
  const stops = chapterUnits(c).flatMap((u) => u.phrases.map((_, i) => nodeDone(p, u.id, i)));
  return { total: stops.length, done: stops.filter(Boolean).length };
}

/** A land opens when the one before it is complete. Lands visited before the story existed stay open. */
export function chapterOpen(p: StoryState, c: Chapter): boolean {
  const i = CHAPTERS.indexOf(c);
  return i === 0 || p.scrolls.includes(CHAPTERS[i - 1].id) || p.scrolls.includes(c.id) ||
    chapterUnits(c).some((u) => u.phrases.some((_, n) => nodeDone(p, u.id, n)));
}

export function nextStep(p: StoryState): NextStep {
  for (const chapter of CHAPTERS) {
    if (p.scrolls.includes(chapter.id)) continue;
    for (const unit of chapterUnits(chapter)) {
      const index = unit.phrases.findIndex((_, i) => !nodeDone(p, unit.id, i));
      if (index >= 0) return { kind: "lesson", chapter, unit, index };
    }
    return { kind: "scroll", chapter };
  }
  return null;
}

/** Lessons open one at a time, so the story is heard in order. Finished ones can be repeated. */
export function lessonOpen(p: StoryState, unitId: string, i: number): boolean {
  const step = nextStep(p);
  return nodeDone(p, unitId, i) || (step?.kind === "lesson" && step.unit.id === unitId && step.index === i);
}

/** Story moments already revealed in a chapter, in order. */
export const beatsSeen = (p: StoryState, c: Chapter) =>
  c.units.flatMap((id) => BEATS[id].filter((_, i) => nodeDone(p, id, i)));
