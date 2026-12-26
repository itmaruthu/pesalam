import {it} from "node:test";
import assert from "node:assert/strict";
import {pcm,responseClock} from "../lib/stream.ts";

it("streams raw little-endian PCM, including quiet frames",()=>{
  const frame=pcm(new Float32Array([-1,0,1]));
  assert.deepEqual([...new Uint8Array(frame.bytes)],[0,128,0,0,255,127]);
  assert.equal(pcm(new Float32Array(512)).bytes.byteLength,1024);
  assert.equal(pcm(new Float32Array(512)).voiced,false);
});
it("times replies from the last loud frame, rejects stale and tap-superseded commands",()=>{
  const c=responseClock();
  assert.equal(c.result(100).valid,false);
  c.frame(true,120);c.frame(false,320);c.frame(true,415);
  assert.deepEqual(c.result(450),{ms:330,valid:true});
  c.tap(460);
  assert.deepEqual(c.result(600),{ms:185,valid:false});
  c.frame(true,750);
  assert.equal(c.result(3000).valid,false);
});
