"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { UNITS, type Phrase, type Unit } from "@/lib/lessons";

type Exercise = { type: "learn" | "meaning" | "listen" | "speak"; ph: Phrase; options?: Phrase[] };
type Progress = { xp: number; hearts: number; done: string[] };

function buildExercises(unit: Unit): Exercise[] {
  const ex: Exercise[] = [];
  unit.phrases.forEach((ph, i) => {
    ex.push({ type: "learn", ph });
    const others = unit.phrases.filter((_, j) => j !== i).slice(0, 2);
    ex.push({ type: i % 2 ? "listen" : "meaning", ph, options: [ph, ...others].sort(() => 0.5 - Math.random()) });
    if (i % 2 === 0) ex.push({ type: "speak", ph });
  });
  return ex;
}

export default function Home() {
  const [progress, setProgress] = useState<Progress>({ xp: 0, hearts: 5, done: [] });
  const [roman, setRoman] = useState(true);
  const [unit, setUnit] = useState<Unit | null>(null);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<Phrase | null>(null);
  const [checked, setChecked] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [heard, setHeard] = useState("");
  const [finished, setFinished] = useState(false);
  const recorder = useRef<MediaRecorder | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("pesalam-progress");
    if (saved) setProgress(JSON.parse(saved));
  }, []);
  useEffect(() => { localStorage.setItem("pesalam-progress", JSON.stringify(progress)); }, [progress]);

  const exercises = useMemo(() => (unit ? buildExercises(unit) : []), [unit]);
  const ex = exercises[step];

  async function speak(text: string) {
    try {
      const r = await fetch("/api/tts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) });
      if (!r.ok) throw new Error("tts");
      const j = await r.json();
      new Audio("data:audio/wav;base64," + j.audios[0]).play();
    } catch {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "ta-IN"; u.rate = 0.82;
      speechSynthesis.speak(u);
    }
  }

  async function record(ph: Phrase) {
    if (recorder.current?.state === "recording") { recorder.current.stop(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      recorder.current = rec;
      const chunks: Blob[] = [];
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        setHeard("Listening with Sarvam…");
        const fd = new FormData();
        fd.append("file", new Blob(chunks, { type: rec.mimeType }), "speech.webm");
        try {
          const r = await fetch("/api/stt", { method: "POST", body: fd });
          if (!r.ok) throw new Error("stt");
          const j = await r.json();
          setHeard(`Sarvam heard: ${j.transcript || "—"} · Target: ${ph.ta}`);
        } catch {
          setHeard("Demo mode: add SARVAM_API_KEY to .env.local for the live transcript.");
        }
      };
      setHeard("Recording… tap the mic again to stop.");
      rec.start();
    } catch {
      setHeard("Microphone unavailable here. Say it out loud, then continue.");
    }
  }

  function start(u: Unit) { setUnit(u); setStep(0); setFinished(false); setSelected(null); setChecked(false); setFeedback(""); setHeard(""); }
  function check() {
    if (!ex) return;
    if (checked) {
      if (step + 1 >= exercises.length) {
        setProgress((p) => ({ ...p, xp: p.xp + 20, done: Array.from(new Set([...p.done, unit!.id])) }));
        setFinished(true);
      } else { setStep(step + 1); setSelected(null); setChecked(false); setFeedback(""); setHeard(""); }
      return;
    }
    let ok = true; let msg = "Nalla try! +10 XP";
    if (ex.type === "meaning" || ex.type === "listen") {
      ok = selected === ex.ph;
      msg = ok ? "Correct! +10 XP" : `Not yet — it means “${ex.ph.en}”.`;
    }
    if (ex.type === "speak") { ok = heard.length > 0; msg = ok ? "You spoke Tamil. That is the win. +10 XP" : "Try once more, slowly."; }
    setProgress((p) => ({ ...p, xp: p.xp + (ok ? 10 : 0), hearts: Math.max(0, p.hearts - (ok ? 0 : 1)) }));
    setFeedback(msg); setChecked(true);
  }
  const canCheck = ex?.type === "learn" || !!selected || heard.length > 0;

  if (finished && unit) return (
    <main className="app"><section className="screen active"><div className="celebrate">
      <div className="big">🎉</div><h2>Lesson complete!</h2>
      <p>Tamil confidence is built one family sentence at a time.</p>
      <div className="mission"><b>Your Paatti lines are ready</b><br />
        {unit.phrases.slice(0, 3).map((p) => <span key={p.ta}>{p.ta} <span className="small">({p.roman})</span><br /></span>)}
      </div>
      <button className="primary" onClick={() => { setUnit(null); setFinished(false); }}>Back to path</button>
    </div></section></main>
  );

  if (unit && ex) return (
    <main className="app"><section className="screen active">
      <div className="top"><button className="pill" onClick={() => setUnit(null)}>✕</button>
        <div className="stats"><span className="pill">❤️ {progress.hearts}</span></div></div>
      <div className="progress"><div className="bar" style={{ width: `${(step / exercises.length) * 100}%` }} /></div>
      <div className="card">
        <div className="kicker">{ex.type === "learn" ? "New phrase" : ex.type === "speak" ? "Your turn to speak" : ex.type === "listen" ? "What did you hear?" : "What does this mean?"}</div>
        {ex.type !== "listen" && <><div className="phrase">{ex.ph.ta}</div>{roman && <div className="roman">{ex.ph.roman}</div>}</>}
        {(ex.type === "learn" || ex.type === "speak") && <div className="meaning">{ex.ph.en}</div>}
        <button className="listen" onClick={() => speak(ex.ph.ta)}>🔊 {ex.type === "listen" ? "Play Tamil" : "Listen"}</button>
        {ex.options && <div className="choices">{ex.options.map((o) => (
          <button key={o.en} className={"choice" + (selected === o ? " selected" : "") + (checked && o === ex.ph ? " correct" : "") + (checked && selected === o && o !== ex.ph ? " wrong" : "")}
            onClick={() => setSelected(o)}>{o.en}</button>))}
        </div>}
        {ex.type === "speak" && <><button className="mic" onClick={() => record(ex.ph)}>🎙️</button>
          <p className="small">{heard || "Tap the mic and repeat the phrase. Sarvam will transcribe what it hears."}</p></>}
        {ex.type === "learn" && <p className="small">Say it out loud once. Mixing English is okay — we start where you are.</p>}
      </div>
    </section>
    <div className="footer"><div className={"feedback " + (feedback.startsWith("Not") || feedback.startsWith("Try") ? "bad" : "good")}>{feedback}</div>
      <button className="primary" disabled={!checked && !canCheck} onClick={check}>{checked ? "Continue" : ex.type === "learn" ? "Got it" : "Check"}</button></div>
    </main>
  );

  return (
    <main className="app"><section className="screen active">
      <div className="top"><div className="logo">Pesalam<span>.</span></div>
        <div className="stats"><span className="pill">🔥 1</span><span className="pill">⭐ {progress.xp}</span><span className="pill">❤️ {progress.hearts}</span></div></div>
      <div className="hero"><h1>Understand Amma.<br />Answer in Tamil.</h1>
        <p>Five minutes a day for Tamil diaspora learners who understand family Tamil but reply in English.</p></div>
      <div className="mission"><b>📞 Sunday family mission</b><br />Call Paatti and use your 3 ready lines. No perfect Tamil needed — just start.</div>
      <label className="toggle"><input type="checkbox" checked={roman} onChange={(e) => setRoman(e.target.checked)} /> Show romanised Tamil (Tanglish)</label>
      <div className="path">
        {UNITS.map((u) => (
          <div key={u.id} style={{ display: "contents" }}>
            <div className="unit"><h2>{u.title}</h2><p>{u.sub}</p></div>
            {u.phrases.map((ph, j) => (
              <button key={ph.ta} className={"node offset" + ((j % 3) + 1) + (progress.done.includes(u.id) ? " done" : "")} onClick={() => start(u)}>
                {progress.done.includes(u.id) ? "✓" : u.icon}<small>{ph.roman.split(" ")[0]}</small>
              </button>
            ))}
          </div>
        ))}
      </div>
    </section>
    <nav className="nav"><span className="active">🏠 Learn</span><span>🎙️ Speak</span><span>📞 Family</span><span>👤 Profile</span></nav>
    </main>
  );
}
