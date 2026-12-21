
(function(){const host=document.getElementById("intro"),R=host.attachShadow({mode:"open"});R.append(document.getElementById("tpl").content.cloneNode(true));

const S=R.getElementById('s'),$=id=>R.getElementById(id);
const add=(html,css='',cls='',on)=>{const d=document.createElement('div');d.className=cls;d.style.cssText=css;d.innerHTML=html;S.append(d);if(on)d.dataset.on=on;return d};
const at=(x,y,w,h)=>`left:${x}px;top:${y}px;width:${w}px;height:${h}px;`;
add(`<h1>NGHE<span>CUỘC GỌI</span></h1><p>Dừng lại 5 giây. Tránh xa một cú lừa.</p><div class="kk"><b class="u">CLICK</b>hoặc<b class="u">ENTER</b></div><button class="go u" onclick="tgo(2)">Sẵn sàng chơi</button>`,at(517,92,317,664),'f cf in','0,1');
const title=add('LUẬT CHƠI','','');title.id='title';
const line=add('');line.id='line';
// Biểu tượng
const ICON=[
['BẤM CỜ','#c80000','<path fill="#c80000" d="M29 0H71L100 29V71L71 100H29L0 71V29Z"/><path fill="#fff" d="M36 30h4v41h-4zM42 32h25l-6 10 6 10H42z"/>'],
['COMBO','#ffc80a','<circle cx="50" cy="50" r="50" fill="#4e4f53"/><path fill="#ffc80a" d="M49 11 60 38 87 50 60 62 49 89 38 62 11 50 38 38Z"/><path fill="#4e4f53" d="M51 32 36 55h11l-2 17 16-24H50Z"/>'],
['VÍ','#ff7a1f','<path fill="#ff7a1f" d="M0 0h100v100H0z"/><g fill="none" stroke="#fff" stroke-width="4"><rect x="31" y="35" width="38" height="31" rx="5"/><path d="M31 44h38"/></g><path fill="#fff" d="M57 53h5v5h-5z"/>'],
['SAO','#2bc048','<path fill="#2bc048" d="M0 2 50 12 100 0V55L80 85 50 100 20 85 0 55Z"/><path fill="#06070d" d="m50 31 6 14 14 1-11 10 4 15-13-8-13 8 3-15-11-10 15-1Z"/>']];
// scene: [x, y, cỡ, y của chữ, cỡ chữ]
const POS=[{3:[683,337,170,500,68],4:[683,213,82,287,27],5:[287,361,104,455,38]},
{5:[1006,366,79,452,40],6:[683,353,141,476,44],7:[683,336,178,500,76],8:[683,208,98,286,27],9:[300,391,106,476,30]},
{9:[816,390,95,477,33],10:[683,352,153,475,44],11:[683,349,200,510,60],12:[683,190,93,270,28],13:[300,386,95,472,33]},
{13:[816,395,105,473,30],14:[681,354,211,511,58],16:[682,197,98,270,27]}];
const icons=ICON.map(([n,c,p])=>{const d=add(`<svg viewBox="0 0 100 100">${p}</svg><span class="lb" style="color:${c}">${n}</span>`,'','ic');return d});
const LINE={5:[287,362],6:[0,352],9:[0,390],10:[0,351],13:[0,389]};
// Nội dung luật
const txt=(n,x,y,w,a,b)=>add(a+`<i>${b}</i>`,at(x,y,w,200),'f tx',n);
txt('4',186,330,1040,'Bạn nhận được cuộc gọi từ một số lạ. Khi nghe thấy điều bất thường, hãy bấm nút <b>“Phát hiện dấu hiệu lạ”</b> hoặc nhấn <b>Enter</b>.','Bấm đúng lúc hết câu nói để ghi điểm.');
txt('8',186,330,1040,'Bắt dấu hiệu liên tiếp để <b>nhân điểm từ x1 lên x2 rồi x3</b>. Combo càng cao, màn hình càng rực sáng.','Bấm nhầm là mất combo.');
txt('12',181,317,1040,'Bạn có 10.000.000đ. <b>Mỗi dấu hiệu bỏ lỡ làm kẻ lừa tiến thêm một bước:</b> ví bị trừ và màn hình rung đỏ một nhịp.','Nguy cơ càng cao, màn hình càng chuyển đỏ cam. Thanh đầy là bạn đã chuyển tiền.');
txt('15,16',181,317,1040,'Cúp máy an toàn để nhận 1 đến 3 sao và huy hiệu. <b>Có ít nhất 1 sao là mở khoá hồi chuông tiếp theo.</b>','Ba hồi chuông, ba người gọi khác nhau, bạn sẽ không biết trước ai đang ở đầu dây.');
add('<em style="font-size:20px">“Anh đọc giúp tôi mã xác nhận...”</em><span class="red pill u" style="font-size:17px">Phát hiện dấu hiệu lạ</span><b class="u x" style="font-size:26px">+100</b>',at(284,542,857,127),'f card','4');
add([1,2,3].map(i=>`<b class="u x" style="font-size:38px;color:#55565c;animation-delay:${i*.4}s">x${i}</b>`).join(''),at(294,553,825,121),'f card','8');
add('<div style="width:752px;text-align:center"><b class="u" style="font-size:24px">10.000.000đ</b><div class="bar" style="height:22px"><div id="demo" style="width:0;background:linear-gradient(90deg,#ff7a1f,#c80000);transition:width 2.5s .6s"></div></div></div>',at(310,572,802,118),'f card','12');
add([0,1,2].map(i=>`<span class="st" style="font-size:40px;color:#ffc80a;animation-delay:${.3+i*.3}s">★</span>`).join(''),at(335,580,692,108),'f card','16').style.gap='8px';
// Xác nhận
const svg=(i,s)=>`<svg viewBox="0 0 100 100" width="${s}" height="${s}">${ICON[i][2]}</svg>`;
const ph=add(`<div class="sb"><span>00:17</span><i></i><em></em></div><div class="ok">✓</div><h3>BẠN ĐÃ HIỂU LUẬT<br>VÀ SẴN SÀNG CHƠI RỒI CHỨ?</h3>
<button class="big play" onclick="tgo(18)">CHƠI LUÔN</button><button class="big" id="rv" aria-expanded="false">XEM LẠI LUẬT</button>
<div class="rvp"><p>Xem lại phần nào?</p><div>${ICON.map(([n,c],i)=>`<button style="--c:${c}" onclick="tgo(${[4,8,12,16][i]})">${svg(i,36)}<span>${n}</span></button>`).join('')}</div></div>`,at(517,58,317,686),'f cf shut','17');
$('rv').onclick=e=>{const o=ph.classList.toggle('shut');e.currentTarget.setAttribute('aria-expanded',!o)};
// ===== CHUYỂN CẢNH =====
let cur=0;
function small(){return Math.min(innerWidth,innerHeight)<600}
function go(n){if(n>0&&small())n=18;if(n>=18){shell(false);document.body.classList.add('playing');document.getElementById(small()?'bGo':'aGo').click();return}cur=Math.max(0,n);shell(true);document.body.classList.toggle('playing',cur!==0);
R.querySelectorAll('[data-on]').forEach(e=>{const on=e.dataset.on.split(',').includes(''+cur);e.classList.toggle('on',on);e.inert=!on});
const mid=cur==2,show=cur>=2&&cur<=16,w=title.offsetWidth,k=(mid?632:425)/w;
const ex=Math.max(0,(innerWidth/Math.min(innerWidth/1366,innerHeight/768)-1366)/2);
title.style.transform=`translate(${mid?367:80-ex}px,${(mid?385:96)-title.offsetHeight*k/2}px) scale(${k})`;title.style.opacity=+show;
icons.forEach((d,i)=>{const p=POS[i][cur],q=p||d.last||[683,384,60,450,20];if(p)d.last=p;d.style.opacity=p?1:0;d.style.transform=`translate(${q[0]}px,${q[1]}px)`;d.firstChild.style.transform=`scale(${q[2]/100})`;const l=d.lastChild;l.style.top=q[3]-q[1]+'px';l.style.fontSize=q[4]+'px'});
const L=LINE[cur];line.style.opacity=L?1:0;if(L){const x=L[0]||-ex;line.style.left=x+'px';line.style.width=1366+ex-x+'px';line.style.top=L[1]+'px'}
if(cur==12){$('demo').style.width=0;setTimeout(()=>$('demo').style.width='100%',50)}else $('demo').style.width=0}
const shell=on=>{host.classList.toggle('off',!on);[...document.body.children].forEach(e=>{if(e!==host&&!e.shadowRoot&&!e.matches('.tt-header,#tt-zone,#tt-mute'))e.inert=on})};
const live=()=>!host.classList.contains('off');window.tgo=go;
const outside=e=>e.composedPath().some(x=>x!==host&&x.matches&&(x.matches('.tt-header,input,a')||x.id=='box'||x.id=='fab'||x.id=='tt-mute'));
let lock=0,last=0;const step=d=>{let n=cur+d;if(n==1||n==15)n+=d;go(Math.min(17,n))};
addEventListener('resize',()=>{if(live())go(cur)});
const peek=e=>{if(e.clientY<innerHeight*.13)host.classList.add('top');else if(e.clientY>innerHeight*.22)host.classList.remove('top')};
addEventListener('pointermove',peek);addEventListener('pointerdown',peek);
addEventListener('wheel',e=>{if(!live()||outside(e))return;const now=Date.now(),quiet=now-last>180;last=now;if(Math.abs(e.deltaY)>8&&now>lock&&(quiet||now-lock>500)){lock=now+750;step(Math.sign(e.deltaY))}},{passive:true});
let ty;addEventListener('touchstart',e=>ty=e.touches[0].clientY);addEventListener('touchend',e=>{const d=ty-e.changedTouches[0].clientY;if(live()&&Math.abs(d)>40)step(Math.sign(d))});
addEventListener('keydown',e=>{if(!live()||outside(e))return;e.stopImmediatePropagation();const btn=e.composedPath()[0].tagName=='BUTTON';
if(['ArrowDown','PageDown'].includes(e.key)||(!btn&&(e.key=='Enter'||e.key==' '))){e.preventDefault();step(1)}if(['ArrowUp','PageUp'].includes(e.key))step(-1)},true);
document.getElementById('hR').addEventListener('click',()=>go(3));document.getElementById('hH').addEventListener('click',()=>go(0));
const fit=()=>{const k=innerWidth<700?Math.min(innerWidth/345,innerHeight/790):Math.min(innerWidth/1366,innerHeight/768);S.style.transform=`scale(${k}) translate(-50%,-50%)`};addEventListener('resize',fit);fit();go(0);Promise.all(['500 80px HN9','800 40px HN9','700 30px HN7','400 80px HN9R'].map(f=>document.fonts.load(f,'LUẬT'))).then(()=>{if(live())go(cur)});

})();
