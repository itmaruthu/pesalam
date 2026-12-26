import { detector, wav } from "./helm";

export async function listen(signal:AbortSignal, send:(clip:Blob|string)=>Promise<void>, fail:()=>void) {
  const ctx=new AudioContext({sampleRate:16000});
  let stream:MediaStream|undefined;
  let node:ScriptProcessorNode|undefined;
  function stop(){
    if(node) {node.onaudioprocess=null;node.disconnect();}
    stream?.getTracks().forEach(t=>t.stop());
    if(ctx.state!=="closed") void ctx.close().catch(()=>{});
  }
  signal.addEventListener("abort",stop,{once:true});
  try {
    await ctx.resume();
    if(signal.aborted) return;
    stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true}});
    if(signal.aborted){stop();return;}
    stream.getAudioTracks()[0].onended=()=>{if(!signal.aborted)fail();};
    const source=ctx.createMediaStreamSource(stream);
    node=ctx.createScriptProcessor(512,1,1);
    const detect=detector();
    let frames:Float32Array[]=[];
    let tail=0;
    const ms=512000/ctx.sampleRate;
    node.onaudioprocess=event=>{
      if(signal.aborted) return;
      const samples=event.inputBuffer.getChannelData(0);
      let power=0;
      for(const value of samples) power+=value*value;
      const active=Math.sqrt(power/samples.length)>.018;
      tail=active ? 0 : tail+ms;
      frames.push(samples.slice());
      if(detect(active,ms)){
        void send(new Blob([wav(frames,ctx.sampleRate)],{type:"audio/wav"}));
        frames=[];
      } else if(tail>200 || frames.length*ms>1750) frames=frames.slice(-Math.ceil(140/ms));
    };
    source.connect(node);
    // Output is left silent. Only the input is sampled.
    node.connect(ctx.destination);
  } catch(error) { stop();throw error; }
}
