const {relay}=require("./sarvam-stream.cjs");
const {WebSocket}=require("ws");
const {EventEmitter,once}=require("node:events");
const assert=require("node:assert/strict");

async function check(){
  const fake=new EventEmitter();
  fake.readyState=1;
  fake.close=()=>{};
  let frames=0;
  fake.send=json=>{
    const {audio}=JSON.parse(json);
    assert.equal(Buffer.from(audio.data,"base64").length,1024);
    if(++frames===2) fake.emit("message",JSON.stringify({type:"data",data:{transcript:"இடது"}}));
  };
  const server=relay({port:0,key:"fixture",connect:(url,options)=>{
    assert.equal(url.searchParams.get("language-code"),"ta-IN");
    assert.equal(options.headers["Api-Subscription-Key"],"fixture");
    setImmediate(()=>fake.emit("open"));
    return fake;
  }});
  await once(server,"listening");
  const client=new WebSocket("ws://127.0.0.1:"+server.address().port+"/helm",{origin:"http://localhost:8082"});
  try{
    assert.equal(JSON.parse((await once(client,"message"))[0]).type,"ready");
    client.send(Buffer.alloc(1024));client.send(Buffer.alloc(1024));
    assert.deepEqual(JSON.parse((await once(client,"message"))[0]),{type:"text",text:"இடது"});
    console.log("Local relay passed with two synthetic frames and mocked Tamil transcript");
  }finally{client.close();server.close();}
}
check().catch(e=>{console.error(e);process.exitCode=1;});
