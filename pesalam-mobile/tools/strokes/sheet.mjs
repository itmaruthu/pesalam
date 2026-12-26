import fs from "node:fs";import{skeleton}from"./skel.mjs";
const ids=process.argv[3].split(",").map(Number),out=process.argv[4],C=5,col=["#d00","#06c","#080","#c60","#90c","#088","#a50","#e0a"];
let s="";ids.forEach((id,n)=>{const{edges,dots}=skeleton(id);const ox=(n%C)*420,oy=Math.floor(n/C)*330;
 s+=`<g transform="translate(${ox-60},${oy-20}) scale(.55)"><text x="140" y="90" font-size="34" fill="#888">#${id}</text>`;
 edges.forEach((e,i)=>{const c=col[i%8],p=e.p,m=p[Math.floor(p.length/2)],a=p[Math.min(p.length-1,Math.floor(p.length*.2))];
  s+=`<polyline points="${p.map(q=>q.map(Math.round).join()).join(" ")}" fill="none" stroke="${c}" stroke-width="7"/><circle cx="${a[0]}" cy="${a[1]}" r="9" fill="${c}"/><text x="${m[0]+8}" y="${m[1]-8}" font-size="40" font-weight="bold" fill="${c}">${i}</text>`});
 for(const d of dots)s+=`<circle cx="${d[0]}" cy="${d[1]}" r="14" fill="#000"/>`;s+="</g>"});
const h=Math.ceil(ids.length/C)*330;
fs.writeFileSync(out,`<svg xmlns="http://www.w3.org/2000/svg" width="2100" height="${h}" viewBox="0 0 2100 ${h}"><rect width="2100" height="${h}" fill="#fff"/>${s}</svg>`);
