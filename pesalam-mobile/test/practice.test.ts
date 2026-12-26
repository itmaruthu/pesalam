import {it} from "node:test";
import assert from "node:assert/strict";
import {coach,selectPair} from "../lib/practice.ts";
import {alphabet} from "../lib/alphabet.ts";

it("supports either starting column, retries and switching tiles",()=>{
  const a={side:"word",index:1} as const;
  const b={side:"picture",index:1} as const;
  for(const [first,last] of [[a,b],[b,a]]){
    assert.equal(selectPair(null,first).selected,first);
    assert.equal(selectPair(first,{...last,index:0}).outcome,"retry");
    assert.equal(selectPair(first,{...first,index:2}).outcome,"choose");
    assert.deepEqual(selectPair(first,last),{selected:null,outcome:"match"});
  }
});
it("distinguishes vowel lengths and gives transcript-based practice guidance",()=>{
  assert.match(coach("ஆ","அ","tip","ஆடு"),/two beats/);
  assert.match(coach("இ","ஈ","tip","இலை"),/short/);
  assert.match(coach("பால்","பல்","tip",""),/பா/);
  assert.match(coach("தமிழ்","தமில்","tip",""),/ழ்/);
  assert.match(coach("ழ்","ல்","Curl back","தமிழ்"),/Curl back/);
  assert.match(coach("அ","","tip",""),/catch/);
  for(const {letter,words,tip} of alphabet){
    for(const text of [letter,...words.map(w=>w[1])]){
      assert.match(coach(text,text+"!",tip,words[0][1]),/matched/);
    }
  }
});

import {practiceReaction} from "../lib/practice.ts";
it("celebrates matches, encourages retries and stays neutral without speech",()=>{
  assert.equal(practiceReaction("அம்மா","  அம்மா! "),"exact");
  assert.equal(practiceReaction("ஆ","அ"),"partial");
  assert.equal(practiceReaction("தமிழ்","தமில்"),"partial");
  assert.equal(practiceReaction("அ","..."),null);
  assert.equal(practiceReaction("அ",""),null);
  for(const {letter,words} of alphabet){
    for(const target of [letter,...words.map(w=>w[1])]){
      assert.equal(practiceReaction(target,target.normalize("NFD")),"exact");
    }
  }
});

import {teacherReply} from "../lib/practice.ts";

it("gives each teacher Tamil praise and a slower retry that models only the target",()=>{
  for(const teacher of ["avvai","valluvar"] as const){
    const praise=teacherReply(teacher,"exact","அம்மா");
    assert.match(praise.text,/அருமை|நன்று/);
    assert.equal(praise.emotion,"happy");
    assert.equal(praise.slow,false);
    for(const {letter,words} of alphabet){
      for(const target of [letter,...words.map(w=>w[1])]){
        const retry=teacherReply(teacher,"retry",target);
        assert.ok(retry.text.endsWith(target+"."));
        assert.equal(retry.slow,true);
        assert.notEqual(retry.text,praise.text);
      }
    }
  }
});

import {nextReaction} from "../lib/practice.ts";
it("separates near matches from unrelated sounds and extra words",()=>{
  for(const heard of ["தமி","தமிழா","தமிழ்க்"])assert.equal(practiceReaction("தமிழ்",heard),"partial");
  assert.equal(practiceReaction("கா","க"),"partial");
  assert.equal(practiceReaction("கி","கீ"),"partial");
  for(const heard of ["மலர்","தமிழ் மொழி","tamil","த"])assert.equal(practiceReaction("தமிழ்",heard),"retry");
  assert.equal(practiceReaction("அ","ஈ"),"retry");
});
it("rotates four replies independently and keeps replay stable",()=>{
  const phrases=new Set<string>();
  for(const teacher of ["avvai","valluvar"] as const){
    for(const mood of ["exact","partial","retry"] as const){
      for(let i=0;i<4;i++){
        const turn=nextReaction(teacher,mood);
        const reply=teacherReply(teacher,mood,"தமிழ்",turn);
        assert.deepEqual(reply,teacherReply(teacher,mood,"தமிழ்",turn));
        if(mood!=="exact")assert.ok(reply.text.endsWith("தமிழ்."));
        phrases.add(reply.text);
      }
      assert.deepEqual(teacherReply(teacher,mood,"தமிழ்",nextReaction(teacher,mood)),teacherReply(teacher,mood,"தமிழ்"));
    }
  }
  assert.equal(phrases.size,24);
});

import {missedAttempts} from "../lib/practice.ts";
it("moves on after three consecutive checked misses, ignoring silence and resetting on a match",()=>{
  let count=0;
  const counts=(["partial",null,"retry","exact","retry","partial","retry"] as const)
    .map(result=>count=missedAttempts(count,result));
  assert.deepEqual(counts,[1,1,2,0,1,2,3]);
});
