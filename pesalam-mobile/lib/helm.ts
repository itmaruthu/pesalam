// End a command on a short quiet tail. Bound capture even in noisy rooms.
export function detector() {
  let loud=0, quiet=0, elapsed=0;
  return (active:boolean, ms:number) => {
    if (active) { loud+=ms; quiet=0; }
    else quiet+=ms;
    if (!loud) return false;
    elapsed+=ms;
    if (quiet<170 && elapsed<1500) return false;
    const send=loud>=85;
    loud=quiet=elapsed=0;
    return send;
  };
}

export function commandGate() {
  let revision=0;
  return {
    invalidate(){ revision++; },
    begin(now:number){
      const id=++revision;
      return (time:number)=>id===revision && time-now<1800;
    },
  };
}

export function wav(frames:Float32Array[],rate:number) {
  const count=frames.reduce((n,f)=>n+f.length,0);
  const data=new DataView(new ArrayBuffer(44+count*2));
  function label(index:number,value:string) {
    for(let i=0;i<value.length;i++) data.setUint8(index+i,value.charCodeAt(i));
  }
  label(0,"RIFF"); data.setUint32(4,36+count*2,true); label(8,"WAVEfmt ");
  data.setUint32(16,16,true); data.setUint16(20,1,true); data.setUint16(22,1,true);
  data.setUint32(24,rate,true); data.setUint32(28,rate*2,true);
  data.setUint16(32,2,true); data.setUint16(34,16,true);
  label(36,"data"); data.setUint32(40,count*2,true);
  let at=44;
  for(const frame of frames) for(const sample of frame) {
    data.setInt16(at, Math.max(-1,Math.min(1,sample))*32767,true);
    at+=2;
  }
  return data.buffer;
}
