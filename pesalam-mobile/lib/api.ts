import type { Home } from "./home.ts";
import type {Teacher} from "./practice";

/** Who is speaking. The server gives each one a fixed Tamil voice. */
export type Voice = Teacher | "friend" | "narrator" | "akka" | "anna" | "kid";
import * as Speech from "expo-speech";
import { raiseVoice } from "./wav.ts";
import { clipUpload, playSound, playWav, setMic, soundLog, type Playback, type Sound } from "./audio";

const SERVER = (process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000").replace(/\/+$/, "");
// Opened by Wi-Fi address in a phone browser, the voice server refuses the page, so the dev server passes requests on (metro.config.js).
const API = typeof __DEV__ !== "undefined" && __DEV__ && typeof location !== "undefined" && /^http:\/\/(192\.168|10|172)\./.test(location.origin ?? "")
  ? location.origin : SERVER;

export function getApiBaseUrl(): string {
  return API;
}

const localVoices = typeof location !== "undefined" &&
  /^http:\/\/(localhost|127\.0\.0\.1):808[12]$/.test(location.origin);
const voiceBase = "http://127.0.0.1:8790";
export async function teacherStatus():Promise<"ready"|"missing"|"remote"|"offline"> {
  if(!localVoices)return "remote";
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),1200);
  try {
    const res=await fetch(voiceBase+"/status",{signal:controller.signal});
    if(!res.ok)return "offline";
    return (await res.json()).enabled?"ready":"missing";
  }catch{return "offline";}
  finally{clearTimeout(timeout);}
}

// Read short windows of the teacher's PCM audio. Silence closes the mouth.
export function speechLevels(audio:string){
  const levels:number[]=[];
  try{
    const raw=atob(audio);
    if(raw.slice(0,4)!=="RIFF"||raw.slice(8,12)!=="WAVE")return levels;
    const data=new DataView(Uint8Array.from(raw,c=>c.charCodeAt(0)).buffer);
    let rate=0;
    for(let pos=12;pos+8<=raw.length;){
      const size=data.getUint32(pos+4,true),chunk=raw.slice(pos,pos+4);
      pos+=8;
      if(chunk==="fmt " && size>=16 && data.getUint16(pos,true)===1 && data.getUint16(pos+14,true)===16)
        rate=data.getUint32(pos+4,true)*data.getUint16(pos+2,true);
      if(chunk==="data" && rate){
        const stride=Math.max(1,Math.round(rate*.04))*2;
        const end=Math.min(raw.length,pos+size);
        for(let start=pos;start+1<end;start+=stride){
          let sum=0,count=0;
          for(let j=start;j+1<Math.min(end,start+stride);j+=2){
            sum+=data.getInt16(j,true)**2;
            count++;
          }
          levels.push(Math.sqrt(sum/count));
        }
        const peak=Math.max(300,levels.reduce((a,b)=>Math.max(a,b),0));
        return levels.map(v=>v<peak*.035?0:Math.min(1,Math.sqrt(v/peak)*1.15));
      }
      pos+=size+(size%2);
    }
  }catch{/* Unsupported audio can still play. */}
  return levels;
}

// Sprite columns: closed, open, rounded, spread. Sarvam supplies a WAV,
// so estimate articulation within voiced time, leaving actual pauses intact.
export function tamilMouthFrames(text:string,levels:number[]){
  const gestures:{shape:number;weight:number}[]=[];
  const add=(shape:number,weight:number)=>gestures.push({shape,weight});
  for(const [unit] of text.normalize("NFC").matchAll(/[அ-ஹ][ாிீுூெேைொோௌ்]?/gu)){
    const consonant=/[க-ஹ]/u.test(unit[0]);
    const vowel=consonant?unit[1]:unit[0];
    if(/[பம]/u.test(unit[0]))add(0,.52);
    else if(consonant)add(/[வ]/u.test(unit[0])?2:3,vowel==="்"?.55:.23);
    if(vowel==="்")continue;
    const long=!!vowel && /[ஆஈஊஏஓாீூேோ]/u.test(vowel);
    if(vowel && /[ஐஔைௌ]/u.test(vowel)){
      add(1,.7);add(/[ஐை]/u.test(vowel)?3:2,.65);
    }else{
      add(!vowel?1:/[உஊஒஓுூொோ]/u.test(vowel)?2:/[இஈஎஏிீெே]/u.test(vowel)?3:1,long?1.65:1);
    }
  }
  const voiced=levels.filter(v=>v>0).length;
  const total=gestures.reduce((sum,g)=>sum+g.weight,0);
  let index=0,boundary=gestures[0]?.weight??0,elapsed=0;
  return levels.map(level=>{
    if(!level)return 0;
    const position=(elapsed++ + .5)*total/voiced;
    while(position>boundary && index+1<gestures.length)boundary+=gestures[++index].weight;
    return gestures[index]?.shape??1;
  });
}

let closeFace:(()=>void)|undefined;
let activeSound: Sound | null = null;
const ttsMemoryCache = new Map<string, {audio:string; speaker?:string}>();

function unloadActiveSound() {
  if (!activeSound) return;
  closeFace?.();
  const prev = activeSound;
  activeSound = null;
  prev.stop();
}

let turn = 0; // Only the newest request may speak, however late the older ones arrive.

/** Silences the app, for example before the mic opens. */
export async function stopSpeaking() {
  turn++;
  Speech.stop();
  unloadActiveSound();
}

/** Plays a clip that ships with the app, so it is always the same and needs no server. */
export async function playFixed(wav: string, onEnd?: () => void) {
  await stopSpeaking();
  const mine = turn;
  try {
    await setMic(false); // Back to the loudspeaker after any recording.
    let ended = false, sound: Sound | null = null;
    const finish = () => { if (sound && activeSound === sound) { activeSound = null; onEnd?.(); } };
    sound = await playWav(wav, (s) => { if (s.ended && !ended) { ended = true; finish(); } });
    if (mine !== turn) return sound.stop();
    activeSound = sound;
    if (ended) finish();
  } catch (error) {
    soundLog("clip failed", String(error));
    if (mine === turn) onEnd?.();
  }
}

/** Plays the learner's own recording. */
export async function playClip(uri: string, onEnd?: () => void) {
  await stopSpeaking();
  let sound: Sound | null = null; // Still null if the clip fails while loading.
  sound = await playSound(uri, ({ ended }) => {
    if (ended && sound && activeSound === sound) { unloadActiveSound(); onEnd?.(); }
  });
  activeSound = sound;
}

export type SpeakResult = { sharedNarrator?:boolean; problem?: string; engine: "sarvam-latest" | "sarvam-standard" | "device-fallback" | "silent" };

/**
 * The phone's own Tamil voice, used only when the server cannot be reached.
 * Many phones have no Tamil voice installed and stay silent, so this resolves true only once speech really starts.
 */
function speakOnDevice(text: string, slow: boolean | undefined, onEnd: () => void, language = "ta-IN") {
  return new Promise<boolean>((resolve) => {
    const wait = setTimeout(() => { Speech.stop(); resolve(false); }, 2500);
    const settle = (ok: boolean) => { clearTimeout(wait); resolve(ok); };
    Speech.speak(text, {
      language, rate: slow ? 0.62 : 0.82,
      onStart: () => settle(true), onDone: onEnd, onError: () => settle(false),
    });
  });
}

/**
 * A server from before the characters had voices answers in one man's voice.
 * Until it is updated, women and children speak that clip raised, and asked for slower to keep the pace.
 */
const RAISE: Partial<Record<Voice, number>> = { avvai: 1.24, akka: 1.32, narrator: 1.28, kid: 1.42 };
let oldServer = false;

const soundWatchers = new Set<(problem: string | null) => void>();
/** Tells the app when a voice could not be heard, and why, so silence is never a mystery. */
export function watchSound(listener: (problem: string | null) => void) {
  soundWatchers.add(listener);
  return () => void soundWatchers.delete(listener);
}

/** Listen: Sarvam Bulbul TTS via backend (with local in-session cache), device voice as fallback. */
export async function speakTamil(
  text: string,
  options: { onMouth?:(level:number|null, progress?:number)=>void; onEnd?:()=>void; teacher?:Voice; emotion?: string; slow?: boolean; signal?: AbortSignal } = {}
): Promise<SpeakResult> {
  const teacher=options.teacher??"friend";
  const mentor=teacher==="avvai"||teacher==="valluvar";
  const emotion = options.emotion ?? (mentor?"model":"happy");
  const pace = options.slow ? 0.65 : 0.85;
  const raise = RAISE[teacher];
  const localTeacher=mentor && localVoices;
  const available=localTeacher && await teacherStatus()==="ready";
  const base=available ? voiceBase : API;
  const cacheKey = `${base}|${teacher}|${text}|${pace}|${emotion}`;

  if(options.signal?.aborted)throw Error("cancelled");
  const mine = ++turn;
  soundLog("asked to say", text.length, "letters as", teacher);
  Speech.stop();
  unloadActiveSound();

  try {
    // Reset iOS audio routing back to loudspeaker after any prior mic recording.
    await setMic(false);

    if (options.signal?.aborted) throw Error("cancelled");
    const cached=ttsMemoryCache.get(cacheKey);
    let audioBase64=cached?.audio;
    let speaker=cached?.speaker;
    let engine: SpeakResult["engine"] = "sarvam-standard";

    if (!audioBase64) {
      const controller = new AbortController();
      const cancel = () => controller.abort();
      options.signal?.addEventListener("abort", cancel);
      const timer = setTimeout(cancel, options.signal ? 6000 : 20_000);
      try {
        const ask = async (speed: number) => {
          const r = await fetch(`${base}/api/tts`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text, emotion, pace: speed, teacher }),
            signal: controller.signal,
          });
          soundLog("server", base, r.status);
          if (!r.ok) throw new Error(`The voice server answered ${r.status}.`);
          const j = (await r.json()) as { audios?: string[]; voice_engine?: string; speaker?: string };
          if (!j.audios?.[0]) throw new Error("The voice server sent no sound.");
          return { ...j, audio: j.audios[0] };
        };
        const slower = raise ? Math.max(0.5, pace / raise) : pace;
        let j = await ask(raise && oldServer ? slower : pace);
        if (raise && !j.speaker) {
          if (!oldServer) { oldServer = true; j = await ask(slower); }
          j.audio = raiseVoice(j.audio, raise);
        }
        speaker = j.speaker;
        audioBase64 = j.audio;
        if (j.voice_engine === "latest") engine = "sarvam-latest";
        // Cap in-session cache to 80 phrases to keep memory bounded.
        if (ttsMemoryCache.size >= 80) {
          const first = ttsMemoryCache.keys().next().value;
          if (first) ttsMemoryCache.delete(first);
        }
        ttsMemoryCache.set(cacheKey, {audio:audioBase64,speaker});
      } finally {
        options.signal?.removeEventListener("abort", cancel);
        clearTimeout(timer);
      }
    }

    if (options.signal?.aborted) throw Error("cancelled");
    if (mine !== turn) return { engine: "silent" };

    const mouth=options.onMouth;
    const frames=mouth?tamilMouthFrames(text,speechLevels(audioBase64)):[];
    let latest:Playback={positionMs:0,playing:true,ended:false};
    let onStatus=(status:Playback)=>{latest=status;};
    const sound=await playWav(audioBase64,status=>onStatus(status));
    if(options.signal?.aborted){
      sound.stop();
      throw Error("cancelled");
    }
    if(mine!==turn){ sound.stop(); return { engine:"silent" }; }
    if(activeSound)unloadActiveSound();
    const release = () => {
      if (activeSound === sound) unloadActiveSound();
    };
    activeSound = sound;
    let offset=Date.now(),running=true;
    if(mouth){
      const tick=()=>{
        const ms=Date.now()-offset;
        const at=Math.floor(ms/40);
        mouth(running?frames[at]??0:0,Math.min(1,at/Math.max(1,frames.length)));
      };
      const timer=setInterval(tick,40);
      closeFace=()=>{clearInterval(timer);closeFace=undefined;mouth(null);};
      tick();
    }
    if (options.signal?.aborted) {
      release();
      throw Error("cancelled");
    }
    options.signal?.addEventListener("abort", release);
    onStatus=status=>{
      if(activeSound!==sound)return;
      offset=Date.now()-status.positionMs;
      running=status.playing;
      if(status.ended){
        closeFace?.();
        options.signal?.removeEventListener("abort", release);
        activeSound = null;
        options.onEnd?.();
      }
    };
    onStatus(latest); // It may already have moved on, or finished, while loading.
    soundWatchers.forEach((tell) => tell(null));
    return { engine, sharedNarrator:mentor && !speaker };
  } catch (error) {
    if (options.signal) throw error;
    soundLog("voice failed", String(error));
    if (mine !== turn) return { engine: "silent" };
    const problem = error instanceof Error && error.name !== "AbortError" && !/network|fetch|load failed/i.test(error.message)
      ? error.message : "The voice server could not be reached. Check the internet connection.";
    const heard = await speakOnDevice(text, options.slow, () => mine === turn && options.onEnd?.());
    if (heard) return { engine: "device-fallback", problem };
    if (mine === turn) soundWatchers.forEach((tell) => tell(problem));
    return { engine: "silent", problem };
  }
}

const noKili = new Set<string>(); // Languages the server has no Kili voice for yet.
/** Kili’s explanations in the learner’s language: Sarvam’s voice, or the phone’s own when the server has none yet. */
export async function speakHome(text: string, { id, voice, ui }: Pick<Home, "id" | "voice" | "ui">) {
  const key = `kili|${id}|${text}`;
  await stopSpeaking();
  const mine = turn;
  let audio = ttsMemoryCache.get(key)?.audio;
  if (!audio && !noKili.has(id)) {
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 15_000);
    try {
      const r = await fetch(`${API}/api/tts`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text, teacher: id === "hi" ? "kili" : `kili-${id}`, pace: 0.95 }), signal: controller.signal });
      const j = (r.ok ? await r.json() : {}) as { audios?: string[]; speaker?: string };
      // An older server does not know this Kili and reads the text in a Tamil voice, without naming a speaker.
      if (r.ok && !j.speaker) noKili.add(id);
      else audio = j.audios?.[0];
    } catch (error) {
      soundLog("Kili’s voice failed", String(error));
    } finally {
      clearTimeout(timer);
    }
    if (audio) ttsMemoryCache.set(key, { audio });
  }
  if (mine !== turn) return; // Something else was asked for meanwhile.
  if (audio) return playFixed(audio);
  await setMic(false);
  const heard = await speakOnDevice(text, false, () => {}, voice);
  if (!heard && mine === turn) soundWatchers.forEach((tell) => tell(ui.noVoice));
}

export type TranscribeResult =
  | { ok: true; transcript: string }
  | { ok: false; reason: "offline" | "rate_limited" | "empty" | "error"; message: string };

/** A recording as an upload the server accepts, on the web and on a phone. */
async function clipForm(uri: string | Blob): Promise<FormData> {
  const fd = new FormData();
  if (typeof uri !== "string") {
    fd.append("file",uri,"command.wav");
  } else if (uri.startsWith("blob:") || uri.startsWith("data:")) {
    // Web: the recorder hands back a blob: URI; strip codec params (e.g. ;codecs=opus) for Sarvam.
    const rawBlob = await (await fetch(uri)).blob();
    const rawType = rawBlob.type.split(";")[0].trim().toLowerCase();
    const isMp4 = rawType.includes("mp4") || rawType.includes("m4a");
    const cleanType = isMp4 ? "audio/mp4" : "audio/webm";
    const ext = isMp4 ? "m4a" : "webm";
    fd.append("file", new Blob([rawBlob], { type: cleanType }), `speech.${ext}`);
  } else {
    fd.append("file", clipUpload(uri));
  }
  return fd;
}

type Asked<T> = { ok: true; data: T } | { ok: false; message: string };
/** One question to the challenge endpoints. Failures come back as a sentence the learner can act on. */
async function askServer<T>(path: string, init: () => Promise<RequestInit> | RequestInit): Promise<Asked<T>> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 45_000);
  try {
    const r = await fetch(`${API}${path}`, { ...(await init()), signal: controller.signal });
    if (r.ok) return { ok: true, data: (await r.json()) as T };
    return { ok: false, message: r.status === 404 ? "This challenge is not switched on yet. The voice server needs its update."
      : r.status === 429 ? "Too many voice requests. Wait a moment and try again."
      : "Something went wrong on the way. Please say it again." };
  } catch {
    return { ok: false, message: "The voice server could not be reached. Check the internet connection." };
  } finally {
    clearTimeout(timer);
  }
}

export type ChatLine = { who: "paatti" | "me"; text: string };
export type ChatReply = { reply: { ta: string; roman: string; en: string }; goals: string[]; won: boolean; polite: boolean };
/** Paatti answers whatever was said (Sarvam 105B), and the goals are judged (Sarvam Prism). */
export const askPaatti = (mission: string, lines: ChatLine[], goals: string[]) =>
  askServer<ChatReply>("/api/chat", () => ({ method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mission, lines, goals }) }));

const clipWith = (uri: string, field: string, value: string) => async (): Promise<RequestInit> => {
  const body = await clipForm(uri);
  body.append(field, value);
  return { method: "POST", body };
};
/** What was said, and when each word was said. */
export const transcribeTimed = (uri: string) =>
  askServer<{ transcript?: string; words?: { text: string; start: number | null; end: number | null }[] }>("/api/stt", clipWith(uri, "mode", "timed"));

/** What was said, what it means in English, and how sure the judge is that it is the message. */
export const sendSecret = (uri: string, message: string) =>
  askServer<{ transcript: string; understood: string; match: number }>("/api/secret", clipWith(uri, "message", message));

/** Speak: upload recording to backend, Sarvam Saaras STT transcribes it. */
export async function transcribeDetailed(uri: string | Blob, signal?: AbortSignal): Promise<TranscribeResult> {
  const fd = await clipForm(uri);

  const controller = new AbortController();
  const cancel = () => controller.abort();
  if (signal?.aborted) cancel();
  signal?.addEventListener("abort", cancel);
  const timer = setTimeout(cancel, signal ? 7500 : 30_000);
  try {
    const r = await fetch(`${API}/api/stt`, { method: "POST", body: fd, signal: controller.signal });
    if (r.status === 429) {
      return { ok: false, reason: "rate_limited", message: "Too many voice requests. Wait a moment and try again." };
    }
    const rawText = await r.text();
    let j: { transcript?: string; error?: unknown; message?: unknown; detail?: unknown } = {};
    try {
      j = JSON.parse(rawText);
    } catch {
      // keep rawText fallback below
    }
    if (!r.ok) {
      const detail =
        (typeof j.error === "string" && j.error) ||
        (typeof j.message === "string" && j.message) ||
        (typeof j.detail === "string" && j.detail) ||
        rawText.slice(0, 120) ||
        `HTTP ${r.status}`;
      return {
        ok: false,
        reason: "error",
        message: `Voice service error (${r.status}): ${detail}`,
      };
    }
    const transcript = (j.transcript ?? "").trim();
    if (!transcript) {
      return { ok: false, reason: "empty", message: "Did not catch any speech. Try speaking closer to the mic." };
    }
    return { ok: true, transcript };
  } catch {
    const hint = API.includes("localhost:3000")
      ? "EXPO_PUBLIC_API_URL is not set (falling back to localhost:3000)."
      : `Could not reach ${API} (check connection or CORS ALLOWED_ORIGIN).`;
    return {
      ok: false,
      reason: "offline",
      message: `Voice backend unreachable — ${hint}`,
    };
  } finally {
    signal?.removeEventListener("abort", cancel);
    clearTimeout(timer);
  }
}

/** Legacy helper kept for simple callers. */
export async function transcribe(uri: string): Promise<string> {
  const res = await transcribeDetailed(uri);
  if (!res.ok) throw new Error(res.message);
  return res.transcript;
}
