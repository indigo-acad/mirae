/* MIRAÉ · незаконченные занятия: не слетают при закрытии страницы или приложения и переходят на другое устройство.

   KR.sess.set(имя, данные)  — сохранить (на устройстве сразу, в облако не чаще раза в 8 секунд);
   KR.sess.get(имя)          — прочитать сохранённое (не старше 3 суток) или null;
   KR.sess.clear(имя)        — занятие закончено или брошено: убрать и на других устройствах;
   KR.sess.sync()            — слить с облаком (вызывается сам: при открытии, возврате на вкладку, появлении сети).

   Где хранится: на устройстве — localStorage "kr_sess:<логин>", в облаке — общая запись ученика (load_progress /
   save_progress, site = CONFIG.SITE), ключ state.sess. Для каждого имени побеждает запись с более поздним временем;
   «закрытое» занятие хранится как отметка {t, x:1}, чтобы удаление дошло до других устройств. Остальное состояние
   ученика (прогресс, словарь, отчёты) этот файл не трогает: из облака берётся целиком и пишется обратно как есть.

   Подключено из js/assistant.js (там уже есть на страницах «Слова» и «Упражнения»); если будет удобно, перенесите
   в words.html и practice.html обычным тегом <script src="js/sess.js">.

   Сейчас сохраняются: занятие на странице «Слова» (Учить, Тренировать, упражнения, на слух), с баннером «Продолжить». */
(function(){
"use strict";
var KR=window.KR;if(!KR||KR.sess)return;
var CFG=window.CONFIG||{},TTL=3*864e5,MAX=60000,NAME="words";
var user=function(){try{return localStorage.getItem("kr_user")}catch(e){return null}};

// ---------- хранилище ----------
function readAll(){try{var v=JSON.parse(localStorage.getItem("kr_sess:"+user())||"{}");return v&&typeof v==="object"&&!Array.isArray(v)?v:{}}catch(e){return {}}}
function writeAll(o){try{localStorage.setItem("kr_sess:"+user(),JSON.stringify(o))}catch(e){}}
// по каждому имени берём запись с более поздним временем; записи старше 3 суток выбрасываем
function merge(a,b){
  a=a||{};b=b||{};var out={},now=Date.now();
  Object.keys(a).concat(Object.keys(b)).forEach(function(k){
    var x=a[k],y=b[k],w=!x?y:!y?x:((y.t||0)>(x.t||0)?y:x);
    if(w&&w.t&&now-w.t<TTL)out[k]=w;
  });
  return out;
}
function same(a,b){
  a=a||{};b=b||{};var ka=Object.keys(a),kb=Object.keys(b);
  return ka.length===kb.length&&ka.every(function(k){return b[k]&&b[k].t===a[k].t&&!!b[k].x===!!a[k].x});
}
function note(){try{document.dispatchEvent(new CustomEvent("kr-sess"))}catch(e){}}

// ---------- облако ----------
var busy=null,again=false,timer=0,dirty=false;
function schedule(fast){
  dirty=true;if(timer&&!fast)return;
  clearTimeout(timer);timer=setTimeout(function(){timer=0;sync()},fast?800:8000);
}
function sync(){
  var u=user(),pin=null;try{pin=localStorage.getItem("kr_pin")}catch(e){}
  if(!u||!pin||!KR.cloud||!KR.cloud.on||navigator.onLine===false)return Promise.resolve(false);
  if(busy){again=true;return busy}
  busy=(async function(){
    try{
      var site=CFG.SITE||"school",st=await KR.api("load_progress",{p_site:site});
      if(!st)return false;                                        // записи ученика в облаке нет: ничего не создаём
      var loc=readAll(),m=merge(loc,st.sess);
      if(!same(m,loc)){writeAll(m);note()}
      if(!same(m,merge(st.sess,null)))await KR.api("save_progress",{p_site:site,p_state:Object.assign({},st,{sess:m})});
      dirty=false;return true;
    }catch(e){return false}
  })().then(function(ok){busy=null;if(again){again=false;return sync()}return ok});
  return busy;
}

// ---------- API ----------
function get(name){
  var e=readAll()[name];
  return e&&!e.x&&e.d!==undefined&&e.t&&Date.now()-e.t<TTL?e.d:null;
}
function set(name,d){
  if(!user())return false;
  var j;try{j=JSON.stringify(d)}catch(e){return false}
  if(j.length>MAX)return false;                                   // слишком большое: лучше не сохранять, чем раздувать запись ученика
  var o=merge(readAll(),null);o[name]={t:Date.now(),d:d};writeAll(o);schedule();return true;
}
function clear(name){
  var o=readAll(),e=o[name];if(!e||e.x)return;
  o[name]={t:Date.now(),x:1};writeAll(o);schedule(true);note();
}
KR.sess={get:get,set:set,clear:clear,sync:sync};
setTimeout(note,0);   // страницы, которые ждали KR.sess (блок «Практика»), перерисуют «Продолжить»

document.addEventListener("visibilitychange",function(){
  if(document.hidden){if(dirty){clearTimeout(timer);timer=0;sync()}}   // ушли со страницы: отправляем, что накопилось
  else sync();                                                      // вернулись: вдруг на другом устройстве продолжили
});
addEventListener("pagehide",function(){if(dirty)sync()});
addEventListener("online",function(){sync()});
if(user())sync();

// ---------- «Слова»: тренировка и другие занятия ----------
/* Состояние занятия — переменная S на странице (words.html). Сохраняем перед каждой карточкой: очередь, позицию, счётчики.
   «Продолжить» запускает то же занятие через start() и подставляет сохранённое перед первой карточкой.
   Занятие снимается с сохранения, когда оно закончено или закрыто крестиком; смена языка словаря его не снимает. */
var FIELDS=["queue","qi","done","known","right","wrong","missed","rev","back","seen","sinceNew","sincePairs","met","rq","flipN"];
function label(S){return S.mode==="free"?(S.exmix?"Упражнения":"Тренировка"):({day:"Карточки","new":"Новые слова",ear:"На слух",train:"Тренировка"})[S.mode]||"Отработка"}
function snap(){
  var S=window.S;if(!S||!S.mode||S.mode==="done")return null;
  var f={};FIELDS.forEach(function(k){if(S[k]!==undefined)f[k]=S[k]});
  return {mode:S.mode,scoped:!!S.scoped,ids:S.ids||null,lab:S.lab||null,all:!!window.MIXL,lang:window.lang,f:f,
    label:label(S),n:S.done||0,left:S.queue?Math.max(0,S.queue.length-(S.qi||0)):null};
}
function banner(){
  var host=document.getElementById("today");if(!host||!host.parentNode)return;
  var el=document.getElementById("sess-resume"),r=window.S?null:get(NAME);
  if(!r||!r.f){if(el)el.remove();return}
  if(!el){el=document.createElement("section");el.id="sess-resume";el.className="card glass";el.setAttribute("aria-label","Незаконченное занятие");host.parentNode.insertBefore(el,host)}
  el.innerHTML='<div class="tb-h"><h3>'+KR.icon("repeat",20)+'Незаконченное занятие</h3></div>'+
    '<p class="muted">'+r.label+(r.n?' · сделано: '+r.n:'')+(r.left!=null?' · осталось: '+r.left:'')+'. Можно продолжить с того же места.</p>'+
    '<div class="fin-acts"><button type="button" class="btn pri" data-sess="go">Продолжить'+KR.icon("arrow",16)+'</button><button type="button" data-sess="drop">Не нужно</button></div>';
}
function resume(){
  var r=get(NAME);if(!r||window.S||typeof window.start!=="function")return;
  try{sessionStorage.setItem("kr_wlang:"+user(),r.all?"all":(r.lang||"ko"))}catch(e){}
  window.drawAll();                                                 // язык словаря и «Все языки» берутся из выбора выше
  window.__sessResume=r;
  window.start(r.mode,r.scoped,r.ids||undefined,r.lab||undefined);
}
function install(){
  var next=window.nextCard,today=window.drawToday,stop=window.stop;
  window.nextCard=function(){
    var r=window.__sessResume;
    if(r&&window.S){window.__sessResume=null;Object.keys(r.f||{}).forEach(function(k){window.S[k]=r.f[k]})}
    var s=snap();if(s)set(NAME,s);
    return next.apply(this,arguments);
  };
  ["finish","finishDay","finishFree","finishEar","finishNew"].forEach(function(n){
    var f=window[n];if(typeof f!=="function")return;
    window[n]=function(){var r=f.apply(this,arguments);clear(NAME);return r};
  });
  window.stop=function(soft){var r=stop.apply(this,arguments);if(soft===true)clear(NAME);return r};   // soft === true — крестик или «Готово»
  window.drawToday=function(){var r=today.apply(this,arguments);try{banner()}catch(e){}return r};
  document.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest("[data-sess]");if(!b)return;
    if(b.dataset.sess==="drop"){clear(NAME);banner()}else if(b.dataset.sess==="go")resume();
  });
  document.addEventListener("kr-sess",function(){try{banner()}catch(e){}});
  banner();
}
function onWords(){
  return typeof window.start==="function"&&typeof window.nextCard==="function"&&typeof window.finishDay==="function"&&
    typeof window.drawToday==="function"&&typeof window.drawAll==="function"&&("S" in window);
}
// скрипт страницы может выполниться позже этого файла: ждём его функции до пяти секунд
(function boot(n){if(onWords()){if(user())install();return}if(n>0)setTimeout(function(){boot(n-1)},100)})(50);
})();
