import { micAllowed, setMic, startRecorder } from "./audio";
import { deleteAsync } from "expo-file-system/legacy";
import { detector } from "./helm";

export async function listen(signal:AbortSignal,send:(clip:Blob|string)=>Promise<void>,fail:()=>void) {
  const allowed=await micAllowed();
  if(signal.aborted)return;
  if(!allowed)throw Error("permission");
  await setMic(true);
  async function capture(){
    try {
      while(!signal.aborted){
        const detect=detector();
        let finish:(speech:boolean)=>void=()=>{};
        const result=new Promise<boolean>(resolve=>{finish=resolve;});
        const recorder=await startRecorder(true);
        const meter=setInterval(()=>{
          const status=recorder.status();
          if(!status.recording)return;
          if(typeof status.metering==="number" && detect(status.metering > -36,60))finish(true);
          else if(status.ms>2250)finish(false);
        },60);
        const stop=()=>finish(false);
        signal.addEventListener("abort",stop,{once:true});
        const timer=setTimeout(stop,3000);
        const speech=!signal.aborted && await result;
        clearTimeout(timer);
        clearInterval(meter);
        signal.removeEventListener("abort",stop);
        const uri=await recorder.stop().catch(()=>null);
        if(uri){
          const cleanup=()=>deleteAsync(uri,{idempotent:true}).catch(()=>{});
          if(speech && !signal.aborted)void send(uri).finally(cleanup);
          else await cleanup();
        }
      }
    } catch {if(!signal.aborted)fail();}
    finally {await setMic(false).catch(()=>{});}
  }
  void capture();
}
