import fs from "node:fs";
const dir=process.argv[2];
export function skeleton(id){
 const b=fs.readFileSync(`${dir}/${id}.pgm`);const W=1300,H=700;const px=b.subarray(b.length-W*H);
 const m=new Uint8Array(W*H);for(let i=0;i<W*H;i++)m[i]=px[i]>127?1:0;
 const mask=m.slice();
 // split off round dots
 const seen=new Uint8Array(W*H),dots=[];
 for(let i=0;i<W*H;i++)if(m[i]&&!seen[i]){const q=[i];seen[i]=1;let x0=W,x1=0,y0=H,y1=0;
  for(let k=0;k<q.length;k++){const p=q[k],x=p%W,y=(p/W)|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
   for(const d of[1,-1,W,-W])if(m[p+d]&&!seen[p+d]){seen[p+d]=1;q.push(p+d)}}
  if(x1-x0<65&&y1-y0<65&&q.length>.7*(x1-x0)*(y1-y0)){dots.push([(x0+x1)/2,(y0+y1)/2]);for(const p of q)m[p]=0}}
 for(let ch=true;ch;){ch=false;for(const st of[0,1]){const del=[];
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(!m[i])continue;
   const n=[m[i-W],m[i-W+1],m[i+1],m[i+W+1],m[i+W],m[i+W-1],m[i-1],m[i-W-1]];const s=n.reduce((a,c)=>a+c,0);if(s<2||s>6)continue;
   let t=0;for(let k=0;k<8;k++)if(!n[k]&&n[(k+1)%8])t++;if(t!==1)continue;
   if(st?(n[0]*n[2]*n[6]||n[0]*n[4]*n[6]):(n[0]*n[2]*n[4]||n[2]*n[4]*n[6]))continue;del.push(i)}
  if(del.length)ch=true;for(const i of del)m[i]=0}}
 // graph
 const N=[1,-1,W,-W,W+1,W-1,-W+1,-W-1];
 const nb=i=>{const o=N.slice(0,4).filter(d=>m[i+d]);const dg=N.slice(4).filter(d=>m[i+d]&&!(m[i+(d>0?W:-W)]||m[i+(d-(d>0?W:-W))]));return[...o,...dg].map(d=>i+d)};
 const pts=[];for(let i=0;i<W*H;i++)if(m[i])pts.push(i);
 const deg=new Map(pts.map(i=>[i,nb(i).length]));
 const node=new Map();let nodes=[];
 for(const i of pts)if(deg.get(i)!==2&&!node.has(i)){const q=[i];node.set(i,nodes.length);if(deg.get(i)>2)for(let k=0;k<q.length;k++)for(const j of nb(q[k]))if(deg.get(j)>2&&!node.has(j)){node.set(j,nodes.length);q.push(j)}
  nodes.push({p:[q.reduce((a,c)=>a+c%W,0)/q.length,q.reduce((a,c)=>a+((c/W)|0),0)/q.length]})}
 let edges=[];const used=new Set();
 const walk=(a,j)=>{const path=[a,j];used.add(a+"_"+j);let pr=a,c=j;while(!node.has(c)){used.add(c);const nx=nb(c).find(k=>k!==pr&&!(path.length<4&&k===a&&nb(c).length>1&&false));if(nx===undefined)break;pr=c;c=nx;path.push(c)}used.add(c+"_"+pr);return path};
 for(const i of node.keys())for(const j of nb(i)){if(used.has(i+"_"+j)||(node.has(j)&&node.get(j)===node.get(i)))continue;const p=walk(i,j);edges.push({a:node.get(i),b:node.get(p.at(-1))??-1,p:p.map(k=>[k%W,(k/W)|0])})}
 for(const i of pts)if(!node.has(i)&&!used.has(i)){const n=nodes.length;node.set(i,n);nodes.push({p:[i%W,(i/W)|0]});const p=walk(i,nb(i)[0]);edges.push({a:n,b:n,p:p.map(k=>[k%W,(k/W)|0])})}
 // prune spurs & merge
 for(let go=true;go;){go=false;const d=nodes.map((_,k)=>edges.reduce((s,e)=>s+(e.a===k)+(e.b===k),0));
  const s=edges.find(e=>e.p.length<26&&e.a!==e.b&&((d[e.a]===1&&d[e.b]>2)||(d[e.b]===1&&d[e.a]>2)));
  if(s){edges=edges.filter(e=>e!==s);go=true;continue}
  const k=d.findIndex((v,k)=>v===2&&edges.filter(e=>e.a===k||e.b===k).length===2);
  if(k>=0){const[e,f]=edges.filter(e=>e.a===k||e.b===k);const p=e.b===k?e.p:[...e.p].reverse(),q=f.a===k?f.p:[...f.p].reverse();
   edges=edges.filter(x=>x!==e&&x!==f);edges.push({a:e.b===k?e.a:e.b,b:f.a===k?f.b:f.a,p:[...p,...q]});go=true;continue}
  // collapse tiny junction links
  const t=edges.find(e=>e.p.length<22&&e.a!==e.b&&d[e.a]>2&&d[e.b]>2);
  if(t){const c=[(nodes[t.a].p[0]+nodes[t.b].p[0])/2,(nodes[t.a].p[1]+nodes[t.b].p[1])/2];nodes[t.a].p=c;edges=edges.filter(e=>e!==t);for(const e of edges){if(e.a===t.b)e.a=t.a;if(e.b===t.b)e.b=t.a}go=true}}
 const d=nodes.map((_,k)=>edges.reduce((s,e)=>s+(e.a===k)+(e.b===k),0));
 const at=(x,y)=>mask[Math.round(y)*W+Math.round(x)];
 for(const e of edges){const ext=(p)=>{const a=p[0],b=p[Math.min(18,p.length-1)];const l=Math.hypot(a[0]-b[0],a[1]-b[1])||1,u=[(a[0]-b[0])/l,(a[1]-b[1])/l];let k=0;while(at(a[0]+u[0]*(k+1),a[1]+u[1]*(k+1))&&k<40)k++;k=Math.max(0,k-3);return k?[[a[0]+u[0]*k,a[1]+u[1]*k],...p]:p};
  if(d[e.a]===1)e.p=ext(e.p);else e.p=[nodes[e.a].p,...e.p];
  if(d[e.b]===1)e.p=ext([...e.p].reverse()).reverse();else e.p=[...e.p,nodes[e.b].p]}
 edges.sort((x,y)=>Math.min(x.p[0][0],x.p.at(-1)[0])-Math.min(y.p[0][0],y.p.at(-1)[0]));
 return{edges,dots,mask};
}
