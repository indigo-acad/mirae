/* MIRAÉ · «Сгенерировать домашку» в карточке ученика (teacher.html → ученик → «Домашка»).
   Слова берутся из словаря ученика (те же источники, что в «Тесте и отработке слов»: слова недели, новые, пора повторить,
   сложные, все). Функция supabase/functions/gen пишет по ним текст, аудирование, письмо, предложения для перевода или
   диктанта. Ответ превращается в блоки библиотеки → урок lib-N → обычная домашка ученику (teacher_lib_save,
   teacher_liblesson_save, teacher_hw_save), так же, как кнопка «Задать на дом» в «Практике» (js/wlab.js).
   Сначала преподаватель видит результат, потом нажимает «Задать ученику». Новый SQL не нужен.
   Подключается в teacher.html после js/library.js; карточка рисуется на вкладке «Домашка» (TGEN.card()). */
(function(){
"use strict";
var CFG=window.CONFIG||{},GEN=CFG.GEN_URL||(CFG.SUPABASE_URL?CFG.SUPABASE_URL+"/functions/v1/gen":"");
var KN={read:"Чтение",listen:"Аудирование",write:"Письмо",trans:"Перевод",dict:"Диктант"};
var KH={read:"текст со словами ученика, словарик и вопросы к тексту",listen:"запись по репликам (текст скрыт от ученика) и вопросы",write:"письменное задание с чек-листом и подсказками",trans:"предложения для перевода с русского; после проверки ученик увидит образец",dict:"предложения на слух, ученик их записывает"};
var SRC=[["week","Слова недели"],["new","Новые"],["due","Пора повторить"],["hard","Сложные"],["all","Все слова"]];
var LV={ko:["1급","2급","3급","4급","5급","6급"],en:["A1","A2","B1","B2","C1","C2"]};
var FMT={read:[["story","Рассказ"],["article","Статья"],["letter","Письмо"],["dialog","Переписка"],["notice","Объявление"],["blog","Блог"],["news","Новости"]],
  listen:[["dialog","Диалог"],["lecture","Лекция"],["podcast","Подкаст"],["news","Новости"]]};
var LEN=[["s","Коротко"],["m","Средне"],["l","Длинно"]];
var PRACTICE=["fill","choice","build","match","order","talk","write","speak"];
var S={who:null,lang:"",lvl:"",src:"week",kind:"read",fmt:"story",len:"s",n:12,nd:7,busy:false,err:"",msg:"",d:null,bl:null,ttl:"",les:null,due:"",note:""};

var E=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
function plural(n,a,b,c){return n%10===1&&n%100!==11?a:n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?b:c}
function vv(){return Array.isArray(window.voc)?window.voc:[]}   // словарь выбранного ученика (teacher.html)
function dominant(){var k=0,e=0;vv().forEach(function(c){if(c&&c.w){if(c.l==="ko")k++;else if(c.l==="en")e++}});return k>=e?"ko":"en"}
function autoLvl(l){var n=vv().filter(function(c){return c&&c.l===l}).length,a=LV[l];return a[n<120?0:n<400?1:n<900?2:3]}
function sync(){
  var who=typeof cur!=="undefined"?cur:null;
  if(S.who!==who){S.who=who;S.lang="";S.lvl="";S.bl=null;S.d=null;S.les=null;S.err="";S.msg="";S.busy=false}   // другой ученик: старый набор не его
  if(!S.lang)S.lang=dominant();
  if(!S.lvl||LV[S.lang].indexOf(S.lvl)<0)S.lvl=autoLvl(S.lang);
}
function drop(){S.bl=null;S.d=null;S.les=null;S.err="";S.msg=""}
function redraw(){var c=document.getElementById("tgen");if(c)c.outerHTML=card()}

/* слова: функция tgWords из teacher.html читает tg.lang и tg.nd — подставляем свои на время вызова */
function pick(src){
  if(typeof tgWords!=="function"||typeof tg==="undefined")return [];
  var k={lang:tg.lang,nd:tg.nd};
  try{tg.lang=S.lang;tg.nd=S.nd;return tgWords(src).filter(function(c){return c&&c.w&&c.l===S.lang})}
  finally{tg.lang=k.lang;tg.nd=k.nd}
}

/* ---------- генерация (тот же запрос, что в js/wlab.js) ---------- */
async function gen(kind,opts,list){
  if(!GEN)throw new Error("Генерация не настроена: нет адреса функции.");
  var r;
  try{r=await fetch(GEN,{method:"POST",headers:{"Content-Type":"application/json",apikey:CFG.SUPABASE_ANON_KEY,Authorization:"Bearer "+CFG.SUPABASE_ANON_KEY},
    body:JSON.stringify({p_name:KR.user(),p_pin:localStorage.getItem("kr_pin")||"",kind:kind,lang:S.lang,base:"ru",level:S.lvl,
      words:list.slice(0,30).map(function(c){return {w:c.w,t:c.t}}),opts:opts||{}})})}
  catch(e){throw new Error("Нет связи с сервером заданий. Проверьте интернет и попробуйте ещё раз.")}
  var j=await r.json().catch(function(){return {}});
  if(!r.ok||!j.ok)throw new Error(j.message||("Функция генерации не ответила ("+r.status+")."));
  return j.data||{};
}
function titleOf(k,d){
  if(d.title)return String(d.title).slice(0,120);
  if(k==="write")return String(d.task||d.prompt||"").slice(0,60);
  var n=(d.items||[]).length;return n+" "+plural(n,"предложение","предложения","предложений");
}

/* ответ модели → блоки библиотеки (вид блоков — js/library.js; как hwBlocks в js/wlab.js) */
function build(k,d,lg,ttl){
  var cl=lg==="ko"?' class="ko" lang="ko"':' lang="'+lg+'"',bl=[];
  var items=function(list){return (list||[]).filter(function(q){return q&&q.q&&(q.opts||[]).length>1&&q.opts[+q.a]!==undefined}).map(function(q){
    return {q:String(q.q),opts:q.opts.map(String),a:String(q.opts[+q.a])}})};
  var choice=function(list){var it=items(list);if(it.length)bl.push({type:"choice",title:"Вопросы",instr:"Выбери правильный ответ.",items:it})};
  var play=function(s,n){return '<button type="button" class="say" data-say="'+E(s)+'" aria-label="Реплика '+n+'">▶ '+n+'</button>'};
  var audio=function(lines,t,note){return {type:"text",title:t,html:'<p class="muted">'+E(note||"Послушай запись: нажимай кнопки по порядку. Текст скрыт.")+'</p><div class="lab-audio">'+(lines||[]).map(function(ln,i){return play(ln.s,i+1)}).join(" ")+'</div>'}};
  var lst=function(a){return (a||[]).map(function(x){return "• "+x}).join("\n")};
  if(k==="read"){
    bl.push({type:"text",title:ttl||"Текст",html:'<h4'+cl+'>'+E(ttl)+'</h4>'+(d.paras||[]).map(function(p){return '<p'+cl+'>'+E(p.s)+'</p>'}).join("")});
    if((d.glossary||[]).length)bl.push({type:"words",title:"Словарик",items:d.glossary.map(function(g){return [String(g.w),String(g.t||"")]})});
    choice(d.questions);
  }else if(k==="listen"){
    bl.push(audio(d.lines,ttl||"Аудирование"));choice(d.questions);
  }else if(k==="write"){
    var ins=[];if(d.grammar)ins.push("Грамматика: "+d.grammar);if((d.must||[]).length)ins.push("используй слова: "+d.must.join(", "));if(+d.min)ins.push("объём: от "+d.min+" "+(lg==="ko"?"знаков":"слов"));
    var hs=[];if((d.checklist||[]).length)hs.push("Чек-лист:\n"+lst(d.checklist));if((d.hints||[]).length)hs.push("Подсказки:\n"+lst(d.hints));
    if((d.phrases||[]).length)hs.push("Полезные фразы:\n"+lst(d.phrases.map(function(p){return p.s+(p.t?" — "+p.t:"")})));
    // готовое первое предложение (d.start) в домашку не кладём: подсказка должна напоминать правило, а не подсказывать ответ
    bl.push({type:"write",title:ttl||"Письмо",instr:ins.length?ins.join("; ").replace(/^./,function(c0){return c0.toUpperCase()})+".":"Напиши ответ.",prompts:[String(d.task||d.prompt||"")],hints:[hs.join("\n\n")],rows:6});
  }else if(k==="trans"){
    var tr=(d.items||[]).filter(function(x){return x&&x.t&&x.s});
    if(tr.length)bl.push({type:"write",title:"Перевод",instr:"Переведи с языка «русский» на "+(lg==="ko"?"корейский":"английский")+". После сохранения появится образец.",prompts:tr.map(function(x){return String(x.t)}),model:tr.map(function(x){return String(x.s)}),rows:2});
  }else if(k==="dict"){
    var ds=(d.items||[]).filter(function(x){return x&&x.s});
    if(ds.length){bl.push(audio(ds,"Диктант","Послушай каждое предложение, нажимая кнопки по порядку, и запиши его ниже."));
      bl.push({type:"fill",title:"Диктант",instr:"Запиши предложения, которые услышал. Пробелы и знаки . , ? ! не важны.",items:ds.map(function(x,i){return {q:(i+1)+". ___",a:[String(x.s)]}})})}
  }
  return bl.slice(0,60);
}

async function generate(){
  sync();if(S.busy)return;
  var who=S.who,k=S.kind,ws=pick(S.src).slice(0,S.n);
  if(!ws.length){S.err="Нет слов из этого источника: выберите другой.";return redraw()}
  drop();S.busy=true;redraw();
  try{
    var o={};
    if(k==="read"||k==="listen"){o.format=S.fmt;o.len=S.len}
    if(k==="trans"||k==="dict")o.n=Math.max(3,Math.min(12,S.n));
    if(k==="write")o.size="s";
    var d=await gen(k==="trans"||k==="dict"?"sent":k,o,ws);
    if(S.who!==who)return;   // за время генерации открыли другого ученика
    var ttl=titleOf(k,d),bl=build(k,d,S.lang,ttl);
    if(!bl.length)throw new Error("Нейросеть вернула пустое задание. Попробуйте ещё раз.");
    S.d=d;S.bl=bl;S.ttl=ttl;
  }catch(e){if(S.who===who)S.err=(e&&e.message)||"Не получилось создать задание. Попробуйте ещё раз."}
  if(S.who===who){S.busy=false;redraw()}
}

/* набор → блоки библиотеки → урок lib-N → домашка этому ученику (как hwGo в js/wlab.js) */
async function assign(){
  sync();if(S.busy||!S.bl)return;
  var who=S.who;if(!who)return;
  S.busy=true;S.err="";S.msg="";redraw();
  try{
    var title=(KN[S.kind]+" · "+S.ttl).slice(0,200);
    if(!S.les){
      var th=[],pr=[];
      for(var i=0;i<S.bl.length;i++){
        var sv=await KR.api("teacher_lib_save",{p_b:{lang:S.lang,level:S.lvl,topic:"практика",tags:["практика","сгенерировано"],block:S.bl[i]}});
        (PRACTICE.indexOf(S.bl[i].type)>=0?pr:th).push(sv.id)}
      var secs=[];
      if(th.length)secs.push({id:"theory",title:"Текст",icon:"📘",part:"theory",b:th});
      if(pr.length)secs.push({id:"practice",title:"Задания",icon:"✏️",part:"practice",b:pr});
      var les=await KR.api("teacher_liblesson_save",{p_l:{lang:S.lang,title:title,subtitle:"",level:S.lvl,topic:"практика",sections:secs}});
      var keys=[];(les.sections||[]).forEach(function(x){(x.b||[]).forEach(function(_,j){keys.push(x.id+"-"+j)})});
      S.les={id:les.id,keys:keys.slice(0,40)};
    }
    await KR.api("teacher_hw_save",{p_student:who,p_hw:{title:title,lang:S.lang,items:[{l:"lib-"+S.les.id,b:S.les.keys}],due:S.due||null,note:S.note}});
    S.msg="Задано ученику «"+who+"»: он увидит это в «Домашке». Ответы и баллы придут сюда после сдачи.";
    S.bl=null;S.d=null;S.les=null;S.due="";S.note="";
    if(typeof hwReload==="function")await hwReload();
  }catch(e){
    var m=(e&&e.message)||"";
    S.err=/Could not find the function/.test(m)?"На сервере нет функций библиотеки или домашки: выполните supabase/library.sql и homework.sql.":
      /no_student/.test(m)?"Этого ученика ведёт другой преподаватель.":"Не получилось задать: "+(m||"ошибка связи")}
  S.busy=false;redraw();
}

/* ---------- карточка ---------- */
function btn(a,v,t,on){return '<button type="button" data-g="'+a+'" data-v="'+E(v)+'" class="'+(on?"sel":"")+'" aria-pressed="'+!!on+'">'+(on?"✓ ":"")+t+'</button>'}
function sel(id,list,val){return '<select id="'+id+'">'+list.map(function(x){return '<option value="'+E(x[0])+'"'+(String(x[0])===String(val)?" selected":"")+'>'+E(x[1])+'</option>'}).join("")+'</select>'}
function prev(){
  return S.bl.map(function(b){
    if(b.type==="text"&&/lab-audio/.test(b.html||"")){
      var ln=S.kind==="listen"?(S.d.lines||[]):(S.d.items||[]);
      return '<details><summary>'+E(b.title)+' · реплик: '+ln.length+'</summary><p>'+ln.map(function(x,i){return (i+1)+'. '+E(x.s)+(x.t?' — '+E(x.t):'')}).join('<br>')+'</p><p class="muted">Этот текст ученик не видит, он только слушает.</p></details>'}
    if(b.type==="text")return '<details><summary>'+E(b.title)+'</summary>'+b.html+'</details>';
    var n=(b.items||b.prompts||[]).length;
    return '<div>'+E(b.title)+' · '+n+' '+plural(n,"задание","задания","заданий")+'</div>';
  }).join("");
}
function card(){
  if(typeof hws!=="undefined"&&hws===null)return "";   // на сервере нет supabase/homework.sql: блок «Домашка» и так показывает подсказку
  sync();
  var ws=pick(S.src),w=ws.slice(0,S.n);
  var h='<div class="card" id="tgen"><h3>'+(window.KR&&KR.icon?KR.icon("pencil",20)+" ":"")+'Сгенерировать домашку по словам ученика</h3>'+
    '<p class="muted">Слова берутся из словаря ученика. Нейросеть пишет текст или задания, вы смотрите результат и задаёте ученику одной кнопкой: он увидит это в «Домашке», а ответы и баллы придут вам, как обычно.</p>';
  if(!GEN)return h+'<p class="msg bad">Генерация не настроена: в js/config.js нет адреса Supabase.</p></div>';
  h+='<p class="wt-lbl"><b>Что сгенерировать</b></p><div class="opts" role="group" aria-label="Что сгенерировать">'+Object.keys(KN).map(function(k){return btn("kind",k,KN[k],S.kind===k)}).join("")+'</div><p class="muted">'+KH[S.kind]+'</p>';
  h+='<div class="seg hwt-lang" role="group" aria-label="Язык">'+[["ko","Корейский"],["en","Английский"]].map(function(x){var on=S.lang===x[0];return '<button type="button" data-g="lang" data-v="'+x[0]+'" class="'+(on?"on":"")+'" aria-pressed="'+on+'">'+x[1]+'</button>'}).join("")+'</div>';
  if(FMT[S.kind])h+='<div class="tg-mixrow"><label>Формат '+sel("tgen-fmt",FMT[S.kind],S.fmt)+'</label><label>Длина '+sel("tgen-len",LEN,S.len)+'</label></div>';
  h+='<p class="wt-lbl"><b>Откуда слова</b></p><div class="opts" role="group" aria-label="Откуда слова">'+SRC.map(function(x){return btn("src",x[0],x[1]+" · "+pick(x[0]).length,S.src===x[0])}).join("")+'</div>';
  h+='<div class="tg-mixrow">'+(S.src==="new"?'<label>Новые — за '+sel("tgen-nd",[1,3,7,14,30].map(function(v){return [v,v+" "+plural(v,"день","дня","дней")]}),S.nd)+'</label>':'')+
    '<label>Уровень '+sel("tgen-lvl",LV[S.lang].map(function(v){return [v,v]}),S.lvl)+'</label>'+
    '<label>Слов в задании '+sel("tgen-n",[6,8,10,12,15,20].map(function(v){return [v,v]}),S.n)+'</label></div>';
  h+='<p class="muted tg-prev">'+(w.length?'Возьмём '+w.length+' '+plural(w.length,"слово","слова","слов")+': '+w.slice(0,10).map(function(c){return '<span'+(c.l==="ko"?' class="ko" lang="ko"':'')+'>'+E(c.w)+'</span>'}).join(", ")+(w.length>10?" …":""):'Из этого источника у ученика пока нет слов с переводом. Выберите другой источник или язык.')+'</p>';
  h+='<div class="done-row"><span class="muted">Генерация занимает до минуты</span><button type="button" class="pri" data-g="go"'+(S.busy||!w.length?" disabled":"")+'>'+(S.busy&&!S.bl?"Генерирую…":S.bl?"Сгенерировать заново":"Сгенерировать")+'</button></div>';
  if(S.err)h+='<p class="msg bad" role="status">'+E(S.err)+'</p>';
  if(S.msg)h+='<p class="msg ok" role="status">'+E(S.msg)+'</p>';
  if(S.bl){
    h+='<div class="hwt-in"><p><b>'+E(KN[S.kind]+" · "+S.ttl)+'</b></p>'+prev()+
      '<div class="tg-mixrow"><label>Срок <input class="name" type="date" id="tgen-due" value="'+E(S.due)+'"></label><label>Заметка <input class="name" id="tgen-note" maxlength="500" placeholder="необязательно" value="'+E(S.note)+'"></label></div>'+
      '<div class="done-row"><span class="muted">Ученик: '+E(S.who)+'</span><button type="button" class="pri" data-g="assign"'+(S.busy?" disabled":"")+'>'+(S.busy?"Задаю…":"Задать ученику")+'</button></div></div>';
  }
  return h+'</div>';
}

document.addEventListener("click",function(e){
  var o=e.target.closest("[data-tgopen]");
  if(o){if(typeof setTab==="function")setTab("hw");var c=document.getElementById("tgen");if(c)setTimeout(function(){c.scrollIntoView({block:"start",behavior:"smooth"})},40);return}
  var b=e.target.closest("#tgen button[data-g]");if(!b)return;
  var a=b.dataset.g,v=b.dataset.v;
  if(a==="kind"){S.kind=v;S.fmt=FMT[v]?FMT[v][0][0]:"";drop();return redraw()}
  if(a==="src"){S.src=v;drop();return redraw()}
  if(a==="lang"){S.lang=v;S.lvl="";drop();sync();return redraw()}
  if(a==="go")return generate();
  if(a==="assign")return assign();
});
document.addEventListener("change",function(e){
  var t=e.target;if(!t||!t.closest||!t.closest("#tgen"))return;
  if(t.id==="tgen-fmt"){S.fmt=t.value;drop();redraw()}
  else if(t.id==="tgen-len"){S.len=t.value;drop();redraw()}
  else if(t.id==="tgen-lvl"){S.lvl=t.value;drop();redraw()}
  else if(t.id==="tgen-n"){S.n=+t.value;drop();redraw()}
  else if(t.id==="tgen-nd"){S.nd=+t.value;drop();redraw()}
});
document.addEventListener("input",function(e){
  var t=e.target;if(!t||!t.closest||!t.closest("#tgen"))return;
  if(t.id==="tgen-due")S.due=t.value;else if(t.id==="tgen-note")S.note=t.value.slice(0,500);
});

window.TGEN={card:card};
})();
