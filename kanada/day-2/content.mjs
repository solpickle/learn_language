// Day 2: wants, availability, polite requests and practical café language.
// Kannada, romanization and Bengali/Hindi phrasing still need fluent-speaker review.
export const phrases = [
  {id:"water-want", kannada:"ನನಗೆ ನೀರು ಬೇಕು", roman:"Nanage neeru beku", english:"I want water.", bengali:"আমার জল চাই।", hindi:"मुझे पानी चाहिए।", note:"ನನಗೆ means “to me” in this pattern."},
  {id:"coffee-no", kannada:"ನನಗೆ ಕಾಫಿ ಬೇಡ", roman:"Nanage kaafi beda", english:"I don't want coffee.", bengali:"আমার কফি চাই না।", hindi:"मुझे कॉफी नहीं चाहिए।", note:"Change ಬೇಕು to ಬೇಡ to express the opposite preference in this pattern."},
  {id:"what-want", kannada:"ನಿಮಗೆ ಏನು ಬೇಕು?", roman:"Nimage enu beku?", english:"What would you like?", bengali:"আপনার কী চাই?", hindi:"आपको क्या चाहिए?"},
  {id:"water-available-q", kannada:"ನೀರು ಇದೆಯಾ?", roman:"Neeru ideyaa?", english:"Is water available?", bengali:"জল আছে?", hindi:"पानी है क्या?"},
  {id:"available-yes", kannada:"ಹೌದು, ಇದೆ.", roman:"Haudu, ide.", english:"Yes, it is available.", bengali:"হ্যাঁ, আছে।", hindi:"हाँ, है।"},
  {id:"available-no", kannada:"ಇಲ್ಲ.", roman:"Illa.", english:"No / It is not available.", bengali:"নেই।", hindi:"नहीं है।", note:"The exact English meaning depends on the question and context."},
  {id:"water-kodi", kannada:"ಸ್ವಲ್ಪ ನೀರು ಕೊಡಿ.", roman:"Swalpa neeru kodi.", english:"Please give me some water.", bengali:"একটু জল দিন।", hindi:"थोड़ा पानी दीजिए।"},
  {id:"enough", kannada:"ಸಾಕು.", roman:"Saaku.", english:"That's enough.", bengali:"যথেষ্ট হয়েছে।", hindi:"बस, इतना काफी है।"}
];

export const audioItems = [
  ...phrases.map(({id,kannada}) => ({id,kannada})),
  {id:"tea-want",kannada:"ನನಗೆ ಚಹಾ ಬೇಕು"}, {id:"coffee-want",kannada:"ನನಗೆ ಕಾಫಿ ಬೇಕು"},
  {id:"tea-no",kannada:"ನನಗೆ ಚಹಾ ಬೇಡ"}, {id:"little-water",kannada:"ನನಗೆ ಸ್ವಲ್ಪ ನೀರು ಬೇಕು"},
  {id:"coffee-question",kannada:"ಕಾಫಿ ಬೇಕಾ?"}, {id:"tea-available-q",kannada:"ಚಹಾ ಇದೆಯಾ?"},
  {id:"ishtu-enough-q",kannada:"ಇಷ್ಟು ಸಾಕಾ?"}, {id:"enough-yes",kannada:"ಹೌದು, ಸಾಕು."},
  {id:"water-no",kannada:"ನನಗೆ ನೀರು ಬೇಡ"}, {id:"ondhu-tea-kodi",kannada:"ಒಂದು ಚಹಾ ಕೊಡಿ."}
];

const byId = Object.fromEntries([...audioItems,{id:"story-4",kannada:"ಸರಿ."}].map(item => [item.id,item]));
const spoken = (id, speaker, roman, english) => ({...byId[id],id,audioId:id,speaker,roman,english});
export const conversation = [
  spoken("what-want","Staff","Nimage enu beku?","What would you like?"),
  spoken("tea-want","You","Nanage chahaa beku.","I want tea."),
  spoken("coffee-question","Staff","Kaafi bekaa?","Would you like coffee?"),
  spoken("coffee-no","You","Nanage kaafi beda.","I don't want coffee."),
  spoken("water-available-q","You","Neeru ideyaa?","Is water available?"),
  spoken("available-yes","Staff","Haudu, ide.","Yes, it is available."),
  spoken("water-kodi","You","Swalpa neeru kodi.","Please give me some water."),
  spoken("story-4","Staff","Sari.","Okay.")
];

// Keep the original drinks-counter conversation accessible in Explore More
// and available to other lessons that reuse Day 2 recordings.
export const dialogue = [
  {...byId["what-want"],audioId:"what-want",speaker:"Server",roman:"Nimage enu beku?",english:"What would you like?"},
  {...byId["water-want"],audioId:"water-want",speaker:"You",roman:"Nanage neeru beku",english:"I want water."},
  {id:"tea-question",audioId:"tea-question",speaker:"Server",kannada:"ನಿಮಗೆ ಚಹಾ ಬೇಕಾ?",roman:"Nimage chahaa bekaa?",english:"Would you like tea?"},
  {...byId["tea-no"],audioId:"tea-no",speaker:"You",roman:"Nanage chahaa beda",english:"I don't want tea."},
  {...byId["little-water"],audioId:"little-water",speaker:"You",roman:"Nanage swalpa neeru beku",english:"I want a little water."}
];

export const patternExamples = [
  {id:"want",title:"Want or need",kannada:"ನನಗೆ + item + ಬೇಕು",roman:"Nanage + item + beku",english:"I want or need an item.",segments:[{kannada:"ನನಗೆ",roman:"Nanage",meaning:"To me / experiencer",role:"person"},{kannada:"ನೀರು",roman:"Neeru",meaning:"Water / desired item",role:"object"},{kannada:"ಬೇಕು",roman:"Beku",meaning:"Want or need",role:"expression"}],example:"ನನಗೆ ನೀರು ಬೇಕು",exampleRoman:"Nanage neeru beku",exampleEnglish:"I want water.",bridge:"Hindi मुझे (mujhe) is a useful approximate bridge for ನನಗೆ (nanage) here. ಬೇಕು can mean want or need depending on context; these are not exact word-for-word equivalents."},
  {id:"decline",title:"Do not want",kannada:"ನನಗೆ + item + ಬೇಡ",roman:"Nanage + item + beda",english:"I do not want an item.",segments:[{kannada:"ನನಗೆ",roman:"Nanage",meaning:"To me / experiencer",role:"person"},{kannada:"ಕಾಫಿ",roman:"Kaafi",meaning:"Coffee / desired item",role:"object"},{kannada:"ಬೇಡ",roman:"Beda",meaning:"Not wanted",role:"expression"}],example:"ನನಗೆ ಕಾಫಿ ಬೇಡ",exampleRoman:"Nanage kaafi beda",exampleEnglish:"I don't want coffee.",bridge:"In this pattern, change ಬೇಕು to ಬೇಡ for the opposite preference. ಬೇಡ is not a universal negative for every Kannada verb."},
  {id:"availability",title:"Ask if something is available",kannada:"item + ಇದೆಯಾ?",roman:"item + ideyaa?",english:"Is the item available?",segments:[{kannada:"ನೀರು",roman:"Neeru",meaning:"Water / known information",role:"topic"},{kannada:"ಇದೆಯಾ?",roman:"Ideyaa?",meaning:"Is it there?",role:"expression"}],example:"ನೀರು ಇದೆಯಾ?",exampleRoman:"Neeru ideyaa?",exampleEnglish:"Is water available?",bridge:"ಇದೆಯಾ? asks if it is there; ಇದೆ says it is there; ಇಲ್ಲ says it is not there. Bengali জল আছে? / জল আছে। / জল নেই। Hindi पानी है क्या? / पानी है। / पानी नहीं है। ಇದೆ is shown with simple examples; agreement can vary."},
  {id:"request",title:"Make a polite request",kannada:"item + ಕೊಡಿ",roman:"item + kodi",english:"Please give me the item.",segments:[{kannada:"ಸ್ವಲ್ಪ ನೀರು",roman:"Swalpa neeru",meaning:"Some water / item",role:"object"},{kannada:"ಕೊಡಿ",roman:"Kodi",meaning:"Please give",role:"expression"}],example:"ಸ್ವಲ್ಪ ನೀರು ಕೊಡಿ",exampleRoman:"Swalpa neeru kodi",exampleEnglish:"Please give me some water.",bridge:"ಬೇಕು communicates what you want; ಕೊಡಿ asks another person to give it. ಕೊಡಿ is a polite request form; other verb forms are outside this lesson."}
];

export const vocabulary = [
  {id:"neeru",kannada:"ನೀರು",roman:"Neeru",english:"Water",bengali:"জল",hindi:"पानी",image:"water"},
  {id:"chahaa",kannada:"ಚಹಾ",roman:"Chahaa",english:"Tea",bengali:"চা",hindi:"चाय",image:"tea"},
  {id:"kaafi",kannada:"ಕಾಫಿ",roman:"Kaafi",english:"Coffee",bengali:"কফি",hindi:"कॉफ़ी",image:"coffee"},
  {id:"haalu",kannada:"ಹಾಲು",roman:"Haalu",english:"Milk",bengali:"দুধ",hindi:"दूध",image:"milk"},
  {id:"oota",kannada:"ಊಟ",roman:"Oota",english:"Meal",bengali:"খাবার",hindi:"खाना",image:"meal"},
  {id:"sakkare",kannada:"ಸಕ್ಕರೆ",roman:"Sakkare",english:"Sugar",bengali:"চিনি",hindi:"चीनी",image:"sugar"}
];

// The builder uses one canonical Kannada ending across its display and pattern blocks.
export function buildPreferenceSentence(word, preference) {
  if (preference !== "want" && preference !== "decline") throw new TypeError("preference must be 'want' or 'decline'");
  const wantsItem = preference === "want";
  const englishItem = word.id === "oota" ? "a meal" : word.english.toLowerCase();
  const ending = wantsItem ? "ಬೇಕು" : "ಬೇಡ";
  return {
    kannada: `ನನಗೆ ${word.kannada} ${ending}`,
    roman: `Nanage ${word.roman.toLowerCase()} ${wantsItem ? "beku" : "beda"}.`,
    english: wantsItem ? `I want ${englishItem}.` : `I don't want ${englishItem}.`,
    bengali: `আমার ${word.bengali} চাই${wantsItem ? "।" : " না।"}`,
    hindi: `मुझे ${word.hindi} ${wantsItem ? "चाहिए।" : "नहीं चाहिए।"}`,
    ending,
    endingRoman: wantsItem ? "Beku" : "Beda",
    endingMeaning: wantsItem ? "Want" : "Not wanted"
  };
}

export const replies = [
  {id:"what", turns:[spoken("what-want","Staff","Nimage enu beku?","What would you like?"),spoken("water-want","You","Nanage neeru beku.","I want water.")]},
  {id:"coffee", turns:[spoken("coffee-question","Staff","Kaafi bekaa?","Would you like coffee?"),spoken("coffee-no","You","Nanage kaafi beda.","I don't want coffee.")]},
  {id:"water-available", turns:[spoken("water-available-q","You","Neeru ideyaa?","Is water available?"),spoken("available-yes","Staff","Haudu, ide.","Yes, it is available.")]},
  {id:"tea-available", turns:[spoken("tea-available-q","You","Chahaa ideyaa?","Is tea available?"),spoken("available-no","Staff","Illa.","No, it is not available.")]},
  {id:"enough", turns:[spoken("ishtu-enough-q","Staff","Ishtu saakaa?","Is this much enough?"),spoken("enough-yes","You","Haudu, saaku.","Yes, that's enough.")]}
];

export const essentialQuestions = [
  {id:"q-what-want",audioId:"what-want",prompt:"What does the staff member ask?",correct:"What would you like?",choices:["What would you like?","Is water available?","Would you like coffee?"],explanation:"ಏನು ಬೇಕು? asks what someone wants."},
  {id:"q-coffee-no",audioId:"coffee-no",prompt:"What does the learner say?",correct:"I don't want coffee.",choices:["I want coffee.","I don't want coffee.","I want water."],explanation:"ಬೇಡ expresses that the item is not wanted in this pattern."},
  {id:"q-availability",audioId:"water-available-q",prompt:"What is the learner asking?",correct:"Is water available?",choices:["Please give me water.","Is water available?","That's enough."],explanation:"ಇದೆಯಾ? asks whether something is there or available."},
  {id:"q-yes",audioId:"available-yes",prompt:"What is the reply?",correct:"Yes, it is available.",choices:["No, it is not available.","Yes, it is available.","I don't want it."],explanation:"ಹೌದು means yes; ಇದೆ means it is there."},
  {id:"q-request",audioId:"water-kodi",prompt:"What polite request do you hear?",correct:"Please give me some water.",choices:["Please give me some water.","I want tea.","No, not coffee."],explanation:"ಕೊಡಿ is a polite request meaning please give."},
  {id:"q-enough",audioId:"enough",prompt:"What does ಸಾಕು mean here?",correct:"That's enough.",choices:["That's enough.","Water is available.","What would you like?"],explanation:"ಸಾಕು means enough; the exact phrasing depends on context."}
];

// Preserve the original lesson's story and four-question quiz for existing learners.
export const story = [
  {id:"story-1", kannada:"ನಿಮಗೆ ಏನು ಬೇಕು?", roman:"Nimage enu beku?", english:"What would you like?"},
  {id:"story-2", kannada:"ನನಗೆ ಚಹಾ ಬೇಡ.", roman:"Nanage chahaa beda.", english:"I don't want tea."},
  {id:"story-3", kannada:"ನನಗೆ ಸ್ವಲ್ಪ ನೀರು ಬೇಕು.", roman:"Nanage swalpa neeru beku.", english:"I want a little water."},
  {id:"story-4", kannada:"ಸರಿ.", roman:"Sari.", english:"Okay."},
  {id:"story-5", kannada:"ಧನ್ಯವಾದಗಳು.", roman:"Dhanyavaadagalu.", english:"Thank you."}
];
export const questions = [
  {id:"legacy-water-want",audioId:"water-want",correct:"I want water",choices:["I want water","I don't want water","I want tea"]},
  {id:"legacy-tea-no",audioId:"tea-no",correct:"I don't want tea",choices:["I want tea","I don't want tea","I want coffee"]},
  {id:"legacy-coffee-want",audioId:"coffee-want",correct:"I want coffee",choices:["I don't want coffee","I want water","I want coffee"]},
  {id:"legacy-little-water",audioId:"little-water",correct:"I want a little water",choices:["I want a little water","I don't want water","I want tea"]}
];

export const legacyAudioItems = [
  ...["neeru","beku","beda","water-want","tea-want","tea-no","coffee-want","little-water"].map(id => ({id,kannada:{neeru:"ನೀರು",beku:"ಬೇಕು",beda:"ಬೇಡ","water-want":"ನನಗೆ ನೀರು ಬೇಕು","tea-want":"ನನಗೆ ಚಹಾ ಬೇಕು","tea-no":"ನನಗೆ ಚಹಾ ಬೇಡ","coffee-want":"ನನಗೆ ಕಾಫಿ ಬೇಕು","little-water":"ನನಗೆ ಸ್ವಲ್ಪ ನೀರು ಬೇಕು"}[id]})),
  {id:"what-want",kannada:"ನಿಮಗೆ ಏನು ಬೇಕು?"},
  {id:"tea-question",kannada:"ನಿಮಗೆ ಚಹಾ ಬೇಕಾ?"},
  ...story.map(item => ({id:item.id,kannada:item.kannada}))
];
export const allAudioItems = [...legacyAudioItems,...audioItems.filter(item => !legacyAudioItems.some(old => old.id===item.id))];
