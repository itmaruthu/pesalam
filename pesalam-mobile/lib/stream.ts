// One 32 ms mono frame. The relay base64-encodes this without a file header.
export function pcm(samples:Float32Array) {
  const data=new DataView(new ArrayBuffer(samples.length*2));
  let power=0;
  for(let i=0;i<samples.length;i++){
    const value=Math.max(-1,Math.min(1,samples[i]));
    data.setInt16(i*2,value<0?value*32768:value*32767,true);
    power+=value*value;
  }
  return {bytes:data.buffer,voiced:Math.sqrt(power/samples.length)>.018};
}

// Approximate end of speech locally. Never steer on an unmeasured or stale reply.
export function responseClock(){
  let last=-Infinity, invalid=-Infinity;
  const ended:number[]=[];
  return {
    frame(voiced:boolean,now:number){
      if(last!==-Infinity && now-last>=170){
        ended.push(last);last=-Infinity;
        if(ended.length>8)ended.shift();
      }
      if(voiced)last=now;
    },
    tap(now:number){invalid=now;},
    result(now:number){
      const edge=ended.shift() ?? last;
      if(edge===last)last=-Infinity;
      const ms=Math.round(now-edge);
      return {ms:Number.isFinite(ms)?ms:null,valid:edge>invalid && ms>=0 && ms<1800};
    },
  };
}
