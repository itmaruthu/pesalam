import {it} from "node:test";
import assert from "node:assert/strict";
import {commandIndex,course,finishLine,launch,steer,tick} from "../lib/rapids.ts";

it("maps Tamil and mixed-script transcripts without guessing ambiguous instructions",()=>{
  for (const [i,word] of ["இடது பக்கம்!","நடு","Valathu.","குதி"].entries()) {
    assert.equal(commandIndex(word),i);
    const fromVoice=steer(launch(),commandIndex(word));
    assert.deepEqual(fromVoice,steer(launch(),i));
  }
  assert.equal(commandIndex("இடது வலது"),-1);
});
it("slows on rock contact, jumps over rocks and counts treasures once",()=>{
  const items=course(0);
  const near={...launch(),distance:54.5};
  assert.equal(tick(near,.05,items,16).hits,1);
  assert.equal(tick(steer(near,3),.05,items,16).hits,0);
  const collected=tick({...near,x:0,target:0},.05,items,16);
  assert.equal(tick(collected,.05,items,16).gold,1);
});
it("all eight courses have a clean route collecting all six chests",()=>{
  for(let i=0;i<8;i++){
    const items=course(i);
    let r=launch();
    for(let j=0;j<2000 && r.distance<finishLine;j++){
      const next=items.find(a=>a.at>r.distance);
      if(next) r=steer(r,next.kind==="gold"?next.lane:(next.lane+2)%3);
      r=tick(r,1/60,items,24);
    }
    assert.deepEqual([r.gold,r.hits,r.distance],[6,0,finishLine]);
  }
});

import { commandGate, detector, wav } from "../lib/helm.ts";

it("detects consecutive commands without uploading silence or isolated ticks",()=>{
  const detect=detector();
  const feed=(active:boolean,n:number)=>Array.from({length:n},()=>detect(active,32)).filter(Boolean).length;
  assert.equal(feed(false,120),0);
  assert.equal(feed(true,1)+feed(false,10),0);
  for(let i=0;i<4;i++){
    assert.equal(feed(true,12),0);
    assert.equal(feed(false,6),1);
  }
  assert.equal(feed(true,50),1);
});
it("rejects stale transcripts after a tap, newer command or timeout",()=>{
  const gate=commandGate();
  const old=gate.begin(0);
  const next=gate.begin(200);
  assert.ok(!old(300));
  assert.ok(next(600));
  gate.invalidate();
  assert.ok(!next(650));
  assert.ok(!gate.begin(0)(1800));
});
it("packages synthetic silence as mono PCM without a microphone",()=>{
  const data=new DataView(wav([new Float32Array(512)],16000));
  assert.equal(data.getUint32(24,true),16000);
  assert.equal(data.getUint32(40,true),1024);
  assert.equal(data.byteLength,1068);
});
