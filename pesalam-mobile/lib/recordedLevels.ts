import { METER_MS } from "./useMic";

/** Phones measure loudness while recording. */
export async function recordedLevels(_uri: string, metered: number[]): Promise<{ db: number[]; stepMs: number }> {
  if (!metered.length) throw new Error("No loudness was measured.");
  return { db: metered, stepMs: METER_MS };
}
