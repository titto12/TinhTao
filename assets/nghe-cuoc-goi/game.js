// Giây bắt đầu của từng câu trong file hoi1.mp3, hoi2.mp3, hoi3.mp3 (lấy từ audio/do-moc.html)
// Để trống thì game tự chia theo độ dài câu chữ.
var MOC={1:[],2:[],3:[]};
function moc(n,c,total){var m=MOC[n];if(m&&m.length===c.L.length)return m.concat(total);
 var sum=c.L.reduce(function(a,l){return a+l[0].length},0),x=0,out=c.L.map(function(l){var at=x/sum*total;x+=l[0].length;return at});return out.concat(total)}

(function(){
var $=function(i){return document.getElementById(i)},B=document.body;
/* ---------- particles ---------- */
var cv=$('cv'),cx=cv.getContext('2d'),P=[];
function rz(){cv.width=innerWidth;cv.height=innerHeight}rz();addEventListener('resize',rz);
for(var i=0;i<70;i++)P.push({x:Math.random(),y:Math.random(),r:Math.random()*2+.5,v:Math.random()*.0004+.0001,h:Math.random()});
(function pt(){cx.clearRect(0,0,cv.width,cv.height);P.forEach(function(p){p.y-=p.v;p.x+=Math.sin(p.y*20)*.0002;if(p.y<0)p.y=1;cx.fillStyle=p.h<.5?'rgba(255,122,31,.35)':'rgba(255,255,255,.18)';cx.beginPath();cx.arc(p.x*cv.width,p.y*cv.height,p.r,0,7);cx.fill()});requestAnimationFrame(pt)})();
/* ---------- scenes ---------- */
var scn='title',ttsOn=false,AC;
function go(n){scn=n;B.dataset.s=n==='play'?'play':n;['title','rules','ask','lv'].forEach(function(s){$('s-'+s).classList.toggle('on',s===n)});$('play').classList.toggle('on',n==='play');$('hR').style.display=n==='title'?'none':'';$('hH').style.display=n==='title'?'none':''}
function beep(f,d){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.value=.05;o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
$('hT').onclick=function(){ttsOn=!ttsOn;$('hT').textContent='Giọng đọc: '+(ttsOn?'Bật':'Tắt')};
$('hR').onclick=function(){if(R)end('quit');ri=0;review=false;go('rules');rr()};
$('hH').onclick=function(){if(R)end('quit');go('title')};
$('bGo').onclick=function(){beep(660,.15);ri=0;go('rules');rr()};
/* ---------- rules ---------- */
var ri=0,review=false,CP=['polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)','polygon(50% 0,65% 35%,100% 50%,65% 65%,50% 100%,35% 65%,0 50%,35% 35%)','polygon(0 0,50% 0,100% 0,100% 50%,100% 100%,50% 100%,0 100%,0 50%)','polygon(0 0,50% 10%,100% 0,100% 55%,80% 85%,50% 100%,20% 85%,0 55%)'];
var I=['<svg viewBox="0 0 24 24" fill="#fff"><path d="M5 2h2v20H5zM8 3h12l-3 5 3 5H8z"/></svg>','<svg viewBox="0 0 24 24" fill="#05070D"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>','<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/></svg>','<svg viewBox="0 0 24 24" fill="#05070D"><path d="m12 2 3 7 7 .6-5.300 4.700 1.600 7.200L12 17.800 5.700 21.500l1.600-7.200L2 9.600 9 9z"/></svg>'];
var RS=[
['Bấm cờ','Bạn nhận được cuộc gọi từ một số lạ. Khi nghe thấy điều bất thường, hãy bấm nút “Phát hiện dấu hiệu lạ” hoặc nhấn Enter. Bấm đúng lúc để ghi điểm, bấm nhanh trong 1,8 giây đầu để được thêm điểm.','var(--red)','28px','<span class="dsub">“Anh đọc giúp tôi mã xác nhận…”</span><span class="dfl">Phát hiện dấu hiệu lạ</span><b class="dpl">+100</b>'],
['Combo','Bắt dấu hiệu liên tiếp để nhân điểm từ x1 lên x2 rồi x3. Combo càng cao, màn hình càng rực sáng. Bấm nhầm là mất combo.','var(--y)','60px 12px','<div class="cm" style="display:flex;gap:30px"><span>x1</span><span>x2</span><span>x3</span></div>'],
['Ví và nguy cơ','Bạn có 10.000.000đ. Mỗi dấu hiệu bỏ lỡ làm kẻ lừa tiến thêm một bước: ví bị trừ và màn hình rung đỏ một nhịp. Nguy cơ càng cao, màn hình càng chuyển đỏ cam. Thanh đầy là bạn đã chuyển tiền.','var(--o)','12px 60px','<div class="dw"><b>10.000.000đ</b><div class="bar m"><i class="da"></i></div></div>'],
['Sao và mở khoá','Cúp máy an toàn để nhận 1 đến 3 sao và huy hiệu. Có ít nhất 1 sao là mở khoá hồi chuông tiếp theo. Ba hồi chuông, ba người gọi khác nhau, bạn sẽ không biết trước ai đang ở đầu dây.','var(--g)','20px','<div class="ds"><i>★</i><i>★</i><i>★</i></div>']];
$('stp').innerHTML=RS.map(function(r,i){return '<button aria-label="'+r[0]+'" data-i="'+i+'"></button>'}).join('');
[].forEach.call($('stp').children,function(b){b.onclick=function(){ri=+b.dataset.i;rr()}});
function rr(){var r=RS[ri],p=$('rp'),t=$('rt');t.classList.add('sw');
 p.style.setProperty('--c1',r[2]);p.style.setProperty('--rd',r[3]);$('bdg').style.setProperty('--cp',CP[ri]);$('bdg').style.clipPath=CP[ri];
 [].forEach.call($('stp').children,function(b,i){b.classList.toggle('on',i<=ri)});
 $('rNext').textContent=ri===3?'Xong':'Tiếp tục';$('rPrev').style.visibility=ri?'visible':'hidden';
 setTimeout(function(){$('bdg').innerHTML=I[ri];$('rh').textContent=r[0];$('rx').textContent=r[1];$('dm').innerHTML=r[4];t.classList.remove('sw')},230)}
function rn(){if(ri<3){ri++;rr();beep(520+ri*80,.1)}else{go('ask')}}
$('rNext').onclick=rn;$('rPrev').onclick=function(){if(ri){ri--;rr()}};
$('aGo').onclick=function(){beep(760,.15);mk();go('lv')};
$('aRv').onclick=function(){$('rv').innerHTML=RS.map(function(r,i){return '<button class="btn line" data-i="'+i+'">'+r[0]+'</button>'}).join('');$('rv').classList.add('on');[].forEach.call($('rv').children,function(b){b.onclick=function(){ri=+b.dataset.i;go('rules');rr()}})};
/* ---------- data ---------- */
var C=[
{nm:'Hồi chuông thứ nhất',tg:'Khởi động',num:'+84 9xx xxx xxx',type:'Giả danh công an / Viện kiểm sát',
L:[['Alo, tôi là Thiếu tá Hoàng, Phòng Cảnh sát hình sự. Chị có phải chị Lan, sinh năm 1992 không?',0],['Tên chị đang xuất hiện trong một đường dây rửa tiền. Có người dùng CCCD của chị để mở tài khoản phạm tội.',-1],['Chị không được báo cho ai biết, kể cả gia đình, vì đây là vụ án mật.',1],['Tôi chuyển máy sang Viện kiểm sát. Chị vào Zalo kết bạn, tôi gửi lệnh bắt tạm giam để chị xem.',2],['Để chứng minh trong sạch, chị chuyển toàn bộ tiền sang “tài khoản giám sát an toàn”.',3],['Chị phải làm ngay trong hôm nay, không là chúng tôi buộc phải ra lệnh bắt.',4]],
F:[['“Chị Lan, 1992”','Biết tên, năm sinh nhưng gọi từ số lạ.'],['“Vụ án mật”','Cô lập nạn nhân khỏi người thân.'],['“Kết bạn Zalo”','Công an không gửi lệnh bắt qua Zalo.'],['“Tài khoản giám sát”','Không cơ quan nào bắt chuyển tiền để “chứng minh trong sạch”.'],['“Ngay hôm nay”','Tạo áp lực thời gian và nỗi sợ.']],
S:['Cúp máy, không kết bạn, không làm theo hướng dẫn nào.','Công an làm việc bằng giấy triệu tập, không làm việc qua điện thoại.','Báo người thân và gọi công an phường/xã nơi bạn sống để xác minh.','Nếu đã chuyển tiền, gọi ngay ngân hàng để phong tỏa và trình báo công an.']},
{nm:'Hồi chuông thứ hai',tg:'Căng thẳng',num:'+84 2xx xxx xxx',type:'Giả danh nhân viên ngân hàng',
L:[['Xin chào, tôi là nhân viên bảo mật Ngân hàng XYZ. Tài khoản của anh vừa có giao dịch 25 triệu đồng tại nước ngoài.',0],['Nếu không phải anh thực hiện, tài khoản có nguy cơ bị chiếm đoạt. Tôi sẽ hỗ trợ khóa giao dịch ngay.',-1],['Anh vui lòng đọc giúp tôi mã OTP vừa gửi về điện thoại để xác nhận danh tính.',1],['Nếu chưa nhận được, anh tải ứng dụng “XYZ Security” theo đường link tôi gửi nhé.',2],['Anh nhanh lên, chỉ còn 3 phút trước khi giao dịch hoàn tất.',3]],
F:[['“Giao dịch nước ngoài”','Tạo hoảng sợ bằng thông tin giả.'],['“Đọc mã OTP”','Ngân hàng không bao giờ hỏi OTP, mật khẩu hay PIN.'],['“Tải app qua link”','App giả có thể điều khiển điện thoại từ xa.'],['“Chỉ còn 3 phút”','Ép làm nhanh để bạn không kịp nghĩ.']],
S:['Cúp máy và không đọc OTP cho bất kỳ ai.','Tự gọi hotline in sau thẻ hoặc trên website chính thức của ngân hàng.','Chỉ cài ứng dụng từ App Store hoặc Google Play.','Nếu đã lộ OTP hoặc cài app lạ, khóa thẻ ngay qua hotline và đổi mật khẩu.']},
{nm:'Hồi chuông thứ ba',tg:'Cân não',num:'+84 3xx xxx xxx',type:'Người thân “gặp nạn” (có thể giả giọng bằng AI)',
L:[['Mẹ ơi, con đây, con bị tai nạn, con làm gãy tay người ta. Họ đang giữ con ở đây.',0],['Điện thoại con hỏng nên con mượn máy bạn gọi. Mẹ đừng gọi lại số con, không liên lạc được đâu.',1],['Tôi là người bị đâm xe. Muốn giải quyết êm thì chuyển 50 triệu bồi thường ngay, không tôi báo công an.',2],['Mẹ ơi cứu con, đừng nói với bố nhé, bố lo lắm. Mẹ chuyển nhanh giúp con!',3]],
F:[['Giọng khóc dồn dập','Giả cảm xúc để bạn mất bình tĩnh (có thể là AI giả giọng).'],['“Mượn máy bạn gọi”','Để bạn không gọi lại được số thật.'],['“Chuyển 50 triệu ngay”','Đòi tiền gấp qua tài khoản cá nhân lạ.'],['“Đừng nói với bố”','Cố cô lập bạn khỏi người giúp xác minh.']],
S:['Bình tĩnh cúp máy, gọi lại bằng số thật của người thân.','Hỏi câu chỉ người thật biết, hoặc dùng “từ khóa an toàn” của gia đình.','Liên hệ người thân khác để xác minh.','Không chuyển tiền khi chưa chắc chắn.']}];
var best=[0,0,0],stars=[0,0,0],R=null,ci=0;
function fmt(n){return Math.round(n).toLocaleString('vi-VN')}
/* ---------- levels ---------- */
function mk(){var h='';C.forEach(function(c,i){var lk=i>0&&stars[i-1]<1,st='';for(var k=0;k<3;k++)st+=k<stars[i]?'★':'<s>★</s>';
 h+='<button class="lv'+(lk?' lk':'')+'" data-i="'+i+'"'+(lk?' aria-disabled="true"':'')+'><div class="n">'+(lk?'<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>':i+1)+'</div><div><h3>'+c.nm+'</h3><small>'+(lk?'Cần 1 sao ở hồi trước':c.tg)+'</small></div><div class="st">'+st+'</div></button>'});
 $('lvs').innerHTML=h;[].forEach.call($('lvs').children,function(b){b.onclick=function(){var i=+b.dataset.i;if(i>0&&stars[i-1]<1){beep(150,.2);return}ci=i;start()}})}
function start(){B.dataset.cb=1;$('dg').style.opacity=0;$('rNum').textContent=C[ci].num;$('sRing').hidden=false;$('sCall').hidden=true;$('slots').innerHTML='<span>Chưa nghe máy</span>';hud0();go('play');beep(660,.2)}
function hud0(){$('mon').textContent='10.000.000đ';$('wl').style.width='100%';$('mi').style.width='0';$('mp').textContent='0%';$('sc').textContent='0';$('cb').textContent='x1'}
$('bNo').onclick=function(){go('lv');mk()};
/* ---------- play ---------- */
function dur(t){return Math.max(3200,t.length*62)}
$('bYes').onclick=function(){
 var c=C[ci],st=[],tt=0;c.L.forEach(function(l){st.push(tt);tt+=dur(l[0])});
 R={c:c,st:st,tt:tt,i:-1,hit:{},land:{},fa:0,fast:0,m:0,sc:0,cb:1,t0:performance.now(),ls:0,tm:0};
 $('cNum').textContent=c.num;$('wave').classList.remove('off');$('sRing').hidden=true;$('sCall').hidden=false;
 $('slots').innerHTML=c.F.map(function(){return '<span>? ? ?</span>'}).join('');upd();line(0);requestAnimationFrame(frame)};
function upd(){var r=R,m=Math.min(100,r.m);$('mi').style.width=m+'%';$('mp').textContent=Math.round(m)+'%';$('mb').classList.toggle('hot',m>=60);
 $('mon').textContent=fmt(10000000*(1-m/100))+'đ';$('wl').style.width=(100-m)+'%';$('sc').textContent=r.sc;$('cb').textContent='x'+r.cb;
 B.dataset.cb=r.cb;$('cfx').textContent='X'+r.cb;$('dg').style.opacity=Math.min(.85,m/100*.9);$('dg').classList.toggle('hot',m>=60)}
function shake(){var p=$('play');p.classList.remove('shk');void p.offsetWidth;p.classList.add('shk')}
function flash(k){var f=$('fl');f.className='fl';void f.offsetWidth;f.className='fl '+k;if(k==='r')shake()}
function pop(t,bad){var e=document.createElement('div');e.className='pop'+(bad?' bad':'');e.textContent=t;$('phone').appendChild(e);setTimeout(function(){e.remove()},1000)}
function land(i){var r=R;r.c.L.forEach(function(l,k){var f=l[1];if(f>=0&&k===i-2&&!r.hit[f]&&!r.land[f]){r.land[f]=1;r.m+=125/r.c.F.length;r.cb=1;flash('r');beep(160,.3);pop('−'+fmt(10000000*125/r.c.F.length/100)+'đ',1)}})}
function line(i){var r=R;if(!r)return;land(i);upd();if(r.m>=100){end('fail');return}
 if(i>=r.c.L.length){end('win');return}
 r.i=i;r.ls=performance.now();$('sub').textContent=r.c.L[i][0];
 var n=C.indexOf(r.c)+1;
 if(i===0&&!r.full&&!r.noFull){stopAu();var a=AU=new Audio('assets/nghe-cuoc-goi/audio/hoi'+n+'.mp3'),fail=function(){if(R!==r||r.full||r.noFull)return;r.noFull=1;stopAu();line(0)};
  a.onloadedmetadata=function(){a.play().then(function(){if(R!==r){a.pause();return}r.full=moc(n,r.c,a.duration);line(0)}).catch(fail)};a.onerror=fail;return}
 if(r.full){var T=r.full,to=T[i+1],ms=Math.max(0,(to-AU.currentTime)*1000),t=$('tmf');t.style.transition='none';t.style.transform='scaleX(1)';void t.offsetWidth;t.style.transition='transform '+ms+'ms linear';t.style.transform='scaleX(0)';
  var w=function(){if(R!==r||r.i!==i)return;if(AU.ended||AU.currentTime>=to-.05)line(i+1);else r.tm=setTimeout(w,80)};w();return}
 stopAu();var text=r.c.L[i][0],done=false;
 function bar(ms){var t=$('tmf');t.style.transition='none';t.style.transform='scaleX(1)';void t.offsetWidth;t.style.transition='transform '+ms+'ms linear';t.style.transform='scaleX(0)'}
 function next(){if(R===r&&r.i===i)line(i+1)}
 function noFile(){if(done||R!==r||r.i!==i)return;done=true;stopAu();
  if(ttsOn&&window.speechSynthesis){speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(text);u.lang='vi-VN';speechSynthesis.speak(u)}
  bar(dur(text));r.tm=setTimeout(next,dur(text))}
 if(window.speechSynthesis)speechSynthesis.cancel();
 AU=new Audio('assets/nghe-cuoc-goi/audio/hoi'+(C.indexOf(r.c)+1)+'-'+(i<9?'0':'')+(i+1)+'.mp3');
 AU.onloadedmetadata=function(){bar(AU.duration*1000)};AU.onended=next;AU.onerror=noFile;AU.play().catch(noFile)}
var AU=null;function stopAu(){if(AU){AU.onended=AU.onerror=AU.onloadedmetadata=null;AU.pause();AU=null}}
function frame(){if(!R)return;var e=performance.now()-R.t0,s=Math.floor(e/1000);$('cTime').textContent='0'+Math.floor(s/60)+':'+(s%60<10?'0':'')+(s%60);requestAnimationFrame(frame)}
function flag(){var r=R;if(!r)return;var fd=-1,fl=0;
 [r.i,r.i-1].forEach(function(k){if(k>=0&&fd<0){var f=r.c.L[k][1];if(f>=0&&!r.hit[f]&&!r.land[f]){fd=f;fl=k}}});
 if(fd>=0){var fast=fl===r.i&&performance.now()-r.ls<1800,pts=100*r.cb+(fast?50:0);r.sc+=pts;r.hit[fd]=1;if(fast)r.fast++;r.m=Math.max(0,r.m-8);
  var sl=$('slots').children[fd];sl.className='ok';sl.textContent=r.c.F[fd][0];pop('+'+pts+(fast?' Nhanh!':''));flash('g');beep(880,.15);r.cb=Math.min(3,r.cb+1);upd()}
 else{r.fa++;r.sc=Math.max(0,r.sc-50);r.cb=1;r.m+=6;pop('Nhầm rồi! −50',1);flash('r');beep(200,.25);upd();if(r.m>=100){clearTimeout(r.tm);end('fail')}}}
$('bFlag').onclick=flag;
$('bHang').onclick=function(){end(R&&Object.keys(R.hit).length?'win':'fail')};
function end(status){var r=R;if(!r)return;clearTimeout(r.tm);stopAu();R=null;if(window.speechSynthesis)speechSynthesis.cancel();$('wave').classList.add('off');B.dataset.cb=1;$('dg').style.opacity=0;
 if(status==='quit')return;
 var c=r.c,n=c.F.length,h=Object.keys(r.hit).length,win=status==='win'&&r.m<100,s=0;
 if(win){s=1;if(h/n>=.6)s=2;if(h===n&&r.fa<=1)s=3}
 var sc=r.sc+(win?Math.round((100-r.m)*5):0);best[ci]=Math.max(best[ci],sc);stars[ci]=Math.max(stars[ci],s);
 var sh='';for(var k=0;k<3;k++)sh+=k<s?'★':'<s>★</s>';
 var BD=[['Mắt đại bàng',h===n],['Bình tĩnh',win&&r.fa===0],['Phản xạ nhanh',r.fast>=Math.ceil(n/2)]].map(function(b){return '<span class="'+(b[1]?'on':'')+'">'+b[0]+'</span>'}).join('');
 var m=c.F.map(function(f,k){return '<div style="border-color:'+(r.hit[k]?'var(--g)':'var(--o)')+'"><b>'+f[0]+'</b> '+(r.hit[k]?'(đã bắt)':'(bỏ lỡ)')+'<br>'+f[1]+'</div>'}).join('');
 $('rs').innerHTML='<div class="card '+(win?'gr':'r')+'"><div class="big '+(win?'w':'f')+'">'+(win?'Bạn đã cúp máy an toàn':'Bạn đã chuyển tiền cho kẻ lừa')+'</div><p style="font-size:.88rem;color:var(--cream)">Người gọi thực chất là: <b>'+c.type+'</b></p><div class="stars" aria-label="'+s+' sao">'+sh+'</div><div class="hh"><div><b>'+fmt(sc)+'</b><span>Điểm</span></div><div><b>'+h+'/'+n+'</b><span>Dấu hiệu</span></div><div><b>'+fmt(10000000*(1-Math.min(100,r.m)/100))+'đ</b><span>Còn trong ví</span></div></div><div class="bd">'+BD+'</div></div><div class="card"><h3>Dấu hiệu trong cuộc gọi</h3><div class="mi">'+m+'</div></div><div class="card gr"><h3>Nếu gặp tình huống này, hãy làm gì</h3><ol>'+c.S.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol></div><div class="ctl"><button class="btn" id="again">Chơi lại</button>'+(ci<2&&stars[ci]>=1?'<button class="btn line" id="nxt">Hồi chuông tiếp theo</button>':'')+'<button class="btn line" id="bk">Chọn hồi chuông</button></div>';
 $('ov').classList.add('on');beep(win?990:140,.4);
 $('again').onclick=function(){$('ov').classList.remove('on');start()};
 if($('nxt'))$('nxt').onclick=function(){$('ov').classList.remove('on');ci++;start()};
 $('bk').onclick=function(){$('ov').classList.remove('on');mk();go('lv')}}
/* ---------- keyboard ---------- */
addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;if(e.composedPath().some(x=>x.matches&&x.matches('.tt-header,input,a,#box,#fab')))return;if($('ov').classList.contains('on'))return;
 if(scn==='title'){e.preventDefault();$('bGo').click()}
 else if(scn==='rules'){e.preventDefault();rn()}
 else if(scn==='ask'){e.preventDefault();$('aGo').click()}
 else if(scn==='play'){e.preventDefault();if(R)flag();else if(!$('sRing').hidden)$('bYes').click()}});
go('title');
})();
