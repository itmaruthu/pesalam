import { levelsOf } from "./beats";
import { webAudio } from "./webAudio";

/** Browsers do not measure while recording, so the finished clip is read here. It never leaves the page. */
export async function recordedLevels(uri: string, _metered: number[]): Promise<{ db: number[]; stepMs: number }> {
  const ctx = webAudio();
  if (!ctx) throw new Error("This browser cannot read the recording.");
  const clip = await ctx.decodeAudioData(await (await fetch(uri)).arrayBuffer());
  return { db: levelsOf(clip.getChannelData(0), clip.sampleRate), stepMs: 20 };
}
