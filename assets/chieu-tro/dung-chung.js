
// Tỉnh Táo – phần dùng chung: menu, footer, chatbot, hình vẽ, tin nhắn mô phỏng, xem ảnh lớn
const $ = s => document.querySelector(s);
const slug = { 'Việc làm': 'vieclam', 'Tiền bạc': 'tienbac', 'Giả danh': 'giadanh' };
const mauNhom = { 'Việc làm': '#FE7C00', 'Tiền bạc': '#F4B63D', 'Giả danh': '#CC1020' };
const TRANG3 = 'chieu-lua.html', TRANG4 = 'giai-ma.html';

// Sơ đồ 12 trang (theo bảng "Nội dung web"); trang chưa làm trỏ về "#"
const MENU = [
  ['Trang chủ', '#'],
  ['Giới thiệu', '#'],
  ['Chiêu trò lừa đảo', [['3', '6 chiêu lừa phổ biến', '6 thẻ thông tin, hồ sơ từng chiêu', TRANG3], ['4', 'Giải mã chiêu lừa', 'Truyện tranh 6 tình huống', TRANG4]]],
  ['Thử thách', [['5', 'Nghe cuộc gọi', '3 cuộc gọi lừa dựng lại', '#'], ['6', 'Game Thật hay Lừa', '10 tình huống phân biệt', '#']]],
  ['Cách phòng chống', [['7', 'Checklist trước khi chuyển tiền', '7 câu hỏi tự kiểm tra', '#'], ['8', 'Lỡ bị lừa thì làm gì?', 'Các bước và nơi trình báo', '#']]],
  ['Cộng đồng', [['9', 'Câu chuyện thật', 'Phỏng vấn ẩn danh', '#'], ['10', 'Tài nguyên', 'Infographic, poster để tải', '#']]],
  ['Liên hệ', '#']
];

function veHeader(trangHienTai) {
  const li = MENU.map(([ten, con]) => {
    if (typeof con === 'string') return `<li><a class="cha don" href="${con}">${ten}</a></li>`;
    const dangO = con.some(c => c[3] === trangHienTai);
    return `<li class="${dangO ? 'on' : ''}"><button class="cha" type="button" aria-haspopup="true">${ten}</button><div class="con">${con.map(c => `<a href="${c[3]}" class="${c[3] === trangHienTai ? 'on' : ''}"${c[3] === trangHienTai ? ' aria-current="page"' : ''}>${c[1]}</a>`).join('')}</div></li>`;
  }).join('');
  $('#header').innerHTML = `
  <div class="wrap hd">
    <a class="logo" href="#">
      <svg width="34" height="34" viewBox="0 0 120 120" aria-hidden="true"><path d="M26 10H94A18 18 0 0 1 112 28V72A18 18 0 0 1 94 90H54L30 110L33 90H26A18 18 0 0 1 8 72V28A18 18 0 0 1 26 10Z" fill="#00205B" stroke="#FCF5AF" stroke-width="3"/><path d="M20 50C33 29 47 23 60 23C73 23 87 29 100 50C87 71 73 77 60 77C47 77 33 71 20 50Z" fill="#FCF5AF"/><circle cx="60" cy="50" r="17" fill="#FE7C00"/><circle cx="60" cy="50" r="8" fill="#000"/></svg>
      Tỉnh Táo
    </a>
    <nav class="menu" id="menu" aria-label="Menu chính"><ul>${li}</ul></nav>
    <button class="nut-menu" id="nut-menu" type="button" aria-label="Mở menu" aria-expanded="false">☰</button>
  </div>`;
  $('#nut-menu').onclick = () => { const m = $('#menu').classList.toggle('mo-ra'); $('#nut-menu').setAttribute('aria-expanded', m); };
}

// Footer theo Canva 19/12: giới thiệu + mạng xã hội | liên hệ | hộp khẩn cấp 113, dải băng, dòng bản quyền
const LOGO_SVG = '<svg width="30" height="30" viewBox="0 0 120 120" aria-hidden="true"><path d="M26 10H94A18 18 0 0 1 112 28V72A18 18 0 0 1 94 90H54L30 110L33 90H26A18 18 0 0 1 8 72V28A18 18 0 0 1 26 10Z" fill="#00205B" stroke="#FCF5AF" stroke-width="3"/><path d="M20 50C33 29 47 23 60 23C73 23 87 29 100 50C87 71 73 77 60 77C47 77 33 71 20 50Z" fill="#FCF5AF"/><circle cx="60" cy="50" r="17" fill="#FE7C00"/><circle cx="60" cy="50" r="8" fill="#000"/></svg>';
const MXH = [
  ['Facebook', '#1877F2', '<circle cx="12" cy="12" r="12" fill="#1877F2"/><path d="M13.4 19v-6h2l.3-2.4h-2.3V9.1c0-.7.2-1.2 1.2-1.2h1.2V5.8a17 17 0 0 0-1.8-.1c-1.8 0-3 1.1-3 3.1v1.8h-2V13h2v6z" fill="#fff"/>'],
  ['Instagram', '#E4405F', '<defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FEDA75"/><stop offset=".4" stop-color="#D62976"/><stop offset="1" stop-color="#4F5BD5"/></linearGradient></defs><rect width="24" height="24" rx="6" fill="url(#ig)"/><rect x="5.5" y="5.5" width="13" height="13" rx="4" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="16.1" cy="7.9" r="1" fill="#fff"/>'],
  ['TikTok', '#fff', '<path d="M15.6 3c.3 2.2 1.6 3.6 3.9 3.8v2.6c-1.4.1-2.6-.3-3.9-1.1v5.1c0 6.4-7 8.4-9.8 3.8-1.8-3 .2-8 5.6-8.2v2.7c-.4.1-.9.2-1.3.3-1.3.4-2 1.3-1.8 2.7.4 2.7 5.4 3.5 5-1.8V3z" fill="#fff"/>'],
  ['Threads', '#fff', '<path d="M16.3 11.2c-.1 0-.2-.1-.3-.1-.2-3-1.8-4.8-4.6-4.8-1.7 0-3.1.7-3.9 2l1.5 1c.6-.9 1.5-1.1 2.4-1.1 1.6 0 2.4.9 2.6 2.1a10 10 0 0 0-2.4-.1c-2.4.1-3.9 1.5-3.8 3.4.1 1 .6 1.9 1.4 2.4.7.5 1.6.7 2.6.6 1.3-.1 2.3-.6 3-1.5.5-.7.9-1.6 1-2.7.6.4 1.1.9 1.3 1.5.5 1.1.5 2.8-.9 4.2-1.2 1.2-2.7 1.7-4.9 1.8-2.5 0-4.3-.8-5.5-2.3-1.1-1.4-1.7-3.4-1.7-5.9s.6-4.5 1.7-5.9C7 4.6 8.8 3.8 11.3 3.8s4.4.8 5.6 2.4c.6.8 1.1 1.7 1.4 2.8l1.8-.5c-.4-1.4-1-2.6-1.8-3.6C16.8 2.9 14.4 2 11.3 2 8.2 2 5.8 3 4.2 4.9 2.8 6.6 2.1 9 2.1 12s.7 5.4 2.1 7.1C5.8 21 8.2 22 11.3 22c2.8 0 4.7-.8 6.3-2.3 2.1-2.1 2-4.7 1.3-6.3-.5-1.1-1.4-2-2.6-2.6zm-4.5 4.3c-1.1.1-2.2-.4-2.2-1.4 0-.7.5-1.5 2.1-1.6l.6-.1c.6 0 1.2.1 1.7.2-.2 2.4-1.3 2.8-2.2 2.9z" fill="#fff"/>']
];
const ICON_LH = {
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 7l8.5 6 8.5-6" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  phone: '<path d="M6.6 3.5l2.6 3.2-1.6 2.2a12 12 0 0 0 7.5 7.5l2.2-1.6 3.2 2.6-1.5 2.9C12 20.5 3.5 12 3.7 5z" fill="currentColor"/>',
  clock: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
};
const lienHe = (ic, ten, gt, cls = '') => `<li class="${cls}"><i aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15">${ICON_LH[ic]}</svg></i><span><b>${ten}</b>${gt}</span></li>`;
function veFooter() {
  $('#footer').innerHTML = `<div class="wrap ft">
    <div class="ft-gioi">
      <a class="logo ft-logo" href="#">${LOGO_SVG}Tỉnh Táo</a>
      <p>Nền tảng giúp người dùng nhận diện chiêu trò lừa đảo trực tuyến và biết cách xử lý đúng lúc.</p>
      <div class="ft-mxh">${MXH.map(([ten, , svg]) => `<a href="#" aria-label="${ten} của Tỉnh Táo"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${svg}</svg></a>`).join('')}</div>
    </div>
    <div class="ft-lh">
      <h4>Liên hệ</h4>
      <ul>${lienHe('mail', 'Email', '<a href="mailto:lienhe@tinhtao.vn">lienhe@tinhtao.vn</a>')}${lienHe('phone', 'Hotline', '<a href="tel:0368144382">036 8144 382</a>')}${lienHe('clock', 'Giờ làm việc', 'T2 – T6, 8:00 – 17:30', 'giua')}</ul>
    </div>
    <div class="ft-sos" role="note"><p><b>Đang bị lừa?</b> Gọi ngay <a href="tel:113">113</a> hoặc đến công an gần nhất để được hỗ trợ.</p></div>
  </div>
  <div class="ft-day"><div class="wrap"><span>© 2026 Tỉnh Táo. Mọi quyền được bảo lưu.</span><nav aria-label="Chính sách"><a href="#">Chính sách bảo mật</a><a href="#">Điều khoản sử dụng</a></nav></div></div>`;
}

const ICON = {
  'viec-nhe-luong-cao': '<rect x="8" y="16" width="32" height="24" rx="4"/><path d="M18 16V11a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v5M8 26h32"/>',
  'lam-nhiem-vu-chot-don': '<path d="M24 40s-14-8-14-18a8 8 0 0 1 14-5 8 8 0 0 1 14 5c0 10-14 18-14 18z"/>',
  'bat-coc-online': '<path d="M14 6h20v8l-6 6v4h-8v-4l-6-6z"/><rect x="14" y="28" width="20" height="14" rx="3"/>',
  'vay-tien-online': '<rect x="6" y="14" width="36" height="24" rx="4"/><circle cx="24" cy="26" r="5"/><path d="M12 20v.01M36 32v.01"/>',
  'dau-tu-tien-ao': '<path d="M6 38l10-12 8 6 16-20"/><path d="M30 12h10v10"/>',
  'chiem-doat-otp': '<rect x="12" y="22" width="24" height="18" rx="3"/><path d="M17 22v-6a7 7 0 0 1 14 0v6M24 30v4"/>'
};
const icon = s => `<svg class="icon" viewBox="0 0 48 48" fill="none" stroke="#FCF5AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[s.id]}<circle cx="40" cy="8" r="5" fill="${mauNhom[s.nhom]}" stroke="none"/></svg>`;
const bienBao = '<svg class="bien" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3 L38 35 Q39 38 36 38 H4 Q1 38 2 35 Z" fill="#F4B63D" stroke="#000" stroke-width="2"/><path d="M20 14V25" stroke="#000" stroke-width="3.5" stroke-linecap="round"/><circle cx="20" cy="31" r="2.2"/></svg>';

// Nhân vật Minh (bản phác; sẽ thay bằng tranh của nhóm)
const S = 'stroke="#00205B" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
function mat(e) {
  if (e === 'vui') return `<path d="M75 118 Q82 109 89 118" fill="none" ${S}/><path d="M111 118 Q118 109 125 118" fill="none" ${S}/><path d="M86 134 Q100 156 114 134 Z" fill="#fff" ${S}/>`;
  if (e === 'hoang') return `<circle cx="82" cy="116" r="9" fill="#fff" ${S}/><circle cx="118" cy="116" r="9" fill="#fff" ${S}/><circle cx="82" cy="117" r="3.5" fill="#00205B"/><circle cx="118" cy="117" r="3.5" fill="#00205B"/><ellipse cx="100" cy="143" rx="7" ry="9" fill="#00205B"/>`;
  if (e === 'tinhtao') return `<ellipse cx="82" cy="117" rx="4.5" ry="4.5" fill="#00205B"/><ellipse cx="118" cy="116" rx="4.5" ry="5.5" fill="#00205B"/><path d="M73 104 L91 107" fill="none" ${S}/><path d="M109 98 Q118 91 127 97" fill="none" ${S}/><path d="M89 141 Q101 136 113 140" fill="none" ${S}/>`;
  return `<ellipse cx="82" cy="116" rx="4.5" ry="6" fill="#00205B"/><ellipse cx="118" cy="116" rx="4.5" ry="6" fill="#00205B"/><path d="M88 137 Q100 147 112 137" fill="none" ${S}/>`;
}
const minh = e => `<svg class="nv" viewBox="20 40 160 200" aria-hidden="true"><path d="M30 240 C30 196 62 176 100 176 C138 176 170 196 170 240 Z" fill="#F4B63D" ${S}/><path d="M88 158 V182 H112 V158" fill="#F5C9A6" ${S}/><circle cx="53" cy="118" r="10" fill="#F5C9A6" ${S}/><circle cx="147" cy="118" r="10" fill="#F5C9A6" ${S}/><ellipse cx="100" cy="112" rx="48" ry="52" fill="#F5C9A6" ${S}/><path d="M52 112 C46 70 70 52 100 52 C132 52 156 72 148 112 C140 96 126 86 112 84 C116 92 112 98 106 100 C100 88 84 84 72 92 C62 98 56 104 52 112 Z" fill="#00205B" ${S}/>${mat(e)}<rect x="118" y="190" width="30" height="48" rx="6" fill="#00205B" ${S}/><rect x="122" y="196" width="22" height="34" rx="3" fill="#fff"/></svg>`;
const bieuCam = ['binhthuong', 'vui', 'binhthuong', 'hoang', 'tinhtao', 'vui'];

function moPhong(m) {
  let than = '';
  if (m.k === 'chat' || m.k === 'sms') than = m.tin.map(t => `<div class="b ${t[0] === 'toi' ? 'toi' : t[0] === 'he' ? 'he' : ''} ${m.k === 'sms' && t[0] === 'ho' ? 'sms' : ''}">${t[1]}</div>`).join('');
  if (m.k === 'bai') than = `<div class="bai"><div class="tt-qc">${m.ten} · ${m.phu}</div><b>${m.bai[0]}</b>${m.bai[1]}<br><span class="nut">${m.nut}</span></div>`;
  if (m.k === 'giay') than = `<div class="giay"><div style="font-size:11px">${m.giay[0]}</div><h5>${m.giay[1]}</h5>${m.giay[2]}<div class="dau-do"></div></div>`;
  if (m.k === 'loi') than = `<div class="loi"><b>${m.loi[0]}</b>${m.loi[1]}</div>`;
  return `<figure style="margin:0" class="len"><div class="dt"><div class="tren"><i></i><div>${m.ten}<small>${m.phu}</small></div></div><div class="than">${than}</div><div class="tem">MÔ PHỎNG</div></div><figcaption class="ghichu">${m.ct}</figcaption></figure>`;
}

const q = t => t.replace(/"/g, '&quot;');
function theVu(s) {
  return s.vuThat.map((v, j) => {
    const a = v.anh ? [v.anh[0], v.anh[1] + '. ' + v.anh[2]] : null;
    const anh = a ? `<figure class="vu-anh"><button type="button" data-anh="${a[0]}" data-cap="${q(a[1])}" aria-label="Xem lớn: ${q(a[1])}"><img src="${a[0]}" alt="${q(a[1])}" loading="lazy"${v.anh[3] ? ` style="object-position:${v.anh[3]}"` : ""}></button><figcaption>${a[1]}</figcaption></figure>` : `<div class="vu-anh trong">Chưa có ảnh</div>`;
    return `<div class="vu-the len ${j === 0 ? 'moi' : ''}">${anh}<div class="ngay"><span>${v.ngay}</span>${v.noi}</div><div class="tien">${v.so}</div><p>${v.ke}</p><a href="${v.nguon[1]}" target="_blank" rel="noopener">Nguồn: ${v.nguon[0]} ↗</a></div>`;
  }).join('');
}

function thanhChon(idDangChon, href) {
  return `<nav class="chon" aria-label="Chọn chiêu lừa">${SCAMS.map(s => `<a href="${href(s)}" class="${s.id === idDangChon ? 'on' : ''}" ${s.id === idDangChon ? 'aria-current="true"' : ''}><b>${s.so}</b>${s.ten}</a>`).join('')}</nav>`;
}

// Xem ảnh lớn
function batXemAnh() {
  document.body.insertAdjacentHTML('beforeend', '<button type="button" class="xem" id="xem" hidden aria-label="Đóng ảnh"><div><img alt=""><span></span></div></button>');
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-anh]');
    if (b) { $('#xem img').src = b.dataset.anh; $('#xem img').alt = b.dataset.cap; $('#xem span').textContent = b.dataset.cap; $('#xem').hidden = false; $('#xem').focus(); }
    else if (e.target.closest('#xem')) $('#xem').hidden = true;
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#xem').hidden = true; });
}
const idTuHash = () => { const h = location.hash.slice(1); return SCAMS.some(s => s.id === h) ? h : null; };

