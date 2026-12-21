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
