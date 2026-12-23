const MOB='(max-width:820px),(orientation:portrait) and (max-width:1100px)';

const $=s=>document.querySelector(s),R=document.documentElement,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(x,a,b)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)};
const mix=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t))})`;
/* dots */
document.querySelectorAll('.g').forEach(g=>{let h='';for(let i=0;i<+g.dataset.n;i++)h+=`<i${i==+g.dataset.o?' class=o':''}></i>`;g.innerHTML=h});
/* clones for swipe */
const stL=$('#stL'),stR=stL.cloneNode(true);stR.id='stR';stL.after(stR);
stL.style.clipPath='inset(0 50% 0 0)';stR.style.clipPath='inset(0 0 0 50%)';
const hv=[...document.querySelectorAll('.st .hv,.L.st .hv')],hh=hv.length/2;
hv.forEach((e,i)=>{const o=hv[(i+hh)%hv.length];e.onmouseenter=()=>{e.classList.add('h');o.classList.add('h')};e.onmouseleave=()=>{e.classList.remove('h');o.classList.remove('h')}});
/* rule text */
const QS=["[[AI ĐANG LIÊN HỆ]] VỚI MÌNH?","THÔNG TIN NÀY CÓ [[ĐÁNG TIN]]?","HỌ ĐANG [[MUỐN MÌNH LÀM GÌ]]?","NẾU MÌNH LÀM THEO, [[ĐIỀU GÌ CÓ THỂ XẢY RA]]?"];
const DET=[["AI ĐANG LIÊN HỆ VỚI MÌNH?","Người này [[có thực sự]] là người quen, nhân viên ngân hàng hay đại diện tổ chức mà họ tự nhận?","→ Xác minh danh tính qua kênh liên lạc độc lập."],
["THÔNG TIN NÀY CÓ ĐÁNG TIN?","Đường link, tài khoản, thông báo hay lời hứa có [[nguồn gốc rõ ràng và kiểm chứng được]] không?","→ Kiểm tra nguồn gửi, địa chỉ website và thông tin chính thức."],
["HỌ ĐANG MUỐN MÌNH LÀM GÌ?","Có ai yêu cầu [[chuyển tiền, cung cấp OTP, mật khẩu]], thông tin cá nhân hoặc cài ứng dụng lạ không?","→ Cảnh giác với mọi yêu cầu nhạy cảm và bất thường."],
["NẾU MÌNH LÀM THEO, ĐIỀU GÌ CÓ THỂ XẢY RA?","Mình có nguy cơ [[mất tiền, mất tài khoản]] hay bị đánh cắp thông tin không?","→ Nghĩ đến hậu quả trước khi hành động."]];
const hl=s=>s.replace(/\[\[(.*?)\]\]/g,'<mark>$1</mark>');
const chars=[];
function build(el,str,line){let k=0;el.innerHTML='';for(const part of str.split(/(\[\[|\]\])/)){if(part=='[['){k=1;continue}if(part==']]'){k=0;continue}for(const ch of part){const s=document.createElement('span');s.className='c';s.textContent=ch;s.style.whiteSpace='pre-wrap';el.appendChild(s);chars.push({el:s,line,k})}}}
build($('#intro'),"Dừng lại 5s - tự hỏi 4 câu tự hỏi trước khi quyết định",0);
const qEls=QS.map((t,i)=>{const d=document.createElement('div');d.className='a ln q';d.style.top=(372+i*78)+'px';d.tabIndex=-1;d.dataset.i=i;build(d,t,i+1);$('#rc').appendChild(d);return d});
const N=chars.length;
/* state */
let open=-1,openY=0,S=0;
const ttl=$('#ttl'),intro=$('#intro'),det=$('#det');
function upd(){
 if(matchMedia(MOB).matches){$('.tt-header').style.cssText='';return}
 const vh=innerHeight,pt=$('#pin').offsetTop;S=cl((scrollY-pt)/vh,0,12);const s=S;
 $('#hero').style.opacity=1-ss(s,1,2);$('#hero').style.pointerEvents=s<1.5?'auto':'none';
 const so=ss(s,.9,2),sw=ss(s,4,5),b=ss(s,2.3,3.5),kk=+R.style.getPropertyValue('--k'),D=520;
 document.querySelectorAll('.sa').forEach(e=>{e.style.translate=`0 ${-b*D*kk}px`;e.style.opacity=1-ss(b,.55,.95)});
 document.querySelectorAll('.sb2').forEach(e=>{e.style.translate=`0 ${((1-b)*D+30)*kk}px`;e.style.pointerEvents=b>.5?'auto':'none'});
 stR.style.visibility=sw>0?'visible':'hidden';stL.style.clipPath=sw>0?'inset(0 50% 0 0)':'none';
 $('.tt-header').classList.toggle('solid',s>1.5);$('.tt-header').style.opacity=1-ss(s,3.9,4.4);$('.tt-header').style.visibility=s>4.5?'hidden':'visible';
 [stL,stR].forEach((e,i)=>{e.style.opacity=s<4.95?so:0;e.style.transform=`translateX(${(i?1:-1)*sw*innerWidth*.52}px)`;e.style.pointerEvents=s>1.5&&s<4?'auto':'none'});
 const k=+getComputedStyle(R).getPropertyValue('--k'),m=ss(s,6,7),end=0;document.querySelectorAll('.tb').forEach(e=>e.style.opacity=end);
 ttl.style.transform=`translateY(${((1-m)*234+end*(384+innerHeight*.416/k-184-234*0))}px) scale(${1+(1-m)*1.3})`;
 ttl.style.color=mix([255,255,255],[120,120,120],end);
 ttl.style.textShadow=`0 0 ${12-8*end}px rgba(255,255,255,${.9-.6*end}),0 0 ${34-24*end}px rgba(255,255,255,${.45-.3*end})`;
 const la=ss(s,6.6,7.2)*(1-end);
 const t=ss(s,7.2,9),rst=ss(s,10,10.5),W=14;
 const kw=[0,1,2,3].map(i=>ss(s,9+.2*i,9.35+.2*i)*(1-rst));
 let g0=0;
 chars.forEach((c,i)=>{const lit=cl((t*(N+W)-i)/W);if(!c.line&&lit>0)g0=Math.max(g0,lit);
  const base=[52,55,64],tg=[255,255,255];let col=mix(base,tg,lit);
  if(c.k&&kw[c.line-1]>0){col='rgb(255,255,255)';c.el.style.textShadow=`0 0 ${12*kw[c.line-1]}px rgba(255,255,255,.85)`;c.el.style.webkitTextStroke=(.6*kw[c.line-1])+'px #fff'}else if(c.k){c.el.style.textShadow='none';c.el.style.webkitTextStroke='0'}
  const kd=c.line?kw[c.line-1]:kw[0];
  if(!c.k){if(kd>0){col=mix(base.map((v,j)=>v+(tg[j]-v)*lit),[135,138,152],kd);c.el.style.textShadow='none'}else c.el.style.textShadow=''}
  c.el.style.color=col});
 intro.style.opacity=la;intro.style.textShadow=`0 0 ${10*t}px rgba(255,255,255,${.35*t})`;
 qEls.forEach(q=>{q.style.opacity=la;q.style.textShadow=intro.style.textShadow});
 const act=s>=10.5&&open<0;qEls.forEach(q=>{q.classList.toggle('on',act);q.tabIndex=act?0:-1});
}
let tk=0;const loop=()=>{if(!tk)tk=requestAnimationFrame(()=>{tk=0;upd()})};
function fit(){const k=Math.min(innerWidth/1366,innerHeight/768);R.style.setProperty('--k',k);R.style.setProperty('--hk',Math.min(innerWidth/1366,(innerHeight-60)/620));const fh=Math.round(innerHeight*.7),sf=Math.min(fh/566,innerWidth/1366);R.style.setProperty('--fh',fh+'px');R.style.setProperty('--sf',sf);loop()}
addEventListener('resize',fit);addEventListener('scroll',()=>{if(open>=0&&Math.abs(scrollY-openY)>4)closeD();loop()},{passive:true});
/* detail morph */
const EASE='cubic-bezier(.65,0,.15,1)',dtEl=$('#dt'),dbEl=$('#db');
function from(q){const r=document.createRange();r.selectNodeContents(q);const a=r.getBoundingClientRect(),b=dtEl.getBoundingClientRect(),k=+R.style.getPropertyValue('--k');
 return `translate(${(a.left+a.width/2-b.left-b.width/2)/k}px,${(a.top+a.height/2-b.top-b.height/2)/k}px) scale(.55)`}
function openD(i){if(open>=0||busy||!qEls[i].classList.contains('on'))return;open=i;openY=scrollY;const q=qEls[i];
 dtEl.textContent=DET[i][0];dbEl.innerHTML=`<p>${hl(DET[i][1])}</p><p>${DET[i][2]}</p>`;glue(det);det.classList.add('v','o');
 dtEl.animate([{transform:from(q),color:'#ffc400'},{transform:'none',color:'#ffc400'}],{duration:900,easing:EASE});
 dbEl.animate([{opacity:0,transform:'translate(-90px,30px) scale(.86)'},{opacity:1,transform:'none'}],{duration:800,delay:220,easing:EASE,fill:'backwards'});
 $('#rc').classList.add('gone');q.style.visibility='hidden'}
let busy=false;
function closeD(){if(open<0)return;const q=qEls[open];open=-1;busy=true;
 const x=dtEl.animate([{transform:'none',color:'#ffc400'},{transform:from(q),color:'#fff'}],{duration:650,easing:EASE,fill:'forwards'});
 dbEl.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translate(-60px,20px) scale(.9)'}],{duration:400,easing:EASE,fill:'forwards'});
 setTimeout(()=>$('#rc').classList.remove('gone'),250);
 setTimeout(()=>{det.classList.remove('o','v');q.style.visibility='';x.cancel();dbEl.getAnimations().forEach(a=>a.cancel());busy=false;loop()},650)}
qEls.forEach((q,i)=>{q.onclick=()=>openD(i);q.onkeydown=e=>{if(e.key=='Enter')openD(i)}});
$('#x').onclick=closeD;det.addEventListener('click',e=>{if(e.target===det||e.target.classList.contains('dl'))closeD()});addEventListener('keydown',e=>{if(e.key=='Escape')closeD()});
/* search */
const CH=[{t:"Giả danh ngân hàng, công an, cơ quan nhà nước",s:"gia-danh",k:"giả danh ngân hàng công an cơ quan nhà nước cuộc gọi otp tài khoản bị khóa"},
{t:"Tuyển dụng online, việc nhẹ lương cao",s:"tuyen-dung",k:"tuyển dụng online việc làm nhẹ lương cao cộng tác viên đặt cọc nhiệm vụ"},
{t:"Đầu tư tài chính, tiền ảo, sàn forex",s:"dau-tu",k:"đầu tư tiền ảo crypto forex chứng khoán lãi suất cao hứa hẹn lợi nhuận"},
{t:"Link trúng thưởng, quà tặng, khuyến mãi",s:"trung-thuong",k:"link trúng thưởng quà tặng khuyến mãi tin nhắn rác phishing"},
{t:"Giả mạo người thân, deepfake vay tiền",s:"gia-mao-nguoi-than",k:"giả mạo người thân deepfake video call vay tiền chuyển khoản gấp zalo facebook"},
{t:"Ứng dụng lạ, mã QR độc hại",s:"ung-dung-la",k:"ứng dụng lạ cài app mã qr độc hại apk điều khiển từ xa"}];
const nz=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const inp=$('#q'),res=$('#res');let hit=[],sel=-1;
function find(){const v=nz(inp.value.trim());hit=v?CH.filter(c=>v.split(/\s+/).every(w=>nz(c.t+' '+c.k).includes(w))):[];sel=-1;
 res.innerHTML=hit.map((c,i)=>`<button data-i="${i}">${c.t}<small>Chiêu trò lừa đảo › 6 chiêu phổ biến</small></button>`).join('')||(v?'<button disabled>Chưa có kết quả cho "'+inp.value.replace(/</g,'')+'"</button>':'');res.style.display=v?'block':'none'}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('s');setTimeout(()=>t.classList.remove('s'),2600)}
function go(c){toast('Đang chuyển đến: '+c.t);setTimeout(()=>{try{location.href='chieu-lua.html#'+c.s}catch(e){}},700)}
inp.oninput=find;inp.onkeydown=e=>{if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();sel=cl(sel+(e.key=='ArrowDown'?1:-1),0,hit.length-1);[...res.children].forEach((b,i)=>b.classList.toggle('s',i==sel))}if(e.key=='Enter'&&hit.length)go(hit[Math.max(sel,0)])};
res.onclick=e=>{const b=e.target.closest('button');if(b&&b.dataset.i)go(hit[+b.dataset.i])};
$('#go').onclick=()=>scrollTo({top:$('#pin').offsetTop+2.2*innerHeight,behavior:'smooth'});
fit();upd();

const mq=$('#mq'),mres=$('#mres');mq.oninput=()=>{const w=nz(mq.value.trim()).split(/\s+/).filter(Boolean);
const h=w.length?CH.filter(c=>w.every(x=>nz(c.t+' '+c.k).includes(x))):[];
mres.innerHTML=h.map(c=>`<a href="chieu-lua.html#${c.s}">${c.t}</a>`).join('')||(w.length?'<p>Chưa có kết quả phù hợp.</p>':'')};

function glue(root){root.querySelectorAll('h1,h2,h3,p,li,em,summary,.btm,.dt,.tl b,#cta a,.sos,.sa>.a').forEach(e=>{
 const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),t=[];while(w.nextNode())if(w.currentNode.data.trim())t.push(w.currentNode);
 const n=t.pop();if(n)n.data=n.data.replace(/ (?=\S+\s*$)/,'\u00a0')})}
glue(document.body);
/* footer trồi lên: kéo khối cuối trang đè lên màn quy tắc đang đứng yên */
function lift(){const c=$('#cta'),f=$('.tt-footer');c.style.minHeight=matchMedia(MOB).matches||!f?'0':`${innerHeight-f.offsetHeight-Math.round(innerHeight*.14)}px`;c.style.marginTop=matchMedia(MOB).matches?'0':`-${Math.min(innerHeight,c.offsetHeight+(f?f.offsetHeight:0))}px`;loop()}
addEventListener('resize',lift);addEventListener('load',lift);document.fonts.ready.then(lift);lift();

/* ===== HIỆU ỨNG TABLET / MOBILE (chạy trên bố cục #mob) ===== */
(()=>{
const mob=$('#mob'),mm=mob&&mob.querySelector('.mm');if(!mm)return;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(cls,html='',tag='div')=>{const d=document.createElement(tag);d.className=cls;d.innerHTML=html;return d};
mob.classList.add('fx');

/* 1. Khiên + quầng sáng + vòng cung */
const h1=mm.querySelector('h1'),art=el('m-art','<i class="m-halo"></i><i class="m-ring"></i>');
art.setAttribute('aria-hidden','true');
const sh=$('#hero .shield').cloneNode(true);sh.setAttribute('class','m-shield');
/* đổi id gradient để không trỏ vào bản desktop đang bị ẩn */
sh.innerHTML=sh.innerHTML.replace(/\b(id="|url\(#)(sg|sf)\b/g,'$1m$2');
art.appendChild(sh);h1.after(art);

/* 2. Chấm số liệu */
const stat=mm.querySelector('p.box'),dots=el('m-dots');
[[555,230,'2025 · 0,18%','khoảng 1/555 người'],[222,110,'2024 · 0,45%','khoảng 1/222 người']].forEach(([n,o,a,b])=>{
 let h='';for(let i=0;i<n;i++)h+=`<i${i===o?' class="o"':''} style="--d:${Math.round(i/n*900)}ms"></i>`;
 dots.appendChild(el('m-pn',`<p><b>${a}</b><span>${b}</span></p><div class="m-g">${h}</div>`))});
stat.after(dots);

/* 3. Quy tắc 5 – 4: chữ sáng dần theo cuộn, chạm câu hỏi để mở */
const tl=mm.querySelector('.mtl'),olds=[...mm.querySelectorAll('details')],
 rh=olds[0].previousElementSibling.previousElementSibling,rp=olds[0].previousElementSibling;
const rule=el('m-rule','<div class="m-stage"><i class="m-tape a1"></i><i class="m-tape a2"></i><h2 class="m-ttl">QUY TẮC 5 – 4</h2><p class="m-intro"></p><div class="m-qs"></div><p class="m-hint">Chạm vào từng câu hỏi để xem gợi ý</p><i class="m-door l"></i><i class="m-door r"></i></div>','section');
rh.before(rule);[rh,rp,...olds].forEach(e=>e.remove());
const letters=[];
/* tách chữ theo từ để không bị ngắt dòng giữa từ */
function split(box,str,line){let key=0;
 str.split(/(\[\[|\]\]|\s+)/).forEach(part=>{
  if(part==='[['){key=1;return}if(part===']]'){key=0;return}if(!part)return;
  if(/^\s+$/.test(part)){box.append(' ');return}
  const w=el('m-w','','span');for(const ch of part){const s=el(key?'m-c k':'m-c','','span');s.textContent=ch;w.appendChild(s);letters.push({s,line,key})}box.appendChild(w)})}
split(rule.querySelector('.m-intro'),'Dừng lại 5s - tự hỏi 4 câu tự hỏi trước khi quyết định',0);
const qs=QS.map((t,i)=>{const b=el('m-q','','button');b.type='button';split(b,t,i+1);b.setAttribute('aria-label',DET[i][0]);rule.querySelector('.m-qs').appendChild(b);return b});

/* khung chi tiết: tiêu đề bay từ câu hỏi lên */
const pop=el('m-pop','<div class="m-card" role="dialog" aria-modal="true"><button class="m-x" aria-label="Đóng">×</button><h3></h3><div></div></div>');
document.body.appendChild(pop);
const pt=pop.querySelector('h3'),pb=pop.querySelector('h3+div');let from=null;
function show(i){from=qs[i];pt.textContent=DET[i][0];pb.innerHTML=`<p>${hl(DET[i][1])}</p><p>${DET[i][2]}</p>`;
 pop.classList.add('o');document.documentElement.style.overflow='hidden';
 if(!still){const a=from.getBoundingClientRect(),b=pt.getBoundingClientRect();
  pt.animate([{transform:`translateY(${a.top+a.height/2-b.top-b.height/2}px) scale(.7)`,color:'#fff'},{transform:'none'}],{duration:600,easing:EASE});
  pb.animate([{opacity:0,transform:'translateY(40px) scale(.92)'},{opacity:1,transform:'none'}],{duration:550,delay:150,easing:EASE,fill:'backwards'})}
 pop.querySelector('.m-x').focus({preventScroll:true})}
function hide(){if(!pop.classList.contains('o'))return;pop.classList.remove('o');document.documentElement.style.overflow='';from&&from.focus({preventScroll:true})}
qs.forEach((b,i)=>b.onclick=()=>show(i));
pop.onclick=e=>{if(e.target===pop||e.target.closest('.m-x'))hide()};
addEventListener('keydown',e=>{if(e.key==='Escape')hide()});

/* 4. Hiện dần khi cuộn tới + số chạy */
const items=[h1,art,...mm.querySelectorAll(':scope>.box,:scope>.btn,:scope>h2'),...tl.children,...dots.children,...document.querySelectorAll('#cta h2,#cta p,#cta a')];
function count(s){const t=s.textContent,m=t.match(/\d\.\d{3}/);if(!m||still)return;
 const to=+m[0].replace('.','');let t0;
 const step=n=>{t0??=n;const p=cl((n-t0)/1400),v=Math.round(to*(1-(1-p)**3));
  s.textContent=p<1?t.replace(m[0],v.toLocaleString('vi-VN')):t;if(p<1)requestAnimationFrame(step)};
 requestAnimationFrame(step)}
if(still||!('IntersectionObserver'in window))items.forEach(e=>e.classList.add('in'));
else{const io=new IntersectionObserver(list=>list.forEach(x=>{if(!x.isIntersecting)return;const t=x.target;t.classList.add('in');io.unobserve(t);const n=t.querySelector(':scope>strong');if(n)count(n)}),{threshold:.15});
 items.forEach(e=>{e.classList.add('m-rv');io.observe(e)});$('#cta').classList.add('fx')}

/* 5. Hiệu ứng bám theo cuộn */
const stage=rule.querySelector('.m-stage'),total=letters.length;let raf=0;
function paint(){raf=0;if(!matchMedia(MOB).matches){hide();return}
 const vh=innerHeight,th=($('.tt-header')||{}).offsetHeight||0;mob.style.setProperty('--th',th+'px');
 const y=Math.max(0,scrollY);
 art.style.setProperty('--py',(still?0:Math.min(y*.18,70))+'px');
 const r=tl.getBoundingClientRect();tl.style.setProperty('--p',still?1:cl((vh*.75-r.top)/r.height));
 [...tl.children].forEach(li=>li.classList.toggle('lit',still||li.getBoundingClientRect().top<vh*.75));
 const b=rule.getBoundingClientRect(),run=b.height-stage.offsetHeight;
 /* cửa mở từ lúc khung trượt vào, chữ sáng trong lúc khung đứng yên */
 const open=still?1:ss(th-b.top,-vh*.45,run*.12),p=still?1:cl((th-b.top)/run);
 rule.style.setProperty('--open',open);
 const t=cl((p-.1)/.55),W=14;
 const kw=[0,1,2,3].map(i=>still?1:ss(p,.68+.05*i,.76+.05*i));
 letters.forEach((c,i)=>{const lit=cl((t*(total+W)-i)/W),k=c.line?kw[c.line-1]:kw[0];
  let col=mix([62,66,82],[255,255,255],lit);
  if(!c.key&&k>0)col=mix([62,66,82].map((v,j)=>v+(255-v)*lit),[140,144,160],k);
  c.s.style.color=c.key&&k>.5?'var(--y)':col;
  c.s.style.textShadow=c.key&&k>0?`0 0 ${12*k}px rgba(255,196,0,${.8*k})`:'none'});
 rule.classList.toggle('ready',p>.85)}
const ask=()=>{if(!raf)raf=requestAnimationFrame(paint)};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('load',ask);ask();
})();
