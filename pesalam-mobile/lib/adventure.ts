export const guardians = Array.from("கஙசஞடணதநபமயரலவழளறன", c => c + "்");
export const vowels = Array.from("அஆஇஈஉஊஎஏஐஒஓஔ");
const signs = ["", ..."ாிீுூெேைொோௌ"];

export function fuse(base: string, vowel: string) {
  if (!guardians.includes(base) || !vowels.includes(vowel)) return "";
  return base.slice(0, -1) + signs[vowels.indexOf(vowel)];
}

export const worlds = [
  { name: "Arambam", icon: "🪺", goal: "Find Kili’s nest", tiles: ["கூ","டு"], clue: "Nest", ask: "என் கூடு எங்கே?", reply: "இதோ உன் கூடு!", meaning: "Here’s your nest!", building: "🏡" },
  { name: "Kurinji", icon: "🦌", goal: "Guide a lost deer home", tiles: ["மா","ன்"], clue: "Deer", ask: "யார் வழி தவறியது?", reply: "மான் வழி தவறியது.", meaning: "The deer got lost.", building: "🌲" },
  { name: "Mullai", icon: "👵", goal: "Visit Grandma", tiles: ["பா","ட்","டி"], clue: "Grandma", ask: "யாரைப் பார்க்கலாம்?", reply: "பாட்டியைப் பார்க்கலாம்.", meaning: "Let’s see Grandma.", building: "🛖" },
  { name: "Marutham", icon: "🥛", goal: "Bring milk for Pongal", tiles: ["பா","ல்"], clue: "Milk", ask: "என்ன ஊற்றலாம்?", reply: "பால் ஊற்றலாம்.", meaning: "Let’s pour milk.", building: "🐄" },
  { name: "Neithal", icon: "🐟", goal: "Help a fisher sell the catch", tiles: ["மீ","ன்"], clue: "Fish", ask: "என்ன வாங்கலாம்?", reply: "மீன் வாங்கலாம்.", meaning: "Let’s buy fish.", building: "🛶" },
  { name: "Paalai", icon: "💧", goal: "Find drinking water", tiles: ["த","ண்","ணீ","ர்"], clue: "Water", ask: "என்ன வேண்டும்?", reply: "தண்ணீர் வேண்டும்.", meaning: "I’d like water.", building: "⛲" },
  { name: "Madurai", icon: "🌸", goal: "Solve the poet’s riddle", tiles: ["ம","ல","ர்"], clue: "Flower", ask: "தோட்டத்தில் எது பூக்கும்?", reply: "மலர் பூக்கும்.", meaning: "A flower will bloom.", building: "🌻" },
  { name: "Sangam", icon: "📜", goal: "Restore the manuscript", tiles: ["சு","வ","டி"], clue: "Manuscript", ask: "எதைக் கண்டுபிடித்தாய்?", reply: "சுவடியைக் கண்டுபிடித்தேன்!", meaning: "I found the manuscript!", building: "🏛️" },
];

export function puzzle(index: number) {
  const { tiles } = worlds[index];
  const base = tiles[0][0] + "்";
  const choices = [...tiles].reverse().concat(["யா", "கி"]);
  const other = worlds[(index + 1) % worlds.length].reply;
  return { base, choices, replies: index % 2 ? [other, worlds[index].reply] : [worlds[index].reply, other] };
}
