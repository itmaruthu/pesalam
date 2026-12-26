// Local-only relay. The browser gets recognition events and never sees the key.
const {WebSocket, WebSocketServer}=require("ws");
const origin=/^http:\/\/(localhost|127\.0\.0\.1):808[12]$/;
function relay({key,port=8788,connect=(url,options)=>new WebSocket(url,options)}){
  const server=new WebSocketServer({host:"127.0.0.1",port,path:"/helm",maxPayload:4096,
    verifyClient:info=>origin.test(info.origin) && /^127\.0\.0\.1:\d+$/.test(info.req.headers.host)});
  server.on("connection",client=>{
    const tell=event=>{if(client.readyState===1)client.send(JSON.stringify(event));};
    const fail=message=>{tell({type:"error",message});client.close();};
    client.on("error",()=>client.terminate());
    if(!key)return fail("Missing SARVAM_API_KEY on local relay");
    const url=new URL("wss://api.sarvam.ai/speech-to-text/ws");
    url.search=new URLSearchParams({"language-code":"ta-IN",model:"saaras:v4",mode:"codemix",
      sample_rate:"16000",input_audio_codec:"pcm_s16le",high_vad_sensitivity:"true",vad_signals:"true",
      keyterms:JSON.stringify(["இடது","நடு","வலது","குதி"])}).toString();
    const remote=connect(url,{headers:{"Api-Subscription-Key":key},handshakeTimeout:8000});
    const timeout=setTimeout(()=>fail("Voice session ended"),90000);
    client.on("close",()=>{clearTimeout(timeout);remote.close();});
    remote.on("open",()=>tell({type:"ready"}));
    remote.on("error",()=>fail("Sarvam connection failed"));
    remote.on("close",()=>client.close());
    remote.on("message",raw=>{
      let msg;
      try{msg=JSON.parse(raw.toString());}catch{return;}
      if(msg.type==="error")return fail("Sarvam rejected stream");
      if(msg.type==="data" && typeof msg.data?.transcript==="string")
        tell({type:"text",text:msg.data.transcript.trim().slice(0,150)});
    });
    client.on("message",(data,binary)=>{
      if(!binary || remote.readyState!==1 || remote.bufferedAmount>32000)return fail("Stream interrupted");
      remote.send(JSON.stringify({audio:{data:data.toString("base64"),sample_rate:"16000",encoding:"audio/pcm"}}));
    });
  });
  return server;
}
module.exports={relay};
if(require.main===module){
  const key=process.env.SARVAM_API_KEY?.trim();
  relay({key}).on("listening",()=>console.log("Helm relay on 127.0.0.1:8788",key?"key present":"key missing"));
}
