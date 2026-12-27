import {TeacherFeedback} from "./TeacherFeedback";
import {useT} from "./HomeLanguage";
import React,{useEffect,useRef,useState} from "react";
import {AppState,Pressable,Text,View} from "react-native";
import {micAllowed,playSound,setMic,startRecorder,type Recorder,type Sound} from "../lib/audio";
import {deleteAsync} from "expo-file-system/legacy";
import {coach,nextReaction,practiceReaction,teacherReply,type Teacher,type ResponseMood} from "../lib/practice";
import {speakTamil,transcribeDetailed} from "../lib/api";

async function dispose(uri:string|null){
  if(uri?.startsWith("blob:")) URL.revokeObjectURL(uri);
  if(uri?.startsWith("file:")) await deleteAsync(uri,{idempotent:true}).catch(()=>{});
}

export function Pronounce({checked,skip,teacher,text,tip,example,beforePlay}:{checked:(result:ResponseMood)=>number;skip:()=>void;teacher:Teacher;text:string;tip:string;example:string;beforePlay?:()=>void}){
  const t=useT();
  const [level,move]=useState<number|null>(null);
  const [count,showCount]=useState(0);
  const [heard,report]=useState("");
  const [turn,setTurn]=useState(0);
  const reaction=practiceReaction(text,heard);
  const checking=useRef(false);
  const generation=useRef(0);
  const [phase,change]=useState("idle");
  const [note,say]=useState("Hear the model, then say it yourself.");
  const [hasClip,save]=useState(false);
  const clip=useRef<string|null>(null);
  const sound=useRef<Sound|null>(null);
  const recording=useRef<Recorder|null>(null);
  const request=useRef<AbortController|null>(null);
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const alive=useRef(true);
  function silence(){
    request.current?.abort();
    sound.current?.stop();
    sound.current=null;
  }
  async function speakResponse(mood:ResponseMood,variant:number,last=false){
    beforePlay?.();
    silence();
    const controller=new AbortController();
    request.current=controller;
    const reply=teacherReply(teacher,mood,text,variant,last);
    const onMouth=(value:number|null)=>{
      if(!alive.current)return;
      move(value);
      if(last && value===null && !controller.signal.aborted)skip();
    };
    try{
      const result=await speakTamil(reply.text,{teacher,onMouth,signal:controller.signal,slow:reply.slow,emotion:reply.emotion});
      if(!controller.signal.aborted && result.sharedNarrator)say("Shared narrator · Teacher voice unavailable.");
    }catch{
      if(!controller.signal.aborted)say("Voice unavailable. Tap Hear feedback to retry.");
    }
  }
  async function stop(keep:boolean){
    if(timer.current)clearTimeout(timer.current);
    const rec=recording.current;
    if(!rec)return;
    recording.current=null;
    const attempt=generation.current;
    change("busy");
    try{
      const uri=await rec.stop();
      if(!keep || !alive.current || attempt!==generation.current){await dispose(uri);return;}
      if(!uri)throw Error();
      await dispose(clip.current);
      if(!alive.current || attempt!==generation.current){await dispose(uri);return;}
      clip.current=uri;
      save(true);
      if(!checking.current){say("Replay your voice and compare it with Slow.");return;}
      const check=new AbortController();
      request.current=check;
      say("Checking with Sarvam…");
      try{
        const result=await transcribeDetailed(uri,check.signal);
        if(check.signal.aborted)return;
        if(result.ok){
          report(result.transcript);
          const mood=practiceReaction(text,result.transcript);
          say(mood?"":"Try one clear sound.");
          if(mood){
            const variant=nextReaction(teacher,mood);
            setTurn(variant);
            const misses=checked(mood);
            showCount(misses);
            void speakResponse(mood,variant,misses===3);
          }
        }else if(result.reason==="empty")say("No speech recognised. Try one clear sound.");
        else if(result.reason==="rate_limited")say("Sarvam is busy. Replay your attempt and retry shortly.");
        else say("Couldn’t check this attempt. You can still replay it.");
      }catch{if(!check.signal.aborted)say("Couldn’t check this attempt. Try again.");}
    }catch{say("No recording. Try again or practise aloud.");}
    finally{
      await setMic(false).catch(()=>{});
      change("idle");
    }
  }
  useEffect(()=>{
    alive.current=true;
    const hide=()=>{generation.current++;silence();void stop(false);if(alive.current)say("Practice paused. Try again.");};
    const visibility=()=>{if(document.hidden)hide();};
    if(typeof document!=="undefined")document.addEventListener("visibilitychange",visibility);
    const sub=AppState.addEventListener("change",s=>{if(s==="background")hide();});
    return ()=>{
      if(typeof document!=="undefined")document.removeEventListener("visibilitychange",visibility);
      alive.current=false;sub.remove();hide();void dispose(clip.current);
    };
  },[]);
  async function record(check:boolean){
    if(recording.current)return stop(true);
    const attempt=++generation.current;
    checking.current=check;
    beforePlay?.();silence();change("busy");report("");say("Preparing mic…");
    try{
      if(!(await micAllowed()))throw Error();
      if(!alive.current || attempt!==generation.current || AppState.currentState==="background") {change("idle");return;}
      await setMic(true);
      if(!alive.current || attempt!==generation.current || AppState.currentState==="background") {change("idle");return;}
      const rec=await startRecorder();
      recording.current=rec;
      if(!alive.current || attempt!==generation.current)return stop(false);
      change("record");say(check?"Listening… Stop to send, or wait 4 seconds.":"Recording locally · up to 4 seconds");
      timer.current=setTimeout(()=>void stop(true),4000);
    }catch{await setMic(false).catch(()=>{});change("idle");say("Mic unavailable. Say it aloud and keep playing.");}
  }
  async function play(slow:boolean,self=false){
    beforePlay?.();silence();
    const controller=new AbortController();
    request.current=controller;
    const {signal}=controller;
    say("Loading…");
    try{
      if(self && clip.current){
        const result=await playSound(clip.current);
        if(signal.aborted){result.stop();return;}
        sound.current=result;
      }else await speakTamil(text,{teacher,slow,signal,onMouth:move});
      if(!signal.aborted)say(self?"Your voice · try again whenever you like.":"Your turn! Say it aloud.");
    }catch{if(!signal.aborted)say("Audio unavailable. Use the sound guide and practise aloud.");}
  }
  return <View style={{gap:6}}>
    {count>0&&<Text accessibilityLiveRegion="polite" style={{color:"#744021",fontWeight:"700",textAlign:"center"}}>
      {t(count===3?"Let’s explore the next letter! Come back to this one anytime.":count+" of 3 tries · We’ll move on after three tries.")}
    </Text>}
    <TeacherFeedback last={count===3} level={level} teacher={teacher} target={text} mood={reaction} turn={turn} tip={tip}
      onReplay={()=>{if(reaction)void speakResponse(reaction,turn);}}/>
    <View style={{flexDirection:"row",flexWrap:"wrap",gap:8,justifyContent:"center"}}>
      {["▶ Hear","Slow",phase==="record"?(checking.current?"■ Stop & send":"■ Stop"):"🎙 Speak & check",...(phase==="record"?[]:["Record locally"]),...(hasClip && phase!=="record"?["My voice"]:[])].map((label,i)=>{
        const disabled=phase==="busy" || (phase==="record" && i!==2);
        return <Pressable key={i} accessibilityRole="button" disabled={disabled}
          onPress={()=>i===2 || i===3?record(i===2):play(i===1,i===4)}
          style={{backgroundColor:i===2?"#963346":"#175a60",paddingHorizontal:12,minHeight:48,justifyContent:"center",borderRadius:16,opacity:disabled?.5:1}}>
          <Text style={{color:"white",fontWeight:"800"}}>{t(label)}</Text>
        </Pressable>;
      })}
    </View>
    {!!note&&<Text accessibilityLiveRegion="polite" style={{textAlign:"center",color:"#563e32"}}>{t(note)}</Text>}
    {phase==="record"&&<Pressable accessibilityRole="button" onPress={()=>{say("Recording discarded.");void stop(false);}} style={{padding:12}}>
      <Text style={{color:"#953345",textAlign:"center",fontWeight:"800"}}>{t("Discard recording")}</Text>
    </Pressable>}
    {!!heard&&<View accessibilityLiveRegion="polite" style={{backgroundColor:"#fffaf0",borderRadius:14,padding:12,gap:6}}>
      <Text style={{color:"#175a60",fontSize:17,fontWeight:"800"}}>{t(`Sarvam heard “${heard}”`)}</Text>
      <Text style={{color:"#173342",fontWeight:"700"}}>{t("Target")} · {text}</Text>
      <Text style={{color:"#45362a",fontSize:15}}>{t(coach(text,heard,tip,example))}</Text>
    </View>}
    <Text style={{textAlign:"center",fontSize:12,color:"#675446"}}>{t("Speak & check sends up to 4 seconds to Sarvam and plays Tamil feedback. Record locally keeps it on this device.")}</Text>
  </View>;
}
