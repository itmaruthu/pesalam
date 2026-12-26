import {pcm,responseClock} from "./stream";

export function openHelm(signal:AbortSignal, ready:()=>void,
  heard:(text:string,ms:number|null,valid:boolean)=>void,fail:(reason:string)=>void){
  const ctx=new AudioContext({sampleRate:16000});
  const clock=responseClock();
  let mic:MediaStream|undefined;
  let node:ScriptProcessorNode|undefined;
  let socket:WebSocket|undefined;
  const timeout=setTimeout(()=>fail("Relay timed out"),10000);
  function dispose(){
    clearTimeout(timeout);
    if(node){node.onaudioprocess=null;node.disconnect();}
    mic?.getTracks().forEach(track=>track.stop());
    socket?.close();
    if(ctx.state!=="closed")void ctx.close().catch(()=>{});
  }
  signal.addEventListener("abort",dispose,{once:true});
  const error=(message:string)=>{if(!signal.aborted)fail(message);};
  void ctx.resume().catch(()=>error("Audio unavailable"));
  async function capture(ws:WebSocket){
    clearTimeout(timeout);
    mic=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,noiseSuppression:true,echoCancellation:true}});
    if(signal.aborted){dispose();return;}
    mic.getAudioTracks()[0].onended=()=>error("Mic disconnected");
    const source=ctx.createMediaStreamSource(mic);
    node=ctx.createScriptProcessor(512,1,1);
    node.onaudioprocess=event=>{
      if(signal.aborted || ws.readyState!==1)return;
      if(ws.bufferedAmount>16000)return error("Stream congested");
      const frame=pcm(event.inputBuffer.getChannelData(0));
      clock.frame(frame.voiced,performance.now());
      ws.send(frame.bytes);
    };
    source.connect(node);
    node.connect(ctx.destination);
    ready();
  }
  const ws=socket=new WebSocket("ws://127.0.0.1:8788/helm");
  ws.onclose=()=>error("Stream closed");
  ws.onerror=()=>error("Relay unavailable");
  ws.onmessage=event=>{
    if(signal.aborted)return;
    const msg=JSON.parse(event.data);
    if(msg.type==="ready")void capture(ws).catch(()=>error("Mic unavailable"));
    if(msg.type==="error")error(msg.message);
    if(msg.type==="text" && msg.text){
      const {ms,valid}=clock.result(performance.now());
      heard(msg.text,ms,valid);
    }
  };
  return ()=>clock.tap(performance.now());
}
