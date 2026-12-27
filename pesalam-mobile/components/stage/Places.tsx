import React, { useEffect, useRef } from "react";
import { Animated, Easing, Platform, View } from "react-native";
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from "react-native-svg";

export const STAGE_W = 360, STAGE_H = 300, FLOOR = 278;
export type PlaceId = "thinnai" | "home" | "dining" | "call" | "street" | "temple" | "market" | "clothes" | "grocery" | "pharmacy" | "auto" | "ride" | "bus" | "station" | "hotel" | "teashop" | "clinic"
  | "Keezhadi" | "Kurinji" | "Mullai" | "Marutham" | "Neythal" | "Paalai" | "Sangam";
const native = Platform.OS !== "web";

/* ---- pieces used in many places ---- */
const Sky = ({ id, top, low, h = STAGE_H }: { id: string; top: string; low: string; h?: number }) => <G>
  <Defs><LinearGradient id={id} x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor={top} /><Stop offset="1" stopColor={low} /></LinearGradient></Defs>
  <Rect width={STAGE_W} height={h} fill={`url(#${id})`} />
</G>;
function Gopuram({ x, y, k = 1, color = "#C98A4B" }: { x: number; y: number; k?: number; color?: string }) {
  const tiers = [0, 1, 2, 3, 4, 5];
  return <G transform={`translate(${x} ${y}) scale(${k})`}>
    <Rect x={-34} y={-26} width={68} height={26} fill={color} /><Path d="M-9 0V-17Q0 -25 9 -17V0Z" fill="#5B2F1C" />
    {tiers.map((t) => { const w = 60 - t * 8, ty = -26 - t * 12; return <G key={t}>
      <Path d={`M${-w / 2 - 2} ${ty}L${-w / 2 + 3} ${ty - 11}H${w / 2 - 3}L${w / 2 + 2} ${ty}Z`} fill={t % 2 ? color : "#DBA45F"} />
      {Array.from({ length: 5 - (t >> 1) }, (_, i) => <Circle key={i} cx={(i - (4 - (t >> 1)) / 2) * (w / 6)} cy={ty - 5} r={2.3} fill={["#1B7A78", "#9E2135", "#F6E3B5"][(i + t) % 3]} />)}
    </G>; })}
    <Path d="M-11 -98Q0 -112 11 -98Z" fill="#9E2135" />{[-7, 0, 7].map((i) => <Path key={i} d={`M${i} -103V-112`} stroke="#F2C14E" strokeWidth={2.6} strokeLinecap="round" />)}
  </G>;
}
const Palm = ({ x, y, k = 1 }: { x: number; y: number; k?: number }) => <G transform={`translate(${x} ${y}) scale(${k})`}>
  <Path d="M-3 0Q4 -45 0 -88L6 -88Q12 -44 6 0Z" fill="#8A6037" />
  <Path d="M3 -88Q-20 -104 -36 -82Q-16 -90 3 -84ZM3 -88Q26 -106 42 -82Q22 -90 3 -84ZM3 -88Q-12 -118 -30 -110Q-8 -106 3 -86ZM3 -88Q18 -118 36 -110Q14 -106 3 -86ZM3 -88Q-22 -84 -26 -62Q-12 -80 4 -84ZM3 -88Q28 -84 32 -62Q18 -80 4 -84Z" fill="#2B8A54" stroke="#1D613B" strokeWidth={1} />
  <Circle cx={0} cy={-83} r={4} fill="#C58106" /><Circle cx={7} cy={-82} r={4} fill="#B26F08" />
</G>;
const Tree = ({ x, y, k = 1, leaf = "#2F8F57" }: { x: number; y: number; k?: number; leaf?: string }) => <G transform={`translate(${x} ${y}) scale(${k})`}>
  <Path d="M-6 0Q-2 -30 -8 -50H8Q3 -30 8 0Z" fill="#7B5230" /><G fill={leaf}><Circle cx={-18} cy={-56} r={20} /><Circle cx={16} cy={-58} r={22} /><Circle cx={-2} cy={-76} r={23} /></G><Circle cx={-8} cy={-80} r={9} fill="#ffffff" opacity={0.12} />
</G>;
const Pot = ({ x, y, k = 1, c = "#B5532B" }: { x: number; y: number; k?: number; c?: string }) => <G transform={`translate(${x} ${y}) scale(${k})`}>
  <Path d="M-8 -26H8L6 -21Q18 -16 15 -5Q11 0 0 0Q-11 0 -15 -5Q-18 -16 -6 -21Z" fill={c} /><Path d="M-14 -10Q0 -6 14 -10" stroke="#F6E3B5" strokeWidth={1.6} fill="none" strokeDasharray="2 3" />
</G>;
const Kolam = ({ x, y, k = 1 }: { x: number; y: number; k?: number }) => <G transform={`translate(${x} ${y}) scale(${k} ${k * 0.34})`} stroke="#fff" strokeWidth={2.4} fill="none">
  {[0, 45, 90, 135].map((a) => <Ellipse key={a} cx={0} cy={0} rx={34} ry={12} transform={`rotate(${a})`} />)}<Circle cx={0} cy={0} r={38} strokeDasharray="1 8" strokeLinecap="round" strokeWidth={5} /><Circle cx={0} cy={0} r={5} fill="#D9573F" />
</G>;
const Leaves = ({ x, y, w }: { x: number; y: number; w: number }) => <G><Path d={`M${x} ${y}Q${x + w / 2} ${y + 10} ${x + w} ${y}`} stroke="#8C5F12" strokeWidth={2} fill="none" />
  {Array.from({ length: Math.floor(w / 11) }, (_, i) => { const lx = x + 6 + i * 11, ly = y + 1 + Math.sin(((lx - x) / w) * Math.PI) * 5; return <Path key={i} d={`M${lx} ${ly}Q${lx - 5} ${ly + 9} ${lx} ${ly + 16}Q${lx + 5} ${ly + 9} ${lx} ${ly}Z`} fill={i % 3 === 1 ? "#F2A918" : "#2B8A54"} />; })}</G>;
const Lamp = ({ x, y, k = 1 }: { x: number; y: number; k?: number }) => <G transform={`translate(${x} ${y}) scale(${k})`} fill="#D9A035" stroke="#8C5F12" strokeWidth={1.2}>
  <Path d="M-15 0Q0 -9 15 0Z" /><Rect x={-3} y={-52} width={6} height={48} rx={3} /><Ellipse cx={0} cy={-26} rx={7} ry={4} /><Path d="M-15 -56Q0 -44 15 -56Q0 -60 -15 -56Z" /><Path d="M0 -60L3 -70L0 -76L-3 -70Z" />
</G>;
const Pillar = ({ x, y, h, c = "#7B3F1E" }: { x: number; y: number; h: number; c?: string }) => <G><Rect x={x - 6} y={y - h} width={12} height={h} fill={c} /><Rect x={x - 6} y={y - h} width={4} height={h} fill="#ffffff" opacity={0.16} /><Rect x={x - 11} y={y - h} width={22} height={9} rx={2} fill="#5B2C13" /><Rect x={x - 10} y={y - 10} width={20} height={10} rx={2} fill="#C9B79A" /></G>;
const Ground = ({ y, c, c2 }: { y: number; c: string; c2: string }) => <G><Rect y={y} width={STAGE_W} height={STAGE_H - y} fill={c} /><Path d={`M0 ${y + 16}Q90 ${y + 8} 180 ${y + 18}T360 ${y + 14}V300H0Z`} fill={c2} /></G>;
const Shelves = ({ y, rows, items }: { y: number; rows: number; items: (x: number, y: number, i: number) => React.ReactNode }) => <G>{Array.from({ length: rows }, (_, r) => <G key={r}>
  <Rect x={16} y={y + r * 44} width={328} height={5} rx={2} fill="#7B4A25" />{Array.from({ length: 11 }, (_, i) => <G key={i}>{items(32 + i * 30, y + r * 44, i + r * 4)}</G>)}</G>)}</G>;
const COLORS = ["#9E2135", "#2A5487", "#F2A918", "#2B8A54", "#6F3D8A", "#D9572B", "#1B7A78"];
const House = ({ x, y, k = 1, wall = "#F3D9A6" }: { x: number; y: number; k?: number; wall?: string }) => <G transform={`translate(${x} ${y}) scale(${k})`}><Rect x={-34} y={-42} width={68} height={42} fill={wall} /><Path d="M-44 -40L-26 -66H26L44 -40Z" fill="#B5532B" /><Path d="M-38 -48H38M-32 -56H32" stroke="#8F3D1B" strokeWidth={2} /><Rect x={-8} y={-28} width={16} height={28} fill="#6B3B1D" /><Rect x={-27} y={-30} width={12} height={12} fill="#6FA8B5" stroke="#6B3B1D" strokeWidth={2} /><Rect x={15} y={-30} width={12} height={12} fill="#6FA8B5" stroke="#6B3B1D" strokeWidth={2} /></G>;
const Room = ({ wall, low, floor = "#A8482E" }: { wall: string; low: string; floor?: string }) => <G><Rect width={STAGE_W} height={232} fill={wall} /><Rect y={180} width={STAGE_W} height={52} fill={low} /><Rect y={178} width={STAGE_W} height={4} fill="#00000022" /><Rect y={232} width={STAGE_W} height={68} fill={floor} />
  {[0, 1, 2, 3, 4, 5, 6].map((i) => <Path key={i} d={`M${180 + (i - 3) * 50} 232L${180 + (i - 3) * 110} 300`} stroke="#00000018" strokeWidth={2} />)}<Path d="M0 252H360M0 276H360" stroke="#00000018" strokeWidth={2} /></G>;

/* ---- the places ---- */
function drawBack(place: PlaceId): React.ReactNode {
  switch (place) {
    case "thinnai": return <G>
      <Sky id="dusk" top="#F7A85B" low="#FFE9BE" /><Circle cx={70} cy={96} r={26} fill="#FFF1C4" /><Path d="M0 200Q60 150 130 190T360 180V240H0Z" fill="#8DB273" />
      <Gopuram x={42} y={204} k={0.9} /><Palm x={176} y={226} k={0.95} /><Ground y={226} c="#D9A366" c2="#C98D50" />
      <Rect x={196} y={88} width={164} height={150} fill="#F6DDAE" /><Rect x={196} y={206} width={164} height={32} fill="#B5532B" />
      {/* carved door */}<Rect x={262} y={118} width={62} height={114} fill="#5B2C13" /><Rect x={268} y={124} width={50} height={108} fill="#3A1B0C" /><Path d="M268 124H290V232H268Z" fill="#8A4B22" /><Path d="M273 132H285V160H273ZM273 168H285V200H273Z" stroke="#D9A035" strokeWidth={1.6} fill="none" /><Leaves x={258} y={112} w={70} />
      <Path d="M172 92L206 46H360V92Z" fill="#B5532B" />{[56, 68, 80].map((y) => <Path key={y} d={`M${200 - (y - 46) * 0.7} ${y}H360`} stroke="#8F3D1B" strokeWidth={2} strokeDasharray="10 3" />)}
      <Pillar x={208} y={238} h={146} /><Rect x={186} y={234} width={174} height={10} fill="#C9B79A" /><Kolam x={150} y={268} /><Pot x={342} y={236} k={0.9} />
      {/* tulsi */}<Path d="M20 244H52L48 262H24Z" fill="#C9583A" /><Circle cx={30} cy={236} r={9} fill="#3E9B5E" /><Circle cx={42} cy={233} r={10} fill="#2B8A54" />
    </G>;
    case "home": case "dining": return <G>
      <Room wall="#F9E3B4" low="#C96A3D" /><Rect x={0} y={0} width={360} height={14} fill="#6B3B1D" /><Rect x={110} y={0} width={10} height={24} fill="#6B3B1D" /><Rect x={250} y={0} width={10} height={24} fill="#6B3B1D" />
      <Rect x={34} y={58} width={74} height={84} fill="#8FD0DD" stroke="#6B3B1D" strokeWidth={6} /><Path d="M37 128Q70 104 105 124V139H37Z" fill="#6FAE66" /><Gopuram x={72} y={132} k={0.46} />{[52, 71, 90].map((x) => <Path key={x} d={`M${x} 58V142`} stroke="#6B3B1D" strokeWidth={3} />)}
      <Leaves x={140} y={34} w={90} />
      {/* family pictures */}<Rect x={146} y={70} width={34} height={42} fill="#FFF6E3" stroke="#D9A035" strokeWidth={4} /><Circle cx={163} cy={86} r={7} fill="#B47A52" /><Path d="M152 109Q163 92 174 109Z" fill="#9E2135" /><Rect x={192} y={76} width={34} height={34} fill="#FFF6E3" stroke="#D9A035" strokeWidth={4} /><Circle cx={203} cy={90} r={5} fill="#A5683F" /><Circle cx={215} cy={91} r={5} fill="#B9794F" /><Path d="M197 108Q209 90 222 108Z" fill="#1B7A78" />
      {/* shelf of brass */}<Rect x={262} y={104} width={84} height={6} fill="#7B4A25" /><Pot x={280} y={104} k={0.85} c="#D9A035" /><Pot x={308} y={104} k={1} c="#D9A035" /><Pot x={334} y={104} k={0.75} c="#D9A035" />
      <Pillar x={20} y={236} h={222} /><Lamp x={332} y={250} k={1.05} />
      {place === "home" ? <G><Path d="M180 14V168M268 14V168" stroke="#8C7A5A" strokeWidth={3} strokeDasharray="5 3" /><Rect x={168} y={166} width={112} height={11} rx={4} fill="#8A4B22" /><Rect x={174} y={158} width={100} height={9} rx={4} fill="#9E2135" /></G> : null}
      <Ellipse cx={180} cy={272} rx={120} ry={16} fill="#1B7A78" /><Ellipse cx={180} cy={272} rx={104} ry={12} fill="none" stroke="#F2C14E" strokeWidth={2.5} strokeDasharray="7 5" />
    </G>;
    case "call": return <G>
      {/* two homes, one phone line */}<Rect width={180} height={300} fill="#23395B" /><Rect x={20} y={48} width={120} height={104} fill="#0F1D33" stroke="#5C7BA6" strokeWidth={5} />
      {[[28, 60], [48, 46], [72, 74], [94, 54], [114, 66]].map(([x, h], i) => <G key={x}><Rect x={x} y={149 - h} width={18} height={h} fill={i % 2 ? "#35527F" : "#2C4468"} />{[0, 1, 2].map((r) => <Rect key={r} x={x + 5} y={156 - h + r * 14} width={7} height={6} fill="#FFD98A" opacity={(i + r) % 2 ? 0.9 : 0.35} />)}</G>)}<Circle cx={120} cy={66} r={9} fill="#FFF1C4" />
      <Rect y={236} width={180} height={64} fill="#16263F" /><Rect x={16} y={190} width={76} height={34} rx={8} fill="#6F3D8A" /><Rect x={10} y={212} width={88} height={26} rx={8} fill="#5A2F72" />
      <Rect x={180} width={180} height={236} fill="#F9E3B4" /><Rect x={180} y={186} width={180} height={50} fill="#C96A3D" /><Rect x={180} y={236} width={180} height={64} fill="#A8482E" /><Rect x={204} y={62} width={64} height={70} fill="#F7A85B" stroke="#6B3B1D" strokeWidth={5} /><Gopuram x={236} y={128} k={0.44} /><Leaves x={196} y={40} w={150} /><Lamp x={338} y={248} />
      <Path d="M172 0Q188 40 174 80T182 160T174 230T180 300" stroke="#F2A918" strokeWidth={6} fill="none" />
    </G>;
    case "street": case "auto": return <G>
      <Sky id="day" top="#7CC7E8" low="#FDF1CF" /><Path d="M0 190Q80 156 170 184T360 172V240H0Z" fill="#9CC77F" /><Gopuram x={300} y={212} k={1.05} /><House x={54} y={226} /><House x={146} y={222} k={0.85} wall="#CBE3DC" /><Tree x={224} y={228} k={0.95} />
      <Ground y={224} c="#CFA574" c2="#BD9060" /><Path d="M0 262H360" stroke="#F6E3B5" strokeWidth={3} strokeDasharray="22 16" /><Rect x={98} y={214} width={4} height={12} fill="#6B3B1D" />
    </G>;
    case "ride": return <G><Sky id="ride" top="#7CC7E8" low="#FDF1CF" /></G>;
    case "temple": return <G>
      <Sky id="fest" top="#5B2A6E" low="#F58E52" /><Circle cx={60} cy={60} r={18} fill="#FFF1C4" /><Gopuram x={184} y={226} k={1.75} /><Rect y={196} width={360} height={34} fill="#A8623A" />{Array.from({ length: 12 }, (_, i) => <Rect key={i} x={i * 30 + 6} y={196} width={18} height={34} fill={i % 2 ? "#9E2135" : "#F6E3B5"} />)}
      <Ground y={228} c="#D08C55" c2="#BC7741" /><Leaves x={0} y={20} w={180} /><Leaves x={180} y={20} w={180} /><Kolam x={180} y={272} k={1.3} /><Lamp x={26} y={250} /><Lamp x={334} y={250} />
    </G>;
    case "market": return <G>
      <Sky id="mkt" top="#8BD0EA" low="#FFF1CC" /><Gopuram x={52} y={206} k={0.8} /><House x={132} y={212} k={0.8} /><Palm x={344} y={226} k={1.1} /><Ground y={222} c="#D9A366" c2="#C98D50" />
      <Rect x={186} y={86} width={5} height={150} fill="#6B3B1D" /><Rect x={346} y={86} width={5} height={150} fill="#6B3B1D" /><Rect x={192} y={110} width={154} height={90} fill="#7B4A25" opacity={0.35} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <Path key={i} d={`M${178 + i * 26} 62H${204 + i * 26}V92Q${191 + i * 26} 104 ${178 + i * 26} 92Z`} fill={i % 2 ? "#FFF6E3" : "#C9382E"} />)}
      <G fill="#F2C64A">{[0, 1, 2, 3, 4].map((i) => <Path key={i} d={`M${212 + i * 5} ${108 + i * 7}q-7 10 2 16q7 -4 5 -14z`} />)}</G>
    </G>;
    case "clothes": return <G>
      <Room wall="#FCE8D2" low="#D99A8A" floor="#8D5A4A" /><Rect y={26} width={360} height={5} fill="#8C5F12" />{Array.from({ length: 12 }, (_, i) => <G key={i}><Path d={`M${18 + i * 29} 28V40`} stroke="#8C5F12" strokeWidth={2} /><Path d={i % 3 === 2 ? `M${8 + i * 29} 42H${29 + i * 29}V122H${8 + i * 29}Z` : `M${10 + i * 29} 42L${4 + i * 29} 56L${10 + i * 29} 60V96H${27 + i * 29}V60L${32 + i * 29} 56L${27 + i * 29} 42Q${18 + i * 29} 50 ${10 + i * 29} 42Z`} fill={COLORS[i % 7]} />{i % 3 === 2 && <Path d={`M${8 + i * 29} 114H${29 + i * 29}`} stroke="#F2C14E" strokeWidth={5} />}</G>)}
      <Shelves y={176} rows={1} items={(x, y, i) => <G>{[0, 1, 2].map((n) => <Rect key={n} x={x - 11} y={y - 8 - n * 8} width={22} height={7} rx={2} fill={COLORS[(i + n) % 7]} />)}</G>} />
    </G>;
    case "grocery": return <G>
      <Room wall="#EAD9A8" low="#B98C4C" floor="#7B5A3A" /><Shelves y={66} rows={3} items={(x, y, i) => i % 3 === 0 ? <G><Rect x={x - 9} y={y - 25} width={18} height={25} rx={4} fill="#DDEDEE" stroke="#8FA9A8" /><Rect x={x - 9} y={y - 14} width={18} height={14} rx={3} fill={COLORS[i % 7]} /><Rect x={x - 7} y={y - 30} width={14} height={6} rx={2} fill="#9E2135" /></G> : i % 3 === 1 ? <Rect x={x - 10} y={y - 27} width={20} height={27} rx={2} fill={COLORS[i % 7]} /> : <Path d={`M${x - 9} ${y}Q${x - 14} ${y - 20} ${x - 5} ${y - 24}H${x + 5}Q${x + 14} ${y - 20} ${x + 9} ${y}Z`} fill="#F1E4C3" stroke="#B9A06B" />} /><Leaves x={90} y={14} w={180} />
    </G>;
    case "pharmacy": return <G>
      <Room wall="#E3F3EE" low="#8CC4B4" floor="#6E8F88" /><Rect x={150} y={8} width={60} height={26} rx={6} fill="#2B8A54" /><Path d="M180 12V30M171 21H189" stroke="#fff" strokeWidth={6} />
      <Shelves y={80} rows={3} items={(x, y, i) => i % 2 ? <G><Rect x={x - 7} y={y - 21} width={14} height={21} rx={3} fill={["#B5622E", "#FFFFFF", "#2A5487"][i % 3]} stroke="#00000022" /><Rect x={x - 5} y={y - 26} width={10} height={6} rx={2} fill="#F7F1E3" stroke="#00000033" /></G> : <G><Rect x={x - 11} y={y - 13} width={22} height={13} rx={1} fill="#fff" stroke="#9DB8B1" /><Rect x={x - 11} y={y - 13} width={22} height={4} fill={COLORS[i % 7]} /></G>} />
    </G>;
    case "bus": return <G>
      <Rect width={360} height={300} fill="#D9E6E1" /><Rect y={0} width={360} height={26} fill="#2B8A54" /><Rect y={150} width={360} height={90} fill="#3E9B6B" /><Rect y={238} width={360} height={62} fill="#6B6A63" /><Path d="M0 256H360M0 280H360" stroke="#00000022" strokeWidth={3} />
      <Rect y={38} width={360} height={5} fill="#C9A24A" />{[60, 130, 200, 270].map((x) => <G key={x}><Path d={`M${x} 42V58`} stroke="#8C7A5A" strokeWidth={3} /><Path d={`M${x - 8} 72Q${x} 50 ${x + 8} 72Z`} stroke="#C9382E" strokeWidth={4} fill="none" /></G>)}
      {[20, 110, 290].map((x) => <G key={x}><Rect x={x} y={166} width={62} height={54} rx={9} fill="#9E2135" /><Rect x={x - 4} y={208} width={70} height={20} rx={7} fill="#7A1628" /><Rect x={x + 6} y={228} width={6} height={22} fill="#4A4A46" /><Rect x={x + 50} y={228} width={6} height={22} fill="#4A4A46" /></G>)}
    </G>;
    case "station": return <G>
      <Sky id="stn" top="#8EC9E6" low="#FBEFD0" /><Rect y={70} width={360} height={118} fill="#2A5487" /><Rect y={70} width={360} height={16} fill="#1A385C" /><Rect y={150} width={360} height={9} fill="#F2C14E" />
      {[14, 74, 134, 254, 314].map((x) => <Rect key={x} x={x} y={98} width={44} height={36} rx={4} fill="#CFE6EE" stroke="#1A385C" strokeWidth={3} />)}<Rect x={194} y={94} width={46} height={92} rx={3} fill="#1A385C" />
      <Rect y={188} width={360} height={36} fill="#5A5148" /><Rect y={224} width={360} height={76} fill="#C9B79A" /><Rect y={224} width={360} height={9} fill="#F2C14E" /><Path d="M0 0H360V34L340 46H20L0 34Z" fill="#9E2135" />{[40, 320].map((x) => <Pillar key={x} x={x} y={262} h={220} c="#5C6B78" />)}
      <Rect x={134} y={48} width={92} height={24} rx={4} fill="#F2C14E" stroke="#332218" strokeWidth={2} /><Path d="M146 60H214" stroke="#332218" strokeWidth={5} strokeDasharray="12 4" />
    </G>;
    case "hotel": return <G>
      <Room wall="#FFE9C7" low="#2B8A54" floor="#7E5B45" /><Rect x={24} y={42} width={128} height={86} rx={4} fill="#20362B" stroke="#8A4B22" strokeWidth={6} />{[60, 76, 92, 108].map((y, i) => <Path key={y} d={`M38 ${y}H${98 - i * 6}M118 ${y}H138`} stroke="#F6E3B5" strokeWidth={4} strokeLinecap="round" strokeDasharray="13 4" />)}
      <Rect x={214} y={46} width={120} height={110} fill="#5B2C13" /><Rect x={222} y={54} width={104} height={102} fill="#2B1710" /><Rect x={222} y={128} width={104} height={28} fill="#8C7A6A" /><Ellipse cx={256} cy={126} rx={27} ry={6} fill="#332B27" /><Ellipse cx={256} cy={124} rx={22} ry={4} fill="#E9B65C" /><Pot x={304} y={128} c="#C7CED4" /><Leaves x={0} y={16} w={360} />
    </G>;
    case "teashop": return <G>
      <Sky id="tea" top="#F9B777" low="#FFF0CF" /><Tree x={44} y={226} k={1.4} /><Gopuram x={128} y={212} k={0.66} /><Ground y={224} c="#C99A68" c2="#B78554" />
      <Rect x={184} y={82} width={176} height={152} fill="#3E7C8C" /><Path d="M170 86L196 52H360V86Z" fill="#8B9AA5" /><Path d="M182 72H360M190 62H360" stroke="#6E7D88" strokeWidth={2} /><Rect x={200} y={98} width={146} height={78} fill="#1F3E48" />
      {[212, 236, 260, 284, 308].map((x, i) => <G key={x}><Rect x={x} y={106} width={17} height={24} rx={3} fill="#E5F0F0" /><Rect x={x} y={113} width={17} height={17} rx={2} fill={["#D9A35C", "#C98D50", "#F2C64A", "#B5532B", "#E8C38A"][i]} /></G>)}<Rect x={206} y={131} width={134} height={4} fill="#7B4A25" />
    </G>;
    case "clinic": return <G>
      <Room wall="#EAF4F8" low="#BFDCE6" floor="#8FA9B3" /><Rect x={30} y={46} width={72} height={78} fill="#CFE9F5" stroke="#fff" strokeWidth={6} /><Path d="M33 104Q66 82 99 100V121H33Z" fill="#8DC08A" /><Rect x={134} y={48} width={58} height={74} rx={4} fill="#fff" stroke="#9DB8C4" strokeWidth={2} /><Circle cx={163} cy={66} r={8} fill="#E8B08A" /><Path d="M163 74V98M148 84H178M163 98L153 114M163 98L173 114" stroke="#D9573F" strokeWidth={4} strokeLinecap="round" />
      <Rect x={250} y={44} width={92} height={88} rx={5} fill="#fff" stroke="#9DB8C4" strokeWidth={2} />{[64, 86, 108].map((y) => <G key={y}><Path d={`M254 ${y + 12}H338`} stroke="#9DB8C4" strokeWidth={2} />{[0, 1, 2, 3, 4].map((i) => <Rect key={i} x={262 + i * 16} y={y - 4} width={9} height={15} rx={2} fill={COLORS[(i + y) % 7]} />)}</G>)}
      <Rect x={6} y={190} width={110} height={16} rx={5} fill="#fff" /><Rect x={8} y={204} width={106} height={10} fill="#6E98A6" /><Rect x={14} y={214} width={6} height={34} fill="#5E7681" /><Rect x={100} y={214} width={6} height={34} fill="#5E7681" /><Rect x={10} y={180} width={34} height={14} rx={6} fill="#CFE6EE" />
    </G>;
    case "Keezhadi": return <G><Sky id="kz" top="#F3B26B" low="#FFEFC8" /><Circle cx={290} cy={70} r={24} fill="#FFF3CC" /><Path d="M0 150Q90 120 190 146T360 134V230H0Z" fill="#C9B26A" /><Path d="M0 178Q120 160 230 184T360 176V204Q200 216 0 200Z" fill="#5FB0C4" /><Gopuram x={250} y={176} k={0.6} />{[30, 92, 154].map((x) => <G key={x}><Rect x={x} y={176} width={44} height={50} fill="#B5663B" /><Path d={`M${x} 188H${x + 44}M${x} 200H${x + 44}M${x} 212H${x + 44}`} stroke="#8F4A26" strokeWidth={2} /></G>)}<Palm x={330} y={222} k={0.95} /></G>;
    case "Kurinji": return <G><Sky id="kr" top="#6E8FD0" low="#E9DDF3" /><Path d="M-10 230L70 70L140 190L210 50L300 190L380 90V230Z" fill="#6F5C9E" /><Path d="M210 50L190 90L206 84L216 96L228 82Z" fill="#fff" opacity={0.8} /><Path d="M-10 236Q60 140 150 200T370 170V240H-10Z" fill="#4E8C63" /><Path d="M262 128Q256 170 266 224H290Q282 170 276 128Z" fill="#DDF1FA" />{[24, 60, 100, 160, 200, 320, 346].map((x, i) => <G key={x} fill="#8C6BD1"><Circle cx={x} cy={204 + (i % 3) * 7} r={6} /><Circle cx={x + 7} cy={209 + (i % 3) * 7} r={5} /></G>)}</G>;
    case "Mullai": return <G><Sky id="ml" top="#79B8A4" low="#E8F4CF" /><Path d="M0 180Q100 140 200 172T360 160V230H0Z" fill="#76A85F" />{[16, 80, 140, 222, 292, 350].map((x, i) => <Tree key={x} x={x} y={226 - (i % 2) * 12} k={1.2 + (i % 3) * 0.22} leaf={["#2F8F57", "#3E9B5E", "#24774A"][i % 3]} />)}{[40, 110, 180, 250, 320].map((x) => <G key={x} fill="#fff"><Circle cx={x} cy={226} r={4} /><Circle cx={x + 7} cy={222} r={3.4} /></G>)}</G>;
    case "Marutham": return <G><Sky id="mr" top="#86CDE9" low="#FFF3CE" /><Circle cx={60} cy={60} r={22} fill="#FFF1B8" /><Path d="M0 160Q120 136 240 158T360 148V180H0Z" fill="#6FA85C" /><Gopuram x={286} y={168} k={0.62} /><House x={210} y={170} k={0.6} />{[176, 192, 210].map((y, i) => <G key={y}><Rect y={y} width={360} height={20} fill={["#8CC152", "#79B244", "#66A239"][i]} />{Array.from({ length: 18 }, (_, n) => <Path key={n} d={`M${n * 21 + i * 7} ${y + 12}q-3 -9 -6 -10M${n * 21 + i * 7} ${y + 12}q0 -11 1 -13M${n * 21 + i * 7} ${y + 12}q4 -9 7 -10`} stroke="#4C8A2A" strokeWidth={1.6} fill="none" />)}</G>)}<Palm x={34} y={186} k={0.9} /></G>;
    case "Neythal": return <G><Sky id="ny" top="#4FB0DE" low="#FFE9BF" /><Circle cx={272} cy={98} r={26} fill="#FFF1B8" /><Rect y={128} width={360} height={82} fill="#2F86B8" /><Path d="M0 150q15 -8 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0M0 176q15 -8 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0" stroke="#A9DDF0" strokeWidth={3} fill="none" /><Path d="M96 140Q130 158 172 138L160 156H108Z" fill="#7B3F1E" /><Path d="M132 138V92L166 134Z" fill="#FFF6E3" /><Path d="M0 206Q90 192 190 206T360 200V240H0Z" fill="#F0D59A" /><Palm x={28} y={222} k={1.05} /></G>;
    case "Paalai": return <G><Sky id="pl" top="#F28A3E" low="#FFE1A3" /><Circle cx={180} cy={82} r={32} fill="#FFF3C4" /><Path d="M0 190Q80 140 170 184T360 158V240H0Z" fill="#E3A857" /><Path d="M0 212Q120 176 220 208T360 194V240H0Z" fill="#D59243" />{[60, 296].map((x) => <G key={x}><Path d={`M${x} 220V176M${x} 200Q${x - 16} 200 ${x - 16} 184M${x} 194Q${x + 14} 194 ${x + 14} 178`} stroke="#5E7F3A" strokeWidth={8} strokeLinecap="round" fill="none" /></G>)}</G>;
    case "Sangam": return <G><Sky id="sg" top="#F4C36B" low="#FFF2D0" /><Gopuram x={180} y={214} k={1.55} color="#C27B3D" />{[30, 92, 268, 330].map((x) => <Pillar key={x} x={x} y={230} h={196} c="#B08D57" />)}<Rect y={22} width={360} height={16} fill="#8A5A12" /><Leaves x={0} y={38} w={360} /></G>;
  }
}

/** Things that stand in front of the people: counters, tables, the auto. */
function drawFront(place: PlaceId): React.ReactNode {
  switch (place) {
    case "dining": return <G><Rect x={104} y={240} width={152} height={12} rx={5} fill="#8A4B22" /><Rect x={116} y={252} width={9} height={36} fill="#6B3B1D" /><Rect x={236} y={252} width={9} height={36} fill="#6B3B1D" /><Path d="M118 240Q150 228 182 240Z" fill="#2B8A54" /><Ellipse cx={150} cy={236} rx={22} ry={4.6} fill="#E9B65C" stroke="#C98D3A" /><Pot x={210} y={240} k={0.7} c="#D9A035" /><Rect x={228} y={226} width={13} height={14} rx={2} fill="#D9A035" /></G>;
    case "market": return <G><Rect x={196} y={236} width={164} height={52} fill="#8A4B22" /><Path d="M196 252H360M196 268H360" stroke="#6B3B1D" strokeWidth={2} />{[[216, "#D7382C"], [256, "#8E4AA0"], [296, "#4FA24A"], [336, "#F2A93B"]].map(([x, c]) => <G key={x as number}><Path d={`M${(x as number) - 18} 232H${(x as number) + 18}L${(x as number) + 13} 246H${(x as number) - 13}Z`} fill="#C99A5B" />{[-11, -4, 3, 10, -7, 0, 7].map((d, i) => <Circle key={i} cx={(x as number) + d} cy={i < 4 ? 230 : 224} r={5} fill={c as string} stroke="#00000022" />)}</G>)}</G>;
    case "clothes": case "grocery": case "pharmacy": case "station": return <G><Rect x={206} y={226} width={154} height={62} fill={place === "pharmacy" ? "#F4FAF8" : place === "station" ? "#7B4A25" : "#8A4B22"} stroke="#00000022" strokeWidth={2} /><Rect x={200} y={219} width={160} height={9} rx={3} fill={place === "pharmacy" ? "#2B8A54" : "#C98D50"} /><Path d="M222 240H344V276H222Z" fill="#00000012" /></G>;
    case "hotel": return <G><Rect x={34} y={240} width={134} height={10} rx={4} fill="#D9CDB8" /><Rect x={96} y={250} width={9} height={40} fill="#8C7A6A" /><Path d="M48 240Q92 226 136 240Z" fill="#2B8A54" /><Ellipse cx={92} cy={235} rx={26} ry={4} fill="#E9B65C" /><Rect x={146} y={224} width={12} height={16} rx={2} fill="#C7CED4" /></G>;
    case "teashop": return <G><Rect x={204} y={232} width={156} height={56} fill="#2F6573" /><Rect x={198} y={226} width={162} height={8} rx={3} fill="#C7CED4" /><Pot x={234} y={226} k={1.15} c="#C7CED4" />{[270, 288, 306].map((x) => <Path key={x} d={`M${x} 212H${x + 12}L${x + 10} 226H${x + 2}Z`} fill="#C98D50" stroke="#fff" strokeWidth={1.4} />)}<Ellipse cx={338} cy={224} rx={16} ry={5} fill="#E9A33C" /></G>;
    case "clinic": return <G><Rect x={214} y={234} width={146} height={9} rx={3} fill="#fff" stroke="#9DB8C4" /><Rect x={222} y={243} width={130} height={46} fill="#DCEAF0" /><Rect x={236} y={226} width={30} height={8} rx={1} fill="#F2C14E" /></G>;
    case "auto": return <G><Auto x={286} /></G>;
    case "ride": return <G><Auto x={180} k={1.5} /></G>;
    default: return null;
  }
}
const Auto = ({ x, k = 1 }: { x: number; k?: number }) => <G transform={`translate(${x} 292) scale(${k})`}>
  <Path d="M-66 -16V-40H-14V-34H30L42 -40H64Q72 -30 70 -14H-60Z" fill="#F2B21C" /><Path d="M-66 -26H70V-14H-62Z" fill="#2B8A54" /><Path d="M-62 -100Q-64 -110 -50 -110H34Q50 -110 60 -66L66 -40H58L46 -78Q42 -94 30 -94H-54V-40H-62Z" fill="#332B27" /><Path d="M-62 -106Q-20 -116 38 -108L44 -100H-62Z" fill="#F2B21C" />
  {[-42, 48].map((w) => <G key={w}><Circle cx={w} cy={-10} r={13} fill="#26201D" /><Circle cx={w} cy={-10} r={6} fill="#C7CED4" /></G>)}<Circle cx={67} cy={-32} r={5} fill="#FFF1B8" stroke="#8C5F12" />
</G>;

/** A strip of scenery that slides past, for riding and walking. */
const Strip = ({ kind }: { kind: "ride" | "bus" }) => <Svg width={STAGE_W * 2} height={STAGE_H} viewBox={`0 0 ${STAGE_W * 2} ${STAGE_H}`}>{[0, STAGE_W].map((dx) => <G key={dx} transform={`translate(${dx} 0)`}>
  {kind === "bus" ? <Rect width={STAGE_W} height={300} fill="#A9DDF0" /> : null}
  <Path d="M0 180Q90 150 180 180T360 180V300H0Z" fill="#9CC77F" /><Gopuram x={92} y={kind === "bus" ? 146 : 212} k={0.8} /><Palm x={196} y={kind === "bus" ? 150 : 222} k={0.9} /><House x={286} y={kind === "bus" ? 146 : 220} k={0.9} /><Rect y={218} width={STAGE_W} height={82} fill="#8C8479" /><Path d="M0 256H360" stroke="#F6E3B5" strokeWidth={4} strokeDasharray="30 30" />
</G>)}</Svg>;

function Slide({ kind }: { kind: "ride" | "bus" }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.timing(v, { toValue: -STAGE_W, duration: 5200, easing: Easing.linear, useNativeDriver: native }));
    loop.start();
    return () => loop.stop();
  }, [v]);
  return <Animated.View style={{ position: "absolute", transform: [{ translateX: v }] }}><Strip kind={kind} /></Animated.View>;
}

/** Slow, small movement so no place is ever a still picture. */
function Drift({ x, y, dx = 0, dy = 0, ms, fade = false, scale = false, children }: { x: number; y: number; dx?: number; dy?: number; ms: number; fade?: boolean; scale?: boolean; children: React.ReactNode }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const go = (toValue: number) => Animated.timing(v, { toValue, duration: ms, easing: fade || Math.abs(dx) > 60 ? Easing.linear : Easing.inOut(Easing.sin), useNativeDriver: native });
    const loop = Animated.loop(fade || Math.abs(dx) > 60 ? go(1) : Animated.sequence([go(1), go(0)]));
    loop.start();
    return () => loop.stop();
  }, [v]);
  return <Animated.View style={{ position: "absolute", left: x, top: y, opacity: fade ? v.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0, 0.75, 0] }) : 1, transform: [
    { translateX: v.interpolate({ inputRange: [0, 1], outputRange: [0, dx] }) }, { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, dy] }) },
    { scale: scale ? v.interpolate({ inputRange: [0, 1], outputRange: [0.88, 1.14] }) : 1 },
  ] }}>{children}</Animated.View>;
}
const Flame = ({ x, y }: { x: number; y: number }) => <Drift x={x - 16} y={y - 22} ms={260} scale dy={-1}><Svg width={32} height={32} viewBox="0 0 32 32"><Circle cx={16} cy={18} r={14} fill="#FFD66B" opacity={0.3} /><Path d="M16 4Q24 16 16 26Q8 16 16 4Z" fill="#F58A1F" /><Path d="M16 12Q20 19 16 25Q12 19 16 12Z" fill="#FFF1B8" /></Svg></Drift>;
const Cloud = ({ y, ms, from = -90 }: { y: number; ms: number; from?: number }) => <Drift x={from} y={y} dx={520} ms={ms}><Svg width={80} height={32} viewBox="0 0 80 32"><G fill="#fff" opacity={0.85}><Ellipse cx={26} cy={20} rx={22} ry={10} /><Ellipse cx={48} cy={16} rx={20} ry={13} /><Ellipse cx={62} cy={22} rx={16} ry={8} /></G></Svg></Drift>;
/** A far bird: it beats its wings a few times, then glides. */
function Bird({ y, ms }: { y: number; ms: number }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const beat = (toValue: number) => Animated.timing(v, { toValue, duration: 150, easing: Easing.inOut(Easing.sin), useNativeDriver: native });
    const loop = Animated.loop(Animated.sequence([beat(1), beat(0), beat(1), beat(0), beat(1), beat(0), Animated.delay(1100 + ms / 20)]));
    loop.start();
    return () => loop.stop();
  }, [v]);
  return <Drift x={-30} y={y} dx={460} dy={-24} ms={ms}><Animated.View style={{ transform: [{ scaleY: v.interpolate({ inputRange: [0, 1], outputRange: [1, -0.6] }) }] }}><Svg width={26} height={16} viewBox="0 -4 26 16"><Path d="M2 1Q8 -3 13 4Q18 -3 24 1" stroke="#4A3423" strokeWidth={2.2} fill="none" strokeLinecap="round" /></Svg></Animated.View></Drift>;
}
const Steam = ({ x, y }: { x: number; y: number }) => <>{[0, 1].map((i) => <Drift key={i} x={x + i * 9} y={y} dx={i ? 7 : -6} dy={-34} ms={1700 + i * 500} fade><Svg width={18} height={26} viewBox="0 0 18 26"><Path d="M9 24Q2 17 9 12T9 2" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" /></Svg></Drift>)}</>;
const Petals = () => <>{[30, 110, 190, 270, 330].map((x, i) => <Drift key={x} x={x} y={-10} dx={i % 2 ? 30 : -26} dy={250} ms={5200 + i * 900} fade><Svg width={10} height={10}><Ellipse cx={5} cy={5} rx={4.5} ry={2.8} fill={i % 2 ? "#F2A918" : "#F06A7A"} /></Svg></Drift>)}</>;

function Ambient({ place }: { place: PlaceId }) {
  switch (place) {
    case "thinnai": return <><Cloud y={24} ms={52000} /><Bird y={78} ms={15000} /></>;
    case "home": return <Flame x={332} y={184} />;
    case "dining": return <><Flame x={332} y={184} /><Steam x={140} y={206} /></>;
    case "call": return <Flame x={338} y={184} />;
    case "street": case "auto": return <><Cloud y={20} ms={46000} /><Cloud y={56} ms={70000} from={-240} /><Bird y={100} ms={13000} /></>;
    case "temple": return <><Flame x={26} y={186} /><Flame x={334} y={186} /><Petals /></>;
    case "market": return <><Cloud y={14} ms={48000} /><Bird y={70} ms={12000} /></>;
    case "hotel": return <><Steam x={246} y={92} /><Steam x={84} y={204} /></>;
    case "teashop": return <><Steam x={226} y={164} /><Bird y={64} ms={14000} /></>;
    case "Keezhadi": case "Marutham": return <><Cloud y={26} ms={50000} /><Bird y={104} ms={14000} /></>;
    case "Kurinji": return <><Cloud y={40} ms={42000} /><Cloud y={84} ms={60000} from={-280} /></>;
    case "Mullai": return <><Petals /><Bird y={60} ms={16000} /></>;
    case "Neythal": return <><Cloud y={22} ms={50000} /><Bird y={70} ms={11000} /><Bird y={92} ms={15000} /></>;
    case "Paalai": return <Bird y={60} ms={18000} />;
    case "Sangam": return <Petals />;
    default: return null;
  }
}

export const PlaceBack = React.memo(({ place }: { place: PlaceId }) => <View pointerEvents="none" style={{ position: "absolute", width: STAGE_W, height: STAGE_H }}>
  <Svg width={STAGE_W} height={STAGE_H} viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} style={{ position: "absolute" }}>{drawBack(place)}</Svg>
  {place === "ride" && <Slide kind="ride" />}
  {place === "bus" && <View style={{ position: "absolute", left: 0, top: 74, width: STAGE_W, height: 66, overflow: "hidden" }}><View style={{ marginTop: -74 }}><Slide kind="bus" /></View>{[88, 178, 268].map((x) => <View key={x} style={{ position: "absolute", left: x, width: 9, height: 66, backgroundColor: "#2B8A54" }} />)}</View>}
  <Ambient place={place} />
</View>);
export const PlaceFront = React.memo(({ place }: { place: PlaceId }) => {
  const front = drawFront(place);
  return front ? <Svg pointerEvents="none" width={STAGE_W} height={STAGE_H} viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} style={{ position: "absolute" }}>{front}</Svg> : null;
});
