/* MIRAÉ · группы слов словаря (KR.vgroup): по дате добавления и по теме.
   Ключ группы — строка: «day:2026-12-24» (день, когда слово добавили, поле a карточки, по часам устройства) или «topic:Еда и кухня».
   Ими пользуются «Слова» (блок «Повторить отдельно», фильтры списка) и «Практика» (js/wlab.js, выбор слов).
   Темы слова по порядку: своя (поле tp карточки, можно несколько через запятую) — тогда только она; иначе тема из data/topics.js
   и темы из базы слов школы (INFO.topics). Название учебника в базе школы темой не считается: для него есть словари преподавателя. */
(function(){
"use strict";
var KR=window.KR,SRS=window.SRS;if(!KR||!SRS)return;
var MAP=null,ORDER=[];
function map(){
  if(MAP)return MAP;MAP={};
  (window.WTOPICS||[]).forEach(function(x){ORDER.push(x.t);
    ["ko","en"].forEach(function(l){String(x[l]||"").split("|").forEach(function(w){if(!w)return;var id=l+":"+SRS.norm(w);(MAP[id]=MAP[id]||[]).push(x.t)})})});
  return MAP;
}
function own(c){return String(c&&c.tp||"").split(/[,;]/).map(function(x){return x.trim()}).filter(Boolean)}
/* i — слово из базы школы (может не быть) */
function auto(c,i){
  var out=(map()[c.id]||[]).slice();
  ((i||{}).topics||[]).forEach(function(t){t=String(t).trim();if(t&&!/^서울대/.test(t)&&out.indexOf(t)<0)out.push(t)});
  return out;
}
function topics(c,i){var o=own(c);return o.length?o:auto(c,i)}
function key(t){var d=new Date(t);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function day(c){return c&&c.a?key(c.a):""}
function dayName(k){
  var n=Date.now();if(k===key(n))return "Сегодня";if(k===key(SRS.dayStart(n)-1))return "Вчера";
  var d=new Date(k+"T00:00");if(isNaN(d))return k;
  return d.toLocaleDateString("ru-RU",d.getFullYear()===new Date(n).getFullYear()?{day:"numeric",month:"short"}:{day:"numeric",month:"short",year:"numeric"}).replace(/\.$/,"");
}
var G={
  own:own,auto:auto,topics:topics,day:day,dayName:dayName,
  names:function(){map();return ORDER.slice()},
  /* дни, когда добавляли слова, — сначала новые: [{k, name, n}] */
  days:function(list){
    var N={};list.forEach(function(c){var d=day(c);if(d)N[d]=(N[d]||0)+1});
    return Object.keys(N).sort().reverse().map(function(d){return {k:"day:"+d,name:dayName(d),n:N[d]}});
  },
  /* темы, в которых есть слова: свои темы ученика — первыми, дальше в порядке data/topics.js. inf(c) — слово из базы школы */
  byTopic:function(list,inf){
    var N={},O={},none=0;map();
    list.forEach(function(c){var t=topics(c,inf&&inf(c));if(!t.length)none++;own(c).forEach(function(x){O[x]=1});t.forEach(function(x){N[x]=(N[x]||0)+1})});
    var r=function(t){var i=ORDER.indexOf(t);return i>=0?i+1000:O[t]?0:500};
    var out=Object.keys(N).sort(function(a,b){return r(a)-r(b)||(a<b?-1:1)}).map(function(t){return {k:"topic:"+t,name:t,n:N[t]}});
    if(none)out.push({k:"topic:",name:"Без темы",n:none});
    return out;
  },
  is:function(k){return /^(day|topic):/.test(k)},
  name:function(k){return k.indexOf("day:")===0?dayName(k.slice(4)):k.slice(6)||"Без темы"},
  match:function(c,k,i){
    if(k.indexOf("day:")===0)return day(c)===k.slice(4);
    var t=topics(c,i);return k==="topic:"?!t.length:t.indexOf(k.slice(6))>=0;
  }
};
KR.vgroup=G;
})();
