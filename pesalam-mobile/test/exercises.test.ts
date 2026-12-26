import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { UNITS } from "../lib/lessons.ts";
import { EXAMPLE_LIST, EXAMPLES } from "../lib/examples.ts";
import { evaluateSpeech } from "../lib/speechEval.ts";
import { buildNodeExercises, buildReviewExercises } from "../lib/exercises.ts";

describe("Exercise builder", () => {
  it("runs alphabet -> letter quiz -> single word & meaning -> form word -> listen -> speak -> write for alphabet nodes", () => {
    const exs = buildNodeExercises(UNITS[0], 0, UNITS); // அ -> அம்மா
    assert.deepEqual(
      exs.map((e) => e.type),
      ["letter", "letter-quiz", "write", "learn", "build", "examples", "meaning", "build", "match", "blank", "listen", "speak", "listen", "speak", "write", "speak"]
    );
    assert.equal(exs[0].ph.letter?.char, "அ");
    assert.equal(exs[2].writeMode, "letter");
    assert.equal(exs[3].ph.ta, "அம்மா");
    assert.equal(exs[4].buildMode, "word");
    assert.deepEqual(exs[4].targetTokens, ["அ", "ம்", "மா"]);
    assert.ok(exs[1].letterChoices?.includes("அ"));
  });

  it("builds targeted per-node exercises including sentence tile builder for phrase units", () => {
    const dining = UNITS.find((u) => u.id === "dining-table")!;
    const exs = buildNodeExercises(dining, 0, UNITS);
    assert.deepEqual(
      exs.map((e) => e.type),
      ["learn", "examples", "meaning", "build", "match", "blank", "listen", "speak", "listen", "build", "listen", "speak", "write", "speak"]
    );
    assert.equal(exs[3].buildMode, "sentence");
    assert.ok((exs[3].tiles?.length ?? 0) >= 2);
  });

  it("builds SRS review exercises capped to maxItems", () => {
    const pool = UNITS.flatMap((u) => u.phrases);
    const rev = buildReviewExercises(pool.slice(0, 6), pool, 3);
    assert.equal(rev.length, 10);
  });
});

it("gives every Trail lesson and review listening, speaking, writing, then a call from Paatti",()=>{
  const pool=UNITS.flatMap(u=>u.phrases);
  const sessions=UNITS.flatMap(u=>u.phrases.map((_,i)=>buildNodeExercises(u,i,UNITS)));
  sessions.push(buildReviewExercises(pool,pool,pool.length));
  for(const session of sessions){
    assert.deepEqual(session.slice(-4).map(e=>e.type),["listen","speak","write","speak"]);
    assert.equal(session.at(-1)?.ph,session.at(-2)?.ph);
    assert.deepEqual(session.filter(e=>e.call),[session.at(-1)]);
    session.forEach((exercise,i)=>{
      if(exercise.type!=="speak" || exercise.call)return;
      const previous=session[i-1];
      assert.equal(previous.type,"listen");
      assert.equal(previous.ph,exercise.ph);
      assert.equal(previous.options?.filter(p=>p.ta===exercise.ph.ta).length,1);
    });
  }
});

it("teaches ten different sentences in every lesson, in fair exercises, on every repeat",()=>{
  for(const unit of UNITS)unit.phrases.forEach((phrase,i)=>{
    const examples=EXAMPLES[unit.id][i];
    assert.equal(examples.length,10,`${unit.id} ${i}`);
    assert.equal(new Set([phrase,...examples].map(p=>p.ta)).size,11);
    assert.equal(new Set([phrase,...examples].map(p=>p.en)).size,11);
    for(let round=0;round<10;round++){
      const session=buildNodeExercises(unit,i,UNITS,round);
      assert.ok(session.length>=14 && session.length<=16);
      assert.equal(new Set(session.map(e=>e.id)).size,session.length);
      const used=new Set(session.filter(e=>e.type!=="examples").flatMap(e=>e.pairs??[e.ph]).map(p=>p.ta));
      assert.ok(used.size>=(phrase.letter?9:11));
      for(const e of session){
        if(e.options)assert.equal(new Set(e.options.map(o=>o.en)).size,3,e.id);
        if(e.type==="build")assert.notDeepEqual(e.tiles,e.targetTokens);
        if(e.type==="match")assert.notDeepEqual(e.pairs,e.meanings);
        if(e.blank){
          assert.equal([e.blank.before,e.blank.answer,e.blank.after].filter(Boolean).join(" "),e.ph.ta.replace(/[?.,!]/g,""));
          assert.equal(new Set(e.blank.choices).size,3);
          assert.equal(e.blank.choices.filter(c=>c===e.blank!.answer).length,1);
        }
      }
    }
  });
});

it("has well-formed examples that the speech check accepts",()=>{
  assert.equal(EXAMPLE_LIST.length,750);
  for(const p of EXAMPLE_LIST){
    assert.match(p.ta,/^[\u0B80-\u0BFF\s,.!?]+$/u,p.ta);
    const n=p.ta.split(/\s+/).length;
    assert.ok(n>=2 && n<=5,p.ta);
    assert.equal(p.roman.split(/\s+/).length,n,p.ta);
    assert.equal(evaluateSpeech(p.ta,p).tier,"exact",p.ta);
  }
});
