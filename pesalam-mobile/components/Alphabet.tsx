import { useHome, useSound, useT } from "./HomeLanguage";
import React,{useMemo,useState,useEffect,useRef} from "react";
import {Image,ImageBackground,Pressable,ScrollView,StyleSheet,Text,View} from "react-native";
import {alphabet,shuffled,listeningRound} from "../lib/alphabet";
import {speakTamil} from "../lib/api";
import {missedAttempts,type ResponseMood,selectPair,type Selection} from "../lib/practice";
import {TeacherFace} from "./TeacherFace";
import {MeetTeachers} from "./TeacherFeedback";
import {Pronounce} from "./Pronounce";
import {WritePad} from "./WritePad";

type Props={stars:string[];earn:(letter:string)=>void;back:()=>void;roman:boolean};
const routes=["First sounds","Long & short","Forest friends","Village voices","Poet’s garden"];
const offsets=[-23,-5,18,26,8,-15,-26];
const HINDI_SOUNDS="ऎ ऒ  ·  छोटा ए, छोटा ओ।\nट ड ड़  (ட)  ·  जीभ की नोक पीछे मोड़ें।\nण  (ண)   ळ  (ள)  ·  जीभ पीछे मोड़कर तालू छुएँ।\nऴ  (ழ)  ·  जीभ पीछे मोड़ें, पर कहीं न छुएँ।\nत द  (த)   न  (ந)  ·  जीभ दाँतों पर।\nन  (ன)   ल  (ல)  ·  जीभ दाँतों के पीछे मसूड़े पर।\nर  (ற)  ·  ज़ोर वाला र। ற்ற लगभग ट्र जैसा।\nह  (ஃ)  ·  अगली आवाज़ से पहले हल्की साँस।";
const ink="#173342",gold="#ffd275",paper="#fff4d6";
function Button({label,action,bright=false}:{label:string;action:()=>void;bright?:boolean}){
  const t=useT();
  return <Pressable accessibilityRole="button" onPress={action} style={({pressed})=>[s.btn,bright&&s.bright,pressed&&{opacity:.75}]}>
    <Text style={[s.label,bright&&{color:ink}]}>{t(label)}</Text>
  </Pressable>;
}
function pageOf(i:number){return Math.min(4,Math.floor(i/6));}
export function Alphabet({stars,earn,back,roman}:Props){
  const read=useSound();
  const t=useT();
  const first=alphabet.findIndex(a=>!stars.includes(a.letter));
  const [page,turn]=useState(pageOf(Math.max(0,first)));
  const [index,choose]=useState(-1);
  const [guide,toggle]=useState(roman);
  const [round,restart]=useState(0);
  const trail=alphabet.slice(page*6,page===4?31:page*6+6);
  const start=(i:number)=>{turn(pageOf(i));choose(i);restart(r=>r+1);};
  return <View style={s.root}>
    <View style={s.frame}>
      <View style={s.top}>
        <Button label={index===-1?"← Back":"← Map"} action={()=>index===-1?back():choose(-1)}/>
        <Text style={s.label}>★ {stars.length} / 31</Text>
        <Button label={guide?"ABC ✓":"ABC"} action={()=>toggle(!guide)}/>
      </View>
      {index===-3?<ScrollView><MeetTeachers/></ScrollView>:index===-2?<LetterPairs key={round} trail={trail} again={()=>restart(r=>r+1)} exit={()=>choose(-1)}/>:index<0?<ScrollView contentContainerStyle={{paddingBottom:40}}>
        <ImageBackground source={require("../assets/river/river0.png")} imageStyle={{opacity:.80,height:480,top:-102}} style={s.sky}>
          <Text style={s.banner}>எழுத்துப் பயணம்</Text>
          <Text style={s.tag}>{t("Letter islands · Win a star at every stop")}</Text>
        </ImageBackground>
        <View style={s.tabs}>{routes.map((_,i)=><Button key={i} label={String(i+1)} bright={i===page} action={()=>turn(i)}/>)}</View>
        <Text style={s.label}>{t(routes[page])} · {t(page<2?"Vowels":page===4?"Consonants + ஃ":"Consonants")}</Text>
        <View style={s.tabs}><Button label="♫  Match letters & sounds" bright action={()=>choose(-2)}/><Button label="Meet teachers" action={()=>choose(-3)}/></View>
        <ImageBackground source={require("../assets/river/current.png")} resizeMode="stretch" style={s.path}>
          {trail.map(({letter,sound,words},i)=>{
            const complete=stars.includes(letter);
            const focus=page*6+i===first;
            return <View key={letter} style={{width:"100%",height:94,alignItems:"center",left:(offsets[i]+"%") as `${number}%`}}>
              {i>0 && <View pointerEvents="none" style={{position:"absolute",top:-27,left:offsets[i]>offsets[i-1]?"40%":"60%"}}>
                <Text style={{fontSize:19,color:paper}}>◆</Text></View>}
              <Pressable accessibilityRole="button" accessibilityLabel={letter+" "+sound+(complete?" completed":"")}
                onPress={()=>start(page*6+i)} style={({pressed})=>[s.island,complete&&s.bright,focus&&s.focus,pressed&&{transform:[{scale:.93}]}]}>
                <Text style={s.letter}>{letter}</Text>
                {guide&&<Text style={s.roman}>{read(letter,sound)}</Text>}
                <Text style={s.badge}>{complete?"⭐":words[0][0]}</Text>
              </Pressable>
              {focus&&<Text style={s.flag}>{t("PLAY")}</Text>}
            </View>;
          })}
        </ImageBackground>
        <View style={s.tabs}>
          {page>0&&<Button label="← Previous" action={()=>turn(page-1)}/>}
          {page<4&&<Button bright label="Next island →" action={()=>turn(page+1)}/>}
          {stars.length>0&&<Button label="Surprise review" action={()=>start(shuffled(alphabet.map((a,i)=>stars.includes(a.letter)?i:-1).filter(i=>i>=0))[0])}/>}
        </View>
      </ScrollView>:<Lesson key={round} index={index} guide={guide} owned={stars.includes(alphabet[index].letter)}
        complete={()=>earn(alphabet[index].letter)} again={()=>start(index)} skip={()=>start((index+1)%alphabet.length)} next={()=>index<30?start(index+1):choose(-1)}/>}
    </View>
  </View>;
}

function useTileVoice(teacher:"avvai"|"valluvar",onMouth?:(value:number|null)=>void){
  const [spoken,setSpoken]=useState("");

  const audio=useRef<AbortController|null>(null);
  const hush=()=>{audio.current?.abort();setSpoken("");};
  useEffect(()=>()=>audio.current?.abort(),[]);
  function pronounce(value:string){
    audio.current?.abort();
    const controller=new AbortController();
    audio.current=controller;
    setSpoken("🔊 Listen");
    speakTamil(value,{onMouth,teacher,signal:controller.signal}).catch(()=>{
      if(!controller.signal.aborted)setSpoken("Audio unavailable · Try another tile.");
    });
  }
  return {spoken,hush,pronounce};
}

function LetterPairs({trail,again,exit}:{trail:typeof alphabet;again:()=>void;exit:()=>void}){
  const t=useT();
  const read=useSound();
  const {spoken,pronounce}=useTileVoice(alphabet.indexOf(trail[0])<12?"avvai":"valluvar");
  const [pick,select]=useState<Selection|null>(null);
  const [done,save]=useState<number[]>([]);
  const [note,tell]=useState("Start on either side. Listen for the same sound.");
  const [left]=useState(()=>shuffled(trail.map((_,i)=>i)));
  const [sounds]=useState(()=>shuffled(left));
  function press(i:number,side:Selection["side"]){
    pronounce(trail[i].letter);
    if(done.includes(i))return;
    const {selected,outcome}=selectPair(pick,{index:i,side});
    select(selected);
    if(outcome==="match"){
      save([...done,i]);
      tell(trail[i].letter+" · "+read(trail[i].letter,trail[i].sound)+" ✓  "+t(trail[i].tip));
    }else if(outcome==="retry")tell("Listen again. Try another match.");
    else tell(side==="word"?"Find the sound on the right.":"Find its Tamil letter.");
  }
  return <ScrollView contentContainerStyle={s.body}>
    <Text style={s.label}>{t("Letter echoes")} · {done.length}/{trail.length}</Text>
    <Text accessibilityLiveRegion="polite" style={s.label}>{t(done.length===trail.length?"அருமை! Every sound matched.":note)}</Text>
    {!!spoken&&<Text style={s.label}>{t(spoken)}</Text>}
    <View style={s.grid}>{([["word",left],["picture",sounds]] as const).map(([side,indices])=>
      <View key={side} style={s.column}>{indices.map(i=>
        <Pressable key={i} accessibilityRole="button" onPress={()=>press(i,side)}
          style={[s.tile,{minHeight:62},pick?.side===side&&pick.index===i&&s.bright,done.includes(i)&&s.found]}>
          <Text style={[s.bodyText,{fontSize:22}]}>{side==="word"?trail[i].letter:read(trail[i].letter,trail[i].sound)}{done.includes(i)?" ✓":""}</Text>
        </Pressable>)}</View>)}</View>
    <View style={s.tabs}><Button label="Shuffle" action={again}/><Button label="Back to map" bright action={exit}/></View>
  </ScrollView>;
}

function ListeningRound({move,index,step,continueToSpeech}:{move:(level:number|null)=>void;index:number;step:number;continueToSpeech:()=>void}){
  const t=useT();
  const [{target,choices}]=useState(()=>listeningRound(index,step));
  const [mode,setMode]=useState<"start"|"loading"|"playing"|"reading">("start");
  const [retry,tell]=useState("");
  const request=useRef<AbortController|null>(null);
  useEffect(()=>()=>request.current?.abort(),[]);
  function read(){
    request.current?.abort();
    tell("");
    setMode("reading");
  }
  async function hear(slow:boolean){
    request.current?.abort();
    const controller=new AbortController();
    request.current=controller;
    setMode("loading");
    tell("");
    try{
      await speakTamil(target,{onMouth:move,teacher:index<12?"avvai":"valluvar",slow,signal:controller.signal});
      if(!controller.signal.aborted)setMode("playing");
    }catch{
      if(!controller.signal.aborted){
        setMode("reading");
        tell("Audio unavailable. Match the text to keep going.");
      }
    }
  }
  return <View style={s.card}>
    <Text style={s.sub}>{t("1 of 2 · Listen")}</Text>
    <Text style={s.bodyText}>{t(mode==="reading"?"Find the matching Tamil text.":step===0?"Which letter do you hear?":"Which word do you hear?")}</Text>
    <View style={s.tabs}>
      <Button label={mode==="loading"?"Loading…":mode==="playing"?"▶ Replay":"▶ Listen"} bright action={()=>void hear(false)}/>
      <Button label="Slow" action={()=>void hear(true)}/>
    </View>
    {mode==="reading"&&<Text style={s.word}>{target}</Text>}
    {(mode==="playing"||mode==="reading")&&choices.map(c=>
      <Button key={c} label={c} action={()=>{
        if(c===target)continueToSpeech();
        else tell(mode==="playing"?"Try Slow and listen again.":"Look closely at the letters and try again.");
      }}/>)}
    {!!retry&&<Text accessibilityLiveRegion="polite" style={s.bodyText}>{t(retry)}</Text>}
    {mode!=="reading"&&<Button label="Use text instead" action={read}/>}
  </View>;
}

function Lesson({index,guide,owned,complete,again,next,skip}:{skip:()=>void;index:number;guide:boolean;owned:boolean;complete:()=>void;again:()=>void;next:()=>void}){
  const read=useSound();
  const t=useT(),home=useHome();
  const {letter,sound,tip,words}=alphabet[index];
  const [level,moveMouth]=useState<number|null>(null);
  const misses=useRef(0);
  const [moving,move]=useState(false);
  function checked(result:ResponseMood){
    misses.current=missedAttempts(misses.current,result);
    if(misses.current===3)move(true);
    return misses.current;
  }
  useEffect(()=>{
    if(!moving)return;
    const timer=setTimeout(skip,6000);
    return ()=>clearTimeout(timer);
  },[moving]);
  const [step,setStep]=useState(0);
  const [speaking,switchToSpeech]=useState(false);
  const listening=step<4&&!speaking;
  function go(n:number){
    hush();
    switchToSpeech(false);
    setStep(n);
  }
  const [keyOpen,showKey]=useState(false);
  const [matched,match]=useState<number[]>([]);
  const [pick,select]=useState<Selection|null>(null);
  const [turn,bump]=useState(0);
  const {spoken,hush,pronounce}=useTileVoice(index<12?"avvai":"valluvar",moveMouth);
  const [hint,tell]=useState("");
  const [bonus,setBonus]=useState(false);
  const [order,pictures,choices]=useMemo(()=>{
    const pool=index<12?alphabet.slice(0,12):alphabet.slice(12);
    return [shuffled([0,1,2]),shuffled([0,1,2]),shuffled([letter,...shuffled(pool.map(x=>x.letter).filter(x=>x!==letter)).slice(0,2)])] as const;
  },[index,letter]);
  const word=words[Math.max(0,step-1)]??words[0];
  const [pic,ta,roman,en]=word;
  const split=ta.indexOf(letter);
  function pair(i:number,side:Selection["side"]){
    bump(n=>n+1);
    pronounce(words[i][1]);
    if(matched.includes(i))return;
    const {selected,outcome}=selectPair(pick,{index:i,side});
    select(selected);
    if(outcome==="choose")return tell(side==="word"?"Now tap its picture.":"Now tap its Tamil word.");
    if(outcome==="retry")return tell("Try again. Listen to both and match the sounds.");
    match([...matched,i]);tell(words[i][1]+" · "+t(words[i][3])+" ✓");
    if(matched.length===2){setStep(5);tell("");}
  }
  return <ScrollView pointerEvents={moving?"none":"auto"} key={step+"-"+speaking} contentContainerStyle={s.body}>
    <View style={s.tabs}>{Array.from({length:7},(_,i)=><View key={i} style={[s.dot,{backgroundColor:i<step?gold:i===step?paper:"#47747a"}]}/>)}</View>
    {(listening||step>=4)&&<View style={s.guide}>
      <TeacherFace teacher={index<12?"avvai":"valluvar"} mood={step===7?"exact":null} turn={step} level={level}/>
      <Text style={[s.label,{flex:1}]}>{t(listening?"Listen first. Then it’s your turn to say it.":step===4?"Tap either side to listen. Match the word and picture.":step===5?"Which letter did you collect?":step===6?"Now write it on the palm leaf!":"அருமை! You found all three.")}</Text>
    </View>}
    {step>=4&&!!spoken&&<Text style={s.label}>{t(spoken)}</Text>}
    {listening?<ListeningRound move={moveMouth} index={index} step={step} continueToSpeech={()=>switchToSpeech(true)}/>:step<4?<View style={s.card}>
      <Text style={s.sub}>{t("2 of 2 · Speak"+(step>0?" · Word "+step+"/3":""))}</Text>
      {step===0?<Text style={s.big}>{letter}</Text>:<>
        <Text style={{fontSize:70,textAlign:"center"}}>{pic}</Text>
        <Text style={s.word}>{ta.slice(0,split)}<Text style={{color:"#aa3228"}}>{letter}</Text>{ta.slice(split+letter.length)}</Text>
      </>}
      {guide&&<Text style={s.sub}>{step===0?read(letter,sound):read(ta,roman)}</Text>}
      <Text style={s.bodyText}>{t(step===0?(index<12?"Vowel · உயிர்":index===30?"Special letter · ஆய்தம்":"Consonant · மெய்"):en)}</Text>
      <Pronounce checked={checked} skip={skip} teacher={index<12?"avvai":"valluvar"} key={step} text={step===0?letter:ta} tip={tip} example={words[0][1]} beforePlay={hush}/>
      {guide&&<Pressable accessibilityRole="button" accessibilityState={{expanded:keyOpen}}
        onPress={()=>showKey(!keyOpen)} style={{minHeight:46,justifyContent:"center"}}>
        <Text style={s.roman}>{t(keyOpen?"Hide sound guide ↑":"How do I read these sounds? ↓")}</Text>
      </Pressable>}
      {guide&&keyOpen&&<Text style={{color:ink,fontSize:15,lineHeight:23}}>
        {home==="hi"?HINDI_SOUNDS:"ā ī ū ē ō  ·  Hold the vowel longer.\nT D  (ட)  ·  Curl the tongue tip back.\nN  (ண)   L  (ள)  ·  Curl back and touch the roof.\nzh  (ழ)  ·  Curl back, but touch nothing.\nn  (ந)  ·  Tongue on the teeth.\nn  (ன)   l  (ல)  ·  Tongue on the ridge behind the teeth.\nth dh  (த)  ·  Tongue on the teeth, no hiss.\nR  (ற)  ·  A strong r. ற்ற sounds like tr.\nh  (ஃ)  ·  A small breath before the next sound."}
      </Text>}
      <View style={s.tabs}>
        <Button label="← Listen again" action={()=>go(step)}/>
        {step>0&&<Button label="Previous" action={()=>go(step-1)}/>}
        <Button bright label={step===0?"Explore words →":step===3?"Match pictures →":"Next word →"} action={()=>go(step+1)}/>
      </View>
    </View>:step===4?<>
      <View style={s.grid}>
        <View style={s.column}>{order.map(i=><Pressable key={i} accessibilityRole="button"
          style={[s.tile,pick?.side==="word"&&pick.index===i&&s.bright,matched.includes(i)&&s.found]} onPress={()=>pair(i,"word")}>
          <Text style={s.bodyText}>{words[i][1]}{matched.includes(i)?" ✓":""}</Text>
          {guide&&<Text style={s.roman}>{read(words[i][1],words[i][2])}</Text>}
        </Pressable>)}</View>
        <View style={s.column}>{pictures.map(i=><Pressable key={i} accessibilityRole="button" accessibilityLabel={words[i][3]}
          style={[s.tile,pick?.side==="picture"&&pick.index===i&&s.bright,matched.includes(i)&&s.found]} onPress={()=>pair(i,"picture")}>
          <Text style={{fontSize:32}}>{words[i][0]}</Text><Text style={s.roman}>{t(words[i][3])}</Text>
        </Pressable>)}</View>
      </View>
      {pick&&<View style={s.card}>
        <Text style={s.bodyText}>{t("Practise")} · {pick.side==="word"?words[pick.index][1]:t(words[pick.index][3])}</Text>
        <Pronounce checked={checked} skip={skip} teacher={index<12?"avvai":"valluvar"} key={turn} text={words[pick.index][1]} tip={tip} example={words[0][1]} beforePlay={hush}/>
      </View>}
      <Button label="Review examples" action={()=>{hush();go(1);select(null);tell("");}}/>
    </>:step===5?<>
      <Text style={{fontSize:46,textAlign:"center"}}>{words.map(w=>w[0]).join("  ")}</Text>
      <View style={s.tabs}>{choices.map(c=><Button key={c} label={c} action={()=>{
        pronounce(c);
        if(c!==letter)return tell("Look again · "+words.map(w=>w[1]).join(" · "));
        tell("");setStep(6);
      }}/>)}</View>
    </>:step===6?<View style={s.card}>
      <WritePad text={letter} onHear={()=>pronounce(letter)}
        onDone={()=>{setBonus(!owned);complete();setStep(7);}}/>
    </View>:<View style={s.card}>
      <Text style={s.word}>⭐ {letter}</Text>
      <Text style={s.sub}>{t(bonus?"+20 XP · Star collected":"Star polished · Great review!")}</Text>
      {words.map((w,i)=><Button key={i} label={w[0]+"  "+w[1]+" · "+t(w[3])} action={()=>{match([]);go(i+1);}}/>)}
      <Text style={s.bodyText}>{t("Tap a word to practise speaking again.")}</Text>
      <Button bright label={index===30?"See the map":"Next letter →"} action={next}/>
      <Button label="Play again" action={again}/>
    </View>}
    {!!hint&&<Text accessibilityLiveRegion="polite" style={s.label}>{t(hint)}</Text>}
  </ScrollView>;
}

const s=StyleSheet.create({
  root:{flex:1,alignItems:"center",backgroundColor:"#092938"},
  frame:{flex:1,width:"100%",maxWidth:560,backgroundColor:"#11434c"},
  top:{paddingTop:42,paddingHorizontal:12,paddingBottom:9,flexDirection:"row",justifyContent:"space-between",alignItems:"center",backgroundColor:ink},
  sky:{overflow:"hidden",height:123,alignItems:"center",justifyContent:"center",gap:6},
  banner:{fontSize:26,fontWeight:"900",color:paper,textShadowColor:ink,textShadowRadius:4},
  tag:{backgroundColor:ink,paddingHorizontal:12,paddingVertical:5,color:paper,fontWeight:"700",borderRadius:12},
  btn:{minWidth:48,minHeight:48,justifyContent:"center",paddingHorizontal:13,paddingVertical:7,backgroundColor:ink,borderRadius:16,borderBottomWidth:4,borderColor:"#091c2a"},
  label:{fontWeight:"800",fontSize:16,textAlign:"center",color:paper},
  bright:{backgroundColor:gold,borderColor:"#be7328"},
  tabs:{flexDirection:"row",flexWrap:"wrap",gap:8,alignItems:"center",justifyContent:"center",paddingVertical:10},
  path:{marginTop:12,paddingVertical:24},
  island:{width:82,height:78,alignItems:"center",justifyContent:"center",borderRadius:40,backgroundColor:paper,borderBottomWidth:7,borderColor:"#bf8a4f"},
  focus:{borderWidth:4,borderColor:gold},
  letter:{fontWeight:"900",fontSize:28,color:ink},
  roman:{fontWeight:"700",fontSize:15,textAlign:"center",color:"#395156"},
  badge:{position:"absolute",right:-15,top:-4,fontSize:28},
  flag:{position:"absolute",bottom:4,backgroundColor:"#9a3342",color:"white",fontWeight:"900",fontSize:12,paddingHorizontal:12,borderRadius:8},
  body:{gap:14,padding:16,paddingBottom:45},
  dot:{width:28,height:8,borderRadius:8},
  guide:{flexDirection:"row",alignItems:"center",gap:12},
  card:{backgroundColor:paper,padding:16,gap:10,borderRadius:24},
  big:{fontSize:86,fontWeight:"900",color:"#a02e3a",textAlign:"center"},
  word:{fontSize:32,fontWeight:"900",color:ink,textAlign:"center"},
  sub:{fontSize:19,fontWeight:"800",textAlign:"center",color:"#974031"},
  bodyText:{fontSize:17,fontWeight:"700",color:ink,textAlign:"center"},
  grid:{flexDirection:"row",gap:12},
  column:{flex:1,gap:12},
  tile:{minHeight:88,padding:6,alignItems:"center",justifyContent:"center",borderRadius:16,backgroundColor:paper,borderBottomWidth:5,borderColor:"#bc905a"},
  found:{backgroundColor:"#a5e5b1",borderColor:"#499c78"},
});
