// Day 1 starts with a simple introduction, then lets the learner reuse it with
// different people, ages, study/work situations, and destinations.
export const introductionPhrases = [
  {id:"how-are-you", kannada:"ನೀವು ಹೇಗಿದ್ದೀರಿ?", roman:"Nivu hegiddiri?", english:"How are you?", note:"A polite question that works with a new person."},
  {id:"well-thanks", kannada:"ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ, ಧನ್ಯವಾದಗಳು. ನೀವು?", roman:"Naanu chennagiddene, dhanyavaadagalu. Nivu?", english:"I am well, thank you. And you?"},
  {id:"fine-thanks", kannada:"ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ, ಧನ್ಯವಾದಗಳು.", roman:"Naanu chennagiddene, dhanyavaadagalu.", english:"I am well, thank you."},
  {id:"name-question", kannada:"ನಿಮ್ಮ ಹೆಸರು ಏನು?", roman:"Nimma hesaru enu?", english:"What is your name?", note:"Use the polite form with someone you have just met."},
  {id:"name-arjun", kannada:"ನನ್ನ ಹೆಸರು ಅರ್ಜುನ್. ನಿಮ್ಮದು?", roman:"Nanna hesaru Arjun. Nimmadu?", english:"My name is Arjun. And yours?"},
  {id:"name-maya", kannada:"ನನ್ನ ಹೆಸರು ಮಾಯಾ. ನಿಮ್ಮದು?", roman:"Nanna hesaru Maya. Nimmadu?", english:"My name is Maya. And yours?"},
  {id:"live-question", kannada:"ನೀವು ಎಲ್ಲಿ ವಾಸ ಮಾಡುತ್ತೀರಿ?", roman:"Nivu elli vaasa maaduttiri?", english:"Where do you live?"},
  {id:"live-indiranagar", kannada:"ನಾನು ಇಂದಿರಾನಗರದಲ್ಲಿ ವಾಸ ಮಾಡುತ್ತೇನೆ.", roman:"Naanu Indiranagaradalli vaasa maaduttene.", english:"I live in Indiranagar."},
  {id:"work-study-question", kannada:"ನೀವು ಓದುತ್ತೀರಾ ಅಥವಾ ಕೆಲಸ ಮಾಡುತ್ತೀರಾ?", roman:"Nivu oduttira athava kelasa maaduttira?", english:"Do you study or work?"},
  {id:"work-shop", kannada:"ನಾನು ಅಂಗಡಿಯಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತೇನೆ.", roman:"Naanu angadiyalli kelasa maaduttene.", english:"I work at a shop."},
  {id:"study-school", kannada:"ನಾನು ಶಾಲೆಯಲ್ಲಿ ಓದುತ್ತೇನೆ.", roman:"Naanu shaaleyalli oduttene.", english:"I study at school."},
  {id:"study-college", kannada:"ನಾನು ಕಾಲೇಜಿನಲ್ಲಿ ಓದುತ್ತೇನೆ.", roman:"Naanu kaalejinalli oduttene.", english:"I study at college."},
  {id:"work-office", kannada:"ನಾನು ಆಫೀಸಿನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತೇನೆ.", roman:"Naanu office-nalli kelasa maaduttene.", english:"I work in an office."},
  {id:"where-going", kannada:"ನೀವು ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತಿದ್ದೀರಿ?", roman:"Nivu ellige hoguttiddiri?", english:"Where are you going?"},
  {id:"going-market", kannada:"ನಾನು ಮಾರುಕಟ್ಟೆಗೆ ಹೋಗುತ್ತಿದ್ದೇನೆ.", roman:"Naanu maarukattege hoguttiddene.", english:"I am going to the market."},
  {id:"going-school", kannada:"ನಾನು ಶಾಲೆಗೆ ಹೋಗುತ್ತಿದ್ದೇನೆ.", roman:"Naanu shaalege hoguttiddene.", english:"I am going to school."},
  {id:"going-college", kannada:"ನಾನು ಕಾಲೇಜಿಗೆ ಹೋಗುತ್ತಿದ್ದೇನೆ.", roman:"Naanu college-ge hoguttiddene.", english:"I am going to college."},
  {id:"going-office", kannada:"ನಾನು ಆಫೀಸಿಗೆ ಹೋಗುತ್ತಿದ್ದೇನೆ.", roman:"Naanu office-ge hoguttiddene.", english:"I am going to the office."},
  {id:"going-clinic", kannada:"ನಾನು ಕ್ಲಿನಿಕ್‌ಗೆ ಹೋಗುತ್ತಿದ್ದೇನೆ.", roman:"Naanu clinic-ge hoguttiddene.", english:"I am going to the clinic."},
  {id:"nice-meet", kannada:"ನಿಮ್ಮನ್ನು ಭೇಟಿಯಾಗಿ ಸಂತೋಷವಾಯಿತು.", roman:"Nimmannu bhetiyaagi santoshavaayitu.", english:"Nice to meet you."},
  {id:"nice-meet-too", kannada:"ನನಗೂ ಸಂತೋಷವಾಯಿತು.", roman:"Nanagoo santoshavaayitu.", english:"Nice to meet you too."}
];

export const phrases = [
  {id:"hello", kannada:"ನಮಸ್ಕಾರ", roman:"Namaskaara", english:"Hello", note:"A greeting you can use at any time."},
  {id:"little", kannada:"ನನಗೆ ಸ್ವಲ್ಪ ಕನ್ನಡ ಗೊತ್ತು", roman:"Nanage swalpa Kannada gottu", english:"I know a little Kannada", note:"A useful way to set expectations."},
  {id:"not-know", kannada:"ನನಗೆ ಕನ್ನಡ ಗೊತ್ತಿಲ್ಲ", roman:"Nanage Kannada gottilla", english:"I don't know Kannada", note:"Use ಗೊತ್ತಿಲ್ಲ (gottilla) for ‘do not know’."},
  {id:"slowly", kannada:"ದಯವಿಟ್ಟು ನಿಧಾನವಾಗಿ ಮಾತಾಡಿ", roman:"Dayavittu nidhaanavaagi maataadi", english:"Please speak slowly", note:"A polite request when someone speaks too fast."},
  {id:"again", kannada:"ಮತ್ತೊಮ್ಮೆ ಹೇಳಿ", roman:"Mattomme heli", english:"Please say it again", note:"Ask for one more repeat."},
  {id:"thanks", kannada:"ಧನ್ಯವಾದಗಳು", roman:"Dhanyavaadagalu", english:"Thank you", note:"A polite ending."},
];

const allPhrases = [...phrases, ...introductionPhrases];
const byId = new Map(allPhrases.map(item => [item.id, item]));
const line = (speaker, id) => ({speaker, audioId:id, ...byId.get(id)});

export const dialogue = [
  line("You", "hello"),
  line("Maya", "hello"),
  line("You", "how-are-you"),
  line("Maya", "well-thanks"),
  line("You", "fine-thanks"),
  line("You", "name-question"),
  line("Maya", "name-maya"),
  line("You", "name-arjun"),
  line("Maya", "live-question"),
  line("You", "live-indiranagar"),
  line("Maya", "work-study-question"),
  line("You", "work-shop"),
  line("You", "work-study-question"),
  line("Maya", "work-office"),
  line("Maya", "where-going"),
  line("You", "going-market"),
  line("You", "where-going"),
  line("Maya", "going-office"),
  line("You", "nice-meet"),
  line("Maya", "nice-meet-too")
];

// A short, alternating exchange assembled only from existing recorded lines.
// Keep the original full bus-stop conversation in Explore More.
export const essentialConversation = [
  line("Neighbour", "hello"),
  line("You", "hello"),
  line("Neighbour", "how-are-you"),
  line("You", "well-thanks"),
  line("Neighbour", "fine-thanks")
];

export const strangerPairs = [
  {title:"Boy and girl · 15", people:"Two school students", context:"Both are waiting for the bus to school.", phraseIds:["study-school", "going-school"]},
  {title:"Boy and boy · 20", people:"Two college students", context:"They meet on the way to class.", phraseIds:["study-college", "going-college"]},
  {title:"Girl and girl · 20", people:"Two college students", context:"They are heading to college by bus.", phraseIds:["study-college", "going-college"]},
  {title:"Woman and man · 35", people:"An office worker and a shop worker", context:"One is commuting to work; the other is going to the market.", phraseIds:["work-office", "work-shop", "going-office", "going-market"]},
  {title:"Older man and schoolboy · 70 and 10", people:"A retired older man and a school student", context:"They exchange a greeting at a busy stop; the boy is with his family.", phraseIds:["going-clinic", "going-school"]}
];

export const story = [
  {id:"story-1", kannada:"ನಾನು ಕನ್ನಡ ಕಲಿಯುತ್ತಿದ್ದೇನೆ.", roman:"Naanu Kannada kaliyuttiddene.", english:"I am learning Kannada."},
  {id:"story-2", kannada:"ನನಗೆ ಸ್ವಲ್ಪ ಕನ್ನಡ ಗೊತ್ತು.", roman:"Nanage swalpa Kannada gottu.", english:"I know a little Kannada."},
  {id:"story-3", kannada:"ನಾನು ನಮಸ್ಕಾರ ಎಂದು ಹೇಳುತ್ತೇನೆ.", roman:"Naanu namaskaara endu heluttene.", english:"I say hello."},
  {id:"story-4", kannada:"ಕೆಲವು ಪದಗಳು ನನಗೆ ಗೊತ್ತಿಲ್ಲ.", roman:"Kelavu padagalu nanage gottilla.", english:"I don't know some words."},
  {id:"story-5", kannada:"ನಾನು ಮತ್ತೊಮ್ಮೆ ಹೇಳಿ ಎಂದು ಕೇಳುತ್ತೇನೆ.", roman:"Naanu mattomme heli endu keluttene.", english:"I ask, ‘Please say it again.’"}
];

export const questions = [
  {audioId:"little", correct:"I know a little Kannada", choices:["I know a little Kannada","I don't know Kannada","Please speak slowly"]},
  {audioId:"again", correct:"Please say it again", choices:["Thank you","Please say it again","Hello"]},
  {audioId:"not-know", correct:"I don't know Kannada", choices:["I know a little Kannada","I don't know Kannada","Okay"]},
  {audioId:"slowly", correct:"Please speak slowly", choices:["Please say it again","Thank you","Please speak slowly"]},
  {audioId:"name-question", correct:"What is your name?", choices:["Where do you live?","What is your name?","How are you?"]},
  {audioId:"live-question", correct:"Where do you live?", choices:["Where are you going?","Where do you live?","Do you study or work?"]},
  {audioId:"work-study-question", correct:"Do you study or work?", choices:["Do you study or work?","What is your name?","How are you?"]},
  {audioId:"where-going", correct:"Where are you going?", choices:["Where are you going?","Where do you live?","Please speak slowly"]}
];

// The essential path is deliberately short. The original eight-question quiz
// above remains available in Explore more, with its saved answer order intact.
export const essentialPhrases = [
  {...byId.get("hello"), bengali:"নমস্কার", hindi:"नमस्कार"},
  {...byId.get("how-are-you"), bengali:"আপনি কেমন আছেন?", hindi:"आप कैसे हैं?"},
  {...byId.get("fine-thanks"), bengali:"আমি ভালো আছি, ধন্যবাদ।", hindi:"मैं ठीक हूँ, धन्यवाद।"},
  {...byId.get("name-maya"), bengali:"আমার নাম মায়া। আপনার নাম?", hindi:"मेरा नाम माया है। आपका नाम?"},
  {...byId.get("little"), bengali:"আমি অল্প কন্নড় জানি।", hindi:"मुझे थोड़ी कन्नड़ आती है।"},
  {...byId.get("not-know"), bengali:"আমি কন্নড় জানি না।", hindi:"मुझे कन्नड़ नहीं आती।"},
  {...byId.get("slowly"), bengali:"দয়া করে ধীরে বলুন।", hindi:"कृपया धीरे बोलिए।"},
  {...byId.get("again"), bengali:"আবার বলুন, দয়া করে।", hindi:"कृपया फिर से कहिए।"}
];

export const essentialPatterns = [
  {title:"Say what you know", segments:[
    {kannada:"ನನಗೆ",roman:"nanage",meaning:"to me",label:"To me · experiencer",role:"experiencer",href:"../read/#word-nanage"},
    {kannada:"ಸ್ವಲ್ಪ",roman:"swalpa",meaning:"a little",label:"Amount",role:"quantity",href:"../read/#word-swalpa"},
    {kannada:"ಕನ್ನಡ",roman:"Kannada",meaning:"Kannada",label:"What is known",role:"topic",href:"../read/#word-kannada"},
    {kannada:"ಗೊತ್ತು",roman:"gottu",meaning:"known",label:"Known information",role:"known-info",href:"../read/#word-gottu"}
  ], example:"ನನಗೆ ಸ್ವಲ್ಪ ಕನ್ನಡ ಗೊತ್ತು.", roman:"Nanage swalpa Kannada gottu.", meaning:"I know a little Kannada.", bengali:"আমি অল্প কন্নড় জানি।", hindi:"मुझे थोड़ी कन्नड़ आती है।"},
  {title:"Ask what someone knows", segments:[
    {kannada:"ನಿಮಗೆ",roman:"nimage",meaning:"to you (polite)",label:"To you · recipient",role:"recipient",href:"../read/#word-nimage"},
    {kannada:"ಕನ್ನಡ",roman:"Kannada",meaning:"Kannada",label:"What is known",role:"topic",href:"../read/#word-kannada"},
    {kannada:"ಗೊತ್ತಾ?",roman:"gottaa?",meaning:"know?",label:"Known information · question",role:"known-info"}
  ], example:"ನಿಮಗೆ ಕನ್ನಡ ಗೊತ್ತಾ?", roman:"Nimage Kannada gotta?", meaning:"Do you know Kannada?", bengali:"আপনি কি কন্নড় জানেন?", hindi:"क्या आपको कन्नड़ आती है?"},
  {title:"Ask someone to repeat", segments:[
    {kannada:"ಮತ್ತೊಮ್ಮೆ",roman:"mattomme",meaning:"once more",label:"Frequency · repetition",role:"repetition"},
    {kannada:"ಹೇಳಿ",roman:"heli",meaning:"please say",label:"Action · polite instruction",role:"action"}
  ], example:"ಮತ್ತೊಮ್ಮೆ ಹೇಳಿ.", roman:"Mattomme heli.", meaning:"Please say it again.", bengali:"আবার বলুন, দয়া করে।", hindi:"कृपया फिर से कहिए।"}
];

export const replyPairs = [
  {questionId:"how-are-you", replyId:"fine-thanks", note:"A friendly answer to ‘How are you?’"},
  {questionId:"name-question", replyId:"name-maya", note:"Nimma asks about the other person; nanna means my."},
  {questionId:"question", replyId:"little", alternativeReplyId:"not-know", note:"Two possible answers to the same question: a little Kannada, or none yet."},
  {questionId:"where-going", replyId:"going-market", note:"A direct answer naming a destination."},
  {questionId:"work-study-question", replyId:"work-office", note:"A direct answer explaining where the speaker works."}
];

export const essentialQuestions = [
  {id:"your-name", audioId:"name-question", prompt:"Listen. What information is the speaker asking for?", correct:"Your name", choices:["Your name","Where you live","Where you are going"], explanation:"ಹೆಸರು (hesaru) means ‘name’. The polite question asks for the other person's name.", reveal:"ನಿಮ್ಮ ಹೆಸರು ಏನು? · Nimma hesaru enu? · What is your name?"},
  {id:"greeting", audioId:"hello", prompt:"Which meaning matches this greeting?", correct:"Hello", choices:["Hello","Thank you","Please speak slowly"], explanation:"ನಮಸ್ಕಾರ (namaskaara) is a polite greeting meaning ‘hello’.", reveal:"ನಮಸ್ಕಾರ · Namaskaara · Hello"},
  {id:"friendly-reply", audioId:"how-are-you", prompt:"Choose a natural friendly reply.", correct:"I am well, thank you.", choices:["I am well, thank you.","I live in Indiranagar.","Please say it again."], explanation:"Answer a ‘How are you?’ question with how you are feeling.", reveal:"ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ, ಧನ್ಯವಾದಗಳು. · Naanu chennagiddene, dhanyavaadagalu."},
  {id:"speak-slowly", audioId:"slowly", prompt:"Someone is speaking quickly. What does this request mean?", correct:"Please speak slowly", choices:["Please speak slowly","What is your name?","I know a little Kannada"], explanation:"Use this polite request when you need someone to slow down.", reveal:"ದಯವಿಟ್ಟು ನಿಧಾನವಾಗಿ ಮಾತಾಡಿ · Dayavittu nidhaanavaagi maataadi"},
  {id:"know-kannada", audioId:"question", prompt:"Listen for the word meaning ‘to you’. Which phrase says ‘Do you know Kannada?’", correct:"Nimage Kannada gotta?", choices:["Nanage Kannada gottu","Nimage Kannada gotta?","Naanu Kannada kaliyuttiddene"], explanation:"ನಿಮಗೆ (nimage) means ‘to you’ in this polite question; ನನಗೆ (nanage) means ‘to me’.", reveal:"ನಿಮಗೆ ಕನ್ನಡ ಗೊತ್ತಾ? · Nimage Kannada gotta? · Do you know Kannada?"},
  {id:"dont-know-kannada", audioId:"not-know", prompt:"What can you say if you do not know Kannada?", correct:"I don't know Kannada", choices:["I don't know Kannada","Nice to meet you","I am well, thank you"], explanation:"ನನಗೆ ಕನ್ನಡ ಗೊತ್ತಿಲ್ಲ means ‘I do not know Kannada’.", reveal:"ನನಗೆ ಕನ್ನಡ ಗೊತ್ತಿಲ್ಲ · Nanage Kannada gottilla · I don't know Kannada"}
];

export const audioItems = [
  ...allPhrases,
  {id:"question", kannada:"ನಿಮಗೆ ಕನ್ನಡ ಗೊತ್ತಾ?"},
  {id:"okay", kannada:"ಸರಿ"},
  ...story
];
