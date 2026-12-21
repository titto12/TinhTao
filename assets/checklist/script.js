(()=>{
if(!document.querySelector('.pc'))return;
const $=s=>document.querySelector(s),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function toast(m){const t=$('#pc-toast');t.textContent=m;t.classList.add('s');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('s'),2600)}
function prog(el){const r=el.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight),0,1)}
/* WHY */
const c3=[...document.querySelectorAll('.c3')];
/* CHECKLIST */
const Q=[
["Bạn đã xác minh danh tính người nhận tiền chưa?","Kiểm tra người nhận có đúng là cá nhân, tổ chức hoặc đơn vị mà bạn đang giao dịch hay không.","Không chỉ tin vào tên hiển thị, ảnh đại diện hoặc tài khoản tự xưng. Hãy đối chiếu thông tin người thụ hưởng với nguồn đáng tin cậy."],
["Bạn đã xác minh thông tin qua kênh chính thức chưa?","Đối chiếu lời đề nghị với website, số điện thoại hoặc kênh liên hệ chính thức của tổ chức.","Nếu có người tự xưng là nhân viên ngân hàng hoặc cơ quan chức năng, hãy chủ động tìm số liên hệ chính thức để gọi lại."],
["Bạn có đang bị thúc ép phải chuyển tiền ngay lập tức không?","Cảnh giác với lời đe dọa, gây áp lực hoặc yêu cầu xử lý giao dịch trong thời gian rất ngắn.","Hãy dừng lại. Không để nỗi sợ, sự hoảng loạn hay lời hứa hẹn khiến bạn bỏ qua bước xác minh."],
["Bạn đã kiểm tra đường link và nguồn gửi thông tin chưa?","Kiểm tra tên miền, địa chỉ website, tài khoản gửi tin nhắn và dấu hiệu giả mạo.","Không truy cập đường link lạ hoặc cài ứng dụng từ nguồn không đáng tin cậy. Tự tìm website chính thức thay vì bấm vào đường dẫn được gửi."],
["Bạn có đang bị yêu cầu cung cấp mật khẩu, mã OTP hoặc thông tin bảo mật không?","Không chia sẻ mật khẩu, mã OTP, mã PIN hoặc thông tin xác thực cho bất kỳ ai.","Không đọc mã OTP cho người khác, không nhập mã vào trang web không rõ nguồn gốc và không gửi ảnh chụp màn hình chứa thông tin bảo mật."],
["Bạn đã kiểm chứng nội dung giao dịch từ một nguồn độc lập chưa?","Chủ động liên hệ người thân, tổ chức liên quan hoặc đơn vị chính thức bằng thông tin liên hệ đáng tin cậy.","Nếu nhận được yêu cầu chuyển tiền từ người quen qua mạng, hãy gọi trực tiếp bằng số điện thoại bạn đã lưu trước đó để xác nhận."],
["Bạn đã hiểu rõ mục đích, số tiền và người thụ hưởng chưa?","Kiểm tra kỹ nội dung chuyển khoản, số tài khoản, số tiền và lý do giao dịch.","Không chuyển tiền đặt cọc, phí kích hoạt, phí nhận thưởng hoặc phí rút tiền khi chưa xác minh rõ ràng tính hợp pháp của yêu cầu."]];
const done=Q.map(()=>false),open=Q.map(()=>false);let cur=0,tm;
function render(){
 const [t,i,g]=Q[cur],n=done.filter(Boolean).length;
 $('#q').innerHTML=`<div class="num">0${cur+1}</div><h3>${t}</h3><div class="info">${i}</div><button class="chk ${done[cur]?'done':''}" id="ck">Tôi đã kiểm tra${done[cur]?' ✓':''}</button><button class="ex" id="ex">XEM HƯỚNG DẪN ${open[cur]?'－':'＋'}</button><div class="gd ${open[cur]?'open':''}">${g}</div>`;
 $('#dots').innerHTML=Q.map((_,k)=>`<button class="${done[k]?'ok':''} ${k==cur?'cur':''}" data-k="${k}">${done[k]?'✓':'0'+(k+1)}</button>`).join('');
 $('#pc').textContent=n+'/7';$('#pb').style.width=n/7*100+'%';
 const s=$('#st');s.className='st'+(n==7?' full':'');
 s.innerHTML=n==0?'<b>Bạn chưa hoàn thành checklist</b><span>Hãy kiểm tra lần lượt 7 nội dung. Nếu phát hiện dấu hiệu bất thường, hãy dừng giao dịch và xác minh qua kênh chính thức.</span>':n<7?`<b>Bạn còn ${7-n} mục chưa đánh dấu</b><span>Hãy kiểm tra lần lượt các nội dung còn lại. Nếu phát hiện dấu hiệu bất thường, hãy dừng giao dịch và xác minh qua kênh chính thức.</span>`:'<b>Bạn đã hoàn thành 7 mục tự kiểm tra</b><span>Bạn đã đánh dấu đủ 7 nội dung. Điều này không bảo đảm giao dịch an toàn tuyệt đối. Chỉ thực hiện khi đã xác minh đầy đủ và không còn dấu hiệu bất thường.</span>';
 $('#ck').onclick=()=>{done[cur]=!done[cur];render();};
 $('#ex').onclick=()=>{open[cur]=!open[cur];render()};
 document.querySelectorAll('#dots button').forEach(b=>b.onclick=()=>{cur=+b.dataset.k;render()});
}
$('#pv').onclick=()=>{cur=Math.max(0,cur-1);render()};$('#nx').onclick=()=>{cur=Math.min(6,cur+1);render()};render();
/* RISK */
const I=['<circle cx="12" cy="13" r="7"/><path d="M12 9v4l2 2M5 4L3 6M19 4l2 2"/>','<path d="M6 18a6 6 0 0112 0zM4 21h16M12 3v2M4.500 6l1.500 1.500M19.500 6L18 7.500"/>','<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>','<rect x="2" y="6" width="20" height="12" rx="1"/><circle cx="12" cy="12" r="3"/><path d="M5 9v.01M19 15v.01"/>','<path d="M3 11h18M6 11l2-7h8l2 7M5 21l2-6h10l2 6zM9 13h6"/>','<path d="M10 14a4 4 0 005.700 0l3-3a4 4 0 00-5.700-5.700l-1 1M14 10a4 4 0 00-5.700 0l-3 3a4 4 0 005.700 5.700l1-1"/>'];
const R=["Bị thúc ép chuyển tiền ngay, không có thời gian xác minh","Bị đe dọa khóa tài khoản, bắt giữ hoặc gây hậu quả nếu không chuyển tiền","Bị yêu cầu cung cấp mật khẩu, mã OTP, mã PIN hoặc thông tin bảo mật","Phải nộp phí trước để nhận thưởng, nhận việc hoặc rút tiền","Được yêu cầu chuyển tiền vào tài khoản cá nhân không rõ danh tính","Đường link, ứng dụng hoặc người liên hệ không thể xác minh nguồn gốc"];
const hit=R.map(()=>false),seen=R.map(()=>false);let ri=0;
$('#rw').innerHTML=R.map((t,k)=>`<div class="rc" data-k="${k}"><div class="ic"><svg viewBox="0 0 24 24">${I[k]}</svg></div><div><h3>${t}</h3><small>Bấm nếu bạn từng gặp</small></div><span class="no">0${k+1}</span></div>`).join('');
$('#pls').innerHTML=R.map((_,k)=>`<i data-k="${k}"></i>`).join('');
const rcs=[...document.querySelectorAll('.rc')],pl=[...document.querySelectorAll('#pls i')];
rcs.forEach(c=>c.onclick=()=>{const k=+c.dataset.k;hit[k]=!hit[k];upR()});
function goR(k){const el=$('#rp');window.scrollTo({top:el.getBoundingClientRect().top+scrollY+(k+.5)/6*(el.offsetHeight-innerHeight)+0.5*innerHeight*0,behavior:'smooth'})}
pl.forEach(p=>p.onclick=()=>goR(+p.dataset.k));
$('#skip').onclick=()=>{ri<5?goR(ri+1):$('#stop').scrollIntoView({behavior:'smooth'})};
function upR(){seen[ri]=true;rcs.forEach((c,k)=>{c.classList.toggle('show',k==ri);c.classList.toggle('hit',hit[k])});pl.forEach((p,k)=>{p.className=(hit[k]?'v ':'')+(k==ri?'cur':'')});
 const n=hit.filter(Boolean).length;$('#skip').style.display=hit[ri]?'none':'block';$('#rh').textContent=hit[ri]?(ri==5?`Bạn từng gặp ${n}/6 dấu hiệu — hãy dừng lại và xác minh trước khi chuyển tiền.`:'Cuộn chuột để tiếp tục'):''}
/* SCROLL */
function onS(){
 const p=prog($('#why'));const st=p<.2?-1:p<.4?0:p<.6?1:p<.8?2:3;
 c3.forEach((c,k)=>c.classList.toggle('lit',st==3||st==k));
 const sp=prog($('#stop')),sr=$('#stop').getBoundingClientRect().top;
 [sr<innerHeight*.4,sp>.2,sp>.25,sp>.5,sp>.55].forEach((v,k)=>document.querySelectorAll('.sv')[k].classList.toggle('on',v));
 const r=clamp(Math.floor(prog($('#rp'))*6),0,5);if(r!=ri||!seen[r]){ri=r;upR()}
}
addEventListener('scroll',onS,{passive:true});onS();
/* SHEET */
const L=["Xác minh danh tính người nhận.","Kiểm tra nguồn thông tin chính thức.","Nhận diện áp lực chuyển tiền gấp.","Kiểm tra đường link và nguồn gửi.","Không chia sẻ OTP, mật khẩu.","Kiểm chứng qua nguồn độc lập.","Kiểm tra mục đích và người thụ hưởng."],FT='DỪNG LẠI 5 GIÂY – KIỂM TRA TRƯỚC KHI CHUYỂN TIỀN';
$('#sheet2').innerHTML='<h4>◉ TỈNH TÁO</h4><h5>7 ĐIỀU CẦN KIỂM TRA TRƯỚC KHI CHUYỂN TIỀN</h5>'+L.map(t=>`<div>${t}</div>`).join('')+`<footer>${FT}</footer>`;
/* SHARE */
document.querySelectorAll('.pc [data-share]').forEach(b=>b.addEventListener('click',share));
async function share(){
 const d={title:'Tỉnh Táo – Checklist trước khi chuyển tiền',text:'Dừng lại 5 giây! 7 câu hỏi cần tự kiểm tra trước khi chuyển tiền để không bị lừa đảo trực tuyến.'};
 if(location.protocol.startsWith('http'))d.url=location.href;
 try{if(navigator.share){await navigator.share(d);return}}catch(e){if(e.name=='AbortError')return}
 const txt=d.text+(d.url?'\n'+d.url:'');
 try{await navigator.clipboard.writeText(txt);toast('Đã sao chép nội dung chia sẻ — hãy dán cho bạn bè!')}
 catch(e){const a=document.createElement('textarea');a.value=txt;document.body.append(a);a.select();document.execCommand('copy');a.remove();toast('Đã sao chép nội dung chia sẻ!')}
}

/* HIỆU ỨNG CHUYỂN PHẦN KHI CUỘN */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 // [phần tử chuyển động, khung dùng để đo vị trí, độ trễ]
 const items=[['.hero .hw','.hero'],['.pin .wrap','.pin'],['.cl .wrap','.cl'],
  ['.rk .head .tx','.rk .head'],['.rk .head .alert','.rk .head',.12],['.rp .rs','.rp'],
  ['.stop .sb','.stop'],['.end .dl','.end .dl'],['.end .msg','.end .msg']]
  .map(([a,b,d=0])=>({el:$('.pc '+a),box:$('.pc '+b),d,y:0}))
  .filter(o=>o.el&&o.box);
 items.forEach(o=>o.el.classList.add('fx'));
 let waiting=false;
 const paint=()=>{
  waiting=false;
  const vh=innerHeight;
  items.forEach(o=>{
   const r=o.box.getBoundingClientRect(),own=o.box===o.el?o.y:0;
   const top=r.top-own,bottom=r.bottom-own;
   const inn=clamp((vh-top)/Math.min(vh*.6,r.height)-o.d,0,1-o.d)/(1-o.d);
   const out=clamp((bottom-vh*.1)/(vh*.55),0,1);
   o.y=(1-inn)*90-(1-out)*50;
   o.el.style.opacity=Math.min(inn,out).toFixed(3);
   o.el.style.transform=`translate3d(0,${o.y.toFixed(1)}px,0)`;
  });
 };
 const ask=()=>{if(!waiting){waiting=true;requestAnimationFrame(paint)}};
 addEventListener('scroll',ask,{passive:true});
 addEventListener('resize',ask);
 paint();
}
})();
