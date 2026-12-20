/* LinguaLecta: grammar slots (20 Dec 2026).
   A lesson only marks where a grammar slot is: { type:"quiz", q:"slot", cta:"Continua" }.
   This file decides, per learner, what fills it:
     new step → repeat that step once → an older step → new step → repeat → older → …
   A step counts as done only when every question under it is answered; if not, the same step comes back at the next slot.
   Questions are built from the lesson's own story when it contains the step's words; otherwise the step's own sentences are used.
   Progress: localStorage "lingualecta:gpath"; scores also go to the app (linguaviva:v1 → grammar[gXX]) so app practice and the Grammar page see them. */
(function(){
"use strict";

/* ---------- the path: steps in learning order (more steps are added as courses grow) ---------- */
var STEPS = [
 { id:"g01.1", g:"g01", name:"One, many", title:"Uno o tanti?",
   rule:"Una parola in -o diventa -i. Una parola in -a diventa -e.", ruleEn:"Words ending in -o change to -i, words ending in -a change to -e.",
   hl:["denti","zanne"],
   pairs:[ { w:"-o → -i", m:"one → many", ex:"un dente, due denti", exEn:"one tooth, two teeth", hl:["denti"] },
           { w:"-a → -e", m:"one → many", ex:"una zanna, due zanne", exEn:"one tusk, two tusks", hl:["zanne"] } ],
   groups:[],
   choices:["zanna","zanne"],
   rows:[ { a:"Il mammut aveva due", b:".", ok:"zanne", en:"The mammoth had two tusks." },
          { a:"Una", b:"era rotta.", ok:"zanna", en:"One tusk was broken." } ],
   order:{ head:"The mammoth had two long tusks.", words:["Il","mammut","aveva","due","zanne","lunghe."], trap:"zanna", hlw:"zanne" },
   chat:[ { fox:{ it:"Quante zanne aveva il mammut?", en:"How many tusks did the mammoth have?" },
            opts:[ { it:"Aveva due zanne.", en:"It had two tusks.", ok:true }, { it:"Aveva due zanna.", en:"(one zanna, two zanne)" }, { it:"Aveva due zanni.", en:"(-a becomes -e: zanne)" } ] },
          { fox:{ it:"E lo smilodonte? Quanti denti lunghi?", en:"And the sabre-toothed cat? How many long teeth?" },
            opts:[ { it:"Due denta lunghi.", en:"(-o becomes -i: denti)" }, { it:"Due denti lunghi.", en:"Two long teeth.", ok:true }, { it:"Due dente lunghi.", en:"(one dente, two denti)" } ] } ] },

 { id:"g41.1", g:"g41", name:"The: il, la", title:"Il o la?",
   rule:"Il per una parola maschile, la per una parola femminile.", ruleEn:"Il for a masculine word, la for a feminine word.",
   hl:["il","la"],
   pairs:[ { w:"il", m:"the · masculine", ex:"il mammut", exEn:"the mammoth", hl:["il"] },
           { w:"la", m:"the · feminine", ex:"la neve", exEn:"the snow", hl:["la"] } ],
   groups:[ ["il","la"] ],
   choices:["il","la"],
   rows:[ { a:"", b:"coda era corta.", ok:"la", en:"The tail was short." },
          { a:"", b:"lago era nero.", ok:"il", en:"The lake was black." } ],
   order:{ head:"The tiger and the lion were relatives.", words:["La","tigre","e","il","leone","erano","parenti."], trap:"lo", hlw:"il" },
   chat:[ { fox:{ it:"Che cosa vedi nella foto?", en:"What do you see in the photo?" },
            opts:[ { it:"La mammut.", en:"(mammut is masculine: il)" }, { it:"Il mammut.", en:"The mammoth.", ok:true }, { it:"Lo mammut.", en:"(il mammut)" } ] },
          { fox:{ it:"E sotto le zampe, tutto bianco?", en:"And under its feet, all white?" },
            opts:[ { it:"La neve.", en:"The snow.", ok:true }, { it:"Il neve.", en:"(neve is feminine: la)" }, { it:"Le neve.", en:"(one: la neve)" } ] } ] },

 { id:"g41.2", g:"g41", name:"The, many: i, le", title:"I o le?",
   rule:"Al plurale il diventa i, la diventa le.", ruleEn:"For many: il becomes i, la becomes le.",
   hl:["i","le"],
   pairs:[ { w:"i", m:"the · many, masculine", ex:"i denti", exEn:"the teeth", hl:["i"] },
           { w:"le", m:"the · many, feminine", ex:"le zanne", exEn:"the tusks", hl:["le"] } ],
   groups:[ ["i","le"] ],
   choices:["i","le"],
   rows:[ { a:"", b:"lupi vivevano in branco.", ok:"i", en:"The wolves lived in packs." },
          { a:"", b:"zampe erano forti.", ok:"le", en:"The paws were strong." } ],
   order:{ head:"The wolves and the tigers ate meat.", words:["I","lupi","e","le","tigri","mangiavano","carne."], trap:"la", hlw:"le" },
   chat:[ { fox:{ it:"Che cosa aveva di speciale lo smilodonte?", en:"What was special about the sabre-toothed cat?" },
            opts:[ { it:"Le denti lunghi.", en:"(dente is masculine: i denti)" }, { it:"Il denti lunghi.", en:"(many: i)" }, { it:"I denti lunghi.", en:"The long teeth.", ok:true } ] },
          { fox:{ it:"E il mammut?", en:"And the mammoth?" },
            opts:[ { it:"Le zanne.", en:"The tusks.", ok:true }, { it:"I zanne.", en:"(zanna is feminine: le zanne)" }, { it:"La zanne.", en:"(many: le)" } ] } ] },

 { id:"g02.1", g:"g02", name:"Is and has: è, ha", title:"È o ha?",
   rule:"È vuol dire is. Ha vuol dire has.", ruleEn:"È means is. Ha means has.",
   hl:["è","ha"],
   pairs:[ { w:"è", m:"is", ex:"Il gatto è piccolo.", exEn:"The cat is small.", hl:["è"] },
           { w:"ha", m:"has", ex:"Il gatto ha la coda lunga.", exEn:"The cat has a long tail.", hl:["ha"] } ],
   groups:[ ["è","ha"] ],
   choices:["è","ha"],
   rows:[ { a:"Il leone", b:"forte.", ok:"è", en:"The lion is strong." },
          { a:"Il leone", b:"una criniera.", ok:"ha", en:"The lion has a mane." } ],
   order:{ head:"The elephant has big ears.", words:["L'elefante","ha","le","orecchie","grandi."], trap:"è", hlw:"ha" },
   chat:[ { fox:{ it:"Com'è un elefante?", en:"What is an elephant like?" },
            opts:[ { it:"Ha grande.", en:"(is = è)" }, { it:"È grande.", en:"It's big.", ok:true }, { it:"Sono grande.", en:"(one elephant: è)" } ] },
          { fox:{ it:"E che cosa ha sulla faccia?", en:"And what does it have on its face?" },
            opts:[ { it:"Ha una proboscide.", en:"It has a trunk.", ok:true }, { it:"È una proboscide.", en:"(has = ha)" }, { it:"Hanno una proboscide.", en:"(one elephant: ha)" } ] } ] },

 { id:"g02.2", g:"g02", name:"Are and have: sono, hanno", title:"Sono o hanno?",
   rule:"Per tanti: sono (are) e hanno (have).", ruleEn:"For many: sono (are) and hanno (have).",
   hl:["sono","hanno"],
   pairs:[ { w:"sono", m:"are", ex:"I lupi sono intelligenti.", exEn:"Wolves are clever.", hl:["sono"] },
           { w:"hanno", m:"have", ex:"I lupi hanno denti forti.", exEn:"Wolves have strong teeth.", hl:["hanno"] } ],
   groups:[ ["sono","hanno"] ],
   choices:["sono","hanno"],
   rows:[ { a:"I gatti", b:"curiosi.", ok:"sono", en:"Cats are curious." },
          { a:"I gatti", b:"i baffi.", ok:"hanno", en:"Cats have whiskers." } ],
   order:{ head:"Elephants have big ears.", words:["Gli","elefanti","hanno","le","orecchie","grandi."], trap:"sono", hlw:"hanno" },
   chat:[ { fox:{ it:"Come sono i gatti?", en:"What are cats like?" },
            opts:[ { it:"Sono curiosi.", en:"They're curious.", ok:true }, { it:"Hanno curiosi.", en:"(are = sono)" }, { it:"È curiosi.", en:"(many cats: sono)" } ] },
          { fox:{ it:"E che cosa hanno sul muso?", en:"And what do they have on their face?" },
            opts:[ { it:"Sono i baffi.", en:"(have = hanno)" }, { it:"Ha i baffi.", en:"(many cats: hanno)" }, { it:"Hanno i baffi.", en:"They have whiskers.", ok:true } ] } ] },

 { id:"g42.1", g:"g42", name:"Numbers 1 to 10", title:"Quanti?",
   rule:"uno, due, tre, quattro, cinque, sei, sette, otto, nove, dieci", ruleEn:"one to ten",
   hl:["due","tre"],
   pairs:[ { w:"due", m:"two", ex:"due zanne", exEn:"two tusks", hl:["due"] },
           { w:"quattro", m:"four", ex:"quattro zampe", exEn:"four legs", hl:["quattro"] } ],
   groups:[ ["due","tre","quattro"] ],
   choices:["due","quattro"],
   rows:[ { a:"Il gatto ha", b:"zampe.", ok:"quattro", en:"The cat has four legs." },
          { a:"Il mammut aveva", b:"zanne.", ok:"due", en:"The mammoth had two tusks." } ],
   order:{ head:"The spider has eight legs.", words:["Il","ragno","ha","otto","zampe."], trap:"sei", hlw:"otto" },
   chat:[ { fox:{ it:"Quante zampe ha un ragno?", en:"How many legs does a spider have?" },
            opts:[ { it:"Sei.", en:"(that's an insect)" }, { it:"Otto.", en:"Eight.", ok:true }, { it:"Dieci.", en:"(fewer!)" } ] },
          { fox:{ it:"E un uccello?", en:"And a bird?" },
            opts:[ { it:"Due.", en:"Two.", ok:true }, { it:"Quattro.", en:"(birds stand on two)" }, { it:"Tre.", en:"(one fewer)" } ] } ] },

 { id:"g03.1", g:"g03", name:"Verbs in -are: one, many", title:"Mangia o mangiano?",
   rule:"Uno: mangia. Tanti: mangiano.", ruleEn:"One: -a. Many: -ano.",
   hl:["mangia","mangiano"],
   pairs:[ { w:"mangia", m:"eats · one", ex:"Il lupo mangia carne.", exEn:"The wolf eats meat.", hl:["mangia"] },
           { w:"mangiano", m:"eat · many", ex:"I lupi mangiano carne.", exEn:"Wolves eat meat.", hl:["mangiano"] } ],
   groups:[ ["mangia","mangiano"], ["cammina","camminano"], ["caccia","cacciano"] ],
   choices:["mangia","mangiano"],
   rows:[ { a:"Il gatto", b:"il pesce.", ok:"mangia", en:"The cat eats the fish." },
          { a:"I gatti", b:"il pesce.", ok:"mangiano", en:"The cats eat the fish." } ],
   order:{ head:"Wolves hunt at night.", words:["I","lupi","cacciano","di","notte."], trap:"caccia", hlw:"cacciano" },
   chat:[ { fox:{ it:"Che cosa mangia la mucca?", en:"What does the cow eat?" },
            opts:[ { it:"Mangiano l'erba.", en:"(one cow: mangia)" }, { it:"Mangia l'erba.", en:"It eats grass.", ok:true }, { it:"Mangio l'erba.", en:"(mangio = I eat)" } ] },
          { fox:{ it:"E le pecore?", en:"And the sheep?" },
            opts:[ { it:"Mangiano l'erba.", en:"They eat grass.", ok:true }, { it:"Mangia l'erba.", en:"(many sheep: mangiano)" }, { it:"Mangiare l'erba.", en:"(mangiare = to eat)" } ] } ] },

 { id:"g04.1", g:"g04", name:"Verbs in -ere, -ire: one, many", title:"Vive o vivono?",
   rule:"Uno: vive. Tanti: vivono.", ruleEn:"One: -e. Many: -ono.",
   hl:["vive","vivono"],
   pairs:[ { w:"vive", m:"lives · one", ex:"L'orso vive nel bosco.", exEn:"The bear lives in the woods.", hl:["vive"] },
           { w:"vivono", m:"live · many", ex:"Gli orsi vivono nel bosco.", exEn:"Bears live in the woods.", hl:["vivono"] } ],
   groups:[ ["vive","vivono"], ["dorme","dormono"] ],
   choices:["dorme","dormono"],
   rows:[ { a:"Il gatto", b:"sul letto.", ok:"dorme", en:"The cat sleeps on the bed." },
          { a:"I gatti", b:"sul letto.", ok:"dormono", en:"The cats sleep on the bed." } ],
   order:{ head:"Bears sleep in winter.", words:["Gli","orsi","dormono","in","inverno."], trap:"dorme", hlw:"dormono" },
   chat:[ { fox:{ it:"Dove vive il pinguino?", en:"Where does the penguin live?" },
            opts:[ { it:"Vivono in Antartide.", en:"(one penguin: vive)" }, { it:"Vivo in Antartide.", en:"(vivo = I live)" }, { it:"Vive in Antartide.", en:"It lives in Antarctica.", ok:true } ] },
          { fox:{ it:"E dove dormono i pipistrelli?", en:"And where do bats sleep?" },
            opts:[ { it:"Dormono nelle grotte.", en:"They sleep in caves.", ok:true }, { it:"Dorme nelle grotte.", en:"(many bats: dormono)" }, { it:"Dormire nelle grotte.", en:"(dormire = to sleep)" } ] } ] }
];
var BY = {}; STEPS.forEach(function(s){ BY[s.id] = s; });
var KEY = "lingualecta:gpath";

function load(){ try{ var g = JSON.parse(localStorage.getItem(KEY) || "{}"); return g && typeof g === "object" ? g : {}; }catch(e){ return {}; } }
function save(g){ try{ localStorage.setItem(KEY, JSON.stringify(g)); }catch(e){} }
function st(){ var g = load(); g.seq = g.seq || 0; if(g.score) Object.keys(g.score).forEach(function(k){ if(g.score[k] > 100) g.score[k] = 100; }); g.done = g.done || {}; g.assign = g.assign || {}; g.score = g.score || {}; return g; }
function shuffle(a){ a = a.slice(); for(var i=a.length-1;i>0;i--){ var j = Math.floor(Math.random()*(i+1)), t=a[i]; a[i]=a[j]; a[j]=t; } return a; }

/* which step and kind the next slot gets: new → repeat → older, and a pending (unfinished) one comes back first */
function pick(g){
  if(g.pending && BY[g.pending.step]) return { step:g.pending.step, kind:g.pending.kind };
  var pos = g.seq % 3, next = STEPS.filter(function(s){ return !g.done[s.id]; })[0], doneIds = STEPS.filter(function(s){ return g.done[s.id]; }).map(function(s){ return s.id; });
  if(pos === 1 && g.lastNew && BY[g.lastNew]) return { step:g.lastNew, kind:"repeat" };
  if(pos === 2 && doneIds.length){
    var older = doneIds.filter(function(id){ return id !== g.lastNew; });
    if(!older.length) older = doneIds;
    older.sort(function(a,b){ return (g.score[a]||0) - (g.score[b]||0); });
    return { step:older[0], kind:"older" };
  }
  if(next) return { step:next.id, kind:"new" };
  return doneIds.length ? { step:doneIds[0], kind:"older" } : { step:STEPS[0].id, kind:"new" };
}

/* sentences from this lesson's story that use the step's words: "Il mammut ___ grande." */
function storyRows(step, paras){
  for(var gi=0; gi<step.groups.length; gi++){
    var grp = step.groups[gi], rows = [];
    for(var p=0; p<paras.length && rows.length<2; p++){
      var it = paras[p].it, en = paras[p].en;
      if(!it || it.length > 140) continue;
      var re = new RegExp("(^|[\\s«(])(" + grp.join("|") + ")(?=[\\s,.!?:;»)])", "i"), m = re.exec(it);
      if(!m) continue;
      var at = m.index + m[1].length, w = m[2];
      var a = it.slice(0, at).trim(), b = it.slice(at + w.length).trim(), ok = w;
      if(at === 0){ ok = w.toLowerCase(); }
      if(grp.indexOf(ok) < 0) continue;
      rows.push({ a:a, b:b, ok:ok, en:en, story:true });
    }
    if(rows.length >= 2) return { choices:grp.slice(), rows:rows };
  }
  return null;
}

/* turn a slot into a real question step for this learner */
function fill(slot, ctx){
  var g = st(), key = ctx.lesson + ":" + ctx.index, as = g.assign[key];
  /* keep this slot's step while it is in progress (or finished, for this run of the lesson); an old unfinished one that is no longer pending gets a fresh pick */
  var stale = as && !as.done && !(g.pending && g.pending.step === as.step && g.pending.kind === as.kind);
  if(!as || stale){ as = pick(g); as.done = false; g.assign[key] = as; g.pending = { step:as.step, kind:as.kind }; save(g); }
  var s = BY[as.step] || STEPS[0], out = { type:"quiz", cta:slot.cta || "Continua", slot:{ key:key, step:s.id, g:s.g, kind:as.kind },
    note:{ title:s.title, rule:s.rule, ruleEn:s.ruleEn, hl:s.hl, pairs:s.pairs, name:s.name } };
  if(as.kind === "new"){
    var sr = storyRows(s, ctx.paras || []);
    out.q = "grammar"; out.pre = "note"; out.title = "Quale va bene?"; out.titleEn = "Which one fits?";
    out.choices = sr ? sr.choices : s.choices.slice(); out.rows = sr ? sr.rows : s.rows.map(function(r){ return Object.assign({}, r); });
  } else if(as.kind === "repeat"){
    var o = s.order, tiles = o.words.concat([o.trap]), target = o.words.map(function(_,k){ return k; });
    out.q = "ordina"; out.pre = "fold"; out.head = o.head; out.tiles = tiles; out.target = target;
    out.shuffled = shuffle(tiles.map(function(_,k){ return k; })); out.say = o.words.join(" "); out.hlw = o.hlw; out.noteEn = o.head;
  } else {
    out.q = "chat"; out.pre = "fold"; out.turns = s.chat;
    out.end = { it:"Bravo! Te lo ricordi bene.", en:"Well done! You remember it well." };
  }
  return out;
}

/* every question under the slot is answered: the step is done (right or wrong), the cycle moves on */
function complete(slot, right, total){
  var g = st(), as = g.assign[slot.key];
  if(as && as.done) return;
  if(as) as.done = true;
  g.pending = null; g.seq = (g.seq || 0) + 1;
  if(slot.kind === "new"){ g.done[slot.step] = true; g.lastNew = slot.step; }
  var pct = total ? right / total : 1;
  g.score[slot.step] = Math.round((g.score[slot.step] == null ? 100*pct : g.score[slot.step]*0.5 + 100*pct*0.5));   /* 0–100, recent answers count more */
  save(g);
  /* the app's grammar memory: one answer per question, so the app's mastery score and practice pick it up */
  try{
    var d = JSON.parse(localStorage.getItem("linguaviva:v1") || "{}"); d.grammar = d.grammar || {};
    var r = d.grammar[slot.g] || { stepId:slot.g, status:"learning", bestScore:0, answers:[] };
    for(var k=0;k<total;k++) r.answers.push({ ok:k < right });
    r.answers = r.answers.slice(-20); r.bestScore = Math.max(r.bestScore || 0, Math.round(100*pct)); r.status = r.status || "learning";
    d.grammar[slot.g] = r; localStorage.setItem("linguaviva:v1", JSON.stringify(d));
  }catch(e){}
}

/* doing a lesson again: its finished slots get a new step next time */
function forget(lesson){ var g = st(); Object.keys(g.assign).forEach(function(k){ if(k.indexOf(lesson + ":") === 0 && g.assign[k].done) delete g.assign[k]; }); save(g); }

window.LLGrammar = { STEPS:STEPS, fill:fill, complete:complete, forget:forget, state:st };
})();
