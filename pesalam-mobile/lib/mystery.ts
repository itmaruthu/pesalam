export type MysteryStop = {
  id: string;
  place: string;
  era: string;
  icon: string;
  clue: string;
  learn: string;
};

export const MYSTERY: MysteryStop[] = [
  {
    id: "keezhadi",
    place: "Keezhadi",
    era: "Ancient river town (~6th BCE)",
    icon: "🏺",
    clue: "A name is scratched on a broken pot in Tamil-Brahmi. Who wrote it?",
    learn: "Learn your first letters to read the name.",
  },
  {
    id: "madurai",
    place: "Sangam Madurai",
    era: "City of poets",
    icon: "🌙",
    clue: "Poets gathered by the Vaigai under the moon. One line is missing…",
    learn: "Family & dining words unlock the poem line.",
  },
  {
    id: "poompuhar",
    place: "Poompuhar Port",
    era: "Ships & trade",
    icon: "⛵",
    clue: "A Roman coin hides in the pepper sacks at the Chola harbour!",
    learn: "Numbers and market Tamil open the harbour.",
  },
  {
    id: "kural",
    place: "Thirukkural Treasure",
    era: "Wisdom door",
    icon: "📜",
    clue: "Speak one kural idea aloud and the stone door opens.",
    learn: "Say it, write it, remember it.",
  },
  {
    id: "chola",
    place: "Chola Ships",
    era: "Sail far, carry Tamil",
    icon: "🌊",
    clue: "Tamil travelled across the sea — just like your family.",
    learn: "Journey words for coming home.",
  },
  {
    id: "last-olai",
    place: "The Last Olai",
    era: "Your turn",
    icon: "🦜",
    clue: "The final palm leaf is blank…",
    learn: "Speak to Paatti with confidence. Mystery solved by you.",
  },
];

export type EzhuthuQ = {
  id: string;
  kind: string;
  prompt: string;
  tamil?: string;
  options: string[];
  answer: string;
  why: string;
};

export const EZHUTHU: EzhuthuQ[] = [
  {
    id: "uyir-a",
    kind: "Letter hunt 🏺",
    prompt: "Keezhadi clue: which uyir (vowel) says “a” as in Amma?",
    options: ["அ", "க", "ம", "ழ"],
    answer: "அ",
    why: "அ is the first uyir (vowel) — short 'a'.",
  },
  {
    id: "special-zha",
    kind: "Letter hunt 🏺",
    prompt: "Which letter is the special retroflex Tamil “zha”?",
    options: ["ல", "ள", "ழ", "ர"],
    answer: "ழ",
    why: "ழ (zha) lives inside தமிழ் itself!",
  },
  {
    id: "minimal-pair-la",
    kind: "Sound twin 🎧",
    prompt: "“Pazham” (fruit) vs “Palam” (strength): pick the spelling for fruit (பழம்).",
    options: ["பலம்", "பளம்", "பழம்", "பறம்"],
    answer: "பழம்",
    why: "பழம் (fruit) uses ழ; பலம் (strength) uses dental ல.",
  },
  {
    id: "uyirmei-kaa",
    kind: "Letter math 🧩",
    prompt: "Combine consonant க் + long vowel ஆ = ?",
    options: ["க", "கா", "கி", "கு"],
    answer: "கா",
    why: "Adding the துணைக்கால் (ா) stretches the vowel from க (ka) to கா (kaa).",
  },
  {
    id: "uyirmei-mee",
    kind: "Letter math 🧩",
    prompt: "Combine ம் + long vowel ஈ = ?",
    options: ["மி", "மீ", "மு", "மே"],
    answer: "மீ",
    why: "The loop with a curl above (ீ) makes the long 'ee' sound: மீ (as in மீன், fish).",
  },
  {
    id: "build-amma",
    kind: "Build the word ✍️",
    prompt: "Choose the correct spelling for “amma” (mother)",
    options: ["அமா", "அம்மா", "ஆம்மா", "அம்ம"],
    answer: "அம்மா",
    why: "அ + ம் + மா = அம்மா. The pulli (்) over ம் stops the extra vowel!",
  },
  {
    id: "minimal-pair-na",
    kind: "Sound twin 🎧",
    prompt: "Which word means “water” (thanneer) vs “that day”?",
    options: ["தண்ணீர்", "தன்னீர்", "தநநீர்", "தாண்ணீர்"],
    answer: "தண்ணீர்",
    why: "தண்ணீர் (water) uses the retroflex ண (double ண் + ணீ).",
  },
  {
    id: "grammar-respect",
    kind: "Grammar rescue 📚",
    prompt: "Respectful way to ask Paatti “Have you eaten?”",
    tamil: "சாப்பிட்டீங்களா?",
    options: ["சாப்பிட்டியா?", "சாப்பிட்டீங்களா?", "சாப்பிட்டானா?", "சாப்பிட்டாளா?"],
    answer: "சாப்பிட்டீங்களா?",
    why: "-ீங்க is the respectful ending for elders.",
  },
  {
    id: "grammar-first-person",
    kind: "Grammar rescue 📚",
    prompt: "“I am learning” — choose the matching verb ending for நான்",
    options: [
      "நான் கத்துக்கிட்டு இருக்கேன்",
      "நீ கத்துக்கிட்டு இருக்கேன்",
      "நான் கத்துக்கிட்டு இருக்காங்க",
      "அவன் கத்துக்கிட்டு இருக்கேன்",
    ],
    answer: "நான் கத்துக்கிட்டு இருக்கேன்",
    why: "நான் (I) always pairs with the -ேன் ending.",
  },
  {
    id: "register-bridge",
    kind: "Home ↔ Class 🌉",
    prompt: "In class/textbooks, spoken “நல்லா இருக்கு” is written as:",
    options: ["நன்றாக உள்ளது", "நல்லா உள்ளது", "நன்றி இருக்கு", "நலன் இருக்கேன்"],
    answer: "நன்றாக உள்ளது",
    why: "Speak நல்லா at home, write நன்றாக in essays — both are real Tamil!",
  },
  {
    id: "dictation-vanakkam",
    kind: "Dictation 🎧",
    prompt: "Hear in your head: “Vanakkam” — pick the correct script",
    options: ["வணக்கம்", "வனக்கம்", "வணகம்", "வாணக்கம்"],
    answer: "வணக்கம்",
    why: "வ + ண + க் + க + ம் = வணக்கம் (uses three-loop ண and double க்க).",
  },
  {
    id: "dictation-nandri",
    kind: "Dictation 🎧",
    prompt: "Pick the exact spelling for “Nandri” (Thank you)",
    options: ["நன்றி", "நண்றி", "நந்த்ரி", "நன்ரி"],
    answer: "நன்றி",
    why: "நன்றி uses initial ந, medial ன், and hard றி.",
  },
];
