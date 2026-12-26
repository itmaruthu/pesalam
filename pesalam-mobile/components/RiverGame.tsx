import React, { useEffect, useRef, useState } from "react";
import { AccessibilityInfo, Animated, Easing, Image, ImageBackground, Pressable,
  ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { voyages, wave } from "../lib/river";
import { coins, type ProgressState } from "../lib/progress";
import { speakTamil } from "../lib/api";

const scenes = [require("../assets/river/river0.png"), require("../assets/river/river2.png"),
  require("../assets/river/river1.png")];
const ink = "#132539", gold = "#ffd277", cream = "#fff3d2";
type Props = {
  progress: ProgressState;
  finish: (chapter: number) => void;
  leave: (to: "trail" | "adventure" | "mango" | "ezhuthu" | "olai") => void;
};

function guideReply(chapter: number) {
  return ["பயணம் தொடங்கியது!", "மீனைக் கண்டாயா?", "அதோ, மான்!", "மழை வருகிறது!",
    "நெல் வளர்கிறது!", "விளக்கு எரிகிறது!", "நல்லது செய்வோம்!", "நன்றாகக் கற்றாய்!"][chapter];
}

function Action({label, tap, bright=false}: {label:string; tap:()=>void; bright?:boolean}) {
  return <Pressable accessibilityRole="button" onPress={tap}
    style={({pressed}) => [s.action, bright && s.bright, pressed && {opacity:0.72}]}>
    <Text style={[s.label, bright && {color:ink}]}>{label}</Text>
  </Pressable>;
}

export function RiverGame({progress,finish,leave}: Props) {
  const {height,width} = useWindowDimensions();
  const [chapter, setChapter] = useState(progress.crossings % voyages.length);
  const [step, setStep] = useState(0);
  const [menu, setMenu] = useState(false);
  const [misses, setMisses] = useState(0);
  const [combo, streak] = useState(0);
  const [reward, setReward] = useState(false);
  const [moving, setMoving] = useState(false);
  const [quiet, reduce] = useState(true);
  const [listen, setListen] = useState(false);
  const [audio, setAudio] = useState<"loading"|"ready"|"offline">("ready");
  const [repeat, replay] = useState(0);
  const [hint, reveal] = useState(false);
  const drift = useRef(new Animated.Value(0)).current;
  const boat = useRef(new Animated.Value(1)).current;
  const busy = useRef(false);
  const trip = voyages[chapter];
  const won = step === 4;
  const current = wave(chapter, Math.min(step,3));
  const guided = progress.village.level === "Guided";
  const help = hint || misses >= 2;
  const words = trip.line.split(" ");
  const spoken = won ? trip.line : current.answer;
  const response = guideReply(chapter);
  const field = Math.min(width,620);
  const depth = Math.max(640,height);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(reduce).catch(() => reduce(true));
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged",reduce);
    return () => sub.remove();
  },[]);
  useEffect(() => {
    if (!listen || menu || moving) return;
    const request = new AbortController();
    setAudio("loading");
    speakTamil(spoken,{teacher:trip.guide==="Avvaiyar"?"avvai":"valluvar",slow: !won && (guided || repeat > 0),signal:request.signal})
      .then(() => { if (!request.signal.aborted) setAudio("ready"); })
      .catch(() => {
        if (request.signal.aborted) return;
        setAudio("offline");
        setListen(false);
      });
    return () => request.abort();
  },[spoken,listen,menu,moving,repeat,guided,won,step]);

  useEffect(() => {
    drift.setValue(0);
    if (menu || won || moving || quiet || help || audio==="loading") return;
    const flow = Animated.timing(drift,{toValue:1, duration: guided ? 11000 :
      progress.village.level === "Explorer" ? 8500 : 6500, easing:Easing.linear,useNativeDriver:true});
    flow.start(({finished}) => {
      if (finished) { setMisses(m => m+1); streak(0); }
    });
    return () => flow.stop();
  },[chapter,step,misses,menu,won,moving,quiet,help,drift,guided,progress.village.level,audio]);

  function sail(lane:number) {
    if (busy.current || won || menu) return;
    busy.current = true;
    setMoving(true);
    Animated.timing(boat,{toValue:lane,duration:quiet ? 0 : 260,useNativeDriver:true}).start(() => {
      busy.current = false;
      setMoving(false);
      if (lane !== current.lane) {
        setMisses(n => n+1);
        streak(0);
        return;
      }
      if (step === 3) {
        setReward(chapter === progress.crossings);
        finish(chapter);
      }
      streak(n => n+1);
      setMisses(0);
      replay(0);
      reveal(false);
      setStep(step+1);
    });
  }

  function travel(n:number) {
    setChapter(n);
    setStep(0);
    setMisses(0);
    reveal(false);
    replay(0);
    streak(0);
    boat.setValue(1);
    setMenu(false);
  }

  const guide = trip.guide === "Avvaiyar";
  return <View style={s.root}>
    <StatusBar style="light" />
    <ImageBackground source={scenes[chapter%3]} blurRadius={18} style={StyleSheet.absoluteFill} />
    <View style={s.shade}/>
    <ScrollView style={{width:field}} contentContainerStyle={{minHeight:depth}} bounces={false}>
      <ImageBackground source={scenes[chapter%3]} resizeMode="stretch" style={{height:depth}}>
        <View style={s.hud}>
          <Action label={menu ? "Resume" : "☰  Map"} tap={() => {if (!moving) setMenu(!menu);}}/>
          <View style={{alignItems:"center"}}>
            <Text style={s.brand}>பேசலாம்</Text>
            <Text style={s.small}>{chapter+1} / 8  ·  {trip.name}</Text>
          </View>
          <Text style={s.score}>◉ {coins(progress)} </Text>
        </View>
        {menu ? <ScrollView nestedScrollEnabled style={s.sheet} contentContainerStyle={s.stack}>
          <Text style={s.title}>காவிரி · River voyage</Text>
          <Text style={s.white}>Choose a landing or revisit a game.</Text>
          <View style={s.wrap}>{voyages.map((v,i) => i<=progress.crossings ?
            <Action key={i} label={(i<progress.crossings ? "✓ " : "")+v.name} tap={() => travel(i)}/> :
            <Text key={i} style={s.lock}>◇ {v.name}</Text>)}</View>
          <Text style={s.eyebrow}>MORE TO EXPLORE</Text>
          <Action bright label="Village · Market · Cook · Family" tap={() => leave("adventure")} />
          <View style={s.wrap}>
            <Action label="Mango Catch" tap={() => leave("mango")} />
            <Action label="Speed Quiz" tap={() => leave("ezhuthu")} />
            <Action label="Olai" tap={() => leave("olai")} />
            <Action label="Trail & profile" tap={() => leave("trail")} />
          </View>
          <Text style={s.white}>Sarvam listening sends only the game’s Tamil text to the speech service. No microphone. The guides are imagined portrayals.</Text>
        </ScrollView> : won ? <View style={[s.sheet,{marginTop:depth*0.22,flex:0}]}>
          <View style={s.stack}>
            <Text style={s.eyebrow}>{trip.name.toUpperCase()}  ·  {reward ? "+40 XP   +10 COINS" : "PRACTICE"}</Text>
            <Text style={s.white}>{trip.guide} · {response}</Text>
            <Text style={s.title}>{trip.line}</Text>
            <Text style={s.white}>{trip.meaning}</Text>
            <Text style={s.white}>{audio === "offline" ? "Audio unavailable. Read it aloud." : "Say the whole line with "+trip.guide+"."}</Text>
            <Action label={listen ? "▶  Hear again" : "▶  Hear with Sarvam"} tap={() => { setListen(true); replay(n=>n+1); }}/>
            <Action bright label={chapter===7 ? "Voyage complete · Open map" : "Sail to "+voyages[chapter+1].name+"  →"}
              tap={() => chapter===7 ? setMenu(true) : travel(chapter+1)} />
          </View>
        </View> : <>
          <View style={s.dialog}>
            <Image source={guide ? require("../assets/river/avvai.png") : require("../assets/river/valluvar.png")} style={s.face}/>
            <View style={{flex:1}}>
              <Text style={s.name}>{trip.guide}  ·  {trip.task}</Text>
              <Text style={s.clue}>{listen && !help && !misses ? (audio==="loading" ? "Preparing voice…" : "Catch what you hear") : current.picture ? current.answer : current.clue}</Text>
              <Text style={s.note}>{current.picture ? (help || misses ? "Find the "+current.clue.toLowerCase() : "Steer to the picture") : help ? "Catch  "+current.answer : misses ? "Try again · "+current.answer : step===3 ? "Last crossing · From memory" : "Tap the matching raft to steer"}</Text>
            </View>
          </View>
          <View style={s.ribbon}>
            <Text style={s.white}>{step===3 ? "◆   ◆   ◆     FINAL CROSSING" :
              words.map((w,i) => i<step || (i===step && (help || (guided && !listen))) ? w : "＿").join("   ")}</Text>
          </View>
          <View style={s.race}>
            <View style={s.track}>{[0,1,2,3].map(i=><View key={i} style={[s.dot,i<step && {backgroundColor:gold}]}/>)}
              <Text style={s.small}>  {combo ? combo+"× combo" : "Catch 4"}</Text></View>
            <Animated.View style={[s.rafts,{transform:[{translateY:drift.interpolate({inputRange:[0,1],outputRange:[0,depth*.155]})}]}]}>
              {current.choices.map((word,i)=><Pressable key={word} disabled={moving} accessibilityRole="button"
                onPress={()=>sail(i)} style={({pressed})=>[s.raft,help && i===current.lane && s.highlight,pressed && {opacity:0.65}]}>
                <Text adjustsFontSizeToFit numberOfLines={1} style={[s.word,{fontSize:current.picture ? 30 : field<390 ? 14 : 18}]}>{word}</Text>
              </Pressable>)}
            </Animated.View>
            <Animated.View pointerEvents="none" style={[s.boat,{transform:[{translateX:boat.interpolate({inputRange:[0,1,2],outputRange:[-field/3,0,field/3]})}]}]}>
              <Image source={require("../assets/river/boat.png")} resizeMode="contain" style={{width:90,height:80}}/>
            </Animated.View>
          </View>
          <View style={s.controls}>
            <Action label={listen ? "Voice off" : "▶ Sarvam listen"} tap={()=>{setListen(!listen);setAudio("ready");reveal(false);}}/>
            {listen && <Action label="Slow" tap={()=>replay(n=>n+1)}/>}
            <Action label={help ? "▶ Flow" : "Hint"} tap={()=>{setMisses(0);reveal(!help);}}/>
          </View>
          {audio==="offline" && <Text style={s.offline}>Voice unavailable · Follow the text</Text>}
        </>}
      </ImageBackground>
    </ScrollView>
  </View>;
}

const s = StyleSheet.create({
  root:{ flex:1, alignItems:"center", backgroundColor:ink },
  shade:{position:"absolute",top:0,bottom:0,left:0,right:0,backgroundColor:"#091827bb"},
  hud:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",paddingHorizontal:14,paddingTop:46,paddingBottom:12,backgroundColor:"#141c32d9"},
  brand:{fontSize:20,fontWeight:"900",color:gold},
  small:{color:cream,fontSize:13,fontWeight:"700"},
  score:{fontSize:17,color:gold,fontWeight:"900",minWidth:68,textAlign:"center"},
  dialog:{marginTop:14,marginHorizontal:13,backgroundColor:cream,borderColor:"#e8ae53",borderWidth:2,borderBottomWidth:5,borderRadius:20,flexDirection:"row",gap:8,alignItems:"center",paddingRight:10},
  face:{height:96,width:76,alignSelf:"flex-end",borderBottomLeftRadius:17},
  name:{color:"#853323",fontWeight:"800",fontSize:13,marginTop:6},
  clue:{color:ink,fontSize:21,fontWeight:"900"},
  note:{fontSize:13,fontWeight:"600",color:"#504231",marginBottom:6},
  ribbon:{alignSelf:"center",paddingHorizontal:18,paddingVertical:7,backgroundColor:"#19243cee",borderRadius:15,marginTop:9},
  race:{position:"absolute",top:"49%",bottom:92,width:"100%"},
  track:{flexDirection:"row",gap:5,alignItems:"center",alignSelf:"center",paddingHorizontal:13,paddingVertical:6,borderRadius:18,backgroundColor:"#14273bd9"},
  dot:{width:11,height:11,backgroundColor:"#607486",transform:[{rotate:"45deg"}],marginHorizontal:2},
  rafts:{flexDirection:"row",gap:8,paddingHorizontal:7,marginTop:9,zIndex:2},
  raft:{flex:1,justifyContent:"center",alignItems:"center",backgroundColor:"#ffda86",height:61,borderRadius:14,borderWidth:2,borderBottomWidth:8,borderColor:"#8d4627",paddingHorizontal:2},
  word:{color:"#461f21",fontWeight:"900"},
  highlight:{borderColor:"#148555",backgroundColor:"#ccffac"},
  boat:{position:"absolute",bottom:0,alignSelf:"center"},
  controls:{position:"absolute",bottom:34,width:"100%",flexDirection:"row",justifyContent:"center",gap:8},
  offline:{position:"absolute",bottom:12,color:cream,alignSelf:"center",backgroundColor:ink},
  action:{paddingHorizontal:12,minHeight:48,justifyContent:"center",backgroundColor:"#18283d",borderColor:"#dfb466",borderWidth:1,borderRadius:16},
  label:{fontWeight:"800",fontSize:14,color:cream,textAlign:"center"},
  bright:{backgroundColor:gold,borderBottomWidth:4},
  sheet:{margin:14,borderRadius:24,backgroundColor:"#102036f5",borderColor:gold,borderWidth:1},
  stack:{gap:12,padding:16},
  wrap:{flexDirection:"row",flexWrap:"wrap",gap:8,justifyContent:"center"},
  title:{color:gold,fontWeight:"900",fontSize:23,textAlign:"center"},
  white:{color:cream,fontSize:16,textAlign:"center",fontWeight:"600"},
  eyebrow:{color:gold,textAlign:"center",fontSize:13,letterSpacing:1.3,fontWeight:"900"},
  lock:{color:"#c5ceda",padding:10},
});
