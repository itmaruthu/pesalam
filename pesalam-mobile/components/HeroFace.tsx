import React from "react";
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from "react-native-svg";
import { HEROES } from "../lib/heroes";

/** A drawn portrait of a historic figure. These are symbols, not likenesses: no true portraits survive. */
export function HeroFace({ id, size = 72, dim = false }: { id: string; size?: number; dim?: boolean }) {
  const hero = HEROES.find((h) => h.id === id);
  if (!hero) return null;
  const { head, hair, skin, cloth, trim, beard, moustache } = hero.look;
  const gold = "#F2A918", goldDark = "#B97805";
  const woman = head === "braid" || head === "jasmine" || head === "bun" || id === "velu";
  const beardColor = beard === "white" ? "#efebe4" : "#1d1512";
  const bg = `bg-${id}-${size}`;
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" opacity={dim ? 0.3 : 1} accessibilityLabel={hero.name}>
      <Defs>
        <LinearGradient id={bg} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#FFE8B8" /><Stop offset="1" stopColor="#F3C46B" />
        </LinearGradient>
      </Defs>
      <Circle cx={50} cy={50} r={49} fill={`url(#${bg})`} stroke={goldDark} strokeWidth={2} />
      {/* Hair behind the head */}
      {head === "bun" && <Circle cx={50} cy={17} r={9} fill={hair} />}
      {head === "topknot" && <Ellipse cx={50} cy={17} rx={9} ry={8} fill={hair} />}
      {(head === "braid" || head === "jasmine") && <Path d="M28 46C26 20 74 20 72 46L75 74H66L64 44H36L34 74H25Z" fill={hair} />}
      {(head === "crown" || head === "tallcrown") && <Path d="M31 42C28 58 27 64 25 72H36L38 48H62L64 72H75C73 64 72 58 69 42Z" fill={hair} />}
      {/* Shoulders */}
      <Rect x={43} y={62} width={14} height={16} rx={5} fill={skin} />
      <Path d="M14 99C16 80 32 74 43 73C46 80 54 80 57 73C68 74 84 80 86 99Z" fill={woman || id === "valluvar" ? cloth : skin} />
      {!woman && id !== "valluvar" && <Path d="M22 82C40 78 60 92 72 99H16C16 92 18 86 22 82Z" fill={cloth} stroke={trim} strokeWidth={2.5} />}
      {woman && <Path d="M30 77C46 84 60 90 70 99" stroke={trim} strokeWidth={4} fill="none" />}
      <Path d="M37 76C42 88 58 88 63 76" stroke={gold} strokeWidth={3} fill="none" strokeDasharray="3 2" strokeLinecap="round" />
      {/* Face */}
      <Circle cx={31} cy={50} r={4} fill={skin} /><Circle cx={69} cy={50} r={4} fill={skin} />
      <Circle cx={31} cy={56} r={2.6} fill={gold} /><Circle cx={69} cy={56} r={2.6} fill={gold} />
      <Path d="M32 44C32 28 68 28 68 44C68 60 60 70 50 70C40 70 32 60 32 44Z" fill={skin} />
      {beard && <Path d={beard === "white" ? "M33 52C35 62 38 82 50 86C62 82 65 62 67 52C62 60 56 59 50 59C44 59 38 60 33 52Z" : "M33 50C34 64 42 73 50 73C58 73 66 64 67 50C63 60 57 59 50 59C43 59 37 60 33 50Z"} fill={beardColor} />}
      <Path d="M37 43Q42 40 46 43M54 43Q58 40 63 43" stroke={beard === "white" || head === "bun" ? "#b9b2a6" : "#1d1512"} strokeWidth={2} fill="none" strokeLinecap="round" />
      <Ellipse cx={42} cy={48} rx={2.4} ry={2.8} fill="#1d1512" /><Ellipse cx={58} cy={48} rx={2.4} ry={2.8} fill="#1d1512" />
      <Circle cx={42.8} cy={47} r={0.8} fill="#fff" /><Circle cx={58.8} cy={47} r={0.8} fill="#fff" />
      <Path d="M50 48L48.5 55H51.5" stroke="#00000040" strokeWidth={1.4} fill="none" strokeLinecap="round" />
      {moustache && <Path d="M50 57.5C46 55.5 41 57 37 60C42 61.5 47 61 50 59.5C53 61 58 61.5 63 60C59 57 54 55.5 50 57.5Z" fill={beardColor} />}
      <Path d="M45 62.5Q50 66 55 62.5" stroke={woman ? "#8e2433" : "#5b2a1c"} strokeWidth={2} fill="none" strokeLinecap="round" />
      {woman && head !== "bun" && <Circle cx={50} cy={39} r={2} fill="#9E2135" />}
      {/* Hair and headgear in front */}
      {(head === "braid" || head === "jasmine" || head === "bun") && <Path d="M31 45C30 24 70 24 69 45C64 34 56 32 50 31C44 32 36 34 31 45Z" fill={hair} />}
      {head === "topknot" && <Path d="M32 43C32 24 68 24 68 43C62 33 38 33 32 43Z" fill={hair} />}
      {head === "jasmine" && <G fill="#fff">{[[33, 31], [39, 26], [46, 23.5], [54, 23.5], [61, 26], [67, 31]].map(([x, y]) => <Circle key={x} cx={x} cy={y} r={3} />)}</G>}
      {head === "braid" && <Path d="M50 25V37" stroke={gold} strokeWidth={2} />}
      {(head === "crown" || head === "tallcrown") && (
        <G stroke={goldDark} strokeWidth={1.2}>
          <Path d={head === "tallcrown" ? "M34 34C36 20 43 10 50 3C57 10 64 20 66 34Z" : "M33 34L31 17L41 25L50 10L59 25L69 17L67 34Z"} fill={gold} />
          <Rect x={31} y={32} width={38} height={6} rx={3} fill={gold} />
          <Circle cx={50} cy={25} r={3.4} fill="#9E2135" /><Circle cx={40} cy={35} r={1.6} fill="#1B7A78" /><Circle cx={60} cy={35} r={1.6} fill="#1B7A78" />
        </G>
      )}
      {head === "turban" && (
        <G>
          <Path d="M29 39C26 18 74 18 71 39C60 32 40 32 29 39Z" fill={cloth} />
          <Path d="M30 35C42 26 58 24 70 31M36 25C46 22 60 26 70 36" stroke={trim} strokeWidth={2.2} fill="none" />
          <Circle cx={50} cy={27} r={3.6} fill={gold} stroke={goldDark} />
          {id === "pegan" && <G><Path d="M51 24C52 14 57 7 62 4" stroke="#2B8A54" strokeWidth={2} fill="none" /><Ellipse cx={62} cy={6} rx={4} ry={5} fill="#1B7A78" /><Circle cx={62} cy={6} r={1.8} fill={gold} /></G>}
        </G>
      )}
    </Svg>
  );
}
