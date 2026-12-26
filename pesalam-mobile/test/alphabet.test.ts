import {it} from "node:test";
import assert from "node:assert/strict";
import {alphabet,shuffled} from "../lib/alphabet.ts";
import {vowels,guardians} from "../lib/adventure.ts";
import {earnLetter,migrateProgress} from "../lib/progress.ts";

it("covers all basic letters in order with three distinct matched words and sound guides",()=>{
  assert.deepEqual(alphabet.map(s=>s.letter),[...vowels,...guardians,"ஃ"]);
  for(const {letter,sound,tip,words} of alphabet){
    assert.ok(sound && tip);
    assert.equal(words.length,3);
    for(let i=0;i<4;i++)assert.equal(new Set(words.map(w=>w[i])).size,3,letter);
    for(const [picture,word,roman,meaning] of words){
      assert.ok(picture && roman && meaning);
      assert.ok(word.includes(letter),word+" needs "+letter);
    }
    assert.deepEqual(shuffled(words).sort(),[...words].sort());
  }
});
it("saves each star only once, preserves river and village unlocks and rejects invalid letters",()=>{
  let s=migrateProgress({xp:42,crossings:3,village:{wins:["Market"]}});
  assert.deepEqual(s.letterStars,[]);
  assert.equal(earnLetter(s,"bad","2026-01-01"),s);
  for(const a of alphabet){
    s=earnLetter(s,a.letter,"2026-01-01");
    s=migrateProgress(JSON.parse(JSON.stringify(s)));
    assert.equal(earnLetter(s,a.letter,"2026-01-02"),s);
  }
  assert.equal(s.xp,42+31*20);
  assert.equal(s.letterStars.length,31);
  assert.equal(s.crossings,3);
  assert.deepEqual(s.village.wins,["Market"]);
});

import {listeningRound} from "../lib/alphabet.ts";
it("gives all 31 letters and 93 words one correct listening choice before speaking",()=>{
  for(const [i,entry] of alphabet.entries()){
    [entry.letter,...entry.words.map(w=>w[1])].forEach((text,step)=>{
      const {choices,target}=listeningRound(i,step);
      assert.equal(target,text);
      assert.equal(new Set(choices).size,3);
      assert.equal(choices.filter(c=>c===target).length,1);
    });
  }
});
