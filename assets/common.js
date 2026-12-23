(()=>{
// Sửa menu tại đây, mọi trang sẽ đổi theo
const MENU=[["Trang chủ","trang-chu.html"],["Giới thiệu","gioi-thieu.html"],
["Chiêu trò lừa đảo",[["6 chiêu lừa phổ biến","chieu-lua.html"],["Giải mã chiêu lừa","giai-ma.html"]]],
["Thử thách",[["Nghe cuộc gọi","nghe-cuoc-goi.html"],["Thật hay Lừa","that-hay-lua.html"]]],
["Cách phòng chống",[["Checklist trước khi chuyển tiền","checklist.html"],["Lỡ bị lừa thì làm gì?","lo-bi-lua.html"]]],
["Cộng đồng",[["Câu chuyện thật","cau-chuyen.html"],["Tài nguyên","tai-nguyen.html"]]],["Liên hệ","lien-he.html"]];
const me=document.currentScript,dir=new URL(".",me.src).href,page=location.pathname.split("/").pop();
const link=([t,h])=>`<a href="${h}"${h==page?' class="on" aria-current="page"':""}>${t}</a>`;
const item=([t,h])=>typeof h=="string"?link([t,h]):`<div class="tt-item"><a href="${h[0][1]}"${h.some(x=>x[1]==page)?' class="on"':""}>${t}</a><div class="tt-sub">${h.map(link).join("")}</div></div>`;
document.body.insertAdjacentHTML("afterbegin",`<div id="tt-zone" tabindex="0" aria-label="Hiện menu"></div><header class="tt-header"><a href="trang-chu.html"><img src="${dir}logo.png" alt="Tỉnh Táo"></a><button class="tt-menu" aria-label="Menu">☰</button><nav class="tt-nav">${MENU.map(item).join("")}</nav><a class="tt-btn" href="#" data-tt-chatbot><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#000" d="M12 3C6.500 3 2 6.600 2 11c0 2.300 1.200 4.300 3.100 5.800L4 21.500l5-2.700q1.400.300 3 .200c5.500 0 10-3.600 10-8s-4.500-8-10-8z"/><g fill="#ff7420"><circle cx="7.500" cy="11" r="1.500"/><circle cx="12" cy="11" r="1.500"/><circle cx="16.500" cy="11" r="1.500"/></g></svg>Chatbot</a></header>`);
const nav=document.querySelector(".tt-nav"),burger=document.querySelector(".tt-menu");
burger.onclick=()=>{const o=nav.classList.toggle("open");burger.setAttribute("aria-expanded",o)};
// Điện thoại: bấm mục cha thì mở/đóng menu con, không chuyển trang
// Cảm ứng (điện thoại, iPad): bấm mục cha để mở/đóng menu con
const cham=()=>matchMedia("(max-width:1100px)").matches||matchMedia("(hover:none)").matches;
nav.addEventListener("click",e=>{const a=e.target.closest(".tt-item>a");if(!a||!cham())return;e.preventDefault();const it=a.parentElement,mo=!it.classList.contains("open");nav.querySelectorAll(".tt-item.open").forEach(x=>x.classList.remove("open"));it.classList.toggle("open",mo)});
document.addEventListener("click",e=>{if(!e.target.closest(".tt-nav"))nav.querySelectorAll(".tt-item.open").forEach(x=>x.classList.remove("open"))});
const ico=d=>`<i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg></i>`;
const social=["facebook","instagram","tiktok","threads"].map(n=>`<a href="#" aria-label="${n}"><img src="${dir}mxh-${n}.png" alt=""></a>`).join("");
if(document.body.dataset.footer!="none")document.body.insertAdjacentHTML("beforeend",`<footer class="tt-footer"><div class="tt-cols"><div class="tt-about"><img class="tt-logo" src="${dir}logo.png" alt="Tỉnh Táo"><p>Nền tảng giúp người dùng nhận diện chiêu trò lừa đảo trực tuyến và biết cách xử lý đúng lúc.</p><div class="tt-social">${social}</div></div>
<div class="tt-contact"><h3>LIÊN HỆ</h3><ul><li>${ico('<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>')}<span><b>Email</b><a href="mailto:lienhe@tinhtao.vn">lienhe@tinhtao.vn</a></span></li><li class="tt-phone">${ico('<path d="M5 3h4l2 5-3 2q2 4 6 6l2-3 5 2v4q0 2-2 2C10 20 4 14 3 5q0-2 2-2z"/>')}<span><b>Hotline</b><a href="tel:0368144382">036 8144 382</a></span></li><li class="tt-hours">${ico('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')}<span><b>Giờ làm việc</b>T2 – T6, 8:00 – 17:30</span></li></ul></div>
<p class="tt-sos"><strong>Đang bị lừa?</strong> Gọi ngay <a href="tel:113">113</a> hoặc đến <br>công an gần nhất để được hỗ trợ.</p></div><div class="tt-tape"></div><div class="tt-copy"><i>© 2026 Tỉnh Táo. Mọi quyền được bảo lưu.</i><span><a href="#">Chính sách bảo mật</a><a href="#">Điều khoản sử dụng</a></span></div></footer>`);
const s=document.createElement("script");s.src=dir+"chatbot.js";document.body.append(s);
})();

// Âm thanh click / cuộn cho mọi trang
(()=>{const s=document.createElement("script");s.src=new URL("am-thanh.js",document.querySelector('script[src$="common.js"]').src).href;document.body.append(s)})();
