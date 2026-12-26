/** Figures a learner can wear. `from` is the land where you meet them; no `from` means ready at the start. */
export type Hero = {
  id: string; ta: string; name: string; who: string; from?: string;
  look: {
    head: "crown" | "tallcrown" | "topknot" | "turban" | "bun" | "braid" | "jasmine";
    hair: string; skin: string; cloth: string; trim: string;
    beard?: "white" | "black"; moustache?: boolean;
  };
};

export const HEROES: Hero[] = [
  { id: "rajaraja", ta: "ராஜராஜ சோழன்", name: "Rajaraja Cholan", who: "Chola king who built the great temple at Thanjavur",
    look: { head: "tallcrown", hair: "#1d1512", skin: "#a8693f", cloth: "#9E2135", trim: "#F2A918", moustache: true } },
  { id: "kundavai", ta: "குந்தவை", name: "Kundavai", who: "Chola princess, Rajaraja’s wise elder sister",
    look: { head: "jasmine", hair: "#1d1512", skin: "#b9784a", cloth: "#6F3D8A", trim: "#F2A918" } },
  { id: "rajendra", ta: "ராஜேந்திர சோழன்", name: "Rajendra Cholan", who: "Chola king whose fleet crossed the ocean",
    look: { head: "crown", hair: "#1d1512", skin: "#9a5d38", cloth: "#1B7A78", trim: "#F2A918", moustache: true } },
  { id: "velu", ta: "வேலு நாச்சியார்", name: "Velu Nachiyar", who: "Queen of Sivaganga who fought the East India Company",
    look: { head: "turban", hair: "#1d1512", skin: "#a8693f", cloth: "#D96B27", trim: "#FFE8B8" } },
  { id: "valluvar", ta: "திருவள்ளுவர்", name: "Thiruvalluvar", who: "Poet of the Thirukkural",
    look: { head: "topknot", hair: "#e8e2d8", skin: "#a8693f", cloth: "#FFF6E3", trim: "#B08D57", beard: "white", moustache: true } },
  { id: "pegan", ta: "பேகன்", name: "Pegan", who: "Hill chief who gave his shawl to a peacock", from: "kurinji",
    look: { head: "turban", hair: "#1d1512", skin: "#8f5533", cloth: "#2A5487", trim: "#2B8A54", beard: "black", moustache: true } },
  { id: "paari", ta: "பாரி", name: "Paari", who: "Chief who gave his chariot to a jasmine vine", from: "mullai",
    look: { head: "crown", hair: "#1d1512", skin: "#a8693f", cloth: "#2B8A54", trim: "#FFFFFF", beard: "black", moustache: true } },
  { id: "karikalan", ta: "கரிகாலன்", name: "Karikalan", who: "Early Chola king linked to the Kallanai dam", from: "marutham",
    look: { head: "tallcrown", hair: "#1d1512", skin: "#8f5533", cloth: "#C58106", trim: "#9E2135", beard: "black", moustache: true } },
  { id: "manimekalai", ta: "மணிமேகலை", name: "Manimekalai", who: "Epic heroine who fed the hungry", from: "neythal",
    look: { head: "braid", hair: "#1d1512", skin: "#b9784a", cloth: "#E0A35C", trim: "#8A5A12" } },
  { id: "kannagi", ta: "கண்ணகி", name: "Kannagi", who: "Epic heroine who stood up to a king for justice", from: "paalai",
    look: { head: "braid", hair: "#1d1512", skin: "#a8693f", cloth: "#9E2135", trim: "#F2A918" } },
  { id: "avvai", ta: "ஔவையார்", name: "Avvaiyar", who: "Beloved poet, adviser to chiefs", from: "sangam",
    look: { head: "bun", hair: "#eeeae2", skin: "#b9784a", cloth: "#FFFFFF", trim: "#B08D57" } },
];

export const heroOpen = (hero: Hero, scrolls: string[]) => !hero.from || scrolls.includes(hero.from);
