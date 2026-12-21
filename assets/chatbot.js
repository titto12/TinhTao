(()=>{
// Sửa đường dẫn theo website của bạn
const LINKS={game:"that-hay-lua.html",guide:"checklist.html"};
// [chủ đề, từ khóa, [hỏi|đáp, ...]]
const DATA=[
["Giả danh ngân hàng","ngân hàng,otp,khóa tài khoản,giao dịch bất thường,xác minh,mã pin,mật khẩu,mã xác thực",["Có người gọi yêu cầu cung cấp OTP thì sao?|Không cung cấp OTP cho người gọi. Hãy ngắt cuộc gọi và liên hệ ngân hàng qua hotline chính thức để xác minh.","Ngân hàng có yêu cầu cung cấp mật khẩu không?|Không chia sẻ mật khẩu, mã PIN, OTP hoặc thông tin xác thực cho người khác.","Tôi nhận được link cập nhật thông tin ngân hàng?|Không nhấn vào link đáng ngờ. Hãy truy cập ứng dụng hoặc website chính thức của ngân hàng để kiểm tra.","Tài khoản bị báo khóa thì phải làm gì?|Không làm theo hướng dẫn từ số lạ. Chủ động liên hệ ngân hàng qua kênh chính thức."]],
["Tuyển dụng, việc làm online","tuyển dụng,việc nhẹ lương cao,cộng tác viên,ctv,nạp tiền,nhiệm vụ,hoa hồng,việc làm",["Việc online yêu cầu nạp tiền trước có đáng tin không?|Đây là dấu hiệu cảnh báo. Không chuyển tiền để kích hoạt tài khoản hoặc nhận nhiệm vụ khi chưa xác minh được doanh nghiệp.","Nhà tuyển dụng yêu cầu đóng phí hồ sơ?|Hãy kiểm tra doanh nghiệp và thông tin tuyển dụng. Cảnh giác với yêu cầu chuyển phí vào tài khoản cá nhân.","Làm nhiệm vụ nhận hoa hồng có thật không?|Có những công việc trực tuyến hợp pháp, nhưng mô hình yêu cầu nạp tiền liên tục để nhận hoa hồng hoặc rút tiền có nguy cơ lừa đảo.","Tôi đã nạp tiền nhưng không rút được?|Dừng chuyển tiền, lưu lại bằng chứng giao dịch và liên hệ ngân hàng để được hỗ trợ."]],
["Tình cảm, mạo danh người quen","người yêu,vay tiền,gửi quà,bạn bè,bạn thân,mạo danh,facebook,người quen",["Người yêu online nhờ chuyển tiền nhận quà?|Cần cảnh giác với chiêu trò lừa đảo tình cảm kết hợp yêu cầu đóng phí vận chuyển hoặc thông quan. Hãy xác minh độc lập trước khi chuyển tiền.","Bạn thân nhắn tin vay tiền gấp?|Gọi điện trực tiếp qua số điện thoại đã lưu để xác minh danh tính trước khi chuyển tiền.","Người quen nhắn tin từ tài khoản lạ?|Không vội tin. Hãy liên hệ qua một kênh khác mà bạn đã xác thực.","Người yêu trên mạng hứa hẹn gửi tiền từ nước ngoài?|Không cung cấp thông tin tài khoản, OTP hoặc đóng phí để nhận tiền khi chưa xác minh được nguồn gửi."]],
["Mua sắm, giao hàng","đơn hàng,shipper,giao hàng,phí vận chuyển,hoàn tiền,mã qr,mua sắm",["Shipper gửi link yêu cầu thanh toán phí?|Không vội nhấn link. Hãy kiểm tra mã vận đơn trên ứng dụng hoặc website chính thức của đơn vị vận chuyển.","Tôi nhận được thông báo đơn hàng bị hoàn?|Chủ động kiểm tra trạng thái đơn hàng trên nền tảng đã đặt mua.","Có người yêu cầu quét mã QR để nhận hoàn tiền?|Không quét mã QR không rõ nguồn gốc. Xác minh với cửa hàng hoặc nền tảng bán hàng trước.","Tôi đã nhập thông tin thẻ vào link lạ?|Liên hệ ngay ngân hàng để yêu cầu hỗ trợ khóa thẻ hoặc ngăn chặn giao dịch nếu cần."]],
["Trúng thưởng, khuyến mãi","trúng thưởng,nhận quà,iphone,giải thưởng,phí nhận giải,khuyến mãi",["Tôi được thông báo trúng thưởng nhưng chưa từng tham gia?|Đây là dấu hiệu đáng ngờ. Hãy kiểm tra chương trình trên kênh chính thức của đơn vị tổ chức.","Muốn nhận thưởng phải đóng phí?|Không chuyển tiền chỉ vì lời hứa nhận thưởng. Cần xác minh thể lệ và đơn vị tổ chức.","Link nhận quà có yêu cầu nhập CCCD?|Không cung cấp thông tin cá nhân trên website chưa được xác minh.","Có người gọi thông báo trúng thưởng?|Không cung cấp OTP, thông tin ngân hàng hoặc chuyển tiền theo hướng dẫn qua điện thoại."]],
["Giả danh cơ quan chức năng","công an,tòa án,viện kiểm sát,điều tra,rửa tiền,vụ án,triệu tập,bắt giữ",["Có người tự xưng công an gọi yêu cầu chuyển tiền?|Ngắt cuộc gọi và không chuyển tiền. Chủ động liên hệ cơ quan công an qua kênh chính thức để xác minh.","Họ nói tài khoản của tôi liên quan đến vụ án?|Không cung cấp thông tin tài khoản, OTP hoặc làm theo hướng dẫn chuyển tiền để chứng minh vô tội.","Họ gửi giấy triệu tập qua Zalo?|Không vội tin tài liệu nhận qua tài khoản lạ. Hãy xác minh trực tiếp với cơ quan có thẩm quyền.","Tôi bị đe dọa bắt giữ qua điện thoại?|Giữ bình tĩnh, không làm theo yêu cầu chuyển tiền hoặc cung cấp dữ liệu cá nhân. Liên hệ cơ quan công an để xác minh."]],
["Đầu tư tài chính","đầu tư,chứng khoán,tiền ảo,lợi nhuận,telegram,ai trading",["Có người cam kết lợi nhuận 30% mỗi tuần?|Cam kết lợi nhuận cao và chắc chắn là dấu hiệu rủi ro. Không chuyển tiền khi chưa xác minh tính pháp lý và hoạt động của đơn vị.","Nhóm đầu tư Telegram có đáng tin không?|Không đánh giá độ tin cậy chỉ qua ảnh chụp lợi nhuận hoặc lời chứng thực trong nhóm.","Tôi được mời nạp tiền để mở khóa rút tiền?|Không chuyển thêm tiền. Đây là dấu hiệu thường gặp trong các vụ lừa đảo đầu tư trực tuyến.","Tôi đã chuyển tiền đầu tư nhưng không rút được?|Dừng giao dịch, lưu bằng chứng và liên hệ ngân hàng, cơ quan công an để được hỗ trợ."]],
["Thuê nhà, đặt cọc","thuê nhà,phòng trọ,đặt cọc,chuyển cọc,giữ phòng,hợp đồng,chủ nhà",["Chủ nhà yêu cầu cọc trước khi xem phòng?|Không nên chuyển tiền khi chưa xác minh phòng, người cho thuê và điều kiện giao dịch.","Phòng giá rẻ bất thường có đáng tin?|Cần kiểm tra hình ảnh, địa chỉ, giá thuê và xác minh người đăng tin.","Chủ nhà yêu cầu gửi CCCD qua mạng?|Không gửi giấy tờ tùy thân cho tài khoản chưa xác minh.","Tôi đã chuyển cọc nhưng chủ nhà biến mất?|Lưu tin nhắn, thông tin tài khoản nhận tiền và chứng từ chuyển khoản; liên hệ ngân hàng và trình báo cơ quan công an."]],
["Công nghệ cao, Deepfake","deepfake,giả giọng,giọng nói,video call,gọi video,khuôn mặt,người thân",["Người thân gọi video vay tiền gấp có đáng tin?|Không xem video call là bằng chứng xác thực tuyệt đối. Hãy gọi lại qua số đã lưu hoặc xác minh bằng kênh độc lập.","AI có thể giả giọng nói người thân không?|Có. Công nghệ AI có thể được sử dụng để mô phỏng giọng nói và hình ảnh nhằm mạo danh người khác.","Làm sao xác minh một cuộc gọi đáng ngờ?|Ngắt cuộc gọi, chủ động gọi lại số điện thoại quen thuộc và xác minh bằng câu hỏi riêng.","Tôi đã chuyển tiền cho người giả mạo?|Liên hệ ngay ngân hàng, lưu bằng chứng và trình báo cơ quan công an."]],
["Khi đã là nạn nhân","bị lừa,mất tiền,mất tài khoản,link lạ,lộ otp,trình báo",["Tôi vừa chuyển tiền cho kẻ lừa đảo?|Liên hệ ngay ngân hàng qua hotline chính thức để thông báo giao dịch và đề nghị hỗ trợ ngăn chặn, tra soát. Lưu chứng từ và trình báo công an.","Tôi lỡ cung cấp OTP?|Liên hệ ngân hàng ngay để khóa hoặc bảo vệ tài khoản, đổi thông tin xác thực từ thiết bị an toàn.","Tôi vừa nhấn vào link lạ?|Đóng trang, không nhập thêm thông tin hoặc tải ứng dụng. Nếu đã nhập mật khẩu, hãy đổi mật khẩu từ thiết bị an toàn và kiểm tra tài khoản.","Tôi bị chiếm Facebook?|Sử dụng quy trình khôi phục tài khoản chính thức của nền tảng, cảnh báo bạn bè và kiểm tra các tài khoản liên kết.","Tôi có thể trình báo ở đâu?|Bạn có thể đến cơ quan công an gần nhất để trình báo, đồng thời liên hệ ngân hàng hoặc nền tảng liên quan để được hỗ trợ."]]];
const norm=s=>" "+s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/đ/g,"d").replace(/[^a-z0-9]+/g," ").trim()+" ";
const STOP=new Set("toi minh ban co khong thi sao la gi phai lam nguoi duoc cho va cua mot khi nao the nhung".split(" "));
const Q=DATA.flatMap(([topic,keys,list],s)=>list.map(x=>{const[q,a]=x.split("|");return{s,q,a,n:norm(q),w:new Set(norm(q).trim().split(" ").filter(w=>!STOP.has(w)))}}));
const df={};Q.forEach(x=>x.w.forEach(w=>df[w]=(df[w]||0)+1));
const URGENT=/ (bi lua|mat tien|mat tai khoan|bi chiem|bi hack|lo (cung cap|doc|gui|nhap|bam|nhan|chuyen)|(vua|da|trot) (moi )?(chuyen|nap|gui|cung cap|doc|nhap|bam|nhan vao|click|tai)|lo (ma )?otp|bi lo) /;
function match(text){const n=norm(text),urgent=URGENT.test(n)&&!/ (chua|khong) bi (lua|mat) /.test(n),words=n.trim().split(" ");
 const hits=DATA.map(d=>d[1].split(",").filter(k=>n.includes(norm(k))).length);
 const rank=Q.map(x=>{let p=x.n==n?100:0;new Set(words).forEach(w=>{if(x.w.has(w))p+=Math.log(1+Q.length/df[w])});
  words.slice(1).forEach((w,i)=>{if(x.n.includes(` ${words[i]} ${w} `))p+=1.5});p+=2*hits[x.s];
  if(urgent&&(x.s==9||/^ toi (da|vua|lo|bi) /.test(x.n)))p*=1.6;return{x,p}}).sort((a,b)=>b.p-a.p);
 const top=Math.max(...hits);
 const vague=urgent&&/ bi lua /.test(n)&&!/ (chuyen|nap|otp|link|facebook|coc|the|mat khau) /.test(n);
 return{urgent,best:!vague&&rank[0].p>=6?rank[0].x:null,topic:top?hits.indexOf(top):-1}}
if(typeof document=="undefined"){module.exports=match;return}

const base=new URL(".",document.currentScript.src||location.href).href;
const font=document.createElement("style");font.textContent=[["74Regular",400],["76Bold",700]].map(([f,w])=>`@font-face{font-family:TTHead;src:url("${base}fonts/HeadingNow-${f}.woff2");font-weight:${w}}`).join("");document.head.append(font);
const host=document.createElement("div");document.body.append(host);const root=host.attachShadow({mode:"open"});
const EYE='<svg viewBox="0 0 48 48" width="30" height="30"><path d="M6 4h36a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H22l-10 9v-9H6a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z" fill="#062460" stroke="#fdf5b1" stroke-width="2.5"/><path d="M8 21q16-20 32 0-16 20-32 0z" fill="#fdf5b1"/><circle cx="24" cy="21" r="7" fill="#ff7420"/><circle cx="24" cy="21" r="3"/></svg>';
root.innerHTML=`<style>
*{box-sizing:border-box;font-family:Inter,system-ui,sans-serif}button,h2,a.l{font-family:TTHead,Inter,sans-serif}
button{cursor:pointer;color:#fff;border:0;font-size:15px}:focus-visible{outline:3px solid #ffc806}
#fab{position:fixed;right:20px;bottom:20px;z-index:2147483000;width:50px;height:50px;padding:0;border-radius:50%;background:#fff;box-shadow:0 6px 18px #0006;display:grid;place-items:center}#fab svg{width:32px;height:32px}
#box{position:fixed;right:20px;bottom:80px;z-index:2147483000;width:min(390px,calc(100vw - 24px));height:min(620px,calc(100dvh - 100px));display:flex;flex-direction:column;background:linear-gradient(#131520,#062460);color:#fff;border:2px solid #ff7420;border-radius:20px;overflow:hidden}
#box[hidden]{display:none}header{display:flex;gap:10px;align-items:center;padding:12px 14px;background:#060c1f}h2{margin:0;font-size:18px;flex:1}
.tape{height:6px;flex:none;background:repeating-linear-gradient(135deg,#ffc806 0 10px,#000 10px 20px)}
#log{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:10px;font-size:14px;line-height:1.55;overscroll-behavior:contain}
#log>*{flex:none}.m{max-width:88%;padding:10px 14px;border-radius:16px 16px 16px 3px;background:rgba(255,255,255,.16)}.u{align-self:flex-end;background:#ff7420;color:#131520;border-radius:16px 16px 3px 16px}
.sos{background:#8d0b12;border:2px solid #ffc806;max-width:100%}.sos a{color:#ffc806;font-weight:700}
.tag{display:inline-block;background:#c80000;border-radius:99px;padding:1px 10px;font-size:12px;margin-bottom:5px}
.chips{display:flex;flex-wrap:wrap;gap:6px}.chips button{background:#17284f;border:1px solid #54699c;border-radius:14px;padding:7px 12px;text-align:left}.chips button:hover{border-color:#ff7420}
a.l{color:#fdf5b1;display:inline-block;margin:6px 12px 0 0}
#f{display:flex;gap:8px;padding:10px;background:#060c1f}input{flex:1;min-width:0;border:0;border-radius:99px;padding:11px 16px;font-size:16px}#f button{background:#ff7420;border-radius:99px;padding:0 18px}
</style><button id="fab" aria-expanded="false" aria-label="Mở chatbot" title="Chatbot">${EYE}</button>
<section id="box" role="dialog" aria-label="Tỉnh Táo Bot" hidden><header>${EYE}<h2>Tỉnh Táo Bot</h2><button id="x" style="background:none;font-size:22px" aria-label="Đóng">✕</button></header><div class="tape"></div><div id="log" aria-live="polite"></div><form id="f"><input aria-label="Câu hỏi của bạn" placeholder="Nhập câu hỏi, đừng gửi OTP/mật khẩu" autocomplete="off" maxlength="300"><button>Gửi</button></form></section>`;
const $=s=>root.querySelector(s),log=$("#log"),box=$("#box");
function add(cls,text){const d=document.createElement("div");d.className=cls;if(text)d.textContent=text;log.append(d);return d}
function chips(items){const c=add("chips");items.forEach(([label,fn])=>{const b=document.createElement("button");b.textContent=label;b.onclick=()=>{add("m u",label);fn()};c.append(b)});log.scrollTop=log.scrollHeight}
const ask=list=>chips(list.map(x=>[x.q,()=>reply(x,URGENT.test(x.n))]));
const of=(...s)=>Q.filter(x=>s.includes(x.s));
const pick=(...t)=>Q.filter(x=>t.some(k=>x.n.includes(norm(k))));
function say(t,list){add("m",t);ask(list)}
const MENU=[["Cuộc gọi đáng ngờ",()=>say("Cuộc gọi bạn gặp giống trường hợp nào?",pick("cung cấp OTP thì","công an gọi","gọi video","cuộc gọi đáng ngờ","gọi thông báo"))],
["Chuyển tiền, ngân hàng",()=>say("Bạn cần hỏi gì về ngân hàng?",of(0))],["Việc làm, tuyển dụng",()=>say("Bạn cần hỏi gì về việc làm?",of(1))],
["Mua sắm, trúng thưởng",()=>say("Chọn câu hỏi gần với bạn nhất:",of(3,4))],["Tình cảm, bạn bè",()=>say("Chọn câu hỏi gần với bạn nhất:",of(2))],
["Tôi vừa bị lừa",()=>{sos();say("Chuyện gì đã xảy ra?",of(9))}],["Chủ đề khác",()=>chips([5,6,7,8].map(s=>[DATA[s][0],()=>say("Chọn câu hỏi:",of(s))]))]];
function sos(){const d=add("m sos");d.innerHTML='<b>⚠️ Làm ngay:</b><br>1. Ngừng chuyển tiền và ngừng liên lạc theo yêu cầu của đối tượng.<br>2. Gọi ngân hàng qua hotline chính thức (in trên thẻ hoặc trong ứng dụng).<br>3. Lưu tin nhắn, chứng từ.<br>4. Gọi <a href="tel:113">113</a> hoặc đến công an gần nhất.'}
function reply(x,urgent){if(urgent)sos();const d=add("m");if(x.s==0){const t=document.createElement("span");t.className="tag";t.textContent="Mức độ cảnh báo cao";d.append(t,document.createElement("br"))}
 d.append(x.a,document.createElement("br"));[["Cách phòng chống",LINKS.guide],["Chơi Thật hay Lừa?",LINKS.game]].forEach(([t,h])=>{if(urgent&&h==LINKS.game)return;const a=document.createElement("a");a.className="l";a.href=h;a.textContent=t;d.append(a)});
 chips([["Chọn chủ đề khác",()=>chips(MENU)]]);d.scrollIntoView({block:"nearest"})}
function send(text){add("m u",text.replace(/\d{4,}/g,"••••"));const r=match(text);
 if(r.best)return reply(r.best,r.urgent);
 if(r.urgent){sos();return say("Trường hợp nào gần với bạn nhất?",of(9))}
 if(r.topic>=0)return say(`Có phải bạn đang hỏi về "${DATA[r.topic][0]}"?`,of(r.topic));
 add("m","Mình chưa có câu trả lời cho câu này. Bạn thử chọn một chủ đề nhé:");chips(MENU)}
function toggle(open=box.hidden){box.hidden=!open;$("#fab").setAttribute("aria-expanded",open);if(open){if(!log.children.length){add("m","Xin chào! Mình là Tỉnh Táo Bot. Bạn đang gặp vấn đề gì liên quan tới lừa đảo? Hãy chọn một chủ đề để mình hỗ trợ nhé!");chips(MENU)}$("input").focus()}}
$("#fab").onclick=()=>toggle();$("#x").onclick=()=>{toggle(false);$("#fab").focus()};
$("#f").onsubmit=e=>{e.preventDefault();const v=$("input").value.trim();if(v){$("input").value="";send(v)}};
["wheel","keydown","touchstart","touchmove"].forEach(t=>host.addEventListener(t,e=>{e.stopPropagation();if(e.key=="Escape")toggle(false)}));
document.addEventListener("click",e=>{if(e.target.closest("[data-tt-chatbot]")){e.preventDefault();toggle(true)}});
})();
