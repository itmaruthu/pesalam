import React,{useEffect,useState} from "react";
import {Image,View} from "react-native";
import type {ResponseMood,Teacher} from "../lib/practice";

const sheet=require("../assets/river/mentors.png");
// Each mentor occupies two rows. The first row is articulation, the next is
// laughter, a proud smile, reassurance and delighted surprise.
const praise=[[7,4],[5,0],[0,4],[4,5]] as const;
export function TeacherFace({teacher,mood,turn,level}:{teacher:Teacher;mood:ResponseMood|null;turn:number;level:number|null}){
  const talking=level!==null;
  const [settled,settle]=useState(false);
  useEffect(()=>{
    settle(false);
    if(talking || mood!=="exact")return;
    const timer=setTimeout(()=>settle(true),650);
    return ()=>clearTimeout(timer);
  },[talking,mood,turn]);
  const frame=level??(mood==="exact"?praise[turn%4][settled?1:0]:mood==="retry"?6:0);
  const size=mood==="exact"?164:112;
  const cell=size+4;
  const col=frame%4,row=(teacher==="avvai"?0:2)+Math.floor(frame/4);
  const name=teacher==="avvai"?"Paatti":"Aasaan";
  return <View accessible accessibilityLabel={name+(talking?" speaking Tamil":mood==="exact"?" celebrating":"")}
    style={{width:size,height:size,overflow:"hidden",borderRadius:size/2,backgroundColor:"#103333"}}>
    <Image source={sheet} fadeDuration={0} resizeMode="stretch" style={{
      position:"absolute",width:cell*4,height:cell*4,left:-col*cell-2,top:-row*cell-2,
    }}/>
  </View>;
}
