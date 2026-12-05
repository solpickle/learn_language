import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,statSync} from "node:fs";
import {allAudioItems,buildPreferenceSentence,conversation,dialogue,essentialQuestions,legacyAudioItems,patternExamples,phrases,questions,replies,story,vocabulary} from "../day-2/content.mjs";
import {essentialQuestionsComplete,restoreEssentialSelections} from "../day-2/quiz-state.mjs";

const root=new URL("../day-2/",import.meta.url), manifest=JSON.parse(readFileSync(new URL("audio/manifest.json",root),"utf8"));
const audioById=new Map(manifest.phrases.map(item=>[item.id,item]));

test("the Day 2 opening conversation is coherent, ordered, and fully recorded",()=>{
  assert.equal(conversation.length,8);
  assert.deepEqual(conversation.map(turn=>turn.speaker),["Staff","You","Staff","You","You","Staff","You","Staff"]);
  assert.deepEqual(conversation.map(turn=>turn.audioId),["what-want","tea-want","coffee-question","coffee-no","water-available-q","available-yes","water-kodi","story-4"]);
  for(const turn of conversation){assert.ok(turn.kannada&&turn.roman&&turn.english);assert.equal(audioById.get(turn.audioId)?.text,turn.kannada);}
});

test("all eight essential phrases and the five reply pairs have matching recordings",()=>{
  assert.equal(phrases.length,8);
  for(const phrase of phrases){assert.ok(phrase.kannada&&phrase.roman&&phrase.english);assert.equal(audioById.get(phrase.id)?.text,phrase.kannada);assert.ok(phrase.bengali&&phrase.hindi);}
  assert.equal(replies.length,5);
  for(const pair of replies){assert.equal(pair.turns.length,2);assert.notEqual(pair.turns[0].speaker,pair.turns[1].speaker);for(const turn of pair.turns)assert.equal(audioById.get(turn.audioId)?.text,turn.kannada);}
  assert.equal(replies[1].turns[1].english,"I don't want coffee.");
  assert.equal(replies[2].turns[1].kannada,"ಹೌದು, ಇದೆ.");
  assert.equal(replies[3].turns[1].kannada,"ಇಲ್ಲ.");
});

test("sentence-pattern roles describe meaning without forcing subject labels",()=>{
  assert.deepEqual(patternExamples.map(pattern=>pattern.id),["want","decline","availability","request"]);
  for(const pattern of patternExamples){assert.ok(pattern.segments.length>=2);for(const segment of pattern.segments)assert.ok(segment.meaning&&segment.role);}
  const roles=patternExamples.flatMap(pattern=>pattern.segments.map(segment=>segment.role));
  assert.ok(roles.includes("person")&&roles.includes("object")&&roles.includes("expression")&&roles.includes("topic"));
  assert.ok(patternExamples[0].segments.some(segment=>segment.kannada==="ನನಗೆ"&&segment.meaning.includes("To me")));
  assert.match(patternExamples[2].bridge,/Hindi/);
  assert.match(patternExamples[3].bridge,/polite request/);
  assert.match(patternExamples[3].bridge,/ಬೇಕು communicates what you want; ಕೊಡಿ asks/);
  assert.doesNotMatch(patternExamples[3].bridge,/ಬೇಕു/);
});

test("word substitution maps supported combinations only to exact sentence recordings",()=>{
  const words=Object.fromEntries(vocabulary.map(word=>[word.id,word]));
  assert.equal(vocabulary.length,6);
  assert.ok(vocabulary.every(word=>word.bengali&&word.hindi&&word.image));
  const exact={neeru:{want:"water-want",decline:"water-no"},chahaa:{want:"tea-want",decline:"tea-no"},kaafi:{want:"coffee-want",decline:"coffee-no"}};
  for(const [word,states] of Object.entries(exact))for(const [state,audioId] of Object.entries(states))assert.ok(audioById.has(audioId),`${word} ${state} has a matching recording`);
  for(const word of ["haalu","oota","sakkare"])assert.ok(words[word]);
  const script=readFileSync(new URL("app.js",root),"utf8");
  assert.match(script,/if\(audioId\)/); // no playback control for an unrecorded combination
});

test("sentence builder output uses canonical Kannada spelling and aligned translations",()=>{
  const words=Object.fromEntries(vocabulary.map(word=>[word.id,word]));
  assert.equal(buildPreferenceSentence(words.neeru,"want").kannada,"ನನಗೆ ನೀರು ಬೇಕು");
  assert.equal(buildPreferenceSentence(words.neeru,"decline").kannada,"ನನಗೆ ನೀರು ಬೇಡ");
  assert.equal(buildPreferenceSentence(words.kaafi,"want").kannada,"ನನಗೆ ಕಾಫಿ ಬೇಕು");
  assert.equal(buildPreferenceSentence(words.kaafi,"decline").kannada,"ನನಗೆ ಕಾಫಿ ಬೇಡ");
  const expectedEndings={want:"ಬೇಕು",decline:"ಬೇಡ"};
  for(const word of vocabulary)for(const preference of ["want","decline"]){
    const sentence=buildPreferenceSentence(word,preference), wantsItem=preference==="want";
    assert.equal(sentence.kannada,`ನನಗೆ ${word.kannada} ${expectedEndings[preference]}`);
    assert.equal(sentence.roman,`Nanage ${word.roman.toLowerCase()} ${wantsItem?"beku":"beda"}.`);
    const englishItem=word.id==="oota"?"a meal":word.english.toLowerCase();
    assert.equal(sentence.english,wantsItem?`I want ${englishItem}.`:`I don't want ${englishItem}.`);
    assert.equal(sentence.bengali,`আমার ${word.bengali} চাই${wantsItem?"।":" না।"}`);
    assert.equal(sentence.hindi,`मुझे ${word.hindi} ${wantsItem?"चाहिए।":"नहीं चाहिए।"}`);
  }
  assert.throws(()=>buildPreferenceSentence(words.neeru,"maybe"),/preference must be/);
});

test("new practice stores stable selections and restores the old boolean prototype",()=>{
  assert.equal(essentialQuestions.length,6);
  const choices=Object.fromEntries(essentialQuestions.map(question=>[question.id,question.choices[1]]));
  assert.deepEqual(restoreEssentialSelections(essentialQuestions,choices),choices);
  const booleans=essentialQuestions.map((question,index)=>index%2===0);
  const restored=restoreEssentialSelections(essentialQuestions,booleans);
  for(const [index,question] of essentialQuestions.entries())assert.equal(restored[question.id],booleans[index]?question.correct:undefined);
  assert.equal(essentialQuestionsComplete(essentialQuestions,choices),true);
  assert.equal(essentialQuestionsComplete(essentialQuestions,{"q-what-want":"not a choice"}),false);
});

test("legacy Day 2 recordings, story, quiz answers, preferences and completion key remain compatible",()=>{
  for(const item of legacyAudioItems)assert.equal(audioById.get(item.id)?.text,item.kannada);
  assert.equal(dialogue.length,5);assert.equal(dialogue[0].id,"what-want");assert.equal(story.length,5);assert.equal(questions.length,4);
  const script=readFileSync(new URL("app.js",root),"utf8");
  assert.match(script,/learn-kannada-day-2-v1/);
  assert.match(script,/answers:saved\.answers/);
  assert.match(script,/completed:saved\.completed/);
  assert.match(script,/roman:romanToggle\.checked/);
  assert.match(script,/english:englishToggle\.checked/);
  assert.match(script,/rate:\$\("rate"\)\.value/);
  assert.match(script,/reset-practice/);
});

test("Day 2 anchors, shared components and Pages runtime assets are wired",()=>{
  const html=readFileSync(new URL("index.html",root),"utf8"),workflow=readFileSync(new URL("../../.github/workflows/publish.yml",root),"utf8");
  for(const id of ["conversation","phrases","patterns","replies","practice","mission","explore-more"])assert.match(html,new RegExp(`id="${id}"`));
  for(const name of ["createLessonHeader","createAudioToolbar","createPhraseCard","createConversationCard","createSentencePattern","createSectionNavigation"])assert.match(readFileSync(new URL("app.js",root),"utf8"),new RegExp(name));
  assert.match(workflow,/kanada\/day-2\/quiz-state\.mjs/);
  assert.match(workflow,/kanada\/day-2\/phrases\.mjs/);
  assert.match(workflow,/kanada\/assets\/illustrations\/vocabulary/);
  assert.match(workflow,/cp -r kanada\/assets\/illustrations\/vocabulary/);
});

test("all Day 2 audio metadata matches its manifest without changing the Sapna voice",()=>{
  assert.equal(manifest.voice,"kn-IN-SapnaNeural");assert.equal(manifest.generator,"edge-tts 7.3.1");
  assert.equal(new Set(allAudioItems.map(item=>item.id)).size,allAudioItems.length);
  assert.deepEqual(manifest.phrases.map(item=>[item.id,item.text]),allAudioItems.map(item=>[item.id,item.kannada]));
  for(const item of allAudioItems)assert.ok(statSync(new URL(`audio/${item.id}.mp3`,root)).size>1000);
});

test("Fresh Botanical text and controls meet WCAG AA contrast for their semantic surfaces",()=>{
  const css=readFileSync(new URL("../shared/tokens.css",import.meta.url),"utf8");
  const token=name=>{const value=css.match(new RegExp(`--learn-${name}:\\s*(#[0-9a-fA-F]{6})`))?.[1];assert.ok(value,`token ${name}`);return value;};
  const lum=hex=>{const channels=hex.slice(1).match(/../g).map(pair=>parseInt(pair,16)/255).map(value=>value<=.04045?value/12.92:((value+.055)/1.055)**2.4);return .2126*channels[0]+.7152*channels[1]+.0722*channels[2];};
  const ratio=(a,b)=>{const values=[lum(a),lum(b)].sort((x,y)=>y-x);return (values[0]+.05)/(values[1]+.05);};
  const pairs=[["#ffffff","brand"],["#ffffff","brand-hover"],["text","background"],["muted","background"],["speaker-other-text","speaker-other"],["speaker-learner-text","speaker-learner"],["#ffffff","accent-contrast"],["success","success-background"],["error","error-background"],["text","pattern-verb"],["text","pattern-quantity"],["mission-text","mission"],["brand","success-background"],["focus","background"]];
  for(const [foreground,background] of pairs){const fg=foreground.startsWith("#")?foreground:token(foreground),bg=background.startsWith("#")?background:token(background);assert.ok(ratio(fg,bg)>=4.5,`${foreground} on ${background}: ${ratio(fg,bg).toFixed(2)}:1`);}
});
