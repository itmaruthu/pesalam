// The native recorder does not expose a live microphone PCM feed.
export function openHelm(_signal:AbortSignal,_ready:()=>void,
  _heard:(text:string,ms:number|null,valid:boolean)=>void,fail:(reason:string)=>void){
  fail("Voice steering works in the web version only");
  return ()=>{};
}
