// Original prompts. The last two fragments are attributed in the game.
export const voyages = [
  { name: "Kaveri", guide: "Avvaiyar", line: "ஆற்றில் படகு ஓடும்", words: ["In the river","Boat","Sails"], meaning: "The boat sails on the river.", task: "Launch our boat" },
  { name: "Puhar", guide: "Thiruvalluvar", line: "கடலில் மீன் நீந்தும்", words: ["In the sea","Fish","Swims"], meaning: "A fish swims in the sea.", task: "Follow the fish" },
  { name: "Mullai", guide: "Avvaiyar", line: "காட்டில் மான் ஓடும்", words: ["In the forest","Deer","Runs"], meaning: "A deer runs in the forest.", task: "Track the deer" },
  { name: "Kurinji", guide: "Thiruvalluvar", line: "மலையில் மழை பெய்யும்", words: ["On the mountain","Rain","Falls"], meaning: "Rain falls on the mountain.", task: "Call the rain" },
  { name: "Marutham", guide: "Avvaiyar", line: "வயலில் நெல் வளரும்", words: ["In the field","Paddy","Grows"], meaning: "Paddy grows in the field.", task: "Grow the rice" },
  { name: "Madurai", guide: "Thiruvalluvar", line: "ஊரில் விளக்கு எரியும்", words: ["In the town","Lamp","Burns"], meaning: "A lamp glows in town.", task: "Light the lamps" },
  { name: "Aathichudi", guide: "Avvaiyar", line: "அறம் செய விரும்பு", words: ["Good deeds","To do","Desire"], meaning: "Want to do good.", task: "Restore Avvaiyar’s verse" },
  { name: "Kural 391", guide: "Thiruvalluvar", line: "கற்க கசடறக் கற்பவை", words: ["Learn","Without flaws","What should be learned"], meaning: "Learn thoroughly what is worth learning.", task: "Restore the opening of Kural 391" },
];

// After reading the word, retrieve its meaning by steering to a picture.
const cargo = ["⛵","🐟","🦌","🌧️","🌾","🪔"];

export function wave(chapter: number, step: number) {
  const trip = voyages[chapter];
  const parts = trip.line.split(" ");
  // The fourth crossing asks for a word from memory, without the sentence.
  const target = step === 3 ? 1 : step;
  const picture = step === 3 && chapter < cargo.length;
  const lane = (chapter * 2 + step * 2 + 1) % 3;
  const choices = [0,1,2].map(i => {
    const offset = (i - lane + 3) % 3;
    return picture ? cargo[(chapter + offset) % cargo.length] : parts[(target + offset) % 3];
  });
  return { choices, lane, picture, answer: parts[target], clue: trip.words[target] };
}
