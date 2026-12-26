import {createServer} from "node:http";
import {teacherPayload,teacherSpeech} from "../../firebase/functions/teacherVoice.js";

import {createRequire} from "node:module";
import {readFileSync} from "node:fs";

async function firebaseKey() {
  const project=JSON.parse(readFileSync(new URL("../../firebase/.firebaserc",import.meta.url),"utf8")).projects.default;
  if(project!=="tamil-pesalam")throw Error();
  // Use the installed Firebase CLI client without printing a secret to stdout.
  const cli=createRequire(process.argv[3]);
  const auth=cli("./auth.js");
  const account=auth.getGlobalDefaultAccount();
  if(!account)throw Error();
  const options={project,nonInteractive:true};
  auth.setActiveAccount(options,account);
  await cli("./requireAuth.js").requireAuth(options);
  return (await cli("./gcp/secretManager.js").accessSecretVersion(project,"SARVAM_API_KEY","latest")).trim();
}
let key;
try {
  key=process.argv[2]==="--firebase"?await firebaseKey():process.env.SARVAM_API_KEY?.trim();
} catch(e) {
  console.error("Firebase secret access failed",Number(e?.status)||Number(e?.context?.response?.statusCode)||"check login/network");
  process.exit(1);
}
const cache=new Map();
let windowStart=Date.now(),requests=0;
const server=createServer(async(req,res)=>{
  const reply=(code,data)=>{res.writeHead(code,{"Content-Type":"application/json"});res.end(JSON.stringify(data));};
  if(!/^http:\/\/(localhost|127\.0\.0\.1):808[12]$/.test(req.headers.origin??"") ||
    req.headers.host!=="127.0.0.1:8790")return reply(403,{});
  res.setHeader("Access-Control-Allow-Origin",req.headers.origin);
  res.setHeader("Access-Control-Allow-Headers","Content-Type");
  res.setHeader("Access-Control-Allow-Methods","GET,POST,OPTIONS");
  res.setHeader("Cache-Control","no-store");
  if(req.method==="OPTIONS")return reply(200,{});
  if(req.method==="GET"&&req.url==="/status")return reply(200,{enabled:Boolean(key)});
  if(req.method!=="POST"||req.url!=="/api/tts")return reply(404,{});
  if(!key)return reply(503,{error:"Missing server key"});
  let raw="";
  req.setEncoding("utf8");
  for await (const chunk of req){
    raw+=chunk;
    if(raw.length>2048)return reply(413,{});
  }
  let data;
  try{data=JSON.parse(raw);}catch{return reply(400,{});}
  if(typeof data?.text!=="string"||!data.text.trim()||data.text.length>480)return reply(400,{});
  const payload=teacherPayload({...data,pace:data.pace===.65?.65:.85});
  if(!payload)return reply(400,{});
  try{
    const id=JSON.stringify(payload);
    if(cache.has(id))return reply(200,cache.get(id));
    if(Date.now()-windowStart>60000){windowStart=Date.now();requests=0;}
    if(++requests>30)return reply(429,{});
    const {status,body}=await teacherSpeech(payload,key);
    if(status===200){
      if(cache.size>=48)cache.delete(cache.keys().next().value);
      cache.set(id,body);
    }
    return reply(status,body);
  }catch{return reply(502,{error:"Voice request failed"});}
});
server.listen(8790,"127.0.0.1",()=>console.log("Teacher voices on 127.0.0.1:8790",key?"key present":"key missing"));
