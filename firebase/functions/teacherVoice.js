// Fixed cast of characters. The client picks a character; it can never send a
// speaker, model or credential of its own.
// Bulbul v4-flash has voices made for Tamil. Bulbul v3 is the backup for each.
const CAST = {
  avvai: { speaker: "meenakshi_ta_narration", backup: "ishita", pitch: -0.08, temperature: 0.75 }, // Paatti
  friend: { speaker: "nila_ta_customer", backup: "ishita", pitch: 0, temperature: 0.6 }, // everyday lesson voice
  narrator: { speaker: "thenmozhi_ta_customer", backup: "ishita", pitch: 0, temperature: 0.7 }, // stories
  kid: { speaker: "nila_ta_customer", backup: "ishita", pitch: 0.12, temperature: 0.7 }, // the learner’s character in the scenes
  akka: { speaker: "thenmozhi_ta_customer", backup: "ishita", pitch: 0.03, temperature: 0.7 }, // women in the conversations
  anna: { speaker: "arun_ta_customer", backup: "ratan", pitch: 0, temperature: 0.7 }, // men in the conversations
  kili: { speaker: "ritu_hi_kids", backup: "ritu", pitch: 0, temperature: 0.6, language: "hi-IN" }, // explains in Hindi to Hindi speakers
  "kili-te": { speaker: "sravani_te_companion", backup: "ritu", pitch: 0, temperature: 0.6, language: "te-IN" }, // the same Kili for Telugu,
  "kili-kn": { speaker: "suchitra_kn_narration", backup: "ritu", pitch: 0, temperature: 0.6, language: "kn-IN" }, // Kannada
  "kili-ml": { speaker: "anagha_ml_companion", backup: "ritu", pitch: 0, temperature: 0.6, language: "ml-IN" }, // and Malayalam speakers
  valluvar: { speaker: "senthil_ta_documentary", backup: "ratan", pitch: -0.1, temperature: 0.6 },
};

export function teacherPayload({ teacher, emotion, text, pace }) {
  if (!Object.hasOwn(CAST, teacher)) return null;
  const role = CAST[teacher];
  const praise = emotion === "happy";
  const retry = emotion === "encourage";
  const mentor = teacher === "avvai" || teacher === "valluvar";
  return {
    text, language_code: role.language ?? "ta-IN", model: "bulbul:v4-flash", output_audio_codec: "wav",
    speaker: role.speaker,
    pace: mentor && retry ? 0.8 : mentor && praise ? 0.95 : pace,
    pitch: role.pitch,
    temperature: role.temperature,
    loudness: 1,
  };
}

export async function teacherSpeech(payload, key, send = fetch) {
  const ask = (body) => send("https://api.sarvam.ai/text-to-speech", {
    method: "POST",
    headers: { "Content-Type": "application/json", "api-subscription-key": key },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });
  let used = payload;
  let response = await ask(used);
  const role = Object.values(CAST).find((r) => r.speaker === payload.speaker);
  if (!response.ok && response.status !== 429 && role) {
    // The same kind of voice on the older model, so a character never changes gender.
    used = { ...payload, model: "bulbul:v3", speaker: role.backup };
    response = await ask(used);
  }
  if (!response.ok) return { status: response.status, body: { error: "Teacher voice unavailable" } };
  const { audios } = await response.json();
  if (!audios?.[0]) return { status: 502, body: { error: "Empty teacher audio" } };
  return { status: 200, body: { audios, voice_engine: used === payload ? "latest" : "standard", speaker: used.speaker } };
}
