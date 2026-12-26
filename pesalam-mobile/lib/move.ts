export const route = [
  ["நட", "Walk to the river", "🚶"],
  ["குதி", "Jump over the river", "🌊"],
  ["ஓடு", "Run to the tree", "🌳"],
  ["நில்", "Stop by the nest", "🪺"],
  ["எடு", "Pick up the key", "🔑"],
  ["கதவைத் திற", "Open the door", "🚪"],
];

export function advance(step: number, command: string) {
  return route[step]?.[0] === command.trim().replace(/[.!?]+$/, "") ? step + 1 : step;
}

type Listener = {
  processLocally: boolean;
  lang: string;
  onresult: (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
  onerror: () => void;
  onend: () => void;
  start(): void;
  abort(): void;
};
type LocalEngine = {
  new(): Listener;
  available(options: { langs: string[]; processLocally: true }): Promise<string>;
};

// Never install a language pack or fall back to a network recognizer.
export async function localEngine(engine?: LocalEngine) {
  try {
    if (engine && "processLocally" in engine.prototype &&
        await engine.available({ langs: ["ta-IN"], processLocally: true }) === "available") return engine;
  } catch { /* denied or unsupported */ }
}

export function browserEngine() {
  return localEngine((globalThis as { SpeechRecognition?: LocalEngine }).SpeechRecognition);
}
