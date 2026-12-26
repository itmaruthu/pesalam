import React, { useEffect, useMemo, useRef, useState } from "react";
import { Image, ImageBackground, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { RiverGame } from "./RiverGame";
import { HelmVoice } from "./HelmVoice";
import { voyages } from "../lib/river";
import { approach, controls, course, finishLine, launch, steer, tick } from "../lib/rapids";

type Props=React.ComponentProps<typeof RiverGame> & {openLetters:()=>void};
const water=require("../assets/river/current.png");
const chest=require("../assets/river/chest.png");
const rock=require("../assets/river/boulder.png");
const boat=require("../assets/river/boat.png");
const horizons=[require("../assets/river/river0.png"),require("../assets/river/river2.png"),require("../assets/river/river1.png")];

function Key({label,go,active=false}: {label:string;go:()=>void;active?:boolean}) {
  return <Pressable accessibilityRole="button" onPress={go}
    style={({pressed})=>[s.key,active && s.gold,pressed && {opacity:.7}]}>
    <Text style={[s.keyText,active && {color:"#482508"}]}>{label}</Text>
  </Pressable>;
}

export function Rapids(props:Props) {
  const {progress,finish}=props;
  const {width,height}=useWindowDimensions();
  const w=Math.min(width,600);
  const h=Math.max(530,height);
  const sky=Math.round(h*.21);
  const river=h-sky-128;
  const bow=river*.79;
  const [chapter,choose]=useState(progress.crossings%voyages.length);
  const [mode,set]=useState<"ready"|"play"|"paused"|"end"|"words">("ready");
  const [manual,tapped]=useState(0);
  const [paid,reward]=useState(false);
  const [voiceKey,heard]=useState(-1);
  const [run,render]=useState(launch);
  const live=useRef(run);
  const trip=voyages[chapter];
  const items=useMemo(()=>course(chapter),[chapter]);
  const speed=(progress.village.level==="Guided"?16:progress.village.level==="Explorer"?20:23)+chapter*.65;
  const update=(next:typeof run)=>{live.current=next;render(next);};
  const start=(n:number)=>{
    choose(n);update(launch());heard(-1);set("play");
  };
  function control(key:number,voice=false) {
    update(steer(live.current,key));
    if(!voice)tapped(n=>n+1);
    heard(voice?key:-1);
  }
  useEffect(()=>{
    if(mode!=="play") return;
    let last=0,id=0;
    function loop(now:number) {
      const dt=last ? Math.min(.05,(now-last)/1000) : 0;
      last=now;
      const next=tick(live.current,dt,items,speed);
      update(next);
      if(next.distance>=finishLine) {
        set("end");
        const first=next.gold>=3 && progress.crossings===chapter;
        reward(first);
        if(first) finish(chapter);
      } else id=requestAnimationFrame(loop);
    }
    id=requestAnimationFrame(loop);
    return ()=>cancelAnimationFrame(id);
  },[mode,items,speed,chapter,progress.crossings]);
  if(mode==="words") return <RiverGame {...props} />;
  const tile=w*1.33;
  const scroll=(run.distance*bow/approach)%tile;
  const lift=Math.sin(Math.PI*run.jump);
  const size=Math.min(w*.19,78);
  const x=(lane:number)=>w*(.235+.265*lane);
  const resume=mode==="paused";
  const cleared=run.gold>=3;
  const last=chapter===voyages.length-1;
  return <View style={s.page}>
    <StatusBar style="light"/>
    <ImageBackground source={horizons[chapter%3]} blurRadius={15} style={StyleSheet.absoluteFill}/>
    <View style={s.tint}/>
    <ScrollView bounces={false} style={{width:w}}>
      <View style={{height:h,overflow:"hidden",backgroundColor:"#102738"}}>
        <View style={{height:sky,overflow:"hidden"}}>
          <Image source={horizons[chapter%3]} resizeMode="stretch"
            style={{position:"absolute",width:w,height:sky*3.5,bottom:-sky*1.84}}/>
          <View style={s.hud}>
            <Key label={resume?"▶":"Ⅱ  Map"} go={()=>set(resume?"play":"paused")}/>
            <View style={s.pill}><Text style={s.light}>{trip.name} · {Math.floor(run.distance)} m</Text></View>
            <View style={[s.pill,{flexDirection:"row",gap:4}]}>
              <Image source={chest} style={{width:26,height:21}}/><Text style={s.light}>{run.gold}/6</Text>
            </View>
          </View>
          <View style={s.meter}><View style={{width:`${run.distance/finishLine*100}%`,height:5,backgroundColor:"#ffcf5b"}}/></View>
        </View>
        <View style={{height:river,overflow:"hidden",backgroundColor:"#187b88"}}>
          <View pointerEvents="none" style={{transform:[{translateY:scroll-tile}]}}>
            {Array.from({length:Math.ceil(river/tile)+1},(_,i)=>
              <Image key={i} source={water} resizeMode="stretch" style={{width:w,height:tile+1,marginBottom:-1}}/>)}
          </View>
          {items.map(({at,lane,kind},i)=>{
            const y=bow-(at-run.distance)*bow/approach;
            if(y< -40 || y>river+40) return null;
            if(kind==="gold" && at<=run.distance) return null;
            const d=kind==="rock"?size*.9:size*.77;
            return <Image key={i} source={kind==="rock"?rock:chest} resizeMode="contain"
              style={{position:"absolute",top:y-d/2,left:x(lane)-d/2,width:d,height:d}}/>;
          })}
          {run.distance>finishLine-approach && <View style={[s.finish,{top:bow-(finishLine-run.distance)*bow/approach}]}>
            <Text style={s.light}>◆  கரை  ·  LANDING  ◆</Text>
          </View>}
          <View style={{position:"absolute",left:x(run.x)-size/2,top:bow-size/2,width:size,height:size}}>
            {[-1,1].map(dir=><View key={dir} style={{position:"absolute",left:size*(.5+dir*.32),top:size*.72,
              width:5,height:size*.85,borderRadius:10,backgroundColor:"#b2fbea99",transform:[{rotate:(dir*-22)+"deg"}]}}/>)}
            <Image source={boat} resizeMode="contain" style={{height:size,width:size,opacity:run.stun>0?.65:1,
              transform:[{translateY:-lift*36},{scale:1+lift*.32},{rotate:((run.target-run.x)*14+Math.sin(run.distance*.2)*3)+"deg"}]}}/>
          </View>
          {mode==="play" && <View style={s.alert} pointerEvents="none">
            <Text style={s.light}>{run.flash>0?run.notice:voiceKey>=0?"🎙 "+controls[voiceKey]:cleared?"Treasure secured · Reach the landing":"Collect 3 chests · Avoid rocks"}</Text>
          </View>}
        </View>
        <View style={s.deck}>
          <View style={s.row}>{controls.map((c,i)=><View key={c} style={{flex:1}}>
            <Key label={c+"\n"+["← Left","Centre","Right →","↑ Jump"][i]} active={i===run.target || (i===3 && run.jump>0)} go={()=>control(i)}/>
          </View>)}</View>
          {mode==="play" && <HelmVoice manual={manual} apply={key=>control(key,true)}/>}
        </View>
        {mode!=="play" && <View style={[s.overlay,mode==="ready" && {backgroundColor:"#07192626"}]}>
          <ScrollView style={s.panel} contentContainerStyle={s.stack} nestedScrollEnabled>
            {mode==="end"?<>
              <Text style={s.title}>{cleared?"கரை சேர்ந்தோம்!":"Try another voyage"}</Text>
              <Text style={s.light}>{run.gold} chests · {run.hits} rocks {paid?"· +40 XP · +10 coins":""}</Text>
              <Text style={s.title}>{trip.line}</Text><Text style={s.light}>{trip.meaning}</Text>
              {cleared && !last && <Key active label={"Sail to "+voyages[chapter+1].name} go={()=>start(chapter+1)}/>}
              <Key label="Replay" go={()=>start(chapter)}/>
              <Key label="River map" go={()=>{update(launch());set("paused");}}/>
            </>:<>
              <Text style={s.title}>{resume?"River map":"காவிரி  ·  River Run"}</Text>
              {!resume && <View style={s.row}>
                <Image source={trip.guide==="Avvaiyar"?require("../assets/river/avvai.png"):require("../assets/river/valluvar.png")} style={{width:64,height:80}}/>
                <View style={{flex:1,gap:6}}><Text style={s.caption}>{trip.guide}</Text>
                <Text style={s.light}>Steer for 3 treasure chests. Dodge rocks or jump over them!</Text></View>
              </View>}
              {!resume && <Text style={s.light}>Optional mic streams all audio to Sarvam until stopped, paused or landed.</Text>}
              {!resume && <Key active label="🌊  Word rafts  ·  Catch Tamil words" go={()=>set("words")}/>}
              <Key active={resume} label={resume?"▶  Resume":"▶  Set sail  ·  "+trip.name} go={()=>set("play")}/>
              {!resume && <Key label="🏠  Back to lessons" go={()=>props.leave("trail")}/>}
              <Key label={"அ  Letter islands  ·  ★ "+progress.letterStars.length+"/31"} go={props.openLetters}/>
              {resume && <>
                <View style={[s.row,{flexWrap:"wrap",justifyContent:"center"}]}>
                  {voyages.map((v,i)=>i<=progress.crossings?<Key key={i} label={v.name} go={()=>start(i)}/>:null)}
                </View>
                <Key label="Word rafts · Sarvam listening" go={()=>set("words")}/>
                <Key label="Village & games" go={()=>props.leave("adventure")}/>
                <Key label="Trail & profile" go={()=>props.leave("trail")}/>
              </>}
            </>}
          </ScrollView>
        </View>}
      </View>
    </ScrollView>
  </View>;
}

const s=StyleSheet.create({
  page:{flex:1,alignItems:"center",backgroundColor:"#102738"},
  tint:{position:"absolute",top:0,left:0,bottom:0,right:0,backgroundColor:"#091827b0"},
  hud:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",paddingHorizontal:10,paddingTop:38},
  pill:{backgroundColor:"#09253be6",padding:9,borderRadius:16},
  meter:{position:"absolute",bottom:0,width:"100%",height:5,backgroundColor:"#142c40"},
  key:{minHeight:48,padding:7,borderRadius:14,backgroundColor:"#20425a",justifyContent:"center",borderWidth:1,borderColor:"#668493"},
  gold:{backgroundColor:"#ffcf65",borderColor:"#ffeb9c"},
  keyText:{color:"#fff4d6",fontWeight:"800",fontSize:14,textAlign:"center"},
  light:{fontSize:15,color:"#fff6dc",fontWeight:"700",textAlign:"center"},
  caption:{fontSize:15,color:"#ffc860",textAlign:"center",fontWeight:"900"},
  title:{fontSize:22,fontWeight:"900",textAlign:"center",color:"#ffe196"},
  row:{flexDirection:"row",alignItems:"center",gap:8},
  deck:{paddingHorizontal:10,paddingTop:8,gap:4},
  voice:{minHeight:48,justifyContent:"center",alignItems:"center"},
  alert:{position:"absolute",top:5,paddingHorizontal:12,paddingVertical:6,backgroundColor:"#102738cb",borderRadius:20,alignSelf:"center"},
  overlay:{position:"absolute",top:0,left:0,right:0,bottom:0,alignItems:"center",justifyContent:"center",backgroundColor:"#031c33a6"},
  panel:{maxHeight:"81%",width:"89%",maxWidth:380,flexGrow:0,borderRadius:24,borderWidth:2,borderColor:"#edbf63",backgroundColor:"#11283bf7"},
  stack:{padding:16,gap:14},
  finish:{position:"absolute",width:"100%",padding:5,backgroundColor:"#152d45cf"},
});
