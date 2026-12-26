import { it } from "node:test";
import { registerHooks } from "node:module";
import assert from "node:assert/strict";

// No native modules, speech, credentials or network in these tests.
const modules = new Map([
  ["expo-speech", "export function speak(){ throw Error('unexpected speech fallback') }; export function stop(){}"],
  ["./audio", "export async function setMic(){}; export async function playSound(){ return {stop(){}} }; export async function playWav(){ return {stop(){}} }; export function soundLog(){}; export function clipUpload(){ throw Error('unexpected upload') }"],
]);
const hooks = registerHooks({
  resolve(specifier,context,next) {
    return modules.has(specifier)
      ? {shortCircuit:true,url:"data:text/javascript,"+encodeURIComponent(modules.get(specifier)!)}
      : next(specifier,context);
  },
});
const { speakTamil,speechLevels,tamilMouthFrames } = await import("../lib/api.ts");
hooks.deregister();

it("requests only scripted speech, reuses cached clips and separates slow playback", async t => {
  const requests: unknown[] = [];
  t.mock.method(globalThis,"fetch",async (url:string,opts:RequestInit) => {
    assert.ok(url.endsWith("/api/tts"));
    requests.push(JSON.parse(String(opts.body)));
    return Response.json({audios:["fake"]});
  });
  const signal = new AbortController().signal;
  await speakTamil("படகு",{signal});
  await speakTamil("படகு",{signal});
  await speakTamil("படகு",{signal,slow:true});
  assert.deepEqual(requests,[
    {text:"படகு",emotion:"happy",teacher:"friend",pace:0.85},
    {text:"படகு",emotion:"happy",teacher:"friend",pace:0.65},
  ]);
});

it("skips cancelled requests and signals an unavailable service for text play", async t => {
  const fetchStub = t.mock.method(globalThis,"fetch",async () => new Response(null,{status:503}));
  await assert.rejects(speakTamil("மீன்",{signal:AbortSignal.abort()}),/cancelled/);
  assert.equal(fetchStub.mock.callCount(),0);
  await assert.rejects(speakTamil("மீன்",{signal:new AbortController().signal}),/503/);
  assert.equal(fetchStub.mock.callCount(),1);
});

it("sends a WAV to the existing proxy and maps a mocked Tamil command",async t=>{
  const {transcribeDetailed}=await import("../lib/api.ts");
  const {commandIndex}=await import("../lib/rapids.ts");
  t.mock.method(globalThis,"fetch",async (url:string,opts:RequestInit)=>{
    assert.ok(url.endsWith("/api/stt"));
    assert.equal((opts.body as FormData).get("file")?.name,"command.wav");
    return Response.json({transcript:"வலது!"});
  });
  const result=await transcribeDetailed(new Blob(["fixture"],{type:"audio/wav"}));
  assert.ok(result.ok);
  assert.equal(commandIndex(result.transcript),2);
});

it("sends Tamil teacher feedback through the TTS proxy and caches replays",async t=>{
  const {teacherReply}=await import("../lib/practice.ts");
  const calls: {text:string;emotion:string;pace:number}[]=[];
  t.mock.method(globalThis,"fetch",async (url:string,opts:RequestInit)=>{
    assert.ok(url.endsWith("/api/tts"));
    const input=JSON.parse(String(opts.body));
    calls.push(input);
    return Response.json({audios:["fake"],speaker:input.teacher==="avvai"?"ishita":"ratan"});
  });
  for(const teacher of ["avvai","valluvar"] as const){
    for(const mood of ["exact","partial","retry"] as const){
      const reply=teacherReply(teacher,mood,"தமிழ்");
      const signal=new AbortController().signal;
      await speakTamil(reply.text,{...reply,signal});
      await speakTamil(reply.text,{...reply,signal});
    }
  }
  assert.deepEqual(calls.map(c=>c.pace),[.85,.85,.65,.85,.85,.65]);
  assert.equal(new Set(calls.map(c=>c.text)).size,6);
});

import {teacherPayload,teacherSpeech} from "../../firebase/functions/teacherVoice.js";

it("uses distinct Tamil narrators with warmer praise and gentler retries",async()=>{
  assert.equal(teacherPayload({teacher:"unknown"}),null);
  for(const teacher of ["avvai","valluvar"]){
    const params={teacher,text:"நன்று!",pace:.85};
    const happy=teacherPayload({...params,emotion:"happy"});
    const retry=teacherPayload({...params,emotion:"encourage"});
    assert.equal(happy.speaker,teacher==="avvai"?"meenakshi_ta_narration":"senthil_ta_documentary");
    assert.equal(happy.speaker,retry.speaker);
    assert.ok(happy.pace>retry.pace);
    const response=await teacherSpeech(happy,"fixture",async(url,options)=>{
      assert.equal(url,"https://api.sarvam.ai/text-to-speech");
      assert.deepEqual(JSON.parse(options.body),happy);
      assert.equal(happy.language_code,"ta-IN");
      return Response.json({audios:["mock"]});
    });
    assert.equal(response.body.speaker,happy.speaker);
  }
});
it("never lets a character change voice when the newest model is unavailable",async()=>{
  const women=["meenakshi_ta_narration","nila_ta_customer","thenmozhi_ta_customer","ishita"];
  for(const teacher of ["avvai","friend","narrator","akka"]){
    const asked:string[]=[];
    const {body}=await teacherSpeech(teacherPayload({teacher,text:"கண்ணு",pace:.85}),"fixture",async(_url,options)=>{
      asked.push(JSON.parse(options.body).speaker);
      return asked.length===1?Response.json({},{status:400}):Response.json({audios:["mock"]});
    });
    assert.equal(asked.length,2);
    assert.ok(asked.every(s=>women.includes(s)));
    assert.equal(body.speaker,"ishita");
  }
});
it("keeps identical sentences separate across teacher caches",async t=>{
  const calls:string[]=[];
  t.mock.method(globalThis,"fetch",async (_url:string,opts:RequestInit)=>{
    const input=JSON.parse(String(opts.body));
    calls.push(input.teacher);
    return Response.json({audios:["fake"],speaker:input.teacher==="avvai"?"ishita":"ratan"});
  });
  for(const teacher of ["avvai","valluvar","avvai"] as const)
    await speakTamil("வணக்கம்",{teacher,signal:new AbortController().signal});
  assert.deepEqual(calls,["avvai","valluvar"]);
});

it("tracks the mouth in 40ms PCM windows, including quiet pauses",()=>{
  const wav=Buffer.alloc(44+4*640);
  wav.write("RIFF");wav.write("WAVEfmt ",8);wav.writeUInt32LE(16,16);
  wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);wav.writeUInt32LE(8000,24);
  wav.writeUInt16LE(16,34);wav.write("data",36);wav.writeUInt32LE(2560,40);
  wav.fill(5,684,1324);wav.fill(30,1324,1964);
  const levels=speechLevels(wav.toString("base64"));
  assert.equal(levels[0],0);
  assert.ok(levels[1]>0 && levels[1]<levels[2]);
  assert.equal(levels[3],0);
  assert.deepEqual(speechLevels("bad"),[]);
});

it("uses Tamil vowel signs, bilabial closures and actual audio pauses",()=>{
  for(const [text,shape] of [["ஆ",1],["ஊ",2],["ஈ",3],["ம்",0]] as const){
    assert.deepEqual(tamilMouthFrames(text,[0,.6,.7,0]),[0,shape,shape,0]);
  }
  const frames=tamilMouthFrames("மா மீ மூ",Array(48).fill(.8));
  assert.deepEqual(frames.filter((v,i)=>!i||frames[i-1]!==v),[0,1,0,3,0,2]);
  assert.deepEqual(tamilMouthFrames("கொ",[0,0]),[0,0]);
});
