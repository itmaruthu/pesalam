import React,{useRef,useEffect,useState} from "react";
import {TeacherFace} from "./TeacherFace";
import {useT} from "./HomeLanguage";
import {Pressable,Text,View} from "react-native";
import {teacherReply,type Teacher,type ResponseMood} from "../lib/practice";
import {speakTamil,teacherStatus} from "../lib/api";

const labels={exact:"Matched",partial:"Almost",retry:"Try again"};
type Props={last?:boolean;level:number|null;turn:number;teacher:Teacher;target:string;mood:ResponseMood|null;tip:string;onReplay:()=>void};
export function TeacherFeedback({last,level,turn,teacher,target,mood,tip,onReplay}:Props){

  const t=useT();
  const reply=mood?teacherReply(teacher,mood,target,turn,last):null;
  return <View style={{backgroundColor:mood==="partial"?"#fff0c9":mood==="exact"?"#dcf7db":mood?"#e5efff":"#ffebbd",
    flexDirection:mood==="exact"?"column":"row",borderRadius:18,padding:10,alignItems:"center",gap:10}}>
    <TeacherFace teacher={teacher} mood={mood} turn={turn} level={level}/>
    <View style={mood==="exact"?{alignItems:"center",gap:5,width:"100%"}:{flex:1,gap:5}} accessibilityLiveRegion="polite">
      <Text style={{fontWeight:"800",fontSize:13,color:"#774322"}}>{t(teacher==="avvai"?"Paatti · பாட்டி":"Aasaan · ஆசான்")}</Text>
      <Text style={{fontSize:12,color:"#36534b"}}>{t(teacher==="avvai"?"Ishita · Warm and gentle":"Ratan · Calm and measured")}</Text>
      <Text style={{fontWeight:"800",fontSize:16,color:"#133847"}}>{mood&&!last&&t(labels[mood])+" · "}{reply?.text??t(tip)}</Text>
      {reply&&<>
        <Text style={{color:"#284344"}}>{t(reply.english)}</Text>
        <Pressable accessibilityRole="button" onPress={onReplay} style={{minHeight:44,justifyContent:"center"}}>
          <Text style={{color:"#105352",fontWeight:"800"}}>{t("▶ Hear feedback")}</Text>
        </Pressable>
      </>}
    </View>
  </View>;
}

export function MeetTeachers(){
  const t=useT();
  const [mouth,move]=useState<{teacher:Teacher;level:number|null}>();
  const [mood,set]=useState<ResponseMood>("exact");
  const [turns,rotate]=useState({exact:0,partial:-1,retry:-1});
  const turn=turns[mood];
  function preview(next:ResponseMood){
    request.current?.abort();
    say("");
    set(next);
    rotate(prev=>({...prev,[next]:prev[next]+1}));
  }
  const [status,update]=useState<Awaited<ReturnType<typeof teacherStatus>>>();
  useEffect(()=>{void teacherStatus().then(update);},[]);
  const [note,say]=useState("");
  const request=useRef<AbortController|null>(null);
  useEffect(()=>()=>request.current?.abort(),[]);
  async function play(teacher:Teacher,target:string){
    request.current?.abort();
    const controller=new AbortController();
    request.current=controller;
    const state=await teacherStatus();
    if(controller.signal.aborted)return;
    update(state);

    const reply=teacherReply(teacher,mood,target,turn);
    say("Loading Tamil feedback…");
    try{
      const result=await speakTamil(reply.text,{...reply,onMouth:level=>move({teacher,level}),signal:controller.signal});
      if(!controller.signal.aborted)say(result.sharedNarrator?"Playing the shared narrator.":(teacher==="avvai"?"Paatti":"Aasaan")+(mood==="exact"?" · Praise":mood==="partial"?" · Almost":" · Encouragement"));
    }catch{if(!controller.signal.aborted)say("Voice unavailable. The Tamil message is shown above.");}
  }
  return <View style={{gap:14,padding:16}}>
    <Text style={{color:"#ffda87",fontWeight:"900",textAlign:"center",fontSize:22}}>{t("Meet your teachers")}</Text>
    <Text style={{color:"white",textAlign:"center"}}>{t("Preview the responses you’ll hear after Speak & check.")}</Text>
    {status==="ready"&&<Text style={{color:"#b6f5d5",textAlign:"center",fontWeight:"700"}}>{t("Sarvam connected · Two voices ready")}</Text>}
    {(status==="missing"||status==="offline")&&<Text style={{color:"#ffe7ad",textAlign:"center",fontWeight:"600"}}>
      {t(status==="missing"?"Two voices need a server key. Playback uses the shared narrator.":"Local voice server offline. Using shared narration.")}
    </Text>}
    <View style={{flexDirection:"row",gap:10}}>
      {(["exact","partial","retry"] as const).map(m=><Pressable accessibilityRole="button" key={m} accessibilityState={{selected:m===mood}}
        onPress={()=>preview(m)}
        style={{flex:1,borderRadius:16,paddingVertical:15,backgroundColor:m===mood?"#ffd275":"#173342"}}>
        <Text style={{color:m===mood?"#173342":"white",textAlign:"center",fontWeight:"800"}}>{t(labels[m])}</Text>
      </Pressable>)}
    </View>
    <Pressable accessibilityRole="button" onPress={()=>preview(mood)} style={{alignSelf:"center",padding:12}}>
      <Text style={{color:"#ffda87",fontWeight:"800"}}>{t("↻ Another reaction")}</Text>
    </Pressable>
    {(["avvai","valluvar"] as const).map((teacher,i)=>{
      const target=(i?["தமிழ்","மலர்","நிலா","கடல்"]:["அம்மா","மாம்பழம்","யானை","கிளி"])[turn%4];
      return <TeacherFeedback level={mouth?.teacher===teacher?mouth.level:null} turn={turn} key={teacher} teacher={teacher} target={target} mood={mood} tip="" onReplay={()=>play(teacher,target)}/>;
    })}
    <Text accessibilityLiveRegion="polite" style={{color:"white",textAlign:"center"}}>{t(note)}</Text>
  </View>;
}
