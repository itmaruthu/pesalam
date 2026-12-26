import {
  createAudioPlayer,
  requestRecordingPermissionsAsync,
  RecordingPresets,
  setAudioModeAsync,
  AudioModule,
  type AudioRecorder,
  type RecordingOptions,
} from "expo-audio";
import { File, Paths } from "expo-file-system";
import { Platform } from "react-native";
import { setPhoneSfx, sfxNotes } from "./sfx";
import { toBytes, tonesToWav } from "./wav";
import { webAudio, webSession } from "./webAudio";

export type Playback = { positionMs: number; playing: boolean; ended: boolean };
export type Sound = { stop: () => void };
export type Recorder = {
  status: () => { recording: boolean; ms: number; metering?: number };
  stop: () => Promise<string | null>;
};

/** While developing, each sound step is printed where `npm start` runs, so a silent phone can be diagnosed from the computer. */
export function soundLog(...what: unknown[]) {
  if (typeof __DEV__ !== "undefined" && __DEV__ && Platform.OS !== "web") console.log("[sound]", ...what);
}

/** Recording and loudspeaker playback need different iPhone audio modes. */
export function setMic(on: boolean) {
  if (Platform.OS === "web") webSession(on ? "play-and-record" : "playback");
  return setAudioModeAsync({ allowsRecording: on, playsInSilentMode: true });
}

export async function micAllowed() {
  // A browser asks when recording starts. Asking here too would open the mic twice.
  return Platform.OS === "web" || (await requestRecordingPermissionsAsync()).granted;
}

/** Browsers: plays through the one audio context that the first tap opened. */
async function playInBrowser(wav: string, onStatus: (status: Playback) => void): Promise<Sound> {
  const ctx = webAudio();
  if (!ctx) throw new Error("This browser cannot play sound.");
  const buffer = await ctx.decodeAudioData(toBytes(wav).buffer);
  if (ctx.state !== "running") {
    await Promise.race([ctx.resume().catch(() => {}), new Promise((r) => setTimeout(r, 300))]);
    if ((ctx.state as string) !== "running") throw new Error("Tap the screen once to turn the sound on.");
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.connect(ctx.destination);
  let done = false;
  source.onended = () => {
    if (done) return;
    done = true;
    onStatus({ positionMs: buffer.duration * 1000, playing: false, ended: true });
  };
  source.start();
  onStatus({ positionMs: 0, playing: true, ended: false });
  return { stop() { if (!done) { done = true; source.stop(); } } };
}

let clipCount = 0;
/** Phones play a real file more dependably than a very long data address. Eight names are reused. */
function saveClip(bytes: Uint8Array, name = `voice-${clipCount++ % 8}.wav`) {
  const file = new File(Paths.cache, name);
  if (file.exists) file.delete();
  file.create();
  file.write(bytes);
  return file.uri;
}

/** Plays a WAV clip given as base64. */
export function playWav(wav: string, onStatus: (status: Playback) => void = () => {}): Promise<Sound> {
  return Platform.OS === "web" ? playInBrowser(wav, onStatus) : playSound(saveClip(toBytes(wav)), onStatus);
}

if (Platform.OS !== "web") {
  const players = new Map<string, ReturnType<typeof createAudioPlayer>>();
  setPhoneSfx((kind, combo) => {
    try {
      const step = Math.min(6, Math.max(1, combo)), name = `sfx-${kind}-${step}.wav`;
      let player = players.get(name);
      if (!player) {
        const notes = sfxNotes(kind, step).map(([from, to, length, , at, loud]) => ({ from, to, length: length * 1.6, at, loud: loud * 2 }));
        player = createAudioPlayer({ uri: saveClip(tonesToWav(notes), name) }, { keepAudioSessionActive: true });
        players.set(name, player);
      } else void player.seekTo(0);
      player.play();
    } catch (error) { soundLog("game sound failed", String(error)); }
  });
}

/** Resolves once the sound is playing, and rejects if it cannot be played. */
export function playSound(uri: string, onStatus: (status: Playback) => void = () => {}): Promise<Sound> {
  // Keeping the session active stops a finished sound from closing it just as the mic opens.
  const player = createAudioPlayer({ uri }, { updateInterval: 100, keepAudioSessionActive: true });
  let done = false;
  const stop = () => {
    if (done) return;
    done = true;
    events.remove();
    player.pause();
    player.remove();
  };
  const sound: Sound = { stop };
  let started: (sound: Sound) => void = () => {};
  let failed: (error: Error) => void = () => {};
  const ready = new Promise<Sound>((resolve, reject) => {
    started = resolve;
    failed = reject;
  });
  const name = uri.split("/").pop();
  let moved = false, last = "no update";
  const events = player.addListener("playbackStatusUpdate", (s) => {
    if (done) return;
    if (!moved && s.currentTime > 0) { moved = true; soundLog("playing", name, "length", s.duration, "volume", player.volume, "muted", player.muted); }
    last = `${s.playbackState}, ${s.timeControlStatus}, ${s.reasonForWaitingToPlay}, loaded ${s.isLoaded}`;
    if (s.error || s.didJustFinish) soundLog(s.error ? "failed" : "finished", name, s.error ?? "");
    const ended = s.didJustFinish || !!s.error;
    if (s.error) failed(new Error(`The phone could not play the clip (${s.error}).`));
    else if (s.playing || ended) started(sound);
    onStatus({ positionMs: s.currentTime * 1000, playing: s.playing, ended });
    if (ended) stop();
  });
  player.play();
  // Never leave the caller waiting, and never claim that a clip plays when it has not moved.
  setTimeout(() => {
    if (done || moved) return started(sound);
    soundLog("never started", name, last);
    failed(new Error(`The phone did not start the clip (${last}).`));
    stop();
  }, 4000);
  return ready;
}

/** Safari before iOS 18.4 cannot record webm. */
function recordingOptions(metering: boolean) {
  const { web, ios, android, ...common } = RecordingPresets.HIGH_QUALITY;
  const shared = { ...common, isMeteringEnabled: metering };
  if (Platform.OS === "ios") return { ...shared, ...ios };
  if (Platform.OS === "android") return { ...shared, ...android };
  const webm = typeof MediaRecorder === "undefined" || MediaRecorder.isTypeSupported("audio/webm");
  return { ...shared, ...web, mimeType: webm ? "audio/webm" : "audio/mp4" };
}

/** Call setMic(true) first: an iPhone refuses to record in playback mode. */
export async function startRecorder(metering = false): Promise<Recorder> {
  // The library names this class differently on the web, and its types do not say so.
  const { AudioRecorderWeb } = AudioModule as unknown as { AudioRecorderWeb?: typeof AudioModule.AudioRecorder };
  const RecorderClass = AudioRecorderWeb ?? AudioModule.AudioRecorder;
  const rec: AudioRecorder = new RecorderClass(recordingOptions(metering) as Partial<RecordingOptions>);
  await rec.prepareToRecordAsync();
  rec.record();
  return {
    status() {
      const s = rec.getStatus();
      return { recording: s.isRecording, ms: s.durationMillis, metering: s.metering };
    },
    async stop() {
      await rec.stop();
      return rec.uri;
    },
  };
}

/** Expo's fetch rejects React Native's usual {uri,name,type} upload, so read the recording ourselves. Sarvam rejects the type "audio/m4a". */
export function clipUpload(uri: string) {
  const file = new File(uri.startsWith("/") ? `file://${uri}` : uri);
  return { name: "speech.m4a", type: "audio/mp4", bytes: () => file.bytes() } as unknown as Blob;
}
