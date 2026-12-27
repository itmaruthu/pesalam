const clean=(value:string)=>value.normalize("NFC").trim().replace(/[.!?,।…]+$/u,"").trim();
const units=(s:string)=>s.match(/.[ாிீுூெேைொோௌ்]*/gu)??[];
const lengths=["அஆ","இஈ","உஊ","எஏ","ஒஓ","ிீ","ுூ","ெே","ொோ"];

// Match what was transcribed, without claiming to measure accent or articulation.
export function practiceReaction(target:string,transcript:string){
  const heard=clean(transcript);
  if(!heard)return null;
  const expected=clean(target);
  if(heard===expected)return "exact";
  if(!/^[அ-்]+$/u.test(heard))return "retry";
  const a=units(expected),b=units(heard);
  if(a.length===1 && b.length===1){
    const vowels=["","ா","ி","ீ","ு","ூ","ெ","ே","ொ","ோ"];
    const i=vowels.indexOf(expected.slice(1));
    const related=lengths.slice(0,5).some(pair=>pair===expected+heard || pair===heard+expected)
      || (expected[0]===heard[0] && /^[க-ஹ]/u.test(expected) && i>=0 && vowels[i^1]===heard.slice(1));
    return related?"partial":"retry";
  }
  // One changed, missing or extra Tamil unit, with at least half the target intact.
  if(a.length<2 || Math.abs(a.length-b.length)>1)return "retry";
  let i=0;
  while(i<a.length && a[i]===b[i])i++;
  const left=a.slice(i+Number(a.length>=b.length));
  const right=b.slice(i+Number(b.length>=a.length));
  return left.join("")===right.join("")?"partial":"retry";
}

export function coach(target:string,transcript:string,tip:string,example:string){
  const expected=clean(target),heard=clean(transcript);
  const parts=units(expected);
  const single=parts.length===1;
  if(!heard)return "I didn’t catch that. Tap Slow and try again.";
  if(heard===expected)return single
    ? "The letter matched! Try it in "+example+"."
    : "The word matched! Try saying it again without looking.";
  const other=units(heard);
  const i=parts.findIndex((part,n)=>part!==other[n]);
  if(i<0)return "Try just "+expected+" once, without extra words.";
  const goal=parts[i],actual=other[i];
  const pair=lengths.find(p=>p.includes(goal.slice(-1)) && actual && p.includes(actual.slice(-1)) && goal.slice(-1)!==actual.slice(-1));
  if(pair)return "Listen for "+goal+". "+(goal.endsWith(pair[1])?"Hold the vowel for two beats.":"Keep the vowel short.")+" Tap Slow and repeat.";
  if(single)return tip+" A single sound can be hard to recognise. Listen for "+expected+" in "+example+".";
  if(!/[\u0b80-\u0bff]/u.test(heard))return "Try "+expected+" slowly. "+tip;
  return "Listen for "+goal+" in "+expected+". Say it in parts, then join them. "+tip;
}

export type Selection={side:"word"|"picture";index:number};
export function selectPair(previous:Selection|null,current:Selection){
  if(!previous || previous.side===current.side)return {selected:current,outcome:"choose"} as const;
  if(previous.index!==current.index)return {selected:previous,outcome:"retry"} as const;
  return {selected:null,outcome:"match"} as const;
}

export type Teacher = "avvai" | "valluvar";
export type ResponseMood = "exact" | "partial" | "retry";

const lines={
  // Paatti talks the way people talk at home. Aasaan keeps to literary Tamil.
  avvai:{
    exact:[
      ["அருமை! ரொம்ப அழகா சொன்ன!","Wonderful! You said it beautifully!"],
      ["அடடே! எவ்ளோ இனிமையா இருக்கு, கண்ணு!","Oh, how sweet that sounded, dear!"],
      ["சபாஷ்! பாட்டிக்கு ரொம்ப சந்தோஷம்!","Bravo! Grandma is so happy!"],
      ["அப்படித்தான் செல்லம்! இதான் சரி!","That’s it, sweetheart! Just right!"],
    ],
    partial:[
      ["கிட்ட வந்துட்ட கண்ணு! இன்னொரு தடவ கேளு.","So close, dear! Listen once more."],
      ["இன்னும் கொஞ்சம் தான்! சேர்ந்து சொல்லலாமா?","Almost there! Shall we say it together?"],
      ["கிட்டத்தட்ட சரி! மெதுவா சொல்லி பாரு.","Almost right! Try it slowly."],
      ["அவ்ளோ தான், வந்துடுச்சு! பாட்டி கூட சொல்லு.","Nearly there! Say it with Grandma."],
    ],
    retry:[
      ["பரவால்ல, நல்லா முயற்சி பண்ண! என் கூட சொல்லு.","That’s okay, good try! Say it with me."],
      ["பரவால்ல செல்லம். முதல்ல கேளு.","That’s okay, dear. Listen first."],
      ["அவசரமே இல்ல கண்ணு. மெதுவா சொல்லலாம்.","No hurry, dear. Let’s say it slowly."],
      ["பாட்டி சொல்றத கேளு, அப்புறம் நீ சொல்லு.","Listen to Grandma, then you say it."],
    ],
  },
  valluvar:{
    exact:[
      ["நன்று! சரியாகச் சொன்னாய்!","Well done! You said it correctly!"],
      ["மிக நன்று! தெளிவாகச் சொன்னாய்!","Very good! That sounded clear!"],
      ["சிறப்பு! உன் முயற்சி பலித்தது!","Excellent! Your practice paid off!"],
      ["பாராட்டுகள்! இதேபோல் தொடர்வோம்!","Congratulations! Let’s keep going!"],
    ],
    partial:[
      ["சரியான ஒலிக்கு அருகில் வந்துவிட்டாய். மீண்டும் கேள்.","You’re close to the sound. Listen again."],
      ["சிறு வேறுபாடு உள்ளது. கவனித்துக் கேள்.","There’s a small difference. Listen closely."],
      ["இன்னும் ஒரு படிதான்! நிதானமாகச் சொல்.","One more step! Say it steadily."],
      ["நெருங்கிவிட்டாய். ஒலியை ஒப்பிட்டுப் பார்.","Almost there. Compare the sounds."],
    ],
    retry:[
      ["மீண்டும் முயல்வோம். கவனமாகக் கேள்.","Let’s try again. Listen carefully."],
      ["முதலில் கேள். பிறகு திரும்பச் சொல்.","Listen first, then repeat."],
      ["ஒவ்வொரு ஒலியையும் கவனி. இப்போது சொல்.","Notice each sound. Now say it."],
      ["நிதானம், மாணவச் செல்வமே. என்னுடன் சொல்.","Steady, dear student. Say it with me."],
    ],
  },
} as const;

// Keep rotation across lesson remounts without saving any learner speech.
const turns:Record<Teacher,Record<ResponseMood,number>>={
  avvai:{exact:0,partial:0,retry:0},valluvar:{exact:0,partial:0,retry:0},
};
export function nextReaction(teacher:Teacher,mood:ResponseMood){
  return turns[teacher][mood]++;
}

export function teacherReply(teacher:Teacher,mood:ResponseMood,target:string,turn=0,last=false){
  if(last)return {
    teacher,slow:true,emotion:"encourage",
    text:teacher==="avvai"?"நல்லா முயற்சி பண்ண கண்ணு! அடுத்த எழுத்த பாக்கலாமா?":"முயற்சி தொடரட்டும். அடுத்த எழுத்துக்குச் செல்வோம்.",
    english:teacher==="avvai"?"Good effort, dear! Shall we try the next letter?":"Keep practising. Let’s go to the next letter.",
  };
  const choices=lines[teacher][mood];
  const [phrase,english]=choices[turn%choices.length];
  return {
    text:mood==="exact"?phrase:phrase+" "+target+".",
    teacher,english,emotion:mood==="exact"?"happy":mood==="partial"?"partial":"encourage",
    slow:mood==="retry",
  };
}

export function missedAttempts(previous:number,result:ResponseMood|null){
  return result===null?previous:result==="exact"?0:Math.min(3,previous+1);
}
