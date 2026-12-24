export type MysteryStop = { id: string; place: string; era: string; icon: string; clue: string; learn: string };
export const MYSTERY: MysteryStop[] = [
  { id: "keezhadi", place: "Keezhadi", era: "Ancient river town", icon: "🏺", clue: "A name is scratched on a broken pot. Who wrote it?", learn: "Learn your first letters to read the name." },
  { id: "madurai", place: "Sangam Madurai", era: "City of poets", icon: "🌙", clue: "Poets gathered under the moon. One line is missing…", learn: "Family words unlock the poem line." },
  { id: "poompuhar", place: "Poompuhar Port", era: "Ships & trade", icon: "⛵", clue: "A Roman coin hides in the pepper sacks!", learn: "Numbers and market Tamil open the harbour." },
  { id: "kural", place: "Thirukkural Treasure", era: "Wisdom door", icon: "📜", clue: "Speak one kural aloud and the stone door opens.", learn: "Say it, write it, remember it." },
  { id: "chola", place: "Chola Ships", era: "Sail far, carry Tamil", icon: "🌊", clue: "Tamil travelled across the sea — just like your family.", learn: "Journey words for coming home." },
  { id: "last-olai", place: "The Last Olai", era: "Your turn", icon: "🦜", clue: "The final palm leaf is blank…", learn: "Write your name. Speak to Paatti. Mystery solved by you." },
];
export type EzhuthuQ = { kind: string; prompt: string; tamil?: string; options: string[]; answer: string; why: string };
export const EZHUTHU: EzhuthuQ[] = [
  { kind: "Letter hunt 🏺", prompt: "Keezhadi clue: which letter says “a”?", options: ["அ", "க", "ம", "ழ"], answer: "அ", why: "அ is the first uyir (vowel) — a." },
  { kind: "Letter hunt 🏺", prompt: "Which letter is the special Tamil “zha”?", options: ["ல", "ள", "ழ", "ர"], answer: "ழ", why: "ழ (zha) lives in தமிழ் itself!" },
  { kind: "Build the word ✍️", prompt: "Choose the correct spelling for “amma” (mother)", options: ["அமா", "அம்மா", "ஆம்மா", "அம்ம"], answer: "அம்மா", why: "அ + ம் + மா = அம்மா. The pulli (்) matters!" },
  { kind: "Grammar rescue 📚", prompt: "Respectful way to ask Paatti “Have you eaten?”", tamil: "சாப்பிட்டீங்களா?", options: ["சாப்பிட்டியா?", "சாப்பிட்டீங்களா?", "சாப்பிட்டானா?", "சாப்பிட்டாளா?"], answer: "சாப்பிட்டீங்களா?", why: "-ீங்க is the respectful ending for elders." },
  { kind: "Grammar rescue 📚", prompt: "“I am learning” — choose the correct sentence", options: ["நான் கத்துக்கிட்டு இருக்கேன்", "நீ கத்துக்கிட்டு இருக்கேன்", "நான் கத்துக்கிட்டு இருக்காங்க", "அவன் கத்துக்கிட்டு இருக்கேன்"], answer: "நான் கத்துக்கிட்டு இருக்கேன்", why: "நான் (I) pairs with -ேன் ending." },
  { kind: "Dictation 🎧", prompt: "Listen in your head: “Vanakkam” — pick the script", options: ["வணக்கம்", "வனக்கம்", "வணகம்", "வாணக்கம்"], answer: "வணக்கம்", why: "வ + ண + க் + க + ம் = வணக்கம்." },
];
