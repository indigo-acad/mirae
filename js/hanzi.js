/* MIRAÉ · письмо ханчи: показ, обводка, по памяти (KRHanzi.mount).
   Библиотека: Hanzi Writer v3.7.3 (MIT), js/vendor/hanzi-writer/. Данные черт: data/hanzi-data.js (Arphic Public License).
   mount(box, {chars:[{c,h,ru}]}, {state, save(state), done()}): state[знак] = {t: обведён, m: написан по памяти, bad: {№ черты: ошибок}, last}. */
(function(){
var CSS='.hz-tiles{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 12px}'+
'.hz-t{position:relative;min-width:46px;min-height:46px;padding:4px 8px;font-size:24px;line-height:1;border-radius:10px;cursor:pointer}'+
'.hz-t[aria-pressed=true]{outline:2px solid currentColor}'+
'.hz-t i{position:absolute;right:4px;top:2px;font-size:11px;font-style:normal}'+
'.hz-stage{display:flex;justify-content:center}'+
'.hz-cv{background:#fbf7ec;border-radius:14px;touch-action:none;box-shadow:inset 0 0 0 1px rgba(28,35,64,.2);overflow:hidden}'+
'.hz-cv svg{display:block}'+
'.hz-info{text-align:center;margin:10px 0 2px}'+
'.hz-seg,.hz-ctl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}'+
'.hz-seg button[aria-pressed=true]{outline:2px solid currentColor}'+
'.hz-msg{text-align:center;min-height:1.5em;margin:6px 0 0}';
function css(){if(document.getElementById('hz-css'))return;var s=document.createElement('style');s.id='hz-css';s.textContent=CSS;document.head.appendChild(s)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function data(c){return window.HANZI_DATA&&window.HANZI_DATA[c]||null}
function strokes(n){return n%10===1&&n%100!==11?'черта':(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?'черты':'черт'}
function mount(box,spec,o){
  o=o||{};css();
  var S=o.state||{},chars=spec.chars,cur=Math.max(0,Math.min(chars.length-1,o.start||0)),mode='show',w=null,step=0,slow=false,busy=false,fin=false;
  box.classList.add('hz');
  box.innerHTML='<div class="hz-tiles"></div><div class="hz-stage"><div class="hz-cv"></div></div><div class="hz-info"></div><div class="hz-seg"></div><div class="hz-ctl"></div><p class="hz-msg" role="status" aria-live="polite"></p>';
  var tiles=box.querySelector('.hz-tiles'),cv=box.querySelector('.hz-cv'),info=box.querySelector('.hz-info'),seg=box.querySelector('.hz-seg'),ctl=box.querySelector('.hz-ctl'),msg=box.querySelector('.hz-msg');
  var size=Math.max(200,Math.min(280,(box.clientWidth||300)-8));cv.style.width=cv.style.height=size+'px';
  function st(c){return S[c]||(S[c]={t:0,m:0,bad:{}})}
  function save(){if(o.save)o.save(S)}
  function say(t){msg.textContent=t||''}
  function drawTiles(){tiles.innerHTML=chars.map(function(x,i){var s=S[x.c]||{};return '<button type="button" class="hz-t ko" data-i="'+i+'" aria-pressed="'+(i===cur)+'" aria-label="'+esc(x.c+', '+x.h)+'">'+esc(x.c)+(s.m?'<i>✓</i>':s.t?'<i>·</i>':'')+'</button>'}).join('')}
  function drawInfo(){var x=chars[cur],d=data(x.c);info.innerHTML='<b class="ko" style="font-size:20px">'+esc(x.h)+'</b> · '+esc(x.ru)+(d?' · '+d.strokes.length+' '+strokes(d.strokes.length):'')}
  function drawSeg(){seg.innerHTML=[['show','Показ'],['trace','Обводка'],['mem','По памяти']].map(function(m){return '<button type="button" data-m="'+m[0]+'" aria-pressed="'+(mode===m[0])+'">'+m[1]+'</button>'}).join('')}
  function allDone(){if(fin)return;for(var i=0;i<chars.length;i++){if(!(S[chars[i].c]||{}).m)return}fin=true;if(o.done)o.done()}
  function build(){
    cv.innerHTML='';w=null;step=0;busy=false;say('');drawTiles();drawInfo();drawSeg();
    var x=chars[cur];
    if(!window.HanziWriter||!data(x.c)){cv.innerHTML='<p class="muted" style="padding:20px;text-align:center">Для этого знака нет данных письма.</p>';ctl.innerHTML='';return}
    w=HanziWriter.create(cv,x.c,{width:size,height:size,padding:16,showOutline:mode!=='mem',showCharacter:mode==='show',
      strokeAnimationSpeed:slow?0.6:1,delayBetweenStrokes:slow?700:250,drawingWidth:6,
      strokeColor:'#1c2340',outlineColor:'#d8d0b8',highlightColor:'#2f7d5b',drawingColor:'#1c2340',
      charDataLoader:function(c,ok,fail){var d=data(c);d?ok(d):fail()}});
    if(mode==='show')ctlShow();else quiz();
  }
  function ctlShow(){ctl.innerHTML='<button type="button" class="pri" data-a="play">▶ Показать</button><button type="button" data-a="step">По одной черте</button><button type="button" data-a="slow" aria-pressed="'+slow+'">'+(slow?'Медленно ✓':'Медленно')+'</button>';say('Смотри, в каком порядке и в какую сторону пишутся черты.')}
  function quiz(){
    var c=chars[cur].c;
    ctl.innerHTML='<button type="button" data-a="again">Заново</button>';
    say(mode==='mem'?'Контура нет. Напиши знак черта за чертой, пальцем, мышкой или пером.':'Проведи каждую черту по контуру. После двух ошибок появится подсказка.');
    w.quiz({showHintAfterMisses:mode==='mem'?3:2,highlightOnComplete:true,leniency:1.1,
      onMistake:function(sd){var s=st(c),k=sd.strokeNum+1;s.bad[k]=(s.bad[k]||0)+1;save();say('Не та черта (№'+k+'). Проверь порядок и направление.')},
      onCorrectStroke:function(sd){say(sd.strokesRemaining?'Верно. Осталось '+sd.strokesRemaining+' '+strokes(sd.strokesRemaining)+'.':'')},
      onComplete:function(sum){var s=st(c);if(mode==='mem')s.m=1;else s.t=1;s.last=sum.totalMistakes;save();drawTiles();
        say('Знак написан. Ошибок: '+sum.totalMistakes+'.');
        ctl.innerHTML='<button type="button" data-a="again">Ещё раз</button>'+(cur<chars.length-1?'<button type="button" class="pri" data-a="next">Следующий знак →</button>':'');allDone()}});
  }
  tiles.addEventListener('click',function(e){var b=e.target.closest('.hz-t');if(!b)return;cur=+b.dataset.i;build()});
  seg.addEventListener('click',function(e){var b=e.target.closest('button[data-m]');if(!b)return;mode=b.dataset.m;build()});
  ctl.addEventListener('click',function(e){
    var b=e.target.closest('button[data-a]');if(!b||!w)return;var a=b.dataset.a,d=data(chars[cur].c),n=d.strokes.length;
    if(a==='play'){if(busy)return;busy=true;step=0;say('Смотри…');w.animateCharacter({onComplete:function(){busy=false;say('Готово: '+n+' '+strokes(n)+'.')}})}
    else if(a==='step'){if(busy)return;busy=true;
      var go=function(){w.animateStroke(step,{onComplete:function(){busy=false;step++;if(step>=n){step=0;say('Все '+n+' '+strokes(n)+'. Нажми ещё раз, чтобы начать сначала.')}else say('Черта '+step+' из '+n+'. Нажми ещё раз.')}})};
      if(step===0)w.hideCharacter({duration:0,onComplete:go});else go()}
    else if(a==='slow'){slow=!slow;build()}
    else if(a==='again'){build()}
    else if(a==='next'){if(cur<chars.length-1){cur++;build()}}
  });
  build();
}
window.KRHanzi={mount:mount};
})();
