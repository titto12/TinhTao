(()=>{
if(!document.querySelector('.cd'))return;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
let activeFilter='all', pages={}, activeStory=null;const audio=new Audio();audio.preload='none';const $=s=>/^[.#]/.test(s)?document.querySelector(s):document.getElementById(s);const pad=n=>String(n).padStart(2,'0');

function render(){const term=$('searchInput').value.trim().toLowerCase();const found=stories.filter(s=>(activeFilter==='all'||s.group===activeFilter)&&(!term||[s.title,s.summary,s.tactic,s.signs,s.lesson,s.tag].join(' ').toLowerCase().includes(term)));const root=$('storyGroups');root.innerHTML='';$('empty').hidden=found.length>0;groupOrder.forEach(g=>{const items=found.filter(s=>s.group===g);if(!items.length)return;const count=Math.ceil(items.length/3);pages[g]=Math.min(pages[g]||0,count-1);const p=pages[g],slice=items.slice(p*3,p*3+3);const sec=document.createElement('section');sec.className='story-group';sec.innerHTML=`<h3 class="group-title">${groupLabels[g]} <small style="color:#9eafcc;font-size:11px">${items.length} câu chuyện</small></h3><div class="story-grid">${slice.map(s=>`<article class="story-card" data-id="${s.id}" tabindex="0"><div class="story-thumb"><img src="${postImages[s.id]}" alt="Ảnh bài đăng số ${s.id}"><span class="story-no">${pad(s.id)}</span></div><div class="story-content"><span class="tag">${s.tag}</span><h3>${s.title}</h3><p>${s.summary}</p><div class="story-open"><span>ĐỌC CÂU CHUYỆN</span><span>↗</span></div></div></article>`).join('')}</div>${count>1?`<div class="story-pager"><button class="pager-btn" data-dir="-1" ${p===0?'disabled':''}>←</button><span class="pager-count">${p+1} / ${count}</span><button class="pager-btn" data-dir="1" ${p===count-1?'disabled':''}>→</button></div>`:''}`;root.append(sec);sec.querySelectorAll('.story-card').forEach(c=>{c.addEventListener('click',()=>openStory(+c.dataset.id));c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openStory(+c.dataset.id)}})});sec.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('click',()=>{pages[g]+=+b.dataset.dir;render()}))})}
function openStory(id){activeStory=stories.find(s=>s.id===id);$('modalHeading').textContent='CÂU CHUYỆN THẬT';$('modalCount').textContent=`#${pad(id)} / 12`;$('modalTag').textContent=activeStory.tag;$('modalTitle').textContent=activeStory.title;$('modalTactic').textContent=activeStory.tactic;$('modalSigns').textContent=activeStory.signs;$('modalLesson').textContent=activeStory.lesson;$('postImage').src=postImages[id];$('sourceBtn').href=activeStory.url;$('storyModal').classList.add('open');$('storyModal').setAttribute('aria-hidden','false');document.body.style.overflow='hidden';stopAudio()}
function closeStory(){$('storyModal').classList.remove('open');$('storyModal').setAttribute('aria-hidden','true');document.body.style.overflow='';stopAudio()}$('closeModal').addEventListener('click',closeStory);$('storyModal').addEventListener('click',e=>{if(e.target===$('storyModal'))closeStory()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeStory()});
function time(t){if(!isFinite(t))return'--:--';return pad(Math.floor(t/60))+':'+pad(Math.floor(t%60))}function stopAudio(){audio.pause();audio.currentTime=0;$('audioBtn').classList.remove('playing');$('audioBtn').innerHTML='▶ NGHE CÂU CHUYỆN <span class="wave"><i></i><i></i><i></i><i></i><i></i></span>';$('audioProgress').classList.remove('show');$('audioSeek').value=0;$('audioTime').textContent='00:00'}$('audioBtn').addEventListener('click',async()=>{if(!activeStory)return;if(!audio.paused){stopAudio();return}audio.src='assets/cau-chuyen/audio/story-'+pad(activeStory.id)+'.mp3';$('audioBtn').classList.add('playing');$('audioBtn').innerHTML='Ⅱ DỪNG PHÁT <span class="wave"><i></i><i></i><i></i><i></i><i></i></span>';$('audioProgress').classList.add('show');try{await audio.play()}catch(e){stopAudio();toast('Không phát được audio trong bản demo.')}});audio.addEventListener('timeupdate',()=>{$('audioTime').textContent=time(audio.currentTime);$('audioSeek').value=audio.duration?audio.currentTime/audio.duration*100:0});audio.addEventListener('loadedmetadata',()=>{$('audioDuration').textContent=time(audio.duration)});audio.addEventListener('ended',stopAudio);$('audioSeek').addEventListener('input',e=>{if(audio.duration)audio.currentTime=audio.duration*(+e.target.value/100)});$('searchInput').addEventListener('input',()=>{pages={};render()});$('filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;activeFilter=b.dataset.filter;pages={};document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));render()});let toastTimer;function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2200)}render();

/* CUỘN MƯỢT + FADE IN */
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function glide(to){
 const root=document.documentElement,from=scrollY;
 if(still){scrollTo(0,to);return}
 root.style.scrollBehavior='auto';
 let t0,stop=false;
 const cancel=()=>{stop=true};
 ['wheel','touchstart','mousedown','keydown'].forEach(n=>addEventListener(n,cancel,{once:true,passive:true}));
 const step=t=>{
  t0??=t;
  const p=Math.min(1,(t-t0)/1100),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
  if(!stop)scrollTo(0,from+(to-from)*e);
  if(p<1&&!stop)requestAnimationFrame(step);else root.style.scrollBehavior='';
 };
 requestAnimationFrame(step);
}
document.querySelector('.cd .scroll-cue')?.addEventListener('click',e=>{
 e.preventDefault();
 glide(document.querySelector('.cd .stories-section').getBoundingClientRect().top+scrollY);
});
// Chiều cao menu, để banner vừa khít một màn hình
const head=document.querySelector('.tt-header');
const fit=()=>head&&document.querySelector('.cd').style.setProperty('--head',head.offsetHeight+'px');
addEventListener('resize',fit);addEventListener('load',fit);fit();

// Cuộn mượt: banner trôi nhẹ, từng phần tử bên dưới hiện lần lượt
if(!still){
 const hero=document.querySelector('.cd .hero'),title=hero.querySelector('.hero-title'),cue=hero.querySelector('.scroll-cue'),art=hero.querySelector('.hero-art'),wide=matchMedia('(min-width:761px)');
 let items=[...document.querySelectorAll('.cd .eyebrow,.cd .section-title h2,.cd .section-title p,.cd .search,.cd .filters,.cd .group-title,.cd .story-card,.cd .story-pager')]
  .map(el=>({el,p:0,y:0,lag:el.matches('.story-card')?[...el.parentNode.children].indexOf(el)%3*.16:0}));
 items.forEach(o=>{o.el.style.opacity=0;o.el.style.transition='none'});
 let running=false,pos=scrollY;
 const frame=()=>{
  pos+=(scrollY-pos)*.12;
  const k=clamp(pos/hero.offsetHeight,0,1);
  title.style.transform=`translateY(${(-k*90).toFixed(1)}px)`;
  title.style.opacity=clamp(1-k*1.5,0,1);
  cue.style.opacity=clamp(1-k*4,0,1);
  // ảnh nền phóng chậm và tối dần khi bị phần dưới che lên
  art.style.transform=wide.matches?`scale(${(1+k*.14).toFixed(4)})`:'';
  art.style.filter=wide.matches&&k>0?`brightness(${(1-k*.6).toFixed(3)})`:'';
  let busy=Math.abs(scrollY-pos)>.5;
  items.forEach(o=>{
   const top=o.el.getBoundingClientRect().top-o.y;
   const goal=clamp((innerHeight-top)/(innerHeight*.3)*(1+o.lag)-o.lag,0,1);
   if(goal>o.p){o.p+=(goal-o.p)*.09;if(goal-o.p<.004)o.p=goal;else busy=true}
   const e=o.p*o.p*(3-2*o.p);
   o.y=(1-e)*44;
   if(o.p<1){o.el.style.opacity=e.toFixed(3);o.el.style.transform=`translateY(${o.y.toFixed(1)}px)`}
   else{o.el.style.opacity=o.el.style.transform='';const el=o.el;requestAnimationFrame(()=>el.style.transition='')}
  });
  items=items.filter(o=>o.p<1&&o.el.isConnected);
  if(busy)requestAnimationFrame(frame);else running=false;
 };
 const ask=()=>{if(!running){running=true;requestAnimationFrame(frame)}};
 addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
 ask();
}

/* NÚT LÊN ĐẦU TRANG */
const up=document.createElement('button');
up.type='button';up.className='cd-top';up.setAttribute('aria-label','Lên đầu trang');
up.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
up.onclick=()=>glide(0);
document.body.append(up);
const toggleUp=()=>up.classList.toggle('show',scrollY>500);
addEventListener('scroll',toggleUp,{passive:true});toggleUp();
})();
