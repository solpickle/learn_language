import {createAudioToolbar,createConversationCard,createLessonHeader,createPhraseCard,createQuizQuestionFrame,createSectionNavigation,createSentencePattern} from "../shared/components.mjs?v=warm-heritage-20261205-r2";
import {allAudioItems,conversation,dialogue,essentialQuestions,legacyAudioItems,patternExamples,phrases,questions,replies,story,vocabulary} from "./content.mjs?v=warm-heritage-20261205-r3";
import {createTimedAnswerHighlights} from "../quiz-feedback.mjs?v=warm-heritage-20261205-r3";
import {essentialQuestionsComplete,restoreEssentialSelections} from "./quiz-state.mjs?v=warm-heritage-20261205-r3";

const $ = id => document.getElementById(id), storeKey="learn-kannada-day-2-v1";
const romanToggle=$("show-roman"), englishToggle=$("show-english"), storyMode=$("story-mode");
const audioById=new Map(allAudioItems.map(item=>[item.id,item]));
let saved={answers:Array(questions.length).fill(null),essentialAnswers:{},completed:false,missionDone:false,roman:true,english:true,rate:"0.8"};
let audio=null,token=0,activeNode=null,cancelCurrent=null;
const highlights=createTimedAnswerHighlights(essentialQuestions.length,{onExpire:renderEssentialQuiz});
const setText=(node,value)=>{node.textContent=value;return node;};
const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;};

function saveProgress(){
  try{localStorage.setItem(storeKey,JSON.stringify({answers:saved.answers,completed:saved.completed,roman:romanToggle.checked,english:englishToggle.checked,rate:$("rate").value,essentialAnswers:saved.essentialAnswers,missionDone:saved.missionDone}));}
  catch{$("completion").textContent="Progress could not be saved in this browser.";}
}
function loadProgress(){
  try{const old=JSON.parse(localStorage.getItem(storeKey)||"null");if(!old)return;
    if(Array.isArray(old.answers)&&old.answers.length===questions.length)saved.answers=old.answers.map(v=>v===true||v===false?v:null);
    if(old.essentialAnswers&&typeof old.essentialAnswers==="object")saved.essentialAnswers=restoreEssentialSelections(essentialQuestions,old.essentialAnswers);
    if(typeof old.roman==="boolean")romanToggle.checked=old.roman;if(typeof old.english==="boolean")englishToggle.checked=old.english;
    if(["0.6","0.8","1"].includes(old.rate))$("rate").value=old.rate;
    saved.completed=old.completed===true;saved.missionDone=old.missionDone===true;
  }catch{/* Storage can be unavailable or malformed; the lesson remains usable. */}
}
function stopAudio(message="Audio stopped."){
  ++token;if(cancelCurrent){const cancel=cancelCurrent;cancelCurrent=null;cancel();}
  if(audio){audio.pause();audio.removeAttribute("src");audio.load();audio=null;}
  if(activeNode){activeNode.classList.remove("is-playing");activeNode=null;}
  toolbar?.setState("idle",message);
}
function playURL(url,node){
  stopAudio("Loading Kannada audio…");const request=token;
  if(node){activeNode=node;node.classList.add("is-playing");}
  const player=new Audio(url);audio=player;player.playbackRate=Number($("rate").value);player.preservesPitch=true;
  return new Promise(resolve=>{let settled=false;const finish=ok=>{if(settled)return;settled=true;if(cancelCurrent===cancel)cancelCurrent=null;if(request===token){if(activeNode)activeNode.classList.remove("is-playing");activeNode=null;audio=null;toolbar?.setState(ok?"idle":"error",ok?"Finished. Listen again or continue.":"Audio could not play. Check the recording and try again.");}resolve(ok&&request===token);};const cancel=()=>finish(false);cancelCurrent=cancel;player.onplaying=()=>{if(request===token)toolbar?.setState("playing","Playing saved Kannada audio. Listen, then repeat.");};player.onended=()=>finish(true);player.onerror=()=>finish(false);player.play().catch(()=>finish(false));});
}
function playId(id,node){const item=audioById.get(id);if(!item)return Promise.resolve(false);return playURL(new URL(`./audio/${id}.mp3`,import.meta.url).href,node);}
function toggleVisibility(){document.querySelectorAll("[data-roman]").forEach(node=>node.hidden=!romanToggle.checked);document.querySelectorAll("[data-english]").forEach(node=>node.hidden=!englishToggle.checked);}

const toolbar=createAudioToolbar({container:$("audio-toolbar"),initialRate:saved.rate,onRateChange:saveProgress,onStop:()=>stopAudio()});
$("lesson-header").append(createLessonHeader({category:"Day 2 · Wants and requests",title:"Wants, needs and requests",objective:"Ask for what you need in everyday Kannada.",difficulty:"Beginner",duration:"About 15 min"}));
$("day-nav-links").append(createSectionNavigation([{href:"#conversation",label:"Conversation"},{href:"#phrases",label:"Phrases"},{href:"#patterns",label:"Patterns"},{href:"#replies",label:"Replies"},{href:"#practice",label:"Practice"},{href:"#mission",label:"Mission"}],{label:"Lesson activities"}));
const activityLinks=[...$("day-nav-links").querySelectorAll('a[href^="#"]')];
activityLinks.forEach(link=>link.addEventListener("click",()=>{activityLinks.forEach(item=>item.removeAttribute("aria-current"));link.setAttribute("aria-current","step");}));
if("IntersectionObserver" in window){const sections=activityLinks.map(link=>document.querySelector(link.getAttribute("href"))).filter(Boolean);const observer=new IntersectionObserver(entries=>{const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(!visible)return;activityLinks.forEach(link=>link.getAttribute("href")===`#${visible.target.id}`?link.setAttribute("aria-current","step"):link.removeAttribute("aria-current"));},{rootMargin:"-120px 0px -65% 0px",threshold:[0,.25,.5]});sections.forEach(section=>observer.observe(section));}

function phraseWithAudio(item){return {...item,audio:`./audio/${item.id}.mp3`};}
const sharedOptions={audioBaseURL:import.meta.url,onPlay:(_item,node,url)=>playURL(url,node)};
$("conversation-list").append(createConversationCard(conversation,{...sharedOptions,audioPath:turn=>`./audio/${turn.audioId}.mp3`}));
$("original-dialogue-list").append(createConversationCard(dialogue,{...sharedOptions,audioPath:turn=>`./audio/${turn.audioId}.mp3`}));
for(const phrase of phrases)$("phrase-list").append(createPhraseCard(phraseWithAudio(phrase),{...sharedOptions,showContext:true}));
$("play-conversation").addEventListener("click",async()=>{stopAudio("Starting the conversation…");for(const turn of conversation){const ok=await playId(turn.audioId);if(!ok)break;}});

for(const pattern of patternExamples){
  const article=el("article","pattern-card"),head=el("h3","",pattern.title);article.append(head,createSentencePattern(pattern.segments,{explanation:pattern.bridge}));
  const example=el("div","pattern-example");const kn=el("p","",pattern.example);kn.lang="kn";const roman=el("p","romanized",pattern.exampleRoman);roman.dataset.roman="";const english=el("p","meaning",pattern.exampleEnglish);english.dataset.english="";example.append(kn,roman,english);article.append(example);
  if(pattern.id==="availability")article.append(el("p","short-note","ಇದೆ (ide): it is there · ಇಲ್ಲ (illa): it is not there."));
  $("patterns-list").append(article);
}

let selectedWord=vocabulary[0];
for(const word of vocabulary){const button=el("button","word-choice");button.type="button";button.setAttribute("aria-pressed",word===selectedWord?"true":"false");button.setAttribute("aria-label",`${word.english}, ${word.kannada}`);
  const image=document.createElement("img");image.src=`../assets/illustrations/vocabulary/${word.image}.svg`;image.alt="";image.width=36;image.height=36;
  const kn=el("span","word-choice__kn",word.kannada);kn.lang="kn";button.append(image,kn,el("span","",word.english));button.addEventListener("click",()=>{selectedWord=word;renderBuilder();});$("word-choices").append(button);
}
function renderBuilder(){const want=document.querySelector('input[name="preference"]:checked').value==="want", ending=want?"ಬೇಕુ":"ಬೇಡ", english=want?`I want ${selectedWord.english.toLowerCase()}.`:`I don't want ${selectedWord.english.toLowerCase()}.`;
  document.querySelectorAll(".word-choice").forEach((button,index)=>button.setAttribute("aria-pressed",vocabulary[index]===selectedWord?"true":"false"));
  const root=$("built-sentence");root.replaceChildren();const script=el("p","built-sentence__kn",`ನನಗೆ ${selectedWord.kannada} ${ending}`);script.lang="kn";const roman=el("p","romanized",`Nanage ${selectedWord.roman.toLowerCase()} ${want?"beku":"beda"}.`);roman.dataset.roman="";const meaning=el("p","meaning",english);meaning.dataset.english="";root.append(script,roman,meaning);
  const bridge=el("div","builder-bridge");bridge.append(el("span","",`বাংলা: আমার ${selectedWord.bengali} চাই${want?"।":" না।"}`),document.createElement("br"),el("span","",`हिन्दी: मुझे ${selectedWord.hindi} ${want?"चाहिए।":"नहीं चाहिए।"}`));bridge.children[0].lang="bn";bridge.children[2].lang="hi";root.append(bridge);
  const map={neeru:{want:"water-want",decline:"water-no"},chahaa:{want:"tea-want",decline:"tea-no"},kaafi:{want:"coffee-want",decline:"coffee-no"}};
  const audioId=map[selectedWord.id]?.[want?"want":"decline"];
  if(audioId){const button=el("button","secondary builder-audio","▶ Listen to this sentence");button.type="button";button.setAttribute("aria-label",`Play ${english}`);button.addEventListener("click",()=>playId(audioId,root));root.append(button);}
  const segments=document.createElement("div");segments.className="builder-segments";for(const [kn,rom,meaning,role] of [["ನನಗೆ","Nanage","To me","person"],[selectedWord.kannada,selectedWord.roman,selectedWord.english,"object"],[ending,want?"Beku":"Beda",want?"Want":"Not wanted","expression"]]){const block=el("div",`builder-segment builder-segment--${role}`);const k=el("span","",kn);k.lang="kn";block.append(k,el("span","romanized",rom),el("small","",meaning));segments.append(block);}root.append(segments);
}
document.querySelectorAll('input[name="preference"]').forEach(input=>input.addEventListener("change",renderBuilder));renderBuilder();

for(const pair of replies){const section=el("article","reply-card");section.append(createConversationCard(pair.turns,{...sharedOptions,audioPath:turn=>`./audio/${turn.audioId}.mp3`}));$("replies-list").append(section);}

function renderEssentialQuiz(){const host=$("quiz-list");host.replaceChildren();essentialQuestions.forEach((question,index)=>{
  const body=el("div","quiz-content"),listen=el("button","secondary quiz-listen","▶ Listen");listen.type="button";listen.setAttribute("aria-label",`Play question ${index+1}: ${question.prompt}`);listen.addEventListener("click",()=>playId(question.audioId));
  const options=el("div","answer-options");const selected=saved.essentialAnswers[question.id];question.choices.forEach(choice=>{const button=el("button",highlights.classFor(index,choice,question.correct),choice);button.type="button";button.setAttribute("aria-pressed",String(selected===choice));if(selected===choice)button.classList.add("is-selected");button.addEventListener("click",()=>{saved.essentialAnswers[question.id]=choice;highlights.flash(index,choice);renderEssentialQuiz();saveProgress();});options.append(button);});body.append(listen,options);
  if(selected){const correct=selected===question.correct,feedback=el("p",correct?"quiz-feedback quiz-feedback--correct":"quiz-feedback quiz-feedback--incorrect");feedback.setAttribute("role","status");feedback.append(el("strong","",correct?"Correct!":"Good try."),document.createTextNode(correct?` ${question.correct} ${question.explanation}`:` You selected “${selected}”. Correct answer: “${question.correct}”. ${question.explanation}`));body.append(feedback);}
  host.append(createQuizQuestionFrame({index,total:essentialQuestions.length,question:question.prompt,content:body}));
});const count=essentialQuestions.filter(question=>saved.essentialAnswers[question.id]).length;$("quiz-score").textContent=`${count} of ${essentialQuestions.length} answered`;$("complete").disabled=count!==essentialQuestions.length;}

function renderLegacyQuiz(){const host=$("legacy-quiz");host.replaceChildren();questions.forEach((question,index)=>{const item=el("section","legacy-question"),label=el("p","",`Question ${index+1}: Listen and choose the meaning.`),listen=el("button","secondary quiz-listen","▶ Play clip");listen.type="button";listen.addEventListener("click",()=>playId(question.audioId));const choices=el("div","answer-options");question.choices.forEach(choice=>{const button=el("button","legacy-option",choice);button.type="button";button.addEventListener("click",()=>{saved.answers[index]=choice===question.correct;saveProgress();button.classList.add(saved.answers[index]?"correct":"incorrect");setTimeout(()=>button.classList.remove("correct","incorrect"),1800);});choices.append(button);});const result=el("p","quiz-reveal",saved.answers[index]===null?"":saved.answers[index]?`Previously correct · ${question.correct}`:`Previously answered incorrectly · correct answer: ${question.correct}`);item.append(label,listen,choices,result);host.append(item);});}
function renderStory(){const host=$("story-list");host.replaceChildren();for(const [index,line] of story.entries()){host.append(createPhraseCard({...line,audio:`./audio/${line.id}.mp3`},{...sharedOptions,showContext:false}));}}
function applyStoryMode(){const mode=storyMode.value;document.querySelectorAll("#story-list .learn-phrase-card").forEach(card=>{const roman=card.querySelector("[data-roman]"),english=card.querySelector("[data-english]");if(roman)roman.hidden=mode!=="both"||!romanToggle.checked;if(english)english.hidden=mode!=="both"||!englishToggle.checked;});$("reveal-story").hidden=mode!=="audio";}
function updateCompletion(){if(saved.completed){$("complete").textContent="Day 2 completed";$("completion").textContent="Day 2 is complete on this browser. Keep practising anytime.";} }

loadProgress();$("mission-done").checked=saved.missionDone;renderEssentialQuiz();renderLegacyQuiz();renderStory();applyStoryMode();toggleVisibility();updateCompletion();
romanToggle.addEventListener("change",()=>{toggleVisibility();applyStoryMode();saveProgress();});englishToggle.addEventListener("change",()=>{toggleVisibility();applyStoryMode();saveProgress();});
$("rate").addEventListener("change",saveProgress);storyMode.addEventListener("change",applyStoryMode);$("reveal-story").addEventListener("click",()=>{storyMode.value="both";applyStoryMode();});$("stop").addEventListener("click",()=>stopAudio());$("mission-audio").addEventListener("click",()=>playId("ondhu-tea-kodi",$("mission-audio")));
$("play-story").addEventListener("click",async()=>{stopAudio("Starting the story…");for(const line of story){if(!await playId(line.id))break;}});
$("reset-practice").addEventListener("click",()=>{saved.essentialAnswers={};renderEssentialQuiz();saveProgress();$("quiz-list").scrollIntoView({block:"start",behavior:"smooth"});});
$("mission-done").addEventListener("change",()=>{saved.missionDone=$("mission-done").checked;saveProgress();});
$("complete").addEventListener("click",()=>{if(!essentialQuestionsComplete(essentialQuestions,saved.essentialAnswers))return;saved.completed=true;updateCompletion();saveProgress();});

// Load existing recordings and the user's original one-day content without changing it.
function renderMoreWords(){const expanded=[{id:"neeru",kannada:"ನೀರು",roman:"Neeru",english:"Water",image:"water"},{id:"chahaa",kannada:"ಚಹಾ",roman:"Chahaa",english:"Tea",image:"tea"},{id:"kaafi",kannada:"ಕಾಫಿ",roman:"Kaafi",english:"Coffee",image:"coffee"},{id:"haalu",kannada:"ಹಾಲು",roman:"Haalu",english:"Milk",image:"milk"},{id:"sakkare",kannada:"ಸಕ್ಕರೆ",roman:"Sakkare",english:"Sugar",image:"sugar"},{id:"oota",kannada:"ಊಟ",roman:"Oota",english:"Meal",image:"meal"},{id:"idli",kannada:"ಇಡ್ಲಿ",roman:"Idli",english:"Idli",image:"meal"},{id:"dose",kannada:"ದೋಸೆ",roman:"Dose",english:"Dosa",image:"meal"},{id:"ondhu",kannada:"ಒಂದು",roman:"Ondu",english:"One"},{id:"eradu",kannada:"ಎರಡು",roman:"Eradu",english:"Two"},{id:"swalpa",kannada:"ಸ್ವಲ್ಪ",roman:"Swalpa",english:"A little / some"},{id:"enough",kannada:"ಸಾಕು",roman:"Saaku",english:"Enough"}];for(const word of expanded){const card=el("article","word-card");if(word.image){const image=document.createElement("img");image.src=`../assets/illustrations/vocabulary/${word.image}.svg`;image.alt="";image.width=34;image.height=34;card.append(image);}const k=el("strong","",word.kannada);k.lang="kn";card.append(k,el("span","",word.roman),el("small","",word.english));$("word-list").append(card);}}
renderMoreWords();
if(location.hash){const anchor=$(decodeURIComponent(location.hash.slice(1)));const disclosure=anchor?.closest("details");if(disclosure)disclosure.open=true;if(anchor)setTimeout(()=>anchor.scrollIntoView({block:"start"}),0);}
