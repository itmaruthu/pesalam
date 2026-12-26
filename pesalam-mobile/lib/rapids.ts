export const controls = ["இடது", "நடு", "வலது", "குதி"] as const;
const alternatives = [
  ["இடது","இடது பக்கம்","இடப்பக்கம்","இடதுபுறம்","இடதுபக்கம்","இடப்புறம்","இடது புறம்","idathu","idadhu","edathu"],
  ["நடு","நடுவில்","நடுவே","நடுவுக்கு","நடுவுல","nadu","naduvil"],
  ["வலது","வலது பக்கம்","வலப்பக்கம்","வலதுபுறம்","வலப்புறம்","வலதுபக்கம்","வலது புறம்","valathu","valadhu"],
  ["குதி","குதிக்க","குதித்து","kuthi","kudhi","kuti"],
];
export function commandIndex(text:string) {
  const phrase = text.normalize().toLowerCase().replace(/[.,!?।]/g,"").trim().replace(/\s+/g," ");
  return alternatives.findIndex(row => row.includes(phrase));
}

export const finishLine = 540;
export const approach = 125;
export function course(chapter:number) {
  const items = [];
  for (let i=0;i<12;i++) {
    const at = 55+i*41;
    const lane = ([0,2,1,0,1,2,0,2,1,2,0,1][i]+chapter)%3;
    if (i%2===0) items.push({at,lane,kind:"gold" as const});
    items.push({at,lane:(lane+1)%3,kind:"rock" as const});
    if (i%3===2) items.push({at,lane:(lane+2)%3,kind:"rock" as const});
  }
  return items;
}

export function launch() {
  return { distance:0, x:1, target:1, jump:0, stun:0, gold:0, hits:0, notice:"", flash:0 };
}
export type Run = ReturnType<typeof launch>;
export function steer(r:Run, key:number):Run {
  if (key===3) return r.jump>0 ? r : {...r,jump:1};
  return key>=0 && key<=2 ? {...r,target:key} : r;
}
export function tick(r:Run, dt:number, items:ReturnType<typeof course>, speed:number):Run {
  const dx = r.target-r.x;
  const x = r.x + Math.sign(dx)*Math.min(Math.abs(dx),dt*4);
  const distance = Math.min(finishLine,r.distance + speed*dt*(r.stun>0 ? .32 : 1));
  const next = {...r,x,distance,jump:Math.max(0,r.jump-dt),stun:Math.max(0,r.stun-dt),flash:Math.max(0,r.flash-dt)};
  for (const item of items) {
    if (item.at<=r.distance || item.at>distance || Math.abs(item.lane-x)>.49) continue;
    if (item.kind==="gold") {
      next.gold++;
      next.notice="புதையல்!  +1";
    } else if (r.jump>0) {
      next.notice="அருமை!  Cleared!";
    } else {
      next.hits++;
      next.stun=.85;
      next.notice="பாறை!  Slowed";
    }
    next.flash=1;
  }
  return next;
}
