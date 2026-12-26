/**
 * Phone browsers only allow sound that starts inside a tap, but our voices arrive from the server a moment later.
 * One audio context, opened on the first tap anywhere, stays allowed to play from then on.
 */
let ctx: AudioContext | null = null;

export function webAudio(): AudioContext | null {
  const g = globalThis as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext };
  const Ctor = g.AudioContext ?? g.webkitAudioContext;
  if (!Ctor) return null;
  try { ctx ??= new Ctor(); } catch { return null; }
  return ctx;
}

/** An iPhone's silent switch mutes web sound unless the page says it is playing media. */
export function webSession(type: "playback" | "play-and-record") {
  const session = (globalThis.navigator as unknown as { audioSession?: { type: string } } | undefined)?.audioSession;
  try { if (session) session.type = type; } catch { /* Older browsers have no such setting. */ }
}

if (typeof document !== "undefined") {
  webSession("playback");
  const open = () => {
    const c = webAudio();
    if (!c || c.state === "running") return;
    void c.resume().catch(() => {});
    const silence = c.createBufferSource();
    silence.buffer = c.createBuffer(1, 1, 22050);
    silence.connect(c.destination);
    silence.start();
  };
  for (const kind of ["touchend", "pointerup", "click", "keydown"]) document.addEventListener(kind, open, { capture: true, passive: true });
}
