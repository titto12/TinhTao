// Âm thanh click / cuộn: tạo bằng Web Audio, không cần file
(()=>{
if(window.ttSound)return;window.ttSound=1;
const KEY='tt-sound';let on=true,ctx,last=0,dist=0;const pos=new WeakMap();
try{on=localStorage.getItem(KEY)!=='off'}catch(e){}
/* ---- Nút tắt/bật TOÀN BỘ âm thanh: Web Audio, file audio/video, giọng đọc ---- */
const masters=new Set(),media=new Set();
if(window.AudioNode){const connect=AudioNode.prototype.connect;
 AudioNode.prototype.connect=function(dest,...rest){const c=this.context;
  if(window.AudioDestinationNode&&dest instanceof AudioDestinationNode&&!(window.OfflineAudioContext&&c instanceof OfflineAudioContext)){
   if(!c.ttMaster){c.ttMaster=c.createGain();c.ttMaster.gain.value=on?1:0;connect.call(c.ttMaster,dest);masters.add(c.ttMaster)}
   connect.call(this,c.ttMaster);return dest}
  return connect.call(this,dest,...rest)}}
function setMedia(m){media.add(m);if(!on){if(!m.muted){m.ttM=true;m.muted=true}}else if(m.ttM){m.ttM=false;m.muted=false}}
const play=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){setMedia(this);return play.apply(this,arguments)};
['play','volumechange'].forEach(t=>addEventListener(t,e=>{if(e.target instanceof HTMLMediaElement&&!on&&!e.target.muted)setMedia(e.target)},true));
if(window.speechSynthesis){const speak=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=u=>{if(!on)u.volume=0;speak(u)}}
function apply(){masters.forEach(g=>g.gain.value=on?1:0);media.forEach(setMedia);if(!on&&window.speechSynthesis)speechSynthesis.cancel()}

function unlock(){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx=ctx||new A();if(ctx.state==='suspended')ctx.resume()}
function tone(from,to,len,vol,type){if(!on||!ctx||ctx.state!=='running')return;const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();
 o.type=type;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+len);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+len)}
const opt={capture:true,passive:true};
addEventListener('pointerdown',unlock,opt);addEventListener('keydown',unlock,opt);
addEventListener('click',e=>{unlock();const el=e.composedPath()[0];const hot=el.closest&&el.closest('a,button,summary,label,[role=button]');
 setTimeout(()=>tone(hot?720:420,hot?360:260,.07,hot?.12:.05,'triangle'),0)},opt);
function tick(d){dist+=Math.min(Math.abs(d),400);const n=performance.now();if(dist<140||n-last<90)return;dist=0;last=n;tone(1500,900,.025,.025,'sine')}
addEventListener('scroll',e=>{const el=e.target===document?document.scrollingElement:e.target;const y=el.scrollTop+el.scrollLeft;tick(y-(pos.get(el)||0));pos.set(el,y)},opt);
addEventListener('wheel',e=>{if(document.scrollingElement.scrollHeight<=innerHeight+2||getComputedStyle(document.body).overflow==='hidden')tick(e.deltaY)},opt);
const SPK='<path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor"/>';
const ico=d=>'<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">'+SPK+'<path d="'+d+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const b=document.createElement('button');b.type='button';b.id='tt-mute';
const draw=()=>{b.innerHTML=ico(on?'M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13':'M16 9.5l5 5M21 9.5l-5 5');b.setAttribute('aria-label',on?'Tắt âm thanh':'Bật âm thanh');b.title=b.getAttribute('aria-label')};
const css=document.createElement('style');css.textContent='#tt-mute{position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:2147482000;width:42px;height:42px;padding:0;margin:0;display:grid;place-items:center;background:none;border:0;box-shadow:none;color:#fff;opacity:.85;cursor:pointer}#tt-mute:hover,#tt-mute:focus-visible{opacity:1;filter:drop-shadow(0 0 7px rgba(255,255,255,.9));outline:none}';
b.addEventListener('click',e=>{e.stopPropagation();on=!on;try{localStorage.setItem(KEY,on?'on':'off')}catch(x){}apply();draw()});
b.addEventListener('keydown',e=>e.stopPropagation());
const mount=()=>{draw();document.head.append(css);document.body.append(b)};
document.body?mount():addEventListener('DOMContentLoaded',mount);
})();
