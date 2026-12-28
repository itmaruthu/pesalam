import React from "react";
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from "react-native-svg";
import type { WorldId } from "../lib/catch";

/** Colours of each place: the sky for its frame, and ink that can be read on it. */
export const SCENE: Record<WorldId, { frame: string; deep: string; tile: string; edge: string }> = {
  grove: { frame: "#2F7D46", deep: "#1D5230", tile: "#FFF3C4", edge: "#C98316" },
  beach: { frame: "#14698A", deep: "#0C4760", tile: "#E9FAFF", edge: "#2E95B5" },
  lamps: { frame: "#33286B", deep: "#1D1545", tile: "#FFE9B0", edge: "#E08A1E" },
  kites: { frame: "#C2571B", deep: "#8A3A0D", tile: "#FFFFFF", edge: "#D8504A" },
};
const Sky = ({ id, a, b }: { id: string; a: string; b: string }) => <>
  <Defs><LinearGradient id={id} x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor={a} /><Stop offset="1" stopColor={b} /></LinearGradient></Defs>
  <Rect width={360} height={380} fill={`url(#${id})`} />
</>;
const Cloud = ({ x, y, k = 1 }: { x: number; y: number; k?: number }) => <G transform={`translate(${x} ${y}) scale(${k})`} fill="#FFFFFF" opacity={0.85}><Ellipse rx={34} ry={13} /><Circle cx={-10} cy={-9} r={14} /><Circle cx={12} cy={-7} r={11} /></G>;

const DRAW: Record<WorldId, React.ReactNode> = {
  grove: <>
    <Sky id="grove" a="#BFE8F5" b="#F3F6CF" />
    <Path d="M0 300Q90 262 190 292T360 280V380H0Z" fill="#8CC46A" />
    <Path d="M168 330Q180 210 160 90H204Q188 210 206 330Z" fill="#7A4A28" />
    <Path d="M168 150Q120 120 92 96M198 140Q250 116 280 92" stroke="#7A4A28" strokeWidth={12} fill="none" strokeLinecap="round" />
    {[[40, 40, 62], [120, 22, 70], [205, 16, 74], [290, 30, 66], [340, 56, 50], [6, 66, 40]].map(([x, y, r], i) => <Circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#3E9150" : "#2F7D46"} />)}
    {[[70, 78], [132, 84], [230, 82], [300, 80], [26, 92]].map(([x, y], i) => <G key={i}><Path d={`M${x} ${y - 16}V${y - 8}`} stroke="#1D5230" strokeWidth={2} /><Ellipse cx={x} cy={y} rx={8} ry={10} fill={i % 2 ? "#F2B233" : "#F08A24"} /></G>)}
    <Path d="M0 336Q100 318 200 334T360 326V380H0Z" fill="#5FA648" />
  </>,
  beach: <>
    <Sky id="beach" a="#FFE3B0" b="#FFF4DA" />
    <Circle cx={286} cy={42} r={24} fill="#F7A53B" />
    <Path d="M28 70L34 14H48L54 70Z" fill="#D8504A" /><Rect x={31} y={34} width={20} height={9} fill="#FFFFFF" /><Rect x={33} y={6} width={16} height={9} fill="#5B2F1C" />
    <Rect y={68} width={360} height={280} fill="#2E95B5" />
    {[92, 160, 228, 296].map((y, i) => <Path key={y} d={`M-20 ${y}q20 -9 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0`} stroke={i % 2 ? "#7CC7DC" : "#4FB0CC"} strokeWidth={4} fill="none" opacity={0.7} />)}
    <Path d="M0 338Q60 326 120 338T240 338 360 334V380H0Z" fill="#F0D79A" />
    <Path d="M262 82L322 82 312 96H274Z" fill="#5B2F1C" /><Path d="M290 80V46L314 76Z" fill="#FFF7E3" />
  </>,
  lamps: <>
    <Sky id="lamps" a="#1D1545" b="#5A3C8F" />
    {Array.from({ length: 34 }, (_, i) => <Circle key={i} cx={(i * 83) % 360} cy={(i * 47) % 210} r={i % 5 ? 1.3 : 2.3} fill="#FFF1C9" opacity={0.8} />)}
    <Circle cx={300} cy={52} r={24} fill="#FFF1C9" /><Circle cx={290} cy={46} r={21} fill="#2A1F5C" />
    <G fill="#150E35"><Path d="M112 336L132 214H176L196 336Z" /><Path d="M136 214Q154 188 172 214Z" />{[240, 266, 292].map((y) => <Rect key={y} x={108 + (292 - y) / 5} y={y} width={92 - (292 - y) / 2.5} height={5} />)}<Path d="M0 336V302H46V318H90V336ZM214 336V310H262V296H310V320H360V336Z" /></G>
    <Rect y={334} width={360} height={46} fill="#241A55" />
    {[30, 92, 150, 214, 276, 334].map((x, i) => <G key={x}><Path d={`M${x - 9} ${350 + (i % 2) * 8}h18q-3 8 -9 8t-9 -8Z`} fill="#C9702A" /><Path d={`M${x} ${338 + (i % 2) * 8}q5 7 0 11q-5 -4 0 -11Z`} fill="#FFC94D" /></G>)}
  </>,
  kites: <>
    <Sky id="kites" a="#5BB5E8" b="#D9F1FB" />
    <Cloud x={70} y={56} /><Cloud x={270} y={96} k={1.2} /><Cloud x={150} y={180} k={0.8} />
    {[["#F2C14E", 40, 210], ["#9E2135", 318, 34], ["#1B7A78", 200, 60]].map(([c, x, y]) => <G key={String(x)} transform={`translate(${x} ${y})`} opacity={0.75}><Path d="M0 -12L10 0 0 14 -10 0Z" fill={String(c)} /><Path d="M0 14q8 12 0 22t2 20" stroke="#FFFFFF" strokeWidth={1.6} fill="none" /></G>)}
    <G>{[["#E9B872", 0, 316, 92], ["#D98E73", 92, 300, 84], ["#C7B3E0", 176, 322, 88], ["#8FC6A5", 264, 306, 96]].map(([c, x, y, w]) => <G key={String(x)}><Rect x={+x} y={+y} width={+w} height={80} fill={String(c)} /><Rect x={+x - 2} y={+y - 6} width={+w + 4} height={8} fill="#8A3A0D" opacity={0.55} /><Rect x={+x + 18} y={+y + 20} width={16} height={24} rx={2} fill="#5B2F1C" opacity={0.6} /><Rect x={+x + 54} y={+y + 20} width={16} height={24} rx={2} fill="#5B2F1C" opacity={0.6} /></G>)}</G>
  </>,
};
/** Stretches over its parent, ground at the bottom. */
export const CatchScene = React.memo(({ world, crop = false }: { world: WorldId; /** Shows only the top, for a small picture. */ crop?: boolean }) => (
  <Svg pointerEvents="none" style={{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0 }} width="100%" height="100%" viewBox="0 0 360 380" preserveAspectRatio={crop ? "xMidYMin slice" : "none"}>{DRAW[world]}</Svg>
));
