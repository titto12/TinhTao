/* Trang "Lỡ bị lừa" – tinh-tao/assets/lo-bi-lua/lo-bi-lua.js
   Toàn bộ id sinh ra đều có tiền tố lbl- để không trùng với common.js / chatbot.js. */
(function(){
var $=function(i){return document.getElementById('lbl-'+i)};
var SP=/(?<=[.!?])\s+(?=\p{Lu})/u;
function capAll(){[].forEach.call(document.querySelectorAll('.lbl .lead,.lbl .sec>p,.lbl .rh p,.lbl .idle p,.lbl .fin>span,.lbl .inf p,.lbl .tl span'),function(e){if(e.classList.contains('cap'))return;e.classList.add('cap');e.innerHTML=e.innerHTML.split(SP).map(function(t){return '<span class="s">'+t+'</span>'}).join('')})}
var IC=['<path d="M12 3 22 20H2z"/><path d="M12 10v5M12 17.500v.5"/>','<rect x="2" y="6" width="20" height="13" rx="3"/><path d="M2 10h20M15 15h3"/>','<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>','<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'];
var CM=[['Thu thập và lưu bằng chứng','Lưu lại mọi bằng chứng và làm đơn tố giác gửi tới cơ quan công an nơi lưu trú.'],['Theo dõi thông tin lừa đảo','Cập nhật tình huống, dấu hiệu lừa đảo trực tuyến tại Cổng không gian mạng quốc gia (khonggianmang.vn).']];
var S=[
{k:'',tag:'Tình huống 1',t:'Vừa phát hiện bị lừa đảo',d:'5 hành động nhanh để dừng thiệt hại, chặn liên lạc và báo cho cơ quan chức năng.',sub:'Làm lần lượt 5 bước, ưu tiên bước 1 và 2 trong những phút đầu.',st:[['Dừng gửi tiền và chặn liên lạc','Không tiếp tục gửi tiền; chặn tất cả liên lạc từ kẻ lừa đảo.'],['Liên hệ ngân hàng ngay','Báo cáo lừa đảo với ngân hàng và tổ chức tài chính, yêu cầu họ dừng mọi giao dịch.'],['Thu thập bằng chứng, làm đơn tố giác','Lưu lại bằng chứng và làm đơn tố giác gửi tới cơ quan công an nơi lưu trú.'],['Cảnh báo gia đình và bạn bè','Kể cho người thân về trò lừa đảo này để họ đề phòng những chiêu trò tiếp theo.'],['Theo dõi thông tin lừa đảo','Cập nhật thông tin, tình huống, dấu hiệu lừa đảo trực tuyến tại khonggianmang.vn.']]},
{k:'o',tag:'Tình huống 2',t:'Đã lỡ chuyển tiền cho kẻ lừa đảo',d:'Hướng dẫn riêng cho 7 hình thức: thẻ, thẻ quà tặng, ngân hàng, ứng dụng, tiền điện tử, tiền mặt, chuyển khoản trái phép.',sub:'Chọn hình thức bạn đã dùng để chuyển tiền. Càng báo sớm, khả năng ngăn chặn càng cao.',tl:'Hình thức chuyển tiền',cm:CM,ch:[
['Thẻ tín dụng/ghi nợ',[['Liên hệ ngay ngân hàng của bạn','Báo cáo hành vi lừa đảo và yêu cầu ngân hàng dừng mọi giao dịch.']]],
['Thẻ quà tặng',[['Báo cho công ty phát hành thẻ','Báo cáo việc thẻ quà tặng bị lừa đảo cho công ty phát hành thẻ.']]],
['Chuyển tiền ngân hàng',[['Báo cho đơn vị chuyển tiền','Báo cáo với công ty chuyển khoản ngân hàng hoặc ngân hàng mà bạn đang sử dụng.']]],
['Ứng dụng chuyển tiền',[['Báo cho nhà cung cấp ứng dụng','Báo cáo với nhà cung cấp ứng dụng (người bán hoặc nhà phát triển), không phải cửa hàng ứng dụng.']]],
['Tiền điện tử',[['Báo cho nền tảng đã dùng để gửi tiền','Báo cáo cho nền tảng hoặc công ty bạn đã dùng. Lưu ý: tiền điện tử không thể thu hồi được.']]],
['Tiền mặt',[['Liên hệ Bưu điện hoặc dịch vụ chuyển phát','Nếu đã gửi tiền qua thư hoặc chuyển phát, hỏi xem họ có thể chặn gói hàng hay không.']]],
['Chuyển khoản trái phép',[['Báo ngay cho ngân hàng','Nếu kẻ lừa đảo chuyển tiền khi bạn không đồng ý, yêu cầu ngân hàng đóng băng tài khoản và giao dịch của bạn.']]]]},
{k:'y',tag:'Tình huống 3',t:'Bị lộ thông tin cá nhân',d:'4 bước khi tên, SĐT, email, địa chỉ, giấy tờ tùy thân của bạn bị rò rỉ do vi phạm dữ liệu.',sub:'Mục tiêu là không để kẻ gian dùng thông tin của bạn thêm lần nữa.',st:[['Báo vi phạm dữ liệu','Báo cáo vi phạm dữ liệu cho các tổ chức tài chính của bạn.'],['Tạo mật khẩu mới mạnh hơn','Dùng mật khẩu chưa từng dùng trước đây. Nếu mật khẩu bị lộ còn dùng ở nơi khác, đổi luôn ở đó.'],['Coi chừng liên lạc đáng ngờ','Chặn hoặc không trả lời người lạ, không bấm vào liên kết đáng nghi.'],['Theo dõi chặt chẽ tài khoản ngân hàng','Kiểm tra thường xuyên để phát hiện giao dịch bất thường.']]},
{k:'g',tag:'Tình huống 4',t:'Kẻ gian truy cập máy tính hoặc điện thoại',d:'Kẻ gian giả danh nhà mạng, xin quyền truy cập rồi cài virus đánh cắp mật khẩu và thông tin tài chính.',sub:'Thường là kẻ giả làm nhà cung cấp Internet/điện thoại, nói bạn có sự cố kỹ thuật để xin quyền truy cập thiết bị. Chọn thiết bị bị truy cập.',tl:'Thiết bị bị truy cập',ch:[
['Máy tính',[['Cập nhật phần mềm bảo mật và quét virus','Cập nhật phần mềm bảo mật rồi quét virus toàn bộ máy.'],['Xóa mọi thứ bị xác định có vấn đề','Xóa tất cả tệp, phần mềm mà phần mềm bảo mật báo là có vấn đề.'],['Đặt lại mật khẩu','Đặt lại mật khẩu của bạn sau khi đã dọn sạch máy.']]],
['Điện thoại',[['Báo nhà cung cấp dịch vụ điện thoại','Báo cáo sự việc với nhà mạng của bạn.'],['Cập nhật phần mềm bảo mật và quét virus','Cập nhật phần mềm bảo mật rồi quét virus.'],['Đổi mật khẩu hoặc mã PIN','Thay mật khẩu hoặc mã PIN của bạn.'],['Chặn cuộc gọi lừa đảo','Chặn số gọi lừa đảo và xem xét thay đổi số điện thoại của mình.'],['Nhờ chuyên gia CNTT kiểm tra','Có thể nhờ chuyên gia công nghệ thông tin kiểm tra trực tiếp thiết bị.']]]]}];
var cur=-1,ch=0,done={},rdy=false,md=$('md'),cards=$('cards');
function openM(){md.style.setProperty('--c',$('sc').style.getPropertyValue('--c'));md.classList.add('on');document.body.style.overflow='hidden';md.scrollTop=0;$('mx').focus()}
function closeM(){if(!md.classList.contains('on'))return;md.classList.remove('on');document.body.style.overflow=''}
function fin(){var s=S[cur];$('scb').innerHTML='<div class="scn"><div class="radar"><i style="animation:none"></i></div><p>Đã quét xong: '+s.t+'</p><button class="btn" id="lbl-ro" type="button">Mở lại phác đồ</button></div>';$('ro').onclick=openM}
$('mx').onclick=closeM;md.addEventListener('click',function(e){if(e.target===md)closeM()});addEventListener('keydown',function(e){if(e.key==='Escape')closeM()});
cards.innerHTML=S.map(function(s,i){return '<article class="cd '+s.k+'" data-i="'+i+'"><div class="top"><span class="pill">'+s.tag+'</span><span class="grip" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><circle cx="9" cy="6" r="2"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="9" cy="18" r="2"/><circle cx="15" cy="18" r="2"/></svg></span></div><div class="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="'+(s.k==='y'?'#FFC80A':'#fff')+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+IC[i]+'</svg></div><h2>'+s.t+'</h2><p>'+s.d+'</p><button class="go" type="button">Kéo thẻ này ↓</button></article>'}).join('');
function idle(){$('sc').classList.remove('has');$('scb').innerHTML='<div class="idle"><div class="radar"><i></i></div><div><h3>Kéo thẻ tình huống vào đây để quét phác đồ</h3><p>Hoặc bấm nút “Kéo thẻ này” trên thẻ. Khi quét xong, phác đồ sẽ hiện toàn màn hình.</p></div></div>'}
function flow(n){[].forEach.call($('flow').querySelectorAll('span'),function(s,i){s.classList.toggle('on',i===n)})}
function scan(i){if(i===cur&&rdy){openM();return}cur=i;ch=0;rdy=false;var s=S[i];
 [].forEach.call(cards.children,function(c,k){c.classList.toggle('sel',k===i)});
 var sc=$('sc');sc.className='sc has';sc.style.setProperty('--c',s.k==='o'?'var(--o)':s.k==='y'?'var(--y)':s.k==='g'?'var(--g)':'#ff4d3d');
 $('scb').innerHTML='<div class="scn"><div class="radar"><i></i></div><p>Đang quét: '+s.t+'</p><div class="bar"><i></i></div></div><div class="ln"></div>';flow(1);
 sc.scrollIntoView({block:'center',behavior:'smooth'});
 setTimeout(function(){if(cur===i){res();flow(2);rdy=true;fin();openM()}},1500)}
function items(){var s=S[cur];return s.ch?s.ch[ch][1].concat(s.cm||[]):s.st}
function key(){return cur+'-'+ch}
function res(){var s=S[cur],it=items(),k=key(),d=done[k]=done[k]||{};
 var tabs=s.ch?'<div class="tabs" role="tablist" aria-label="'+(s.tl||'Lựa chọn')+'">'+s.ch.map(function(c,j){return '<button role="tab" aria-selected="'+(j===ch)+'" data-j="'+j+'">'+c[0]+'</button>'}).join('')+'</div>':'';
 var cnt=Object.keys(d).length;
 $('mb').innerHTML='<div class="res" style="--c:'+getComputedStyle($('sc')).getPropertyValue('--c')+';--t:'+(s.k==='y'?'#05070D':'#fff')+'"><div class="rh"><div><h3>'+s.t+'</h3><p>'+s.sub+'</p></div><div class="ring" aria-label="Tiến độ"><svg viewBox="0 0 84 84"><circle class="bg" cx="42" cy="42" r="36"/><circle class="fg" id="lbl-fg" cx="42" cy="42" r="36"/></svg><b id="lbl-pc">'+cnt+'/'+it.length+'</b></div></div>'+tabs+'<ol class="tl" id="lbl-tl">'+it.map(function(x,j){var t=s.ch?x[1]:x[1];var h=s.ch?x[0]:x[0];return '<li tabindex="0" role="checkbox" aria-checked="'+!!d[j]+'" class="'+(d[j]?'ok':'')+'" data-j="'+j+'"><div class="n">'+(d[j]?'✓':j+1)+'</div><div><b>'+h+'</b><span>'+t+'</span></div></li>'}).join('')+'</ol><div class="fin"><span>Bấm vào từng bước để đánh dấu đã làm. Khẩn cấp (vừa bị lừa và biết nơi đối tượng đang ở): gọi ngay <b>113</b>. Cần trình báo? Xem địa chỉ và hồ sơ cần mang theo ở bên dưới.</span><button class="btn line" id="lbl-rs">Chọn tình huống khác</button></div></div>';
 $('fg').style.strokeDashoffset=226*(1-cnt/it.length);capAll();
 [].forEach.call($('mb').querySelectorAll('.tabs button'),function(b){b.onclick=function(){ch=+b.dataset.j;res()}});
 [].forEach.call($('tl').children,function(li){var f=function(){var j=+li.dataset.j,dd=done[k];if(dd[j])delete dd[j];else dd[j]=1;li.classList.toggle('ok',!!dd[j]);li.setAttribute('aria-checked',!!dd[j]);li.querySelector('.n').textContent=dd[j]?'✓':j+1;var c=Object.keys(dd).length;$('pc').textContent=c+'/'+it.length;$('fg').style.strokeDashoffset=226*(1-c/it.length)};li.onclick=f;li.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}});
 $('rs').onclick=function(){closeM();cur=-1;rdy=false;[].forEach.call(cards.children,function(c){c.classList.remove('sel')});idle();flow(0);cards.scrollIntoView({behavior:'smooth',block:'center'})}}
[].forEach.call(cards.querySelectorAll('.go'),function(b){b.onclick=function(){scan(+b.closest('.cd').dataset.i)}});
/* drag */
var g=null;
cards.addEventListener('pointerdown',function(e){var c=e.target.closest('.cd');if(!c||e.target.closest('.go')||e.button>0)return;if(e.pointerType==='touch'&&!e.target.closest('.grip'))return;
 var sx=e.clientX,sy=e.clientY,started=false,r=c.getBoundingClientRect();
 function mv(ev){if(!started){if(Math.abs(ev.clientX-sx)+Math.abs(ev.clientY-sy)<8)return;started=true;g=c.cloneNode(true);g.className+=' ghost';g.classList.remove('sel');$('root').appendChild(g);c.classList.add('drag')}
  g.style.left=(ev.clientX-120)+'px';g.style.top=(ev.clientY-40)+'px';var b=$('sc').getBoundingClientRect();$('sc').classList.toggle('hot',ev.clientX>b.left&&ev.clientX<b.right&&ev.clientY>b.top-30&&ev.clientY<b.bottom+30);ev.preventDefault()}
 function up(ev){removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
  if(started){var hot=$('sc').classList.contains('hot');$('sc').classList.remove('hot');c.classList.remove('drag');g.remove();g=null;if(hot)scan(+c.dataset.i)}}
 addEventListener('pointermove',mv,{passive:false});addEventListener('pointerup',up);addEventListener('pointercancel',up)});
cards.addEventListener('dragstart',function(e){e.preventDefault()});
var K=[['Giấy tờ cá nhân',[['Chứng minh nhân dân/Căn cước công dân','Bản chính và bản sao công chứng.']]],
['Giao dịch tài chính',[['Biên lai chuyển tiền','Biên lai tại ngân hàng, cây ATM.'],['Sao kê tài khoản ngân hàng','Có giao dịch chuyển tiền cho đối tượng.'],['Lịch sử giao dịch ví điện tử','MoMo, ZaloPay, VNPay… in ra hoặc chụp màn hình.'],['Số tài khoản và tên chủ tài khoản nhận','Thông tin tài khoản ngân hàng bạn đã chuyển tiền vào.']],1],
['Giao tiếp, liên lạc',[['Tin nhắn SMS, Zalo, Messenger, Viber…','In ra hoặc xuất file; phải thể hiện rõ số điện thoại/tài khoản của đối tượng, nội dung thỏa thuận, hứa hẹn và yêu cầu chuyển tiền.'],['Email trao đổi','Lưu toàn bộ email trao đổi với đối tượng.'],['Ghi âm cuộc gọi (nếu có)','Ghi âm không trái pháp luật nếu bạn là một bên tham gia cuộc nói chuyện và phục vụ việc bảo vệ quyền lợi chính đáng của mình.'],['Lịch sử cuộc gọi từ nhà mạng','Dùng để đối chiếu các cuộc gọi với đối tượng.']],1],
['Danh tính đối tượng',[['Số điện thoại của đối tượng','Ghi lại tất cả số đối tượng đã dùng.'],['Ảnh chụp profile mạng xã hội','Facebook, Zalo và các tài khoản đối tượng dùng để liên lạc.'],['Ảnh giấy tờ đối tượng đã gửi','Chứng minh thư, giấy tờ xe, giấy tờ nhà đất… (dù có thể là giả).']],1],
['Bằng chứng khác',[['Hợp đồng, giấy tờ giả','Những giấy tờ đối tượng đưa cho bạn (nếu có).'],['Lời khai người làm chứng','Nếu có người cùng chứng kiến sự việc.']]]];
var kd={},kc=0;
function kcount(){var t=0,c=0;K.forEach(function(g,a){t+=g[1].length;c+=Object.keys(kd[a]||{}).length});return[c,t]}
function kit(){var g=K[kc],d=kd[kc]=kd[kc]||{},ct=kcount();
 $('kbb').innerHTML='<div class="res" style="--c:var(--y);--t:#05070D"><div class="rh"><div><h3>Chuẩn bị hồ sơ trình báo</h3><p>'+(g[2]?'Nhóm bằng chứng về hành vi lừa đảo: QUAN TRỌNG NHẤT.':'Chuẩn bị càng nhiều càng tốt trước khi đến cơ quan công an.')+'</p></div><div class="ring" aria-label="Tiến độ"><svg viewBox="0 0 84 84"><circle class="bg" cx="42" cy="42" r="36"/><circle class="fg" id="lbl-kfg" cx="42" cy="42" r="36"/></svg><b id="lbl-kpc">'+ct[0]+'/'+ct[1]+'</b></div></div><div class="tabs" role="tablist" aria-label="Nhóm hồ sơ">'+K.map(function(x,j){return '<button role="tab" aria-selected="'+(j===kc)+'" data-j="'+j+'">'+x[0]+'</button>'}).join('')+'</div><ol class="tl" id="lbl-ktl">'+g[1].map(function(x,j){return '<li tabindex="0" role="checkbox" aria-checked="'+!!d[j]+'" class="'+(d[j]?'ok':'')+'" data-j="'+j+'"><div class="n">'+(d[j]?'✓':j+1)+'</div><div><b>'+x[0]+'</b><span>'+x[1]+'</span></div></li>'}).join('')+'</ol></div>';
 $('kfg').style.strokeDashoffset=226*(1-ct[0]/ct[1]);capAll();
 [].forEach.call($('kbb').querySelectorAll('.tabs button'),function(b){b.onclick=function(){kc=+b.dataset.j;kit()}});
 [].forEach.call($('ktl').children,function(li){var f=function(){var j=+li.dataset.j,dd=kd[kc];if(dd[j])delete dd[j];else dd[j]=1;li.classList.toggle('ok',!!dd[j]);li.setAttribute('aria-checked',!!dd[j]);li.querySelector('.n').textContent=dd[j]?'✓':j+1;var c=kcount();$('kpc').textContent=c[0]+'/'+c[1];$('kfg').style.strokeDashoffset=226*(1-c[0]/c[1])};li.onclick=f;li.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}})}
var mq=$('mq');[].slice.call(mq.children).forEach(function(c){var d=c.cloneNode(true);d.classList.add('dup');d.setAttribute('aria-hidden','true');mq.appendChild(d)});
var bd=$('where'),tp=0,cp=0,to=0,co=0,run=false,rmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
function meas(){var r=bd.getBoundingClientRect(),vh=innerHeight;tp=Math.max(-1,Math.min(1,(r.top+r.height/2-vh/2)/(vh/2+r.height/2)));to=Math.max(0,Math.min(1,(vh-r.top)/(vh*.6)));if(rmo){co=to;draw();return}if(!run){run=true;requestAnimationFrame(step)}}
function draw(){bd.style.setProperty('--p',cp.toFixed(4));bd.style.opacity=(co*co*(3-2*co)).toFixed(3)}
function step(){cp+=(tp-cp)*.1;co+=(to-co)*.1;draw();if(Math.abs(tp-cp)>.0004||Math.abs(to-co)>.002)requestAnimationFrame(step);else run=false}
addEventListener('scroll',meas,{passive:true});addEventListener('resize',meas);meas();


kit();
function fitLead(){var l=document.querySelector('.lbl .lead'),s=l&&l.querySelector('.s');if(!s)return;l.classList.add('one');l.style.fontSize='16px';var av=innerWidth-l.getBoundingClientRect().left-24,w=s.getBoundingClientRect().width,f=Math.min(16,16*av/w);if(f<11){l.classList.remove('one');l.style.fontSize=''}else l.style.fontSize=f.toFixed(2)+'px'}
function fitH1(){var h=document.querySelector('.lbl h1'),a=h&&h.querySelector('.l1'),c=h&&h.querySelector('.l2');if(!a||!c)return;h.classList.remove('free');h.style.fontSize='51.2px';var av=h.getBoundingClientRect().width,w=Math.max(a.getBoundingClientRect().width,c.getBoundingClientRect().width),f=Math.min(51.2,51.2*av/w);if(f<22){h.classList.add('free');h.style.fontSize=''}else h.style.fontSize=(Math.floor(f*10)/10)+'px'}
function fitAll(){fitH1();fitLead()}
idle();capAll();fitAll();addEventListener('resize',fitAll);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitAll);
})();
