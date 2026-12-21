
// Tỉnh Táo – vẽ 36 khung truyện bằng SVG (nhân vật Minh, phong cách hoạt hình đơn giản)
// Dùng được cả trên web (window.veKhung) lẫn Node (module.exports) để xuất ảnh.
(function (root) {
  const NAVY = '#00205B', SKIN = '#F5C9A6', YEL = '#F4B63D', KEM = '#FCF5AF';
  const S = `stroke="${NAVY}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const S2 = `stroke="${NAVY}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
  const F = 'font-family="Inter, Arial, sans-serif"';
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  // ---------- Khuôn mặt ----------
  function mat(e) {
    const eyes = (l, r) => l + r;
    switch (e) {
      case 'vui': return `<path d="M75 118 Q82 109 89 118" fill="none" ${S}/><path d="M111 118 Q118 109 125 118" fill="none" ${S}/><path d="M86 134 Q100 156 114 134 Z" fill="#fff" ${S}/><ellipse cx="70" cy="132" rx="7" ry="4" fill="#F29C8A" opacity=".6"/><ellipse cx="130" cy="132" rx="7" ry="4" fill="#F29C8A" opacity=".6"/>`;
      case 'hamho': return `<path d="M73 112 l6 6 l6 -6 M73 118 l6 -6 l6 6" fill="none" ${S2}/><path d="M113 112 l6 6 l6 -6 M113 118 l6 -6 l6 6" fill="none" ${S2}/><path d="M84 132 Q100 158 116 132 Z" fill="#fff" ${S}/><path d="M150 70 l4 10 l10 2 l-8 6 l2 10 l-8 -6 l-8 6 l2 -10 l-8 -6 l10 -2z" fill="${YEL}" ${S2}/>`;
      case 'hoang': return `<circle cx="82" cy="116" r="9" fill="#fff" ${S}/><circle cx="118" cy="116" r="9" fill="#fff" ${S}/><circle cx="82" cy="117" r="3.5" fill="${NAVY}"/><circle cx="118" cy="117" r="3.5" fill="${NAVY}"/><ellipse cx="100" cy="143" rx="7" ry="9" fill="${NAVY}"/><path d="M146 92 q6 10 0 14 q-6 -4 0 -14z" fill="#8FD3FF" ${S2}/>`;
      case 'lo': return `<path d="M72 104 L88 100" fill="none" ${S}/><path d="M112 100 L128 104" fill="none" ${S}/><ellipse cx="82" cy="117" rx="4.5" ry="6" fill="${NAVY}"/><ellipse cx="118" cy="117" rx="4.5" ry="6" fill="${NAVY}"/><path d="M88 142 Q100 134 112 142" fill="none" ${S}/>`;
      case 'met': return `<path d="M74 118 L90 118" fill="none" ${S}/><path d="M110 118 L126 118" fill="none" ${S}/><path d="M76 122 Q82 126 88 122" fill="none" ${S2}/><path d="M112 122 Q118 126 124 122" fill="none" ${S2}/><path d="M90 140 L110 140" fill="none" ${S}/>`;
      case 'tinhtao': return `<ellipse cx="82" cy="117" rx="4.5" ry="4.5" fill="${NAVY}"/><ellipse cx="118" cy="116" rx="4.5" ry="5.5" fill="${NAVY}"/><path d="M73 104 L91 107" fill="none" ${S}/><path d="M109 98 Q118 91 127 97" fill="none" ${S}/><path d="M89 141 Q101 136 113 140" fill="none" ${S}/>`;
      case 'nghingo': return `<ellipse cx="82" cy="117" rx="4.5" ry="5" fill="${NAVY}"/><ellipse cx="118" cy="117" rx="4.5" ry="5" fill="${NAVY}"/><path d="M73 106 L91 104" fill="none" ${S}/><path d="M109 99 Q118 94 127 99" fill="none" ${S}/><path d="M90 140 Q100 140 112 136" fill="none" ${S}/>`;
      case 'nhehom': return `<path d="M75 118 Q82 112 89 118" fill="none" ${S}/><path d="M111 118 Q118 112 125 118" fill="none" ${S}/><path d="M88 136 Q100 146 112 136" fill="none" ${S}/><path d="M138 96 q8 -2 10 6" fill="none" stroke="#8FD3FF" stroke-width="3" stroke-linecap="round"/>`;
      case 'quyet': return `<ellipse cx="82" cy="117" rx="4.5" ry="5.5" fill="${NAVY}"/><ellipse cx="118" cy="117" rx="4.5" ry="5.5" fill="${NAVY}"/><path d="M72 104 L90 108" fill="none" ${S}/><path d="M110 108 L128 104" fill="none" ${S}/><path d="M88 138 Q100 146 112 138" fill="none" ${S}/>`;
      case 'ngac': return `<ellipse cx="82" cy="117" rx="4.5" ry="6" fill="${NAVY}"/><ellipse cx="118" cy="117" rx="4.5" ry="6" fill="${NAVY}"/><path d="M110 98 Q118 92 126 98" fill="none" ${S}/><circle cx="100" cy="140" r="4" fill="${NAVY}"/>`;
      case 'gian': return `<path d="M72 106 L90 112" fill="none" ${S}/><path d="M110 112 L128 106" fill="none" ${S}/><ellipse cx="82" cy="119" rx="4" ry="4" fill="${NAVY}"/><ellipse cx="118" cy="119" rx="4" ry="4" fill="${NAVY}"/><path d="M84 140 Q100 132 116 140 L116 144 L84 144 Z" fill="#fff" ${S2}/>`;
      default: return `<ellipse cx="82" cy="116" rx="4.5" ry="6" fill="${NAVY}"/><ellipse cx="118" cy="116" rx="4.5" ry="6" fill="${NAVY}"/><path d="M88 137 Q100 147 112 137" fill="none" ${S}/>`;
    }
  }
  // ---------- Tóc / mũ theo nhân vật ----------
  const TOC = {
    minh: `<path d="M52 112 C46 70 70 52 100 52 C132 52 156 72 148 112 C140 96 126 86 112 84 C116 92 112 98 106 100 C100 88 84 84 72 92 C62 98 56 104 52 112 Z" fill="${NAVY}" ${S}/>`,
    ban: `<path d="M52 118 C44 66 72 50 100 50 C130 50 158 68 148 118 C144 96 128 82 100 80 C74 82 58 96 52 118 Z" fill="#5A2E14" ${S}/><path d="M146 92 C170 100 170 140 150 156 C158 132 156 112 146 104 Z" fill="#5A2E14" ${S}/>`,
    me: `<path d="M52 116 C46 72 72 54 100 54 C130 54 154 72 148 116 C140 92 120 84 100 84 C80 84 60 92 52 116 Z" fill="#2B2B2B" ${S}/><circle cx="100" cy="50" r="14" fill="#2B2B2B" ${S}/>`,
    canbo: `<path d="M50 96 L150 96 L146 80 C140 58 60 58 54 80 Z" fill="#4A5A2A" ${S}/><path d="M44 98 L156 98 L150 106 L50 106 Z" fill="#2F3A18" ${S}/><circle cx="100" cy="78" r="8" fill="${YEL}" ${S2}/>`,
    anh: `<path d="M54 110 C50 74 72 56 100 56 C128 56 150 74 146 110 C138 92 120 86 100 88 C80 86 62 92 54 110 Z" fill="#1E1E1E" ${S}/>`,
  };
  const AO = { minh: YEL, ban: '#5FC9A8', me: '#C9718B', canbo: '#56662F', anh: '#6C8EF0' };

  // ---------- Tay & đồ cầm ----------
  function dienThoaiNho(x, y, w = 30, h = 48, man = '#fff', rot = 0) {
    return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${NAVY}" ${S}/><rect x="${x + 4}" y="${y + 6}" width="${w - 8}" height="${h - 12}" rx="2" fill="${man}"/></g>`;
  }
  function tay(kieu, ao, man) {
    const h = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="10" fill="${SKIN}" ${S}/>`;
    const canh = (d) => `<path d="${d}" fill="none" stroke="${NAVY}" stroke-width="21" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${ao}" stroke-width="15" stroke-linecap="round"/>`;
    switch (kieu) {
      case 'cam': return `${canh('M62 196 Q70 222 96 214')}${canh('M138 196 Q132 222 108 214')}${dienThoaiNho(86, 176, 30, 46, man)}${h(92, 214)}${h(112, 214)}`;
      case 'go': return `${canh('M62 196 Q70 222 96 216')}${canh('M138 196 Q132 220 118 206')}${dienThoaiNho(84, 180, 30, 46, man, -8)}${h(92, 216)}${h(118, 200)}`;
      case 'tai': return `${canh('M140 196 Q160 170 146 132')}${dienThoaiNho(140, 96, 22, 40, man, 12)}${h(148, 136)}`;
      case 'cam-tai': return `${canh('M140 196 Q160 170 146 132')}${dienThoaiNho(140, 96, 22, 40, man, 12)}${h(148, 136)}`;
      case 'cam-cam': return `${canh('M62 196 Q66 176 84 162')}${h(86, 160)}`;
      case 'chong-cam': return `${canh('M62 196 Q66 176 84 162')}${h(88, 158)}`;
      case 'chan': return `${canh('M62 196 Q40 170 46 136')}<rect x="30" y="104" width="30" height="34" rx="10" fill="${SKIN}" ${S}/>`;
      case 'the': return `${canh('M62 196 Q70 178 82 168')}${canh('M138 196 Q132 178 120 168')}<rect x="72" y="150" width="56" height="34" rx="4" fill="#E8F1FF" ${S2}/><rect x="77" y="156" width="14" height="18" fill="#C9D3E6"/><path d="M96 158 h26 M96 166 h20 M96 174 h24" stroke="${NAVY}" stroke-width="2"/>${h(78, 170)}${h(122, 170)}`;
      case 'chi': return `${canh('M138 196 Q160 184 172 166')}${h(174, 162)}`;
      case 'vay': return `${canh('M138 196 Q168 170 170 128')}<rect x="156" y="98" width="28" height="34" rx="10" fill="${SKIN}" ${S}/>`;
      default: return '';
    }
  }

  // Nhân vật (bán thân), neo ở đáy (cx, by), tỉ lệ sc, ai: minh|ban|me|canbo|anh
  function nguoi(cx, by, sc, o = {}) {
    const ai = o.ai || 'minh', ao = o.ao || AO[ai];
    const g = `<path d="M30 240 C30 196 62 176 100 176 C138 176 170 196 170 240 Z" fill="${ao}" ${S}/>`
      + (ai === 'minh' ? `<path d="M78 180 Q100 204 122 180" fill="none" ${S2}/><path d="M92 196 v18 M108 196 v18" stroke="${NAVY}" stroke-width="2"/>` : '')
      + (ai === 'canbo' ? `<path d="M86 180 L100 204 L114 180" fill="#E9E0B0" ${S2}/><rect x="56" y="190" width="18" height="8" fill="#C9302C"/><rect x="128" y="190" width="18" height="8" fill="#C9302C"/>` : '')
      + `<path d="M88 158 V182 H112 V158" fill="${SKIN}" ${S}/><circle cx="53" cy="118" r="10" fill="${SKIN}" ${S}/><circle cx="147" cy="118" r="10" fill="${SKIN}" ${S}/><ellipse cx="100" cy="112" rx="48" ry="52" fill="${SKIN}" ${S}/>`
      + TOC[ai] + mat(o.mat || 'binhthuong') + tay(o.tay, ao, o.man || '#DDE7FF');
    const flip = o.lat ? ` translate(200 0) scale(-1 1)` : '';
    return `<g transform="translate(${cx - 100 * sc} ${by - 240 * sc}) scale(${sc})${flip}">${g}</g>`;
  }

  // ---------- Bối cảnh ----------
  const nen = {
    phong: (k) => `<rect width="400" height="300" fill="#1B2540"/><rect x="250" y="30" width="110" height="80" rx="4" fill="#0B1430" ${S2}/><path d="M305 30 V110 M250 70 H360" stroke="${NAVY}" stroke-width="3"/><circle cx="275" cy="52" r="3" fill="${KEM}"/><circle cx="330" cy="88" r="2" fill="${KEM}"/><rect x="262" y="78" width="10" height="30" fill="#2E4A8A"/><rect x="318" y="62" width="14" height="46" fill="#2E4A8A"/><rect x="0" y="236" width="400" height="64" fill="#2A3150"/><path d="M40 70 h70 v160" fill="none" stroke="#3B4670" stroke-width="8"/><circle cx="60" cy="60" r="40" fill="#FFB960" opacity=".12"/>${k || ''}`,
    giuong: () => `<rect width="400" height="300" fill="#1B2540"/><circle cx="330" cy="70" r="70" fill="#FFB960" opacity=".18"/><path d="M318 40 l24 0 l-6 18 l-12 0z" fill="#FFB960" ${S2}/><path d="M330 58 V100" stroke="${NAVY}" stroke-width="3"/><rect x="300" y="100" width="70" height="60" rx="4" fill="#5B4636" ${S2}/><rect x="310" y="112" width="40" height="8" fill="#F6E7C8" transform="rotate(-6 330 116)"/><rect x="314" y="124" width="36" height="8" fill="#F6E7C8" transform="rotate(4 330 128)"/><rect x="0" y="180" width="300" height="120" fill="#384A7A" ${S}/><rect x="14" y="168" width="90" height="40" rx="14" fill="#E8EEFF" ${S}/>`,
    ban: (man) => `<rect width="400" height="300" fill="#1E2747"/><circle cx="70" cy="60" r="60" fill="#FFB960" opacity=".16"/><path d="M50 30 l30 0 l-8 20 l-14 0z" fill="#FFB960" ${S2}/><rect x="0" y="232" width="400" height="68" fill="#6B4E3A" ${S}/>`,
    nhanghi: () => `<rect width="400" height="300" fill="#3A1F2A"/><rect x="20" y="30" width="90" height="120" fill="#5C2B3A" ${S2}/><path d="M20 30 q22 60 0 120 M110 30 q-22 60 0 120" fill="#7A3448" ${S2}/><rect x="0" y="230" width="400" height="70" fill="#4A2633"/><rect x="230" y="190" width="170" height="60" rx="8" fill="#E8D7DA" ${S}/><rect x="300" y="40" width="70" height="50" rx="4" fill="#24121A" ${S2}/><text x="335" y="70" text-anchor="middle" ${F} font-size="12" fill="#FF8A93" font-weight="700">302</text>`,
    congan: () => `<rect width="400" height="300" fill="#BFE3F5"/><rect x="40" y="60" width="320" height="200" fill="#F3E6B8" ${S}/><rect x="40" y="60" width="320" height="34" fill="#C9302C" ${S}/><text x="200" y="83" text-anchor="middle" ${F} font-size="16" font-weight="700" fill="${YEL}">CÔNG AN PHƯỜNG</text><rect x="170" y="150" width="60" height="110" fill="#7A5230" ${S}/><rect x="70" y="120" width="60" height="50" fill="#9BC8E8" ${S2}/><rect x="270" y="120" width="60" height="50" fill="#9BC8E8" ${S2}/><rect x="0" y="260" width="400" height="40" fill="#9AA0A8"/>`,
    toi: (c) => `<rect width="400" height="300" fill="${c || '#111A33'}"/>`,
  };

  // ---------- Điện thoại cỡ lớn có màn hình (nội dung vẽ trong hệ 0..120 x 0..220) ----------
  function dienThoai(x, y, w, noiDung, xoay = 0) {
    const h = w * 1.9, k = w / 120;
    return `<g transform="rotate(${xoay} ${x + w / 2} ${y + h / 2})"><rect x="${x - 6}" y="${y - 6}" width="${w + 12}" height="${h + 12}" rx="${14 * k + 6}" fill="${NAVY}" ${S}/><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 120 228"><rect width="120" height="228" rx="10" fill="#F4F6FB"/>${noiDung}</svg></g>`;
  }
  const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" ${F} font-size="${o.s || 7}" font-weight="${o.b ? 700 : 400}" fill="${o.c || '#1B1F2B'}" text-anchor="${o.a || 'start'}">${esc(t)}</text>`;
  const thanh = (t, c = '#fff', ct = '#1B1F2B') => `<rect width="120" height="22" fill="${c}"/>${T(8, 15, t, { b: 1, c: ct, s: 7.5 })}`;
  const soDong = (t, n) => { let l = '', k = 1; for (const w of t.split(' ')) { if ((l + ' ' + w).trim().length > n) { k++; l = w; } else l += ' ' + w; } return k; };
  const caoBong = t => 7 + soDong(t, 24) * 9;
  const bong = (y, t, toi, mau) => { const w = Math.min(96, t.length * 3.6 + 12); const x = toi ? 112 - w : 8; return `<rect x="${x}" y="${y}" width="${w}" height="${caoBong(t)}" rx="7" fill="${mau || (toi ? '#2F6BFF' : '#E3E7F0')}"/>${dong(x + 6, y + 11, t, toi ? '#fff' : '#1B1F2B', 24)}`; };
  function dong(x, y, t, c, n) { const words = t.split(' '); let l = '', out = '', yy = y; for (const w of words) { if ((l + ' ' + w).trim().length > n) { out += T(x, yy, l.trim(), { c, s: 6.5 }); yy += 9; l = w; } else l += ' ' + w; } return out + T(x, yy, l.trim(), { c, s: 6.5 }); }

  const MAN = {
    quangCao: () => `${thanh('Bảng tin')}<rect x="6" y="28" width="108" height="150" rx="6" fill="#fff"/><circle cx="18" cy="40" r="8" fill="#FE7C00"/><path d="M14 38 h8 l-1 5 h-6z" fill="#fff"/>${T(30, 38, 'Siêu thị XYZ', { b: 1 })}${T(30, 46, 'Được tài trợ', { c: '#6B7183', s: 6 })}<rect x="10" y="54" width="100" height="56" rx="4" fill="#FFE2C2"/><rect x="18" y="66" width="20" height="34" fill="#FE7C00" opacity=".7"/><rect x="44" y="72" width="20" height="28" fill="#2F6BFF" opacity=".5"/><rect x="70" y="62" width="30" height="38" fill="#00A986" opacity=".5"/>${T(12, 122, 'TUYỂN CTV ĐÁNH GIÁ', { b: 1, s: 7.5 })}${T(12, 132, 'SẢN PHẨM TẠI NHÀ', { b: 1, s: 7.5 })}${T(12, 144, '400k/ngày · không cần kinh nghiệm', { s: 6 })}<rect x="12" y="152" width="96" height="18" rx="4" fill="#1877F2"/>${T(60, 164, 'Gửi tin nhắn', { c: '#fff', b: 1, a: 'middle' })}`,
    chat: (ten, tin) => { let y = 30, o = thanh(ten, '#fff'); for (const [ai, t] of tin) { o += bong(y, t, ai === 'toi', ai === 'he' ? '#FCE3E5' : null); y += caoBong(t) + 6; } return o; },
    chan: () => `${thanh('CSKH Siêu thị XYZ')}<circle cx="60" cy="84" r="26" fill="#E3E7F0"/><circle cx="60" cy="78" r="9" fill="#9AA0B4"/><path d="M44 98 q16 -14 32 0" fill="#9AA0B4"/><circle cx="60" cy="84" r="30" fill="none" stroke="#CC1020" stroke-width="5"/><path d="M39 63 L81 105" stroke="#CC1020" stroke-width="5"/>${T(60, 136, 'Đã chặn tài khoản', { b: 1, a: 'middle', s: 8 })}${T(60, 148, 'Đã báo cáo quảng cáo', { a: 'middle', s: 6.5, c: '#00A986' })}`,
    webCanhBao: () => ``,
    nhom: () => MAN.chat('Cộng đồng việc online', [['ho', 'Bước 1: xin đơn. Bước 2: duyệt đơn. Dễ lắm em!'], ['ho', 'Hôm nay mình rút 4 triệu rồi nha mọi người!'], ['ho', '+4.000.000đ'], ['ho', '+2.500.000đ']]),
    tien: (so, nd) => `${thanh('Ngân hàng của tôi')}<circle cx="60" cy="74" r="22" fill="#E1F6EF"/><path d="M50 74 l7 7 l14 -16" fill="none" stroke="#00A986" stroke-width="5" stroke-linecap="round"/>${T(60, 118, so, { b: 1, s: 12, a: 'middle', c: '#00A986' })}${T(60, 132, nd, { a: 'middle', s: 6.5, c: '#6B7183' })}`,
    loi: (tieu, a, b) => `${thanh('Thông báo', '#CC1020', '#fff')}<circle cx="60" cy="76" r="22" fill="#FCE3E5"/><path d="M60 62 v18" stroke="#CC1020" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="90" r="3.5" fill="#CC1020"/>${T(60, 120, tieu, { b: 1, s: 8.5, a: 'middle', c: '#CC1020' })}${dong(12, 134, a, '#1B1F2B', 28)}${b ? `<rect x="12" y="168" width="96" height="18" rx="4" fill="#CC1020"/>${T(60, 180, b, { c: '#fff', b: 1, a: 'middle' })}` : ''}`,
    chuyen: (so) => `${thanh('Chuyển tiền')}${T(12, 40, 'Đến: Quan ly Lan', { s: 6.5, c: '#6B7183' })}${T(60, 80, so, { b: 1, s: 13, a: 'middle' })}${T(60, 94, 'Nội dung: nap don VIP', { a: 'middle', s: 6, c: '#6B7183' })}<rect x="12" y="160" width="96" height="20" rx="5" fill="#2F6BFF"/>${T(60, 173, 'Xác nhận chuyển', { c: '#fff', b: 1, a: 'middle' })}`,
    goi: (ten, phu, mau = '#1B2540') => `<rect width="120" height="228" fill="${mau}"/>${T(60, 60, ten, { b: 1, s: 10, a: 'middle', c: '#fff' })}${T(60, 74, phu, { s: 6.5, a: 'middle', c: '#C9D3E6' })}<circle cx="60" cy="120" r="22" fill="#3B4670"/><circle cx="60" cy="114" r="8" fill="#9AA0B4"/><path d="M46 132 q14 -14 28 0" fill="#9AA0B4"/><circle cx="34" cy="190" r="12" fill="#CC1020"/><circle cx="86" cy="190" r="12" fill="#00A986"/>`,
    lenhBat: () => `${thanh('Cán bộ điều tra · Zalo')}<rect x="10" y="30" width="100" height="130" fill="#fff" stroke="#C9D3E6"/>${T(60, 44, 'VIỆN KIỂM SÁT …', { a: 'middle', s: 5.5 })}${T(60, 58, 'LỆNH BẮT GIỮ', { a: 'middle', s: 9, b: 1, c: '#CC1020' })}${T(60, 68, 'Nghi can: NGUYỄN VĂN MINH', { a: 'middle', s: 5.5, b: 1 })}<path d="M18 80 h84 M18 88 h84 M18 96 h70 M18 104 h84 M18 112 h60" stroke="#C9D3E6" stroke-width="3"/><circle cx="88" cy="136" r="14" fill="none" stroke="#CC1020" stroke-width="2.5"/>`,
    lich: () => `${thanh('Tin nhắn')}${['Ngân hàng của tôi|Biến động số dư…', 'NGAN HANG ABC|Tai khoan cua Quy khach bi tam khoa. Xac thuc ngay tai link…', 'Mẹ|Con ăn cơm chưa?'].map((r, i) => { const [a, b] = r.split('|'); const y = 30 + i * 44; return `<rect x="6" y="${y}" width="108" height="38" rx="6" fill="${i === 1 ? '#FCE3E5' : '#fff'}"/>${T(12, y + 12, a, { b: 1, s: 6.5, c: i === 1 ? '#CC1020' : '#1B1F2B' })}${dong(12, y + 22, b, '#6B7183', 30)}`; }).join('')}`,
    webGia: () => `<rect width="120" height="16" fill="#E3E7F0"/>${T(6, 11, 'abcbank-xacminh.icu', { s: 6, c: '#CC1020' })}<rect y="16" width="120" height="30" fill="#0B4EA2"/>${T(60, 36, 'NGÂN HÀNG ABC', { a: 'middle', b: 1, c: '#fff', s: 9 })}${T(12, 64, 'Đăng nhập để xác minh', { b: 1, s: 7 })}<rect x="12" y="72" width="96" height="16" rx="3" fill="#fff" stroke="#C9D3E6"/>${T(16, 83, 'Số tài khoản', { s: 6, c: '#9AA0B4' })}<rect x="12" y="94" width="96" height="16" rx="3" fill="#fff" stroke="#C9D3E6"/>${T(16, 105, 'Mật khẩu', { s: 6, c: '#9AA0B4' })}<rect x="12" y="118" width="96" height="18" rx="4" fill="#0B4EA2"/>${T(60, 130, 'Xác minh', { c: '#fff', b: 1, a: 'middle' })}`,
    otp: () => `${thanh('Tin nhắn')}<rect x="6" y="40" width="108" height="78" rx="8" fill="#fff"/>${T(12, 54, 'NGAN HANG ABC', { b: 1, s: 7 })}${T(12, 68, 'Ma OTP cua ban la:', { s: 6.5 })}${T(60, 86, '482 913', { b: 1, s: 13, a: 'middle' })}<rect x="10" y="93" width="100" height="20" fill="#FFF1B8"/>${T(60, 102, 'Không chia sẻ mã này', { s: 6.5, b: 1, c: '#CC1020', a: 'middle' })}${T(60, 110, 'cho bất kỳ ai', { s: 6.5, b: 1, c: '#CC1020', a: 'middle' })}`,
    appThat: () => `<rect width="120" height="40" fill="#0B4EA2"/>${T(60, 26, 'Ngân hàng ABC', { a: 'middle', b: 1, c: '#fff', s: 8 })}<circle cx="60" cy="84" r="22" fill="#E1F6EF"/><path d="M50 84 l7 7 l14 -16" fill="none" stroke="#00A986" stroke-width="5" stroke-linecap="round"/>${T(60, 124, 'Tài khoản hoạt động', { a: 'middle', b: 1, s: 7.5 })}${T(60, 134, 'bình thường', { a: 'middle', b: 1, s: 7.5 })}`,
    canhBaoBan: () => MAN.chat('Nhóm lớp K67', [['toi', 'Cảnh báo: tin nhắn giả ngân hàng xin OTP, đừng bấm link nha mọi người!'], ['ho', 'Cảm ơn Minh nhé!']]),
    vayQC: () => `${thanh('Bảng tin')}<rect x="6" y="28" width="108" height="120" rx="6" fill="#fff"/><rect x="12" y="34" width="20" height="20" rx="4" fill="#0B4EA2"/>${T(36, 42, 'Vay Nhanh ABC', { b: 1 })}${T(36, 50, 'Được tài trợ', { s: 6, c: '#6B7183' })}${T(60, 84, 'VAY 5 PHÚT', { a: 'middle', b: 1, s: 12, c: '#0B4EA2' })}${T(60, 100, 'Lãi 0% tuần đầu', { a: 'middle', b: 1, s: 8, c: '#FE7C00' })}<rect x="14" y="116" width="92" height="20" rx="5" fill="#0B4EA2"/>${T(60, 129, 'Đăng ký ngay', { c: '#fff', b: 1, a: 'middle' })}`,
    quyen: () => `<rect width="120" height="228" fill="#5B6382"/><rect x="10" y="60" width="100" height="100" rx="10" fill="#fff"/>${T(60, 82, 'Cho phép Vay Nhanh', { a: 'middle', b: 1, s: 7 })}${T(60, 92, 'truy cập danh bạ và ảnh?', { a: 'middle', b: 1, s: 7 })}<rect x="16" y="112" width="88" height="18" rx="4" fill="#2F6BFF"/>${T(60, 124, 'Cho phép', { a: 'middle', b: 1, c: '#fff' })}${T(60, 146, 'Không cho phép', { a: 'middle', s: 6.5, c: '#6B7183' })}`,
    quay: () => `<rect width="120" height="228" fill="#2B2B2B"/><circle cx="60" cy="92" r="30" fill="#F5C9A6"/><rect x="40" y="128" width="40" height="24" rx="3" fill="#E8F1FF"/><circle cx="60" cy="200" r="12" fill="#CC1020" stroke="#fff" stroke-width="3"/>${T(10, 16, '● REC', { s: 7, b: 1, c: '#FF5A66' })}`,
    trangThuHoi: () => `${thanh('Facebook')}<rect x="6" y="28" width="108" height="140" rx="6" fill="#fff"/><circle cx="22" cy="44" r="12" fill="#2F6BFF"/><path d="M17 44 l4 4 l8 -9" fill="none" stroke="#fff" stroke-width="2.5"/>${T(38, 42, 'Thu hồi tiền treo', { b: 1 })}${T(38, 50, 'Trang · 54 người theo dõi', { s: 5.5, c: '#6B7183' })}${dong(12, 72, 'HỖ TRỢ LẤY LẠI TIỀN BỊ LỪA. Chỉ cần đóng phí hồ sơ 1 triệu!', '#1B1F2B', 26)}<rect x="12" y="134" width="96" height="18" rx="4" fill="#1877F2"/>${T(60, 146, 'Nhắn tin', { c: '#fff', b: 1, a: 'middle' })}`,
    goApp: () => `${thanh('Cài đặt ứng dụng')}<rect x="44" y="50" width="32" height="32" rx="8" fill="#0B4EA2"/>${T(60, 98, 'Vay Nhanh ABC', { a: 'middle', b: 1, s: 7 })}<rect x="16" y="120" width="88" height="20" rx="5" fill="#CC1020"/>${T(60, 133, 'Gỡ cài đặt', { a: 'middle', b: 1, c: '#fff' })}`,
    smsLa: () => MAN.chat('09xx xxx 123', [['ho', 'Chị ơi đơn thuốc của mẹ em xong chưa ạ?'], ['toi', 'Bạn nhầm số rồi'], ['ho', 'Ôi em nhắn nhầm số! Xin lỗi anh nha. Anh học trường nào thế?']]),
    laiAo: () => `${thanh('Ngọc Anh')}<rect x="10" y="30" width="100" height="80" rx="6" fill="#0E1426"/><path d="M18 96 L40 86 L58 90 L78 64 L100 40" fill="none" stroke="#00A986" stroke-width="4"/>${T(16, 44, '+5.200.000đ', { b: 1, c: '#00A986', s: 8 })}${bong(118, 'Anh chỉ em đầu tư, cuối tháng đủ tiền học phí luôn.', false)}`,
    rut: () => MAN.tien('+200.000đ', 'Rút tiền từ sàn XYZ Coin'),
    soDu: () => `<rect width="120" height="228" fill="#0E1426"/>${T(60, 30, 'XYZ Coin', { a: 'middle', b: 1, c: '#FE7C00', s: 8 })}${T(60, 64, 'Số dư', { a: 'middle', c: '#A9AEC6', s: 7 })}${T(60, 84, '15.000.000đ', { a: 'middle', b: 1, c: '#fff', s: 13 })}<path d="M14 170 L34 150 L52 158 L74 120 L106 96" fill="none" stroke="#00A986" stroke-width="5"/><path d="M98 96 h8 v8" fill="none" stroke="#00A986" stroke-width="4"/>`,
    khoaRut: () => MAN.loi('Rút tiền thất bại', 'Hệ thống bảo trì do hacker. Nộp 20% phí để mở khóa.', 'Nộp phí'),
  };

  // ---------- Phụ kiện ----------
  const bongNghi = (x, y, t) => `<g><ellipse cx="${x}" cy="${y}" rx="${Math.max(40, t.length * 4)}" ry="22" fill="#fff" ${S2}/><circle cx="${x - 30}" cy="${y + 30}" r="6" fill="#fff" ${S2}/><circle cx="${x - 40}" cy="${y + 42}" r="3.5" fill="#fff" ${S2}/>${T(x, y + 4, t, { s: 13, b: 1, a: 'middle' })}</g>`;
  const chamHoi = (x, y) => `<text x="${x}" y="${y}" ${F} font-size="40" font-weight="700" fill="${YEL}" stroke="${NAVY}" stroke-width="2">?</text>`;
  const chamThan = (x, y, c = '#FF5A66') => `<text x="${x}" y="${y}" ${F} font-size="44" font-weight="700" fill="${c}" stroke="${NAVY}" stroke-width="2">!</text>`;
  const tim = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6 C0 -2 10 -2 10 4 C10 -2 20 -2 20 6 C20 14 10 18 10 22 C10 18 0 14 0 6Z" fill="#FF5A66" ${S2}/>`;
  const hoaDon = (x, y) => `<g transform="rotate(-8 ${x} ${y})"><rect x="${x}" y="${y}" width="70" height="86" fill="#fff" ${S2}/>${T(x + 8, y + 18, 'TIỀN TRỌ', { b: 1, s: 9 })}<path d="M${x + 8} ${y + 30} h54 M${x + 8} ${y + 40} h40" stroke="#C9D3E6" stroke-width="3"/>${T(x + 8, y + 70, '3.000.000đ', { b: 1, s: 10, c: '#CC1020' })}</g>`;
  const laptop = (x, y, w, noiDung) => `<rect x="${x}" y="${y}" width="${w}" height="${w * 0.62}" rx="6" fill="#2A3150" ${S}/><svg x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${w * 0.62 - 12}" viewBox="0 0 200 116"><rect width="200" height="116" fill="#F4F6FB"/>${noiDung}</svg><path d="M${x - 14} ${y + w * 0.62} h${w + 28} l-8 10 h-${w + 12}z" fill="#C9D3E6" ${S}/>`;
  const webSieuThi = `<rect width="200" height="22" fill="#FE7C00"/>${T(10, 15, 'sieuthixyz.vn · Trang chính thức', { c: '#fff', b: 1, s: 8 })}<rect x="10" y="32" width="180" height="40" rx="4" fill="#FFF1B8" stroke="#F4B63D"/>${T(18, 48, '⚠ CẢNH BÁO MẠO DANH', { b: 1, s: 9, c: '#B8860B' })}${T(18, 62, 'Siêu thị không tuyển CTV qua mạng xã hội.', { s: 7 })}${T(10, 90, 'Tuyển dụng: hiện không có vị trí nào.', { s: 7, c: '#6B7183' })}`;
  const zoom = `<rect width="200" height="116" fill="#1E1E1E"/><rect x="6" y="6" width="120" height="104" fill="#3A3A3A"/>${''}<rect x="132" y="6" width="62" height="50" fill="#2A3150"/><rect x="132" y="60" width="62" height="50" fill="#2A3150"/>${T(160, 34, 'Minh', { a: 'middle', c: '#fff', s: 8 })}<rect x="10" y="10" width="66" height="13" rx="3" fill="#000" opacity=".55"/>${T(43, 19.5, 'Cán bộ điều tra', { a: 'middle', c: '#fff', s: 7.5 })}`;
  const theMat = `<g transform="rotate(-10 320 200)"><rect x="270" y="170" width="110" height="68" rx="8" fill="#0B4EA2" ${S2}/><rect x="270" y="186" width="110" height="12" fill="#1B1F2B"/>${T(280, 226, 'Hotline: 1900 xxxx', { c: '#fff', s: 9, b: 1 })}</g>`;
  const toaNha = '';

  // ---------- 36 khung ----------
  const KHUNG = {
    '01': [
      () => nen.giuong() + `<g transform="rotate(-90 140 210)">${nguoi(140, 290, 0.75, { mat: 'met', tay: 'cam', man: '#DDE7FF' })}</g>` + hoaDon(300, 168),
      () => nen.toi('#16203D') + `<circle cx="200" cy="300" r="140" fill="${YEL}" opacity=".12"/>` + dienThoai(140, 20, 120, MAN.quangCao()) + `<circle cx="132" cy="250" r="16" fill="${SKIN}" ${S}/><circle cx="270" cy="250" r="16" fill="${SKIN}" ${S}/>`,
      () => nen.phong() + nguoi(170, 300, 1.05, { mat: 'vui', tay: 'go' }) + `<g transform="translate(270 50)"><rect width="110" height="34" rx="12" fill="#E3E7F0" ${S2}/>${T(10, 22, 'Nhận luôn nhé!', { s: 12, b: 1 })}</g>` + tim(300, 110, 1.2),
      () => nen.phong(`<rect width="400" height="300" fill="#CC1020" opacity=".25"/>`) + nguoi(150, 300, 1.05, { mat: 'hoang', tay: 'cam' }) + `<g transform="translate(250 60)"><rect width="130" height="70" rx="12" fill="#fff" ${S2}/><circle cx="24" cy="35" r="14" fill="#FE7C00"/>${T(24, 41, '$', { a: 'middle', b: 1, c: '#fff', s: 16 })}${T(46, 30, 'Nạp 200k', { b: 1, s: 12 })}${T(46, 46, 'kích hoạt', { s: 10, c: '#6B7183' })}</g>` + chamThan(220, 110),
      () => nen.ban() + nguoi(120, 300, 1, { mat: 'tinhtao', tay: 'chong-cam' }) + laptop(210, 110, 170, webSieuThi) + chamHoi(60, 90),
      () => nen.phong(`<rect width="400" height="300" fill="#00A986" opacity=".18"/>`) + nguoi(140, 300, 1.05, { mat: 'quyet', tay: 'go' }) + dienThoai(250, 30, 110, MAN.chan()),
    ],
    '02': [
      () => nen.phong() + nguoi(120, 300, 1, { mat: 'ngac', tay: 'cam' }) + dienThoai(230, 20, 120, MAN.chat('Cộng đồng việc online', [['he', 'Bạn được thêm vào nhóm · 482 thành viên'], ['ho', 'Bước 1: xin đơn. Bước 2: duyệt đơn. Dễ lắm em!']])),
      () => nen.phong() + nguoi(130, 300, 1.05, { mat: 'vui', tay: 'cam' }) + tim(40, 60, 1.4) + tim(70, 30, 1) + tim(30, 120, 0.9) + dienThoai(250, 30, 110, MAN.tien('+30.000đ', 'Thưởng nhiệm vụ thả tim')),
      () => nen.toi('#16203D') + dienThoai(150, 14, 120, MAN.nhom()) + nguoi(70, 300, 0.75, { mat: 'hamho', tay: '' }),
      () => nen.phong(`<rect width="400" height="300" fill="#CC1020" opacity=".25"/>`) + nguoi(130, 300, 1.05, { mat: 'lo', tay: 'go' }) + dienThoai(250, 30, 110, MAN.chuyen('2.000.000đ')),
      () => nen.phong() + nguoi(120, 300, 1, { mat: 'tinhtao', tay: 'chan' }) + dienThoai(240, 20, 120, MAN.loi('Thao tác sai', 'Bạn thao tác sai. Nạp thêm 5 triệu để rút toàn bộ.', 'Nạp ngay')),
      () => nen.congan() + `<rect width="400" height="300" fill="#00A986" opacity=".12"/>` + nguoi(130, 300, 1, { mat: 'quyet', tay: 'vay' }) + dienThoai(250, 120, 70, MAN.loi('Thao tác sai', 'Ảnh chụp màn hình làm bằng chứng.', '')),
    ],
    '03': [
      () => nen.phong() + nguoi(150, 300, 1.05, { mat: 'ngac', tay: 'tai' }) + `<g transform="translate(270 70)"><rect width="90" height="70" fill="#C9935B" ${S}/><path d="M0 22 H90 M45 0 V70" stroke="${NAVY}" stroke-width="3"/></g>` + T(300, 170, 'Shipper', { s: 14, b: 1, c: KEM }),
      () => nen.toi('#141B33') + dienThoai(40, 14, 120, MAN.goi('Cán bộ điều tra', 'Cuộc gọi video', '#2F3A18')) + `<g transform="translate(46 60) scale(0.55)">${nguoi(100, 240, 1, { ai: 'canbo', mat: 'gian', tay: '' })}</g>` + dienThoai(230, 20, 120, MAN.lenhBat()),
      () => nen.toi('#0D1226') + `<g transform="translate(200 10) scale(1.2)">${nguoi(100, 240, 0.9, { ai: 'canbo', mat: 'gian', tay: 'chi' })}</g>` + `<g opacity=".95">${nguoi(110, 300, 0.95, { mat: 'hoang', tay: 'cam' })}</g>` + `<text x="250" y="40" ${F} font-size="20" font-weight="700" fill="#FF5A66">BÍ MẬT!</text>`,
      () => nen.nhanghi() + `<rect width="400" height="300" fill="#CC1020" opacity=".18"/>` + nguoi(130, 300, 1, { mat: 'lo', tay: '' }) + laptop(220, 130, 160, zoom) + `<g transform="translate(250 136) scale(0.38)">${nguoi(100, 240, 1, { ai: 'canbo', mat: 'gian', tay: '' })}</g>`,
      () => nen.nhanghi() + nguoi(120, 300, 1, { mat: 'tinhtao', tay: 'tai' }) + `<g transform="translate(250 40)"><circle cx="60" cy="60" r="62" fill="#fff" ${S}/><g transform="translate(-4 -4) scale(0.55)">${nguoi(120, 240, 1, { ai: 'me', mat: 'lo', tay: 'tai' })}</g></g>` + `<circle cx="236" cy="150" r="8" fill="#fff" ${S2}/><circle cx="222" cy="168" r="5" fill="#fff" ${S2}/>`,
      () => nen.congan() + `<rect width="400" height="300" fill="#00A986" opacity=".12"/>` + nguoi(140, 300, 0.9, { mat: 'quyet', tay: '' }) + nguoi(270, 300, 0.85, { ai: 'ban', mat: 'nhehom', tay: 'vay' }),
    ],
    '04': [
      () => nen.ban() + hoaDon(40, 110) + nguoi(200, 300, 1, { mat: 'lo', tay: 'cam' }) + dienThoai(290, 20, 90, MAN.vayQC()),
      () => nen.toi('#16203D') + dienThoai(140, 14, 120, MAN.quyen()) + `<circle cx="236" cy="142" r="14" fill="${SKIN}" ${S}/>` + nguoi(60, 300, 0.7, { mat: 'nghingo', tay: '' }),
      () => nen.phong() + nguoi(130, 300, 1.05, { mat: 'binhthuong', tay: 'the' }) + dienThoai(260, 30, 100, MAN.quay()),
      () => nen.phong(`<rect width="400" height="300" fill="#CC1020" opacity=".25"/>`) + nguoi(130, 300, 1.05, { mat: 'hoang', tay: 'go' }) + dienThoai(250, 20, 120, MAN.loi('Giao dịch thất bại', 'Sai cú pháp tài khoản. Nộp 2 triệu sửa lỗi để giải ngân.', 'Nộp phí')),
      () => nen.phong() + nguoi(120, 300, 1, { mat: 'tinhtao', tay: 'chan' }) + dienThoai(240, 20, 120, MAN.trangThuHoi()),
      () => nen.phong(`<rect width="400" height="300" fill="#00A986" opacity=".18"/>`) + nguoi(110, 300, 0.95, { mat: 'nhehom', tay: 'cam' }) + nguoi(290, 300, 0.95, { ai: 'ban', mat: 'tinhtao', tay: 'vay', lat: 1 }) + dienThoai(170, 30, 70, MAN.goApp()),
    ],
    '05': [
      () => nen.phong() + nguoi(120, 300, 1, { mat: 'ngac', tay: 'cam' }) + dienThoai(240, 20, 120, MAN.smsLa()) + chamHoi(40, 80),
      () => nen.phong() + nguoi(120, 300, 1, { mat: 'vui', tay: 'go' }) + dienThoai(240, 20, 120, MAN.laiAo()),
      () => nen.phong() + nguoi(130, 300, 1.05, { mat: 'hamho', tay: 'cam' }) + dienThoai(250, 30, 110, MAN.rut()),
      () => nen.phong(`<rect width="400" height="300" fill="#CC1020" opacity=".22"/>`) + nguoi(120, 300, 1, { mat: 'hamho', tay: 'go' }) + dienThoai(240, 20, 120, MAN.soDu()),
      () => nen.phong() + nguoi(120, 300, 1, { mat: 'tinhtao', tay: 'chan' }) + dienThoai(240, 20, 120, MAN.khoaRut()),
      () => nen.phong(`<rect width="400" height="300" fill="#00A986" opacity=".18"/>`) + nguoi(110, 300, 0.95, { mat: 'quyet', tay: 'vay' }) + nguoi(290, 300, 1, { ai: 'anh', mat: 'tinhtao', tay: '', lat: 1 }),
    ],
    '06': [
      () => nen.phong() + nguoi(120, 300, 1, { mat: 'lo', tay: 'cam' }) + dienThoai(240, 20, 120, MAN.lich()),
      () => nen.toi('#16203D') + dienThoai(140, 14, 120, MAN.webGia()) + `<circle cx="232" cy="150" r="14" fill="${SKIN}" ${S}/>` + nguoi(60, 300, 0.7, { mat: 'binhthuong', tay: '' }),
      () => nen.phong() + nguoi(140, 300, 1.05, { mat: 'nghingo', tay: 'tai' }) + dienThoai(260, 30, 100, MAN.goi('Ngân hàng ABC', 'Đang gọi…')),
      () => nen.toi('#2A0A10') + dienThoai(150, 14, 120, MAN.otp()) + nguoi(70, 300, 0.75, { mat: 'hoang', tay: '' }) + chamThan(310, 90),
      () => nen.phong() + nguoi(120, 300, 1, { mat: 'nhehom', tay: 'go' }) + dienThoai(240, 20, 120, MAN.appThat()),
      () => nen.phong(`<rect width="400" height="300" fill="#00A986" opacity=".18"/>`) + nguoi(110, 300, 1, { mat: 'quyet', tay: 'tai' }) + theMat + dienThoai(220, 14, 80, MAN.canhBaoBan()),
    ],
  };

  function veKhung(so, k) {
    const f = (KHUNG[so] || [])[k];
    const inner = f ? f() : nen.toi();
    return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
  }
  root.veKhung = veKhung;
  if (typeof module !== 'undefined') module.exports = { veKhung };
})(typeof window !== 'undefined' ? window : globalThis);

