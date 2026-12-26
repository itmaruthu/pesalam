import React, { useEffect, useRef, useState } from "react";
import { AppState, Pressable, Text } from "react-native";
import { commandIndex } from "../lib/rapids";
import { openHelm } from "../lib/liveHelm";

export function HelmVoice({apply,manual}:{apply:(key:number)=>void;manual:number}) {
  const [message,show]=useState("Enable mic · Stream to Sarvam");
  const [result,report]=useState("Heard —   ·   Response — ms");
  const [on,enable]=useState(false);
  const session=useRef<AbortController|null>(null);
  const tap=useRef<()=>void>(()=>{});

  function stop(label="Mic off · Retry stream"){
    session.current?.abort();
    session.current=null;
    enable(false);
    show(label);
  }
  useEffect(()=>{tap.current();},[manual]);
  useEffect(()=>{
    const hide=()=>{if(session.current)stop();};
    const sub=AppState.addEventListener("change",state=>{if(state==="background")hide();});
    const visibility=()=>{if(document.hidden)hide();};
    if(typeof document!=="undefined")document.addEventListener("visibilitychange",visibility);
    return ()=>{
      sub.remove();
      if(typeof document!=="undefined")document.removeEventListener("visibilitychange",visibility);
      session.current?.abort();
    };
  },[]);

  function start(){
    if(session.current){stop();return;}
    const mic=new AbortController();
    session.current=mic;
    enable(true);
    show("Connecting…");
    report("Heard —   ·   Response — ms");
    try {
      tap.current=openHelm(mic.signal,()=>show("Streaming"),(text,ms,valid)=>{
        const key=commandIndex(text);
        const outcome=!valid?"Ignored":key<0?"Unknown":["Left","Centre","Right","Jump"][key];
        report(`“${text.slice(0,28)}” · ${outcome} · ${ms??"—"} ms`);
        if(valid && key>=0)apply(key);
      },stop);
    } catch {stop("Streaming unavailable");}
  }

  return <Pressable accessibilityRole="button" accessibilityState={{selected:on}}
    style={{minHeight:48,alignItems:"center",justifyContent:"center"}} onPress={start}>
    <Text style={{color:on?"#ffcc6b":"#fff6dc",fontSize:14,fontWeight:"800",textAlign:"center"}}>
      {on?"● "+message+" · Tap to stop":"🎙 "+message}
    </Text>
    <Text accessibilityLiveRegion="polite" numberOfLines={1} style={{color:"#a8f4de",fontSize:13}}>{result}</Text>
  </Pressable>;
}
