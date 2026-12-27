import React, { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { advance, browserEngine, route } from "../lib/move";
import { balance, changeCart, cook, goods, missions, ready, recipe } from "../lib/activities";
import { challenges, coins, companion, decorate, decor, levels, localDateKey, win,
  type Challenge, type ProgressState } from "../lib/progress";
import { PALETTE as p } from "../lib/theme";
import { useT } from "./HomeLanguage";

export type GameProps = {
  state: ProgressState;
  update: React.Dispatch<React.SetStateAction<ProgressState>>;
};

function Key({label, tap, selected=false}: { label: string; tap: () => void; selected?: boolean }) {
  const t = useT();
  return <Pressable accessibilityRole="button" accessibilityState={{selected}} onPress={tap}
    style={({pressed}) => [s.key, selected && {backgroundColor:p.indigo}, pressed && {opacity:0.65}]}>
    <Text style={[s.label, selected && {color:p.white}]}>{t(label)}</Text>
  </Pressable>;
}

function Voice({command}: {command: (value: string) => void}) {
  const t = useT();
  const [engine, setEngine] = useState<Awaited<ReturnType<typeof browserEngine>>>();
  const [listening, setListening] = useState(false);
  const [error, setError] = useState(false);
  const current = useRef<InstanceType<NonNullable<typeof engine>> | null>(null);
  useEffect(() => {
    let mounted = true;
    browserEngine().then(e => { if (mounted) setEngine(() => e); });
    return () => {
      mounted = false;
      const mic = current.current;
      current.current = null;
      mic?.abort();
    };
  }, []);
  if (!engine || error) return <Text style={s.note}>{t("Local voice unavailable · Say it aloud and tap. Mic off.")}</Text>;
  function listen() {
    if (!engine || current.current) return;
    try {
      const mic = new engine();
      mic.processLocally = true;
      if (mic.processLocally !== true) throw Error();
      mic.lang = "ta-IN";
      current.current = mic;
      mic.onresult = e => {
        if (current.current === mic) command(e.results[0]?.[0]?.transcript ?? "");
      };
      mic.onerror = () => {
        if (current.current === mic) { current.current = null; setError(true); }
      };
      mic.onend = () => {
        if (current.current === mic) { current.current = null; setListening(false); }
      };
      mic.start();
      setListening(true);
    } catch { current.current = null; setError(true); }
  }
  return <Key label={listening ? "Stop listening" : "Use mic once · on-device Tamil"} tap={() => {
    if (!listening) return listen();
    const mic = current.current;
    current.current = null;
    mic?.abort();
    setListening(false);
  }} />;
}

const modes = ["Move","Market","Cook","Family","Village"] as const;
type Mode = typeof modes[number];

export function Activities({state,update}: GameProps) {
  const t = useT();
  const [mode, open] = useState<Mode | null>(null);
  const v = state.village;
  return <View style={s.panel}>
    <Text style={s.title}>{t(companion(state))} {t("Kili")} · 🪙 {coins(state)}</Text>
    <Text style={s.note}>{state.adventure.pieces + v.wins.length}/14 {t("discoveries")} · {t("First wins earn 10 coins each")}</Text>
    <View style={s.row}>{levels.map(level => <Key key={level} label={level} selected={level === v.level}
      tap={() => update(old => ({...old, village:{...old.village,level}}))} />)}</View>
    <Text style={s.note}>{t(v.level === "Guided" ? "Picture and English hints" : v.level === "Explorer" ? "More choices with English clues" : "Tamil practice with fewer hints")}</Text>
    {mode ? <>
      <Key label="← All activities" tap={() => open(null)} />
      <Round key={mode} mode={mode} state={state} update={update} />
    </> : <View style={s.row}>{modes.map(m =>
      <Key key={m} label={m === "Family" ? "Family " + v.wins.filter(w => w.startsWith("Family")).length + "/3" :
        (m === "Move" ? "Speak to Move" : m === "Cook" ? "Cook with Paatti" : m) +
        (v.wins.some(w => w === m) ? " ✓" : "")} tap={() => open(m)} />
    )}</View>}
    {v.owned.length > 0 && <Text style={s.title}>{v.plots.map(x => x || "▫️").join("  ")}</Text>}
  </View>;
}

function Round({mode,state,update}: GameProps & {mode: Mode}) {
  const t = useT();
  const [step, setStep] = useState(0);
  const [cart, setCart] = useState([0,0,0]);
  const [message, tell] = useState("");
  const [result, done] = useState("");
  const [plot, select] = useState(0);
  const [confirm, ask] = useState(false);
  const v = state.village;
  const guided = v.level === "Guided";
  const hard = v.level === "Challenge";
  const finish = (id: Challenge) => {
    const family = id.startsWith("Family");
    done(v.wins.includes(id) ? "Practice complete!" : "+" + (family ? 75 : 30) + " XP · +10 coins");
    update(old => win(old,id,localDateKey()));
  };
  function move(cmd: string) {
    const next = advance(step,cmd);
    if (next === step) return tell("Try another command.");
    tell(route[step][0] + " ✓");
    if (next === route.length) finish("Move");
    else setStep(next);
  }
  if (result) return <>
    <Text style={s.title}>அருமை! {t(result)}</Text>
    <Key label={mode === "Family" ? "More family missions" : "Play again"} tap={() => {
      setStep(0); ask(false); tell(""); done(""); setCart([0,0,0]);
    }} />
  </>;
  const mission = missions[step];
  return <>
    {mode === "Move" && <>
      <Text style={s.title}>{t("Speak to Move")} · {step+1}/6</Text>
      <View style={s.row}>{route.map(([cmd,,icon],i) =>
        <Text key={cmd} style={s.label}>{i === step ? "🦜" : i < step ? "✓" : icon}</Text>)}</View>
      <Text style={s.title}>{route[step][2]} {t(route[step][1])}</Text>
      <Voice key={step} command={move} />
      <View style={s.row}>{[3,0,5,2,4,1].filter(i => !guided || (i-step+6)%6 < 3).map(i =>
        <Key key={i} label={route[i][0] + (guided ? " · "+route[i][2] : "")} tap={() => move(route[i][0])} />)}</View>
    </>}
    {mode === "Market" && <>
      <Text style={s.title}>என்ன வேண்டும்? · {t(`₹${balance(cart)} left`)}</Text>
      <Text style={s.note}>{t("Use ₹100 in play money. Buy exactly what Kili asks for.")}</Text>
      {goods.map((g,i) => <View key={g.name}>
        <Text style={s.label}>{g.request}</Text>
        <View style={s.row}>
          <Key label={"− "+g.icon} tap={() => { setCart(changeCart(cart,i,-1)); tell(""); }} />
          <Text style={s.label}>₹{g.price} × {cart[i]}{hard ? "" : " / "+g.target}</Text>
          <Key label={"+ "+g.icon} tap={() => {
            const next = changeCart(cart,i,1);
            tell(next === cart ? "Remove something first." : ""); setCart(next);
          }} />
        </View>
      </View>)}
      <Key label="Checkout" tap={() => ready(cart) ? finish("Market") : tell("Check the quantities again.")} />
    </>}
    {mode === "Cook" && <>
      <Text style={s.title}>👵 {t("Sweet Pongal")} · {step+1}/5</Text>
      <Text style={s.label}>{recipe[step][0]} {hard ? "" : t(recipe[step][2])}</Text>
      <Text style={s.title}>🍲 {recipe.slice(0,step).map(r => r[1]).join(" ")}</Text>
      <View style={s.row}>{[2,0,4,1,3].map(i => <Key key={i} label={recipe[i][1] + (guided ? " "+t(recipe[i][2]) : "")}
        tap={() => {
          const next = cook(step,recipe[i][1]);
          if (next === step) return tell("Check Paatti’s instruction again.");
          tell("");
          if (next === recipe.length) finish("Cook");
          else setStep(next);
        }} />)}</View>
    </>}
    {mode === "Family" && <>
      <Text style={s.title}>{t("Try it with family")}</Text>
      {!confirm && <View style={s.row}>{missions.map(([name],i) =>
        <Key key={name} label={name + (v.wins.includes(challenges[i+3]) ? " ✓" : "")}
          selected={step === i} tap={() => setStep(i)} />)}</View>}
      <Text style={s.label}>{mission[1]}</Text>
      <Text style={s.note}>{t(confirm ? "Hand the device to a parent. Did you practise together?" : mission[2])}</Text>
      {confirm ? <>
        <Key label="Parent · Yes, we did" tap={() => finish(challenges[step+3])} />
        <Key label="Practise again" tap={() => ask(false)} />
      </> : <Key label="Ask a parent to confirm" tap={() => ask(true)} />}
    </>}
    {mode === "Village" && <>
      <Text style={s.note}>{t("Select a plot, then buy or move a decoration. Replaced items stay yours.")}</Text>
      <View style={s.row}>{v.plots.map((item,i) => <Key key={i} label={String(i+1)+" "+(item || "▫️")}
        selected={plot === i} tap={() => { select(i); tell(""); }} />)}</View>
      <View style={s.row}>{[...decor,""].map(item => <Key key={item}
        label={item ? item + (v.owned.includes(item) ? " Move" : " Buy · 10") : "Clear plot"}
        tap={() => {
          if (item && !v.owned.includes(item) && coins(state)<10) return tell("Win a new activity for 10 coins.");
          update(old => decorate(old,item,plot)); tell("");
        }} />)}</View>
    </>}
    {!!message && <Text accessibilityLiveRegion="polite" style={s.note}>{t(message)}</Text>}
  </>;
}

const s = StyleSheet.create({
  panel:{padding:10,gap:10,backgroundColor:p.ivory,borderRadius:16},
  key:{minHeight:46,minWidth:46,padding:9,justifyContent:"center",backgroundColor:p.white,borderRadius:12,borderBottomWidth:3,borderColor:p.goldBorder,maxWidth:"100%"},
  row:{flexDirection:"row",alignItems:"center",justifyContent:"center",flexWrap:"wrap",gap:7},
  title:{fontWeight:"900",fontSize:18,textAlign:"center",color:p.maroonDark},
  label:{fontWeight:"700",fontSize:16,color:p.indigoDark,textAlign:"center"},
  note:{fontSize:14,color:p.inkMuted,textAlign:"center"},
});
