
// Tỉnh Táo – dữ liệu trang 3 (Sáu chiêu lừa phổ biến) và trang 4 (Giải mã chiêu lừa)
// Bản 3 (30/11/2026): theo bản Docs nhóm đã sửa; tình huống thực tế lấy từ báo lớn, có ảnh; bớt ngoặc kép.
// vuThat: mới nhất trước. anh: [đường dẫn, chú thích, nguồn ảnh].
window.SCAMS = [
  {
    id: 'viec-nhe-luong-cao', so: '01', ten: 'Việc nhẹ lương cao', nhom: 'Việc làm',
    moi: ['Minh và công việc lương cao không cần kinh nghiệm','Việc nhẹ, lương hấp dẫn, không cần kinh nghiệm. Nghe có vẻ quá hời, nhưng có thật không?'],
    tomTat: 'Tin tuyển cộng tác viên mạo danh thương hiệu lớn, hứa lương cao bất thường, rồi đòi nạp tiền trước khi nhận việc.',
    loiDu: 'Tuyển CTV đánh giá sản phẩm tại nhà, 400k/ngày. Em nạp 200k vào ví để kích hoạt tài khoản là bắt đầu được luôn.',
    kichBan: [
      'Chạy quảng cáo trả tiền trên Facebook, Threads; mạo danh siêu thị, sàn thương mại điện tử lớn.',
      'Hứa 300–500 nghìn đồng/ngày, không cần kinh nghiệm; người tự xưng nhân viên chăm sóc khách hàng nhắn riêng hướng dẫn.',
      'Yêu cầu nạp tiền vào ví, đóng phí kích hoạt, hoặc kéo sang một dự án đầu tư.',
      'Nhận tiền xong thì chặn liên lạc, hoặc đòi thêm khoản khác.'
    ],
    dauHieu: [
      'Mạo danh thương hiệu lớn, chạy quảng cáo được tài trợ.',
      'Lương cao bất thường, không hợp đồng, không địa chỉ.',
      'Đòi nạp tiền hoặc đóng phí kích hoạt trước khi được làm.'
    ],
    canLam: [
      'Không nộp bất kỳ khoản phí nào để được nhận việc.',
      'Tra tên công ty, mã số thuế; vào trang chính thức của thương hiệu để kiểm tra tin tuyển dụng.',
      'Tìm việc qua kênh của trường hoặc trang tuyển dụng có xác thực.'
    ],
    truyen: [
      ['Buổi tối, Minh nằm lướt Facebook, Threads trên điện thoại.', 'Tháng này tiêu lố rồi…'],
      ['Cận cảnh màn hình: một quảng cáo được tài trợ mang logo siêu thị lớn.', 'Tuyển CTV đánh giá sản phẩm tại nhà, 400k/ngày!'],
      ['Minh bấm nhắn tin, tài khoản tự xưng chăm sóc khách hàng trả lời ngay, rất nhiệt tình.', 'Em được nhận luôn nhé! Bên chị đang cần gấp.'],
      ['Tin nhắn mới hiện lên, Minh khựng lại.', 'Em nạp 200k vào ví để kích hoạt tài khoản nha.'],
      ['Minh dừng 5 giây, vào trang chính thức của siêu thị: không có tin tuyển dụng nào, chỉ có thông báo cảnh báo mạo danh.', 'Khoan… việc gì mà bắt mình trả tiền trước?'],
      ['Minh chặn tài khoản, báo cáo quảng cáo.', 'Việc thật không bắt mình trả tiền để được làm.']
    ],
    vuThat: [
      { ngay: '14/11/2026', noi: 'Đà Nẵng', so: 'Rút chiếm đoạt hơn 11 tỷ đồng', ke: 'Một nhóm đăng tin tuyển việc nhẹ lương cao trên mạng xã hội để tiếp cận người trẻ, sinh viên. Khi có người liên hệ xin việc, nhóm này chuyển sang dụ góp vốn vào các dự án tiền ảo, có người phải vay mượn, bán nhà đất, rồi khóa chức năng rút tiền. Công an đã khởi tố hai người cầm đầu và triệu tập 86 người liên quan.', tieuDe: 'Đi tìm việc làm, bị dụ bán nhà đầu tư tiền ảo', nguon: ['VnExpress, 14/11/2026', 'https://vnexpress.net/di-tim-viec-lam-bi-du-ban-nha-dau-tu-tien-ao-5144659.html'], anh: ['assets/chieu-tro/media/8dac30ac.jpg', 'Công an làm việc với những người được triệu tập (đã làm mờ mặt)', 'Ảnh: Công an Đà Nẵng'] },
      { ngay: '23/10/2026', noi: 'Nghệ An', so: 'Hơn 220 tỷ đồng', ke: 'Ứng dụng Tatao Live quảng cáo kiếm tiền tại nhà bằng cách xem video. Người tham gia phải nộp tiền mua gói từ 2,9 triệu đến hơn 418 triệu đồng để kích hoạt tài khoản. Thời gian đầu vẫn được trả tiền để tạo lòng tin, đến tháng 4 thì lệnh rút treo mãi và văn phòng đóng cửa. Khoảng 40.000 người đã nộp tiền, Công an Nghệ An khởi tố 7 người.', tieuDe: '40.000 người Việt sập bẫy \'giấc mơ kiếm tiền\' bằng AI trên Tatao Live', nguon: ['VnExpress, 23/10/2026', 'https://vnexpress.net/40-000-nguoi-viet-sap-bay-giac-mo-kiem-tien-bang-ai-tren-tatao-live-5135952.html'], anh: ['assets/chieu-tro/media/3b810a08.jpg', 'Phòng làm việc với dàn máy tính bị khám xét, thu giữ', 'Ảnh: Công an cung cấp'] },
      { ngay: '11/10/2026', noi: 'Cần Thơ', so: '260 triệu đồng của 3 người', ke: 'Thấy người đăng bài tìm việc trên Facebook, một đối tượng giả làm người tuyển dụng, lập thêm Zalo giả giám đốc một công ty lớn và hứa có việc kèm nhiều ưu đãi. Sau đó hắn yêu cầu chuyển tiền làm hồ sơ, may đồng phục, mở thẻ tín dụng. Ba người đã chuyển tổng 260 triệu đồng mà không có việc làm.', tieuDe: 'Cần Thơ: Nâng cao cảnh giác khi tìm việc làm có thu nhập, ưu đãi hấp dẫn', nguon: ['VietnamPlus, 11/10/2026', 'https://www.vietnamplus.vn/can-tho-nang-cao-canh-giac-khi-tim-viec-lam-co-thu-nhap-uu-dai-hap-dan-post1141325.vnp'], anh: ['assets/chieu-tro/media/407aa72a.jpg', 'Điều tra viên đọc lệnh bắt tạm giam đối tượng', 'Ảnh: TTXVN', 'center 60%'] }
    ]
  },
  {
    id: 'lam-nhiem-vu-chot-don', so: '02', ten: 'Làm nhiệm vụ, chốt đơn', nhom: 'Việc làm',
    moi: ['Minh và những nhiệm vụ kiếm tiền qua mạng','Làm vài nhiệm vụ đã có tiền về tài khoản. Nhưng tại sao càng làm, Minh lại càng phải nạp thêm tiền?'],
    tomTat: 'Kiếm hoa hồng nhờ thả tim, xin đơn và duyệt đơn; vài lần đầu được trả vài chục nghìn thật để tạo lòng tin.',
    loiDu: 'Nhiệm vụ đầu thưởng 30k, chuyển ngay. Đơn VIP nạp 2 triệu, làm đủ 5 đơn là rút cả gốc lẫn lãi.',
    kichBan: [
      'Kéo vào nhóm Telegram, Zalo, Messenger làm nhiệm vụ thả tim, xin đơn và duyệt đơn.',
      'Trả trước 5.000–30.000 đồng thật cho vài nhiệm vụ đầu.',
      'Chuyển sang đơn lớn: phải nạp tiền trước, làm đủ 5 đơn mới được rút.',
      'Báo thao tác sai, đòi nạp thêm; hết tiền thì chặn liên lạc.'
    ],
    dauHieu: [
      'Được trả vài chục nghìn đồng rất dễ ở mấy lần đầu.',
      'Phải nạp tiền, hoặc làm đủ số đơn mới rút được.',
      'Nhóm chat liên tục có người khoe nhận tiền (thường là tài khoản ảo).'
    ],
    canLam: [
      'Dừng ngay khi bị yêu cầu nạp tiền, kể cả đã được trả vài lần.',
      'Không nạp thêm để gỡ lại tiền đã mất.',
      'Lưu tin nhắn, số tài khoản nhận tiền để trình báo.'
    ],
    truyen: [
      ['Minh được thêm vào một nhóm chat lạ tên Cộng đồng việc online.', 'Bước 1: xin đơn. Bước 2: duyệt đơn. Dễ lắm em!'],
      ['Nhiệm vụ: thả tim 3 video. Minh làm và nhận được 30k thật.', 'Ủa, có tiền thật này!'],
      ['Trong nhóm, nhiều người liên tục khoe ảnh nhận tiền triệu.', 'Hôm nay mình rút 4 triệu rồi nha mọi người!'],
      ['Tin nhắn riêng gửi Minh, Minh chuyển 2 triệu.', 'Đơn VIP nạp 2 triệu. Làm đủ 5 đơn mới rút được nha.'],
      ['Màn hình báo lỗi; Minh dừng 5 giây, không bấm nạp.', 'Bạn thao tác sai. Nạp thêm 5 triệu để rút toàn bộ.'],
      ['Minh chụp màn hình làm bằng chứng và đi trình báo.', 'Tiền nhỏ ban đầu chỉ là mồi câu.']
    ],
    vuThat: [
      { ngay: '26/10/2026', noi: 'Hà Tĩnh', so: 'Mất hơn 90 triệu, giữ lại được hơn 100 triệu đồng', ke: 'Chị T. làm nhiệm vụ bán hàng nhận hoa hồng trên mạng và đã chuyển hơn 90 triệu đồng. Đến lúc muốn rút, chị bị đòi nộp thêm hơn 100 triệu đồng để hoàn tất nhiệm vụ. Khi chị ra ngân hàng rút tiền tiết kiệm, nhân viên thấy bất thường nên báo công an, giao dịch được dừng kịp.', tieuDe: 'Cuối năm, lừa tiền qua mạng gia tăng', nguon: ['Thanh Niên, 26/10/2026', 'https://thanhnien.vn/cuoi-nam-lua-tien-qua-mang-gia-tang-185261025210129289.htm'], anh: ['assets/chieu-tro/media/27123589.jpg', 'Tin nhắn mời làm nhiệm vụ nạp 1 triệu nhận hoa hồng 300.000 đồng (ảnh minh họa thủ đoạn)', 'Ảnh: B.C.A'] },
      { ngay: '11/8/2026', noi: 'Nghệ An', so: 'Hơn 71 tỷ đồng của 6 người', ke: 'Đường dây giả danh sàn Lazada, dùng tài khoản Facebook, TikTok giả hình phụ nữ giàu có để làm quen, rồi rủ nạn nhân làm nhiệm vụ tăng tương tác và thanh toán đơn hàng ảo. Vài lần đầu được hoàn gốc và trả hoa hồng, sau đó bị yêu cầu chuyển số lớn hơn rồi bị cắt liên lạc. Một người mất tới 41 tỷ đồng; 48 người bị đưa ra xét xử.', tieuDe: '48 người lừa đảo qua sàn Lazada giả, chiếm đoạt hơn 71 tỷ đồng', nguon: ['VnExpress, 11/8/2026', 'https://vnexpress.net/48-nguoi-lua-dao-qua-san-lazada-gia-chiem-doat-hon-71-ty-dong-5107826.html'], anh: ['assets/chieu-tro/media/99e48d05.jpg', 'Các bị cáo tại phiên tòa sáng 11/8', 'Ảnh: Hùng Lê', 'center 70%'] },
      { ngay: '13/2/2026', noi: 'Đồng Nai', so: 'Hơn 2.500 tỷ đồng', ke: 'Nhóm lừa đảo dùng Facebook giả làm nữ du học sinh để làm quen, rồi rủ kiếm tiền online bằng cách đặt đơn trên các ứng dụng mua sắm giả để hưởng hoa hồng. Khi nạn nhân đã nạp số tiền lớn, nhóm này liên tục đòi thêm phí rút vốn, thuế, phí xác minh; ai không nộp nổi thì bị chặn liên lạc. Công an đã bắt 14 người, hàng nghìn người là bị hại.', tieuDe: 'Hàng ngàn người "sập bẫy" đường dây lừa đảo hơn 2.500 tỉ đồng', nguon: ['Người Lao Động, 13/2/2026', 'https://nld.com.vn/hang-ngan-nguoi-sap-bay-duong-day-lua-dao-hon-2500-ti-dong-196260213171703077.htm'], anh: ['assets/chieu-tro/media/c3b87af1.jpg', 'Tang vật thu giữ gồm vàng, sổ đỏ và ô tô', 'Ảnh: Báo Người Lao Động'] }
    ]
  },
  {
    id: 'bat-coc-online', so: '03', ten: 'Bắt cóc online', nhom: 'Giả danh',
    moi: ['Minh và cuộc gọi tự xưng là công an','Một cuộc gọi bất ngờ kèm lời đe dọa và yêu cầu chuyển tiền. Liệu Minh có đang gặp công an thật?'],
    tomTat: 'Giả danh công an, viện kiểm sát, gửi lệnh bắt giả, ép sinh viên tự cô lập ở nhà nghỉ rồi xin tiền gia đình.',
    loiDu: 'Đây là lệnh bắt giữ của em. Thuê phòng ở một mình, bật Zoom 24/24, tuyệt đối không nói với ai.',
    kichBan: [
      'Giả shipper báo có đơn hàng chưa nhận, kết bạn Zalo, rồi chuyển sang giả công an, viện kiểm sát.',
      'Gửi lệnh bắt giữ, quyết định phong tỏa tài sản giả; dọa liên quan rửa tiền, ma túy.',
      'Bắt thuê nhà nghỉ, khách sạn ở một mình, bật Zoom để giám sát suốt ngày đêm, cắt liên lạc với gia đình.',
      'Ép xin tiền bố mẹ (lấy cớ du học, trao đổi sinh viên) hoặc báo gia đình con bị bắt cóc, đòi tiền chuộc.'
    ],
    dauHieu: [
      'Làm việc qua điện thoại, gọi video, Zoom; gửi lệnh bắt qua Zalo.',
      'Bắt giữ bí mật, tự cô lập ở nhà nghỉ, khách sạn.',
      'Bắt chuyển tiền để chứng minh mình vô tội.'
    ],
    canLam: [
      'Cúp máy, gọi ngay cho người thân hoặc thầy cô.',
      'Đến trực tiếp trụ sở công an gần nhất để xác minh. Công an không làm việc qua video call.',
      'Gia đình nhận cuộc gọi đòi tiền: liên lạc trực tiếp với con và báo công an trước khi làm gì khác.'
    ],
    truyen: [
      ['Minh nhận cuộc gọi tự xưng shipper.', 'Em có đơn hàng chưa nhận, kết bạn Zalo để anh gửi mã nhé.'],
      ['Cuộc gọi video: người mặc quân phục công an; Zalo nhận ảnh lệnh bắt giữ có tên Minh.', 'Em liên quan đường dây rửa tiền. Đây là lệnh bắt của em.'],
      ['Giọng nói nghiêm khắc, dồn dập.', 'Đây là bí mật điều tra. Không được nói với bất kỳ ai.'],
      ['Minh ngồi một mình trong phòng nhà nghỉ, laptop bật Zoom.', 'Giữ Zoom 24/24. Gọi xin bố mẹ tiền đi trao đổi sinh viên.'],
      ['Minh dừng 5 giây, lén gọi cho mẹ.', 'Công an không làm việc qua video đâu con! Về ngay!'],
      ['Minh cùng bạn đến trụ sở công an phường trình báo.', 'Bí mật là thứ kẻ lừa cần nhất.']
    ],
    vuThat: [
      { ngay: '23/10/2026', noi: 'Bảy Hiền, TP.HCM', so: 'Hơn 3 triệu đồng', ke: 'Một bạn trẻ sinh năm 2008 được công an tìm thấy ở một khách sạn chưa đầy một giờ sau khi nhận tin báo. Lúc đó bạn vẫn đang gọi Zoom với kẻ gian được cho là ở Campuchia và đã chuyển hơn 3 triệu đồng theo hướng dẫn.', tieuDe: 'Cảnh báo thủ đoạn lừa đảo, "Bắt cóc online" nhằm vào người trẻ', nguon: ['VietnamPlus, 1/11/2026', 'https://www.vietnamplus.vn/canh-bao-thu-doan-lua-dao-bat-coc-online-nham-vao-nguoi-tre-post1145526.vnp'], anh: ['assets/chieu-tro/media/0b4ec598.jpg', 'Công an lấy lời khai nạn nhân (nạn nhân quay lưng)', 'Ảnh: Công an TP.HCM'] },
      { ngay: '4/10/2026', noi: 'Linh Xuân, TP.HCM', so: 'Mất hơn 90 triệu đồng', ke: 'Một sinh viên năm hai bị kẻ xưng công an Hà Nội vu dính vào đường dây rửa tiền. Bạn cầm xe, vay qua app để chuyển hơn 90 triệu đồng, rồi bị ép ở một mình trong khách sạn và gọi xin gia đình 800 triệu đồng với cớ đi du học. Gia đình thấy lạ nên báo công an kịp.', tieuDe: 'Thêm một vụ "bắt cóc online" tống tiền sinh viên và gia đình', nguon: ['Công an Nhân dân, 4/10/2026', 'https://cand.vn/them-mot-vu-bat-coc-online-tong-tien-sinh-vien-va-gia-dinh-post823965.html'], anh: ['assets/chieu-tro/media/f959ef7a.jpg', 'Nam sinh viên tự nhốt mình trong phòng khách sạn (đã làm mờ mặt)', 'Ảnh: Báo Công an Nhân dân', 'center 40%'] },
      { ngay: '29/9/2026', noi: 'Đức Nhuận, TP.HCM', so: 'Bị đòi 150 triệu đồng', ke: 'Một tân sinh viên mới lên thành phố 10 ngày bị kẻ mặc đồ giống công an gọi video, vu dính vào vụ ma túy, rồi ép rời nhà ra ngồi một mình ở quán cà phê. Kẻ gian nhắn gia đình đòi 150 triệu đồng tiền chuộc; công an tìm thấy bạn khoảng một giờ sau.', tieuDe: 'Những giây phút nghẹt thở cuộc giải cứu nữ sinh bị "bắt cóc online"', nguon: ['Công an Nhân dân, 3/10/2026', 'https://cand.vn/nhung-giay-phut-nghet-tho-cuoc-giai-cuu-nu-sinh-bi-bat-coc-online-post823897.html'], anh: ['assets/chieu-tro/media/57e0e2cb.jpg', 'Nạn nhân được tìm thấy tại quán cà phê (đã làm mờ mặt)', 'Ảnh: Báo Công an Nhân dân'] }
    ]
  },
  {
    id: 'vay-tien-online', so: '04', ten: 'Vay tiền online', nhom: 'Tiền bạc',
    moi: ['Minh và lời mời vay tiền siêu tốc','Vay tiền chỉ trong 5 phút, không cần thế chấp. Nhưng khoản phí phải trả trước là gì?'],
    tomTat: 'App vay gắn logo ngân hàng không giải ngân mà đòi phí sửa lỗi; mất tiền rồi lại gặp trang hứa lấy lại tiền, thực chất là bẫy thứ hai.',
    loiDu: 'Duyệt vay 5 phút. Quay video cầm căn cước để xét duyệt, nộp phí sửa lỗi hệ thống là giải ngân ngay.',
    kichBan: [
      'Quảng cáo vay lãi thấp trên Facebook, gắn logo ngân hàng lớn.',
      'Cài app lạ, bắt quay video cầm căn cước, cấp quyền danh bạ.',
      'Không giải ngân; báo sai cú pháp, lỗi hệ thống, đòi phí sửa lỗi, phí bảo hiểm.',
      'Mất tiền rồi lại gặp trang thu hồi tiền treo: bẫy lừa lần hai.'
    ],
    dauHieu: [
      'Đòi nộp phí trước khi nhận tiền vay, kể cả phí sửa lỗi.',
      'Bắt quay video cầm căn cước, xin quyền truy cập danh bạ.',
      'Trang hứa lấy lại tiền bị lừa cũng là lừa.'
    ],
    canLam: [
      'Chỉ vay ở ngân hàng, công ty tài chính được cấp phép.',
      'Không cấp quyền danh bạ, ảnh cho ứng dụng vay.',
      'Đã mất tiền: báo công an, không nhờ dịch vụ thu hồi tiền.'
    ],
    truyen: [
      ['Minh nhìn hóa đơn tiền trọ 3 triệu, quảng cáo hiện lên kèm logo ngân hàng.', 'Vay 5 phút, lãi 0% tuần đầu!'],
      ['Minh tải ứng dụng; màn hình xin quyền danh bạ và ảnh. Minh bấm Cho phép.', 'Chắc phải vậy mới duyệt được…'],
      ['Tin nhắn từ người tự xưng nhân viên duyệt vay.', 'Duyệt 5 triệu! Em quay video cầm căn cước để xác minh nhé.'],
      ['Tiền không về; tin nhắn báo lỗi, Minh chuyển tiền sửa lỗi.', 'Sai cú pháp tài khoản. Nộp 2 triệu sửa lỗi để giải ngân.'],
      ['Một trang Thu hồi tiền treo nhắn tới; Minh dừng 5 giây.', 'Lại đòi phí trước? Đây cũng là lừa.'],
      ['Minh gỡ ứng dụng, kể với bạn cùng phòng, đi trình báo.', 'Cần tiền gấp là lúc dễ bị lừa nhất.']
    ],
    vuThat: [
      { ngay: '24/11/2026', noi: 'Cần Thơ', so: 'Mất 20 triệu đồng', ke: 'Một sinh viên sinh năm 2004 tải app vay lạ từ quảng cáo trên Facebook. Tiền không về, kẻ gian lấy cớ sai cú pháp để bắt nộp phí sửa lỗi nhiều lần. Sau đó bạn tìm đến người tự xưng chuyên viên lấy lại tiền và bị đòi thêm phí, may được công an ngăn kịp.', tieuDe: 'Cảnh giác bẫy kép lừa đảo trên không gian mạng', nguon: ['Công an Nhân dân, 24/11/2026', 'https://cand.vn/canh-giac-bay-kep-lua-dao-tren-khong-gian-mang-post828563.html'], anh: ['assets/chieu-tro/media/d8f86b21.jpg', 'Đoạn chat báo giao dịch thất bại giữa nạn nhân và kẻ lừa', 'Ảnh: Báo Công an Nhân dân'] },
      { ngay: '5/9/2026', noi: 'Đà Nẵng', so: 'Hơn 4 tỷ đồng', ke: 'Một nhóm lập trang Facebook mượn hình người nổi tiếng để quảng cáo cho vay, rồi kéo người vay sang Zalo lấy căn cước. Chúng đòi phí duyệt hồ sơ, rồi lấy cớ chuyển sai nội dung, thuế 10% để đòi tiếp; một phụ nữ mất gần 54 triệu đồng chỉ trong vài ngày.', tieuDe: 'Đà Nẵng triệt phá đường dây giả danh Huấn Hoa Hồng, lừa đảo cho vay online', nguon: ['Tiền Phong, 5/9/2026', 'https://tienphong.vn/da-nang-triet-pha-duong-day-gia-danh-huan-hoa-hong-lua-dao-cho-vay-online-post1873961.tpo'], anh: ['assets/chieu-tro/media/e85ba319.jpg', 'Công an làm việc với các đối tượng trong đường dây', 'Ảnh: Công an cung cấp'] },
      { ngay: '28/5/2026', noi: 'Hà Nội', so: 'Khoảng 11,7 tỷ đồng', ke: 'Nhóm 20 người, phần lớn 20–30 tuổi, chạy quảng cáo hỗ trợ vay vốn rồi bắt người vay nộp tiền đặt cọc, phí bảo hiểm, phí kích hoạt giải ngân, mỗi lần từ vài trăm nghìn đến 10 triệu đồng. Ai nghi ngờ thì bị chặn liên lạc.', tieuDe: 'Giả \'Huấn Hoa Hồng\' để lừa cho vay tiền không cần thế chấp', nguon: ['VnExpress, 28/5/2026', 'https://vnexpress.net/gia-huan-hoa-hong-de-lua-cho-vay-tien-khong-can-the-chap-5079217.html'], anh: ['assets/chieu-tro/media/13d71e54.jpg', 'Các bị cáo tại phiên tòa', 'Ảnh: Danh Lam (VnExpress)'] }
    ]
  },
  {
    id: 'dau-tu-tien-ao', so: '05', ten: 'Đầu tư tiền ảo', nhom: 'Tiền bạc',
    moi: ['Minh và người lạ nhắn tin nhầm số','Bắt đầu từ một tin nhắn nhầm, Minh dần được rủ rê đầu tư với lời hứa sinh lời mỗi ngày. Có gì đáng ngờ?'],
    tomTat: 'Làm quen bằng tin nhắn nhầm số hoặc tin tuyển dụng, rồi dụ nạp tiền vào sàn, dự án tiền ảo giả.',
    loiDu: 'Ôi em xin lỗi, nhắn nhầm số… Mà anh học trường nào thế? Em đang đầu tư, lãi 3%/ngày, anh thử không?',
    kichBan: [
      'Làm quen bằng tin nhắn nhầm số, hoặc qua tin tuyển dụng việc nhẹ lương cao.',
      'Khoe lợi nhuận, mời vào sàn hoặc dự án có báo cáo kiểm toán giả.',
      'Cho nạp ít và rút được vài lần; thúc vay mượn, cầm cố để nạp thêm.',
      'Khóa rút tiền với lý do bảo trì, bị hacker, đòi thuế, phí, rồi biến mất.'
    ],
    dauHieu: [
      'Cam kết lãi cao, chắc chắn, không rủi ro.',
      'Người lạ nhắn nhầm rồi làm thân, rủ đầu tư.',
      'Không rút được tiền vì lý do bảo trì, bị hacker, phải nộp phí.'
    ],
    canLam: [
      'Không tin bất kỳ lời cam kết lãi chắc chắn nào.',
      'Không nạp tiền vào sàn qua đường link người lạ gửi.',
      'Bị khóa tài khoản: dừng nạp, lưu bằng chứng, trình báo.'
    ],
    truyen: [
      ['Minh nhận tin nhắn từ một số lạ.', 'Chị ơi đơn thuốc của mẹ em xong chưa ạ? … Ôi em nhắn nhầm số!'],
      ['Hai bên trò chuyện vài ngày; người đó gửi ảnh lãi tiền triệu.', 'Anh chỉ em đầu tư, cuối tháng đủ tiền học phí luôn.'],
      ['Minh nạp 1 triệu, thấy lãi tăng và rút được 200k.', 'Ơ, rút được thật này!'],
      ['Minh nạp thêm 10 triệu tiền học phí. Số dư nhảy lên 15 triệu.', 'Sướng quá, sắp giàu rồi!'],
      ['Bấm rút tiền, màn hình báo đỏ; Minh dừng 5 giây.', 'Hệ thống bảo trì do hacker. Nộp 20% phí để mở khóa.'],
      ['Minh kể với anh chị khóa trên và đi trình báo.', 'Không có khoản lãi nào chắc chắn cả.']
    ],
    vuThat: [
      { ngay: '4/11/2026', noi: 'Tân Mỹ, TP.HCM', so: '112 điện thoại, 34 máy tính bị thu giữ', ke: 'Công an kiểm tra một căn nhà và phát hiện 14 người nước ngoài nghi lập sàn chứng khoán ảo giống sàn quốc tế. Nhóm làm quen nạn nhân qua WhatsApp theo kịch bản soạn sẵn, cho số lãi trên sàn tăng vọt để nạp thêm rồi khóa lệnh, chiếm hết tiền.', tieuDe: 'Phát hiện nhóm người nước ngoài nghi lập sàn chứng khoán ảo lừa đảo', nguon: ['Thanh Niên, 9/11/2026', 'https://thanhnien.vn/phat-hien-nhom-nguoi-nuoc-ngoai-nghi-lap-san-chung-khoan-ao-lua-dao-185261109082922832.htm'], anh: ['assets/chieu-tro/media/b79c8038.jpg', 'Công an làm việc với nhóm người nghi lập sàn chứng khoán ảo', 'Ảnh: Công an cung cấp (Thanh Niên)'] },
      { ngay: '4/11/2026', noi: 'Đà Nẵng', so: 'Hơn 100 tỷ đồng', ke: 'Một người đàn ông 49 tuổi cùng đồng phạm lập công ty ma, mở tài khoản trùng tên các dự án trên ứng dụng đầu tư giả LB-Pro để dụ người góp vốn. Tiền nạp vào được đổi ngay sang tiền ảo USDT rồi chuyển ra nước ngoài.', tieuDe: 'Đà Nẵng phá đường dây lừa đầu tư chứng khoán ảo hơn 100 tỷ đồng', nguon: ['VnExpress, 4/11/2026', 'https://vnexpress.net/da-nang-pha-duong-day-lua-dau-tu-chung-khoan-ao-hon-100-ty-dong-5140494.html'], anh: ['assets/chieu-tro/media/9ba5d103.jpg', 'Nghi phạm cầm đầu tại cơ quan công an', 'Ảnh: Thành Huynh (VnExpress)'] },
      { ngay: '9/10/2026', noi: 'Cần Thơ', so: 'Hơn 26,5 tỷ đồng', ke: 'Đường dây ở Campuchia hướng dẫn nạn nhân tải ứng dụng, tạo tài khoản rồi nạp tiền vào một sàn vàng ảo. Lấy được tiền rồi, chúng còn cho người giả luật sư hứa đòi lại tiền để lừa thêm lần nữa.', tieuDe: 'Khởi tố 24 bị can trong đường dây lừa đảo đầu tư vàng ảo', nguon: ['Dân Trí, 9/10/2026', 'https://dantri.com.vn/phap-luat/khoi-to-24-bi-can-trong-duong-day-lua-dao-dau-tu-vang-ao-20261009151325765.htm'], anh: ['assets/chieu-tro/media/41d7e8ac.jpg', 'Các đối tượng trong đường dây lừa đầu tư vàng ảo', 'Ảnh: Công an cung cấp (Dân Trí)', 'center 75%'] }
    ]
  },
  {
    id: 'chiem-doat-otp', so: '06', ten: 'Chiếm đoạt mã OTP', nhom: 'Giả danh',
    moi: ['Minh và tin nhắn cảnh báo khóa thẻ','Tin nhắn thông báo thẻ ngân hàng sắp bị khóa, đường link trông cũng rất thật. Minh có nên nhấn vào không?'],
    tomTat: 'Tin nhắn hiện đúng tên ngân hàng, NAPAS kèm link nhái; hoặc link bình chọn, nhận quà để lấy OTP, chiếm Zalo.',
    loiDu: '[NGAN HANG ABC] The tin dung cua Quy khach co giao dich bat thuong, tam han che. Xac minh ngay: abcbank-xacminh.icu',
    kichBan: [
      'SMS hiển thị đúng tên ngân hàng, NAPAS (do trạm phát sóng giả), báo giao dịch bất thường hoặc mời đổi điểm thưởng.',
      'Dẫn tới web giả, tên miền nhái (đuôi .icu, thêm chữ vn- ở đầu).',
      'Xin số thẻ, mật khẩu, mã OTP; hoặc gửi link bình chọn, nhận quà để chiếm Zalo.',
      'Rút tiền; hoặc dùng Zalo bị chiếm, gọi video deepfake mượn tiền bạn bè.'
    ],
    dauHieu: [
      'Ai xin mã OTP cũng là lừa, kể cả khi tin hiện tên ngân hàng.',
      'Tin không dấu, link tên miền lạ (đuôi .icu, thêm vn- ở đầu).',
      'Hối thúc: thẻ tạm bị hạn chế, 5 phút nữa sẽ khóa.'
    ],
    canLam: [
      'Không bao giờ đọc hay gửi mã OTP cho bất kỳ ai.',
      'Chỉ đăng nhập qua ứng dụng chính thức, không qua đường link trong tin nhắn.',
      'Lỡ đưa mã: gọi ngay tổng đài ngân hàng (số in sau thẻ) để khóa tài khoản.'
    ],
    truyen: [
      ['Minh nhận SMS hiện tên NGAN HANG ABC, nằm chung luồng với tin thật.', 'Tai khoan cua Quy khach bi tam khoa. Xac thuc ngay tai link.'],
      ['Minh bấm vào đường link, trang web trông giống hệt ứng dụng ngân hàng.', 'Đúng logo, đúng màu luôn…'],
      ['Ngay sau đó có cuộc gọi đến.', 'Bên em là ngân hàng. Anh đọc mã OTP để mở khóa nhé.'],
      ['Cận cảnh tin nhắn OTP, dòng cuối ghi rõ: Không chia sẻ mã này cho bất kỳ ai.', 'Ơ… sao lại phải đọc mã cho họ?'],
      ['Minh dừng 5 giây, cúp máy, tự mở ứng dụng ngân hàng chính thức: tài khoản vẫn bình thường.', 'Suýt nữa thì mất hết!'],
      ['Minh gọi tổng đài in sau thẻ để báo, nhắn cảnh báo cho bạn bè.', 'OTP là chìa khóa nhà. Không đưa cho ai.']
    ],
    vuThat: [
      { ngay: '14/11/2026', noi: 'Khánh Hòa', so: 'Hỏi mượn 30 triệu đồng', ke: 'Một phó giám đốc sở nhận tin Zalo từ tài khoản đồng nghiệp nhờ bình chọn cho con gái. Ông bấm link, nhập tên và số điện thoại, rồi mất luôn tài khoản; kẻ gian dùng các tài khoản bị chiếm nhắn nhiều người hỏi mượn 30 triệu đồng.', tieuDe: 'Hai phó giám đốc sở bị hack Zalo, nhắn mượn tiền nhiều người', nguon: ['Dân Trí, 15/11/2026', 'https://dantri.com.vn/phap-luat/hai-pho-giam-doc-so-bi-hack-zalo-nhan-muon-tien-nhieu-nguoi-20261115110520323.htm'], anh: ['assets/chieu-tro/media/32e8d42c.jpg', 'Tin nhắn mượn tiền gửi từ tài khoản Zalo bị chiếm (đã làm mờ)', 'Ảnh: chụp màn hình (Dân Trí)'] },
      { ngay: '27/2/2026', noi: 'TP.HCM', so: '24 tỷ đồng của 210 chủ thẻ', ke: 'Nhóm lừa gọi điện tự xưng nhân viên ngân hàng, mời rút tiền mặt từ thẻ tín dụng miễn phí rồi hỏi số thẻ, mã CVV. Khi ngân hàng gửi OTP, chúng gọi lại xin mã để hoàn tất, rồi giữ lại khoảng một phần tư số tiền. Kẻ cầm đầu lãnh 16 năm tù.', tieuDe: '210 chủ thẻ tín dụng sập bẫy đường dây lừa \'rút tiền hộ miễn phí\'', nguon: ['Thanh Niên, 27/2/2026', 'https://thanhnien.vn/210-chu-the-tin-dung-sap-bay-duong-day-lua-rut-tien-ho-mien-phi-185260227124705059.htm'], anh: ['assets/chieu-tro/media/5c5f2f2c.jpg', 'Các bị cáo tại phiên tòa sơ thẩm', 'Ảnh: T.X (Thanh Niên)'] },
      { ngay: '29/1/2026', noi: 'Bắc Ninh', so: 'Hơn 50 tỷ đồng', ke: 'Nhóm này lấy thông tin người mua trong các buổi livestream bán hàng, giả người bán gửi link qua Messenger để chiếm Facebook, Zalo. Chúng đọc tin nhắn cũ để nắm các mối quan hệ rồi nhắn bạn bè, người thân hỏi mượn tiền.', tieuDe: 'Chiếm đoạt Facebook, Zalo lừa đảo hàng trăm người với số tiền hơn 50 tỷ đồng', nguon: ['Công an Nhân dân, 29/1/2026', 'https://cand.vn/Ban-tin-113/chiem-doat-facebook-zalo-lua-dao-hang-tram-nguoi-voi-so-tien-hon-50-ty-dong-i795556/'], anh: ['assets/chieu-tro/media/32bb5d36.jpg', 'Công an thi hành lệnh bắt, khám xét một đối tượng', 'Ảnh: Báo Công an Nhân dân'] }
    ]
  }
];
window.NHOM = ['Việc làm', 'Tiền bạc', 'Giả danh'];
// Bản tin Cảnh báo (trang 3), mới nhất trước
window.BAN_TIN = [
  ['28/11', 'Đà Nẵng: link bình chọn, nhận quà lấy OTP để chiếm Zalo, rồi giả giọng mượn tiền người thân', 'chiem-doat-otp'],
  ['25/11', 'SMS giả mạo NAPAS báo giao dịch bất thường, dẫn tới web giả napas.icu', 'chiem-doat-otp'],
  ['25/11', 'Đà Nẵng: tuyển dụng núp bóng từ thiện, phải làm đủ 5 đơn mới được rút tiền', 'lam-nhiem-vu-chot-don'],
  ['18/11', 'Cần Thơ: sinh viên mất 20 triệu vì app vay, suýt bị lừa lần hai bởi kẻ tự xưng chuyên viên thu hồi tiền', 'vay-tien-online'],
  ['14/11', 'Đà Nẵng: tuyển việc nhẹ lương cao để dụ đầu tư tiền ảo, chiếm đoạt hơn 11 tỷ', 'dau-tu-tien-ao'],
  ['1/11', 'TP.HCM: bạn trẻ sinh năm 2008 mất hơn 1,98 tỷ vì lệnh bắt giữ giả', 'bat-coc-online']
];
// Tin nhắn mô phỏng do nhóm tự dựng (tên, số, link đều là giả)
window.MO_PHONG = {
  'viec-nhe-luong-cao': [
    { k: 'bai', ten: 'Siêu thị XYZ', phu: 'Được tài trợ', bai: ['TUYỂN CTV ĐÁNH GIÁ SẢN PHẨM TẠI NHÀ', 'Thu nhập 400k/ngày, không cần kinh nghiệm. Làm bằng điện thoại, nhận lương cuối ngày.'], nut: 'Gửi tin nhắn', ct: 'Trang mới lập, mượn tên thương hiệu lớn và chạy quảng cáo trả tiền.' },
    { k: 'chat', ten: 'CSKH Siêu thị XYZ', phu: 'Messenger', tin: [['ho', 'Em được nhận luôn nhé! Bên chị đang cần gấp.'], ['ho', 'Em nạp 200k vào ví để kích hoạt tài khoản nha.'], ['toi', 'Sao phải nạp tiền ạ?']], ct: 'Đòi tiền trước khi được làm.' }
  ],
  'lam-nhiem-vu-chot-don': [
    { k: 'chat', ten: 'Cộng đồng việc online', phu: '482 thành viên', tin: [['ho', 'Bước 1: xin đơn. Bước 2: duyệt đơn. Dễ lắm mọi người!'], ['ho', 'Hôm nay mình rút 4 triệu rồi nha'], ['ho', 'Đơn VIP nạp 2 triệu, đủ 5 đơn mới rút được cả gốc lẫn lãi.']], ct: 'Những tài khoản khoe tiền thường là tài khoản ảo của chính kẻ lừa.' },
    { k: 'chat', ten: 'Quản lý Lan', phu: 'Messenger', tin: [['ho', 'Bạn thao tác sai. Nạp thêm 5 triệu để rút toàn bộ.'], ['toi', 'Em hết tiền rồi chị ơi'], ['he', 'Hiện không liên lạc được với người này trên Messenger']], ct: 'Hết tiền hoặc nếu bị phát hiện là bị chặn liên lạc ngay.' }
  ],
  'bat-coc-online': [
    { k: 'giay', ten: 'Cán bộ điều tra', phu: 'Zalo · đã gửi một ảnh', giay: ['VIỆN KIỂM SÁT NHÂN DÂN …', 'Lệnh bắt giữ hình sự và phong tỏa tài sản', 'Nghi can: NGUYỄN VĂN MINH. Tội danh: rửa tiền qua tài khoản ngân hàng. Yêu cầu nghi can giữ bí mật, phối hợp điều tra trực tuyến…'], ct: 'Cơ quan thật không gửi lệnh bắt qua Zalo, không làm việc qua video call.' },
    { k: 'chat', ten: 'Cán bộ điều tra', phu: 'Zalo', tin: [['ho', 'Em liên quan đường dây rửa tiền. Thuê phòng ở một mình, bật Zoom 24/24.'], ['ho', 'Tuyệt đối không nói với gia đình, nếu không sẽ bị tạm giam.'], ['ho', 'Gọi xin bố mẹ 300 triệu, nói là đi trao đổi sinh viên.']], ct: 'Bị bắt giữ bí mật và tự cô lập là dấu hiệu rõ nhất.' }
  ],
  'vay-tien-online': [
    { k: 'chat', ten: 'Vay vốn tiêu dùng', phu: 'Đoạn chat kinh doanh', tin: [['he', 'RẤT TIẾC, GIAO DỊCH THẤT BẠI (4003)'], ['ho', 'Sai cú pháp tài khoản. Anh/chị nộp 2 triệu phí sửa lỗi để giải ngân.'], ['ho', 'Trước đó anh/chị quay giúp em video cầm căn cước dưới cằm nhé.']], ct: 'Không có phí sửa lỗi nào hợp pháp. Bên cho vay thật không đòi tiền trước.' },
    { k: 'bai', ten: 'Thu hồi tiền treo', phu: 'Trang · 54 người theo dõi', bai: ['HỖ TRỢ LẤY LẠI TIỀN BỊ LỪA – HOÀN TOÀN MIỄN PHÍ', 'Đã giúp hàng nghìn người lấy lại tiền. Nhắn tin để được hỗ trợ ngay.'], nut: 'Nhắn tin', ct: 'Bẫy lừa lần hai: trang lấy lại tiền cũng sẽ đòi phí.' }
  ],
  'dau-tu-tien-ao': [
    { k: 'sms', ten: '09xx xxx 123', phu: 'Tin nhắn văn bản', tin: [['ho', 'Chị ơi đơn thuốc của mẹ em xong chưa ạ?'], ['toi', 'Bạn nhầm số rồi'], ['ho', 'Ôi em xin lỗi nha. Mà anh học trường nào thế? Em đang đầu tư, lãi 3%/ngày.']], ct: 'Tin nhắn nhầm là cách mở đầu của chiêu làm quen rồi rủ đầu tư.' },
    { k: 'loi', ten: 'Sàn XYZ Coin', phu: 'Ứng dụng', loi: ['Rút tiền thất bại', 'Hệ thống bảo trì do bị hacker tấn công. Vui lòng nộp 20% phí để mở khóa tài khoản.'], ct: 'Sàn thật không bắt nộp phí mới cho rút tiền.' }
  ],
  'chiem-doat-otp': [
    { k: 'sms', ten: 'NGAN HANG ABC', phu: 'Tin nhắn văn bản · SMS', tin: [['ho', 'The tin dung cua Quy khach co giao dich bat thuong, tam han che. Xac minh ngay: <u>abcbank-xacminh.icu</u>']], ct: 'Tên hiển thị có thể bị giả · viết không dấu · tên miền lạ (.icu).' },
    { k: 'chat', ten: 'Lan Anh', phu: 'Zalo · bạn thân', tin: [['ho', 'Bình chọn giúp mình cuộc thi này nhé: <u>binhchon-quatang.icu</u>'], ['ho', 'Đăng nhập Zalo rồi nhập mã 6 số vừa gửi về máy là xong!']], ct: 'Tài khoản người quen cũng có thể đã bị chiếm. Gọi điện hỏi lại trước.' }
  ]
};
// Bản 6: nhãn siêu ngắn cho khung chi tiết tương tác (4 bước bẫy, 3 việc cần làm)
window.NGAN = {
  'viec-nhe-luong-cao':    { buoc: ['Quảng cáo mạo danh', 'Hứa lương khủng', 'Đòi nạp tiền', 'Chặn liên lạc'], lam: ['Không nộp phí', 'Tra công ty', 'Tìm kênh uy tín'] },
  'lam-nhiem-vu-chot-don': { buoc: ['Kéo vào nhóm', 'Trả tiền mồi', 'Bắt nạp đơn lớn', 'Đòi thêm rồi chặn'], lam: ['Dừng ngay', 'Không gỡ lại', 'Lưu bằng chứng'] },
  'bat-coc-online':        { buoc: ['Giả shipper, công an', 'Gửi lệnh bắt giả', 'Bắt tự cô lập', 'Ép xin tiền nhà'], lam: ['Cúp máy, gọi người thân', 'Đến công an thật', 'Gia đình gọi con'] },
  'vay-tien-online':       { buoc: ['Quảng cáo lãi thấp', 'Cài app, quay căn cước', 'Đòi phí sửa lỗi', 'Lừa lần hai'], lam: ['Vay chỗ được cấp phép', 'Không cấp danh bạ', 'Báo công an'] },
  'dau-tu-tien-ao':        { buoc: ['Nhắn nhầm, làm quen', 'Khoe lãi khủng', 'Cho rút ít, thúc nạp', 'Khóa rút, biến mất'], lam: ['Không tin lãi chắc', 'Không nạp qua link lạ', 'Dừng, báo công an'] },
  'chiem-doat-otp':        { buoc: ['SMS giả ngân hàng', 'Dẫn tới web giả', 'Xin mã OTP', 'Rút sạch tiền'], lam: ['Không đưa OTP', 'Chỉ dùng app chính thức', 'Gọi ngân hàng khóa thẻ'] }
};

