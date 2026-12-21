/* ============================================================
   stories.js: CHỈ CHỨA DỮ LIỆU (không có logic xử lý)
   Muốn sửa chữ trong checklist hoặc 12 câu chuyện thì sửa ở đây.
   ============================================================ */

/* ---- 1. 7 câu hỏi của checklist ----
   icon: biểu tượng | title: câu hỏi | desc: mô tả | tip: lời khuyên */
const questions = [
  {
    icon: "♙",
    title: "Bạn đã xác minh danh tính người nhận tiền chưa?",
    desc: "Kiểm tra người nhận có đúng là cá nhân, tổ chức hoặc đơn vị mà bạn đang giao dịch hay không.",
    tip: "Không chỉ tin vào tên hiển thị, ảnh đại diện hoặc tài khoản tự xưng. Hãy đối chiếu thông tin người thụ hưởng với nguồn đáng tin cậy.",
  },
  {
    icon: "✓",
    title: "Bạn đã xác minh thông tin qua kênh chính thức chưa?",
    desc: "Đối chiếu lời đề nghị với website, số điện thoại hoặc kênh liên hệ chính thức của tổ chức.",
    tip: "Nếu có người tự xưng là nhân viên ngân hàng hoặc cơ quan chức năng, hãy chủ động tìm số liên hệ chính thức để gọi lại.",
  },
  {
    icon: "◷",
    title: "Bạn có đang bị thúc ép phải chuyển tiền ngay lập tức không?",
    desc: "Cảnh giác với lời đe dọa, gây áp lực hoặc yêu cầu xử lý giao dịch trong thời gian rất ngắn.",
    tip: "Hãy dừng lại. Không để nỗi sợ, sự hoảng loạn hay lời hứa hẹn khiến bạn bỏ qua bước xác minh.",
  },
  {
    icon: "↗",
    title: "Bạn đã kiểm tra đường link và nguồn gửi thông tin chưa?",
    desc: "Kiểm tra tên miền, địa chỉ website, tài khoản gửi tin nhắn và dấu hiệu giả mạo.",
    tip: "Không truy cập đường link lạ hoặc cài ứng dụng từ nguồn không đáng tin cậy. Tự tìm website chính thức thay vì bấm vào đường dẫn được gửi.",
  },
  {
    icon: "▣",
    title: "Bạn có đang bị yêu cầu cung cấp mật khẩu, mã OTP hoặc thông tin bảo mật không?",
    desc: "Không chia sẻ mật khẩu, mã OTP, mã PIN hoặc thông tin xác thực cho bất kỳ ai.",
    tip: "Không đọc mã OTP cho người khác, không nhập mã vào trang web không rõ nguồn gốc và không gửi ảnh chụp màn hình chứa thông tin bảo mật.",
  },
  {
    icon: "⌕",
    title: "Bạn đã kiểm chứng nội dung giao dịch từ một nguồn độc lập chưa?",
    desc: "Chủ động liên hệ người thân, tổ chức liên quan hoặc đơn vị chính thức bằng thông tin liên hệ đáng tin cậy.",
    tip: "Nếu nhận được yêu cầu chuyển tiền từ người quen qua mạng, hãy gọi trực tiếp bằng số điện thoại bạn đã lưu trước đó để xác nhận.",
  },
  {
    icon: "▤",
    title: "Bạn đã hiểu rõ mục đích, số tiền và người thụ hưởng chưa?",
    desc: "Kiểm tra kỹ nội dung chuyển khoản, số tài khoản, số tiền và lý do giao dịch.",
    tip: "Không chuyển tiền đặt cọc, phí kích hoạt, phí nhận thưởng hoặc phí rút tiền khi chưa xác minh rõ ràng tính hợp pháp của yêu cầu.",
  },
];

/* ---- 2. Đường dẫn ảnh chụp bài đăng của từng câu chuyện (số = id câu chuyện) ---- */
const postImages = {
  1: "assets/cau-chuyen/images/story-01.webp",
  2: "assets/cau-chuyen/images/story-02.webp",
  3: "assets/cau-chuyen/images/story-03.webp",
  4: "assets/cau-chuyen/images/story-04.webp",
  5: "assets/cau-chuyen/images/story-05.webp",
  6: "assets/cau-chuyen/images/story-06.webp",
  7: "assets/cau-chuyen/images/story-07.webp",
  8: "assets/cau-chuyen/images/story-08.webp",
  9: "assets/cau-chuyen/images/story-09.webp",
  10: "assets/cau-chuyen/images/story-10.webp",
  11: "assets/cau-chuyen/images/story-11.webp",
  12: "assets/cau-chuyen/images/story-12.webp",
};

/* ---- 3. 12 câu chuyện ----
   id: số thứ tự (cũng là số của ảnh và file audio) | group: nhóm để lọc
   groupName/tag: nhãn hiển thị | title: tiêu đề | summary: tóm tắt
   tactic: chiêu thức | signs: dấu hiệu cảnh giác | lesson: bài học | url: link bài gốc */
const stories = [
  {
    id: 1,
    group: "account",
    groupName: "Tài khoản bán hàng & giao dịch trực tuyến",
    tag: "GIAO DỊCH TRỰC TUYẾN",
    title: "Chuyển gần 50 triệu đồng đặt hàng nhưng không nhận được hàng",
    summary:
      "Người đăng cho biết đã giao dịch nhiều lần nên tin tưởng người bán và chuyển tiền cho hai đơn hàng. Sau khi chuyển một khoản tiền lớn, hàng vẫn không được giao; người bán liên tục đưa ra lý do trì hoãn.",
    tactic:
      "Tạo dựng lịch sử giao dịch để gây tin tưởng, sau đó yêu cầu chuyển khoản trước. Khi nhận tiền, đối tượng viện nhiều lý do như đã gửi hàng, hàng đang về hoặc đang chờ xử lý.",
    signs:
      "Không có mã vận đơn hoặc bằng chứng giao hàng kiểm chứng được; người bán liên tục hẹn và trì hoãn; không hoàn tiền dù đã nhận tiền.",
    lesson:
      "Không chuyển khoản số tiền lớn chỉ dựa trên lịch sử trò chuyện hay giao dịch trước đó. Xác minh người bán, thông tin cửa hàng và phương thức thanh toán có bảo vệ người mua.",
    url: "https://www.facebook.com/share/p/1AT1tPiDar/",
  },
  {
    id: 2,
    group: "relationship",
    groupName: "Tình cảm trực tuyến & đầu tư",
    tag: "TÌNH CẢM / ĐẦU TƯ",
    title: "Mất tiền vì tin vào mối quan hệ tình cảm qua Viber",
    summary:
      "Người đăng kể đã làm theo hướng dẫn của một người quen qua Viber để tham gia nền tảng giao dịch. Ban đầu đối phương tạo cảm giác thân thiết và hướng dẫn từng bước, sau đó câu chuyện chuyển sang việc nạp tiền và giao dịch.",
    tactic:
      "Xây dựng quan hệ tình cảm để tạo lòng tin, rồi dẫn dụ nạn nhân tham gia nền tảng đầu tư hoặc giao dịch do đối tượng kiểm soát.",
    signs:
      "Người mới quen nhanh chóng đề cập lợi nhuận; hướng dẫn nạp tiền vào nền tảng không rõ nguồn gốc; yêu cầu chuyển thêm tiền để tiếp tục giao dịch hoặc rút tiền.",
    lesson:
      "Không để người quen trên mạng quản lý tiền hoặc quyết định đầu tư thay mình. Kiểm tra tính pháp lý của nền tảng và tuyệt đối không chuyển tiền để mở khóa khoản lợi nhuận chưa được xác minh.",
    url: "https://www.facebook.com/share/p/1EcEZC9Yga/",
  },
  {
    id: 3,
    group: "relationship",
    groupName: "Tình cảm trực tuyến & đầu tư",
    tag: "TRUNG GIAN / ĐẦU TƯ",
    title: "Bị dụ làm trung gian giao dịch khóa học và mất tiền",
    summary:
      "Bài đăng mô tả việc người tham gia được mời làm trung gian mua bán khóa học. Ban đầu giao dịch nhỏ tạo cảm giác an toàn; sau đó số tiền tăng lên và người tham gia được yêu cầu chuyển thêm tiền.",
    tactic:
      "Dùng giao dịch thử hoặc khoản tiền nhỏ để tạo niềm tin, sau đó nâng dần giá trị giao dịch và viện lý do cần thêm tiền để hoàn tất quy trình.",
    signs:
      "Giao dịch phải chuyển tiền qua tài khoản cá nhân; liên tục phát sinh khoản cần nộp; đối phương cam kết lợi nhuận hoặc bảo đảm hoàn tiền nhưng không có cơ chế bảo vệ độc lập.",
    lesson:
      "Không nhận làm trung gian chuyển tiền cho người lạ. Dừng giao dịch khi xuất hiện yêu cầu nộp thêm tiền bất thường và lưu lại toàn bộ chứng từ.",
    url: "https://www.facebook.com/share/p/1Dwt6kkGwu/",
  },
  {
    id: 4,
    group: "impersonation",
    groupName: "Giả danh cơ quan, đơn vị & dịch vụ",
    tag: "GIẢ DANH DỊCH VỤ",
    title: "Tin nhắn giả danh bưu điện thông báo đăng ký dịch vụ và thu phí",
    summary:
      "Người đăng nhận tin nhắn tự xưng Bưu điện Việt Nam, thông báo đã đăng ký dịch vụ và sẽ tự động trừ phí định kỳ. Tin nhắn kèm đường dẫn hoặc fanpage để người nhận liên hệ.",
    tactic:
      "Mạo danh thương hiệu quen thuộc, tạo thông báo về khoản phí hoặc hợp đồng không mong muốn để khiến người nhận hoảng sợ và bấm vào liên kết giả.",
    signs:
      "Tin nhắn bất ngờ thông báo đăng ký dịch vụ; yêu cầu truy cập liên kết hoặc cung cấp thông tin; đường dẫn không thuộc tên miền chính thức.",
    lesson:
      "Không bấm liên kết trong tin nhắn lạ. Tự tìm số tổng đài hoặc website chính thức của đơn vị để xác minh; không cung cấp mã OTP, mật khẩu hay thông tin thẻ.",
    url: "https://www.facebook.com/share/p/1Ps7HXiD4W/",
  },
  {
    id: 5,
    group: "impersonation",
    groupName: "Giả danh cơ quan, đơn vị & dịch vụ",
    tag: "GIẢ DANH CƠ QUAN",
    title: "Giả danh cán bộ địa chính, dụ quét mã QR và chiếm đoạt tiền",
    summary:
      "Bài cảnh báo kể về cuộc gọi tự xưng cán bộ địa chính, yêu cầu người dân kết nối để làm thủ tục tích hợp sổ đỏ lên VNeID. Nạn nhân được hướng dẫn truy cập trang web giả mạo và quét mã QR; sau đó phát sinh giao dịch chiếm đoạt tiền.",
    tactic:
      "Mạo danh cán bộ cơ quan nhà nước, lợi dụng thủ tục hành chính và tâm lý sợ chậm trễ để hướng dẫn nạn nhân truy cập trang giả, quét QR hoặc cung cấp thông tin ngân hàng.",
    signs:
      "Cuộc gọi chủ động yêu cầu thao tác trên điện thoại; đường dẫn lạ; yêu cầu quét QR, chia sẻ màn hình, cung cấp mã xác thực hoặc thông tin tài khoản.",
    lesson:
      "Cơ quan nhà nước không yêu cầu người dân cung cấp OTP, mật khẩu ngân hàng hoặc chuyển tiền qua cuộc gọi. Hãy ngắt cuộc gọi và tự liên hệ cơ quan qua kênh chính thức.",
    url: "https://www.facebook.com/share/p/18yY23HJhx/",
  },
  {
    id: 6,
    group: "impersonation",
    groupName: "Giả danh cơ quan, đơn vị & dịch vụ",
    tag: "GIẢ DANH SHIPPER",
    title: "Giả danh shipper, yêu cầu chuyển khoản và phát sinh khoản tiền bất thường",
    summary:
      "Người đăng cho biết nhận cuộc gọi từ người tự xưng shipper, thông báo có đơn hàng và yêu cầu chuyển khoản. Sau đó đối tượng tiếp tục đưa ra các lý do liên quan đến đăng ký, hủy dịch vụ hoặc xác nhận để yêu cầu thao tác thêm.",
    tactic:
      "Mạo danh nhân viên giao hàng, tạo tình huống giao đơn để lấy tiền hoặc dẫn dụ nạn nhân vào quy trình giả mạo nhằm chiếm quyền truy cập tài khoản.",
    signs:
      "Không có thông tin đơn hàng rõ ràng; yêu cầu chuyển tiền vào tài khoản cá nhân; hướng dẫn bấm liên kết, đọc OTP hoặc làm theo thao tác hủy đăng ký.",
    lesson:
      "Kiểm tra đơn hàng trực tiếp trên ứng dụng mua sắm hoặc ứng dụng vận chuyển chính thức. Không đọc OTP và không làm theo hướng dẫn chuyển tiền để hủy dịch vụ.",
    url: "https://www.facebook.com/share/p/1ERtAtZpPj/",
  },
  {
    id: 7,
    group: "job",
    groupName: "Việc làm trực tuyến & nhiệm vụ",
    tag: "VIỆC LÀM / NHIỆM VỤ",
    title: "Làm nhiệm vụ TikTok, nhận tiền nhỏ rồi bị yêu cầu nạp thêm",
    summary:
      "Người đăng kể đã xem video tuyển cộng tác viên làm nhiệm vụ và được hứa trả tiền cho mỗi lượt. Ban đầu có khoản tiền nhỏ được chuyển, sau đó người tham gia bị yêu cầu chuyển tiền để làm nhiệm vụ tiếp theo và mất tiền.",
    tactic:
      "Dùng khoản thưởng nhỏ ban đầu để tạo lòng tin, sau đó đưa ra nhiệm vụ có giá trị cao hơn và yêu cầu nạp tiền để nhận hoa hồng.",
    signs:
      "Công việc đơn giản nhưng yêu cầu nộp tiền; phải chuyển khoản để mở nhiệm vụ; muốn rút tiền lại phải hoàn thành thêm nhiệm vụ hoặc nộp thêm phí.",
    lesson:
      "Việc làm hợp pháp không yêu cầu ứng tiền để được nhận lương. Không chuyển tiền để làm nhiệm vụ, tăng cấp hoặc mở khóa khoản hoa hồng.",
    url: "https://www.facebook.com/share/p/1HnhsspKwW/",
  },
  {
    id: 8,
    group: "job",
    groupName: "Việc làm trực tuyến & nhiệm vụ",
    tag: "ỨNG DỤNG TÀI CHÍNH",
    title: "Ứng dụng vay tiền hiển thị khoản phí và số tiền mở khóa lớn",
    summary:
      "Bài đăng phản ánh trải nghiệm với ứng dụng cho vay, trong đó người dùng thấy khoản cần thanh toán và khoản tiền được giới thiệu là đang chờ mở khóa. Các khoản phí và số tiền hiển thị khiến người dùng có nguy cơ tiếp tục chuyển tiền.",
    tactic:
      "Dùng giao diện ứng dụng và các khoản phí, đơn hàng hoặc khoản vay hiển thị để tạo cảm giác có nghĩa vụ thanh toán; dẫn dụ người dùng nộp thêm tiền để giải ngân hoặc mở khóa.",
    signs:
      "Yêu cầu thanh toán trước để nhận khoản vay; phí không được giải thích minh bạch; thông tin khoản vay, đơn vị cho vay và hợp đồng không rõ ràng.",
    lesson:
      "Không nộp phí trước cho khoản vay không rõ nguồn gốc. Kiểm tra pháp nhân, hợp đồng, lãi suất và quyền truy cập ứng dụng trước khi cung cấp dữ liệu cá nhân.",
    url: "https://www.facebook.com/share/p/19VVmWEPMB/",
  },
  {
    id: 9,
    group: "job",
    groupName: "Việc làm trực tuyến & nhiệm vụ",
    tag: "VIỆC LÀM / NHIỆM VỤ",
    title: "Tuyển việc làm online rồi dụ vay tiền và chuyển tiền",
    summary:
      "Người đăng cho biết được giới thiệu công việc làm thêm qua mạng. Sau khi tham gia các thao tác theo hướng dẫn, người này bị cuốn vào các giao dịch và khoản vay, dẫn đến thiệt hại tài chính lớn.",
    tactic:
      "Dùng lời mời việc làm linh hoạt để tiếp cận nạn nhân, sau đó chuyển sang nhiệm vụ giao dịch hoặc yêu cầu vay tiền, nạp tiền để hoàn thành chỉ tiêu.",
    signs:
      "Không có hợp đồng và thông tin doanh nghiệp rõ ràng; trao đổi qua tài khoản cá nhân; yêu cầu vay tiền hoặc dùng tiền vay để làm nhiệm vụ.",
    lesson:
      "Không vay tiền để tham gia công việc online. Xác minh doanh nghiệp qua kênh độc lập và dừng ngay khi công việc yêu cầu chuyển tiền hoặc vay hộ.",
    url: "https://www.facebook.com/share/p/1DYSQqjmCs/",
  },
  {
    id: 10,
    group: "impersonation",
    groupName: "Giả danh cơ quan, đơn vị & dịch vụ",
    tag: "GIẢ DANH BỆNH VIỆN",
    title: "Giả danh bệnh viện, dựng gian hàng và yêu cầu đặt mua hàng",
    summary:
      "Bài đăng cảnh báo một nhóm đối tượng dựng hình ảnh nhân viên hoặc đơn vị thuộc bệnh viện, đưa ra lời mời mua hàng và yêu cầu đặt cọc. Người đăng cho biết đã phát hiện dấu hiệu giả mạo sau khi kiểm tra thông tin.",
    tactic:
      "Mượn danh bệnh viện hoặc nhân viên y tế để tạo uy tín, sau đó chào bán hàng hóa và yêu cầu đặt cọc hoặc chuyển tiền.",
    signs:
      "Tài khoản dùng tên, hình ảnh bệnh viện nhưng không có xác nhận từ bệnh viện; thông tin liên hệ và địa chỉ thiếu nhất quán; yêu cầu thanh toán vào tài khoản cá nhân.",
    lesson:
      "Liên hệ trực tiếp bệnh viện qua số điện thoại hoặc website chính thức để xác minh nhân viên và chương trình bán hàng. Không đặt cọc chỉ dựa trên trang cá nhân.",
    url: "https://www.facebook.com/share/p/1cgNnt9KL6/",
  },
  {
    id: 11,
    group: "account",
    groupName: "Tài khoản & công nghệ giả mạo",
    tag: "DEEPFAKE / AI",
    title: "Dùng công nghệ deepfake giả giọng, giả hình người thân",
    summary:
      "Bài đăng cảnh báo thủ đoạn dùng công nghệ AI để giả hình ảnh hoặc giọng nói của người quen, người thân đang ở nước ngoài. Đối tượng tạo tình huống cần hỗ trợ và đề nghị chuyển tiền.",
    tactic:
      "Thu thập hình ảnh, video hoặc giọng nói công khai để tạo nội dung giả; sau đó gọi video hoặc nhắn tin trong tình huống khẩn cấp nhằm thúc ép chuyển tiền.",
    signs:
      "Cuộc gọi bất ngờ với yêu cầu tiền gấp; hình ảnh hoặc âm thanh có điểm bất thường; người gọi né tránh câu hỏi xác minh riêng tư hoặc không thể xác nhận qua kênh khác.",
    lesson:
      "Gọi lại vào số điện thoại đã lưu, hỏi một câu chỉ người thân biết và xác minh qua kênh thứ hai. Không chuyển tiền chỉ vì nhận ra giọng nói hoặc khuôn mặt.",
    url: "https://www.facebook.com/share/p/1ZavgKR1C8/",
  },
  {
    id: 12,
    group: "account",
    groupName: "Tài khoản & công nghệ giả mạo",
    tag: "CHIẾM ĐOẠT TÀI KHOẢN",
    title: "Tài khoản Zalo của người quen bị chiếm quyền, nhắn tin mượn tiền",
    summary:
      "Bài đăng mô tả trường hợp tài khoản Messenger hoặc Zalo của người quen bị chiếm quyền. Kẻ gian sử dụng tài khoản đó nhắn tin, gọi video hoặc gửi mã QR để đề nghị chuyển tiền.",
    tactic:
      "Chiếm quyền tài khoản hoặc giả mạo danh tính người quen, tận dụng sự tin tưởng sẵn có để yêu cầu chuyển tiền nhanh.",
    signs:
      "Tin nhắn có cách nói khác thường; yêu cầu chuyển tiền gấp; gửi mã QR hoặc tài khoản nhận tiền không quen thuộc; né tránh gọi điện xác minh trực tiếp.",
    lesson:
      "Khi nhận yêu cầu chuyển tiền, hãy gọi trực tiếp cho người quen bằng số đã lưu. Xác minh tên người nhận và nội dung trước khi quét QR hoặc xác nhận giao dịch.",
    url: "https://www.facebook.com/share/p/1E1pvWCvRv/",
  },
];

/* ---- 4. Thứ tự và tên các nhóm câu chuyện ---- */
const groupOrder = ["job", "impersonation", "relationship", "account"];
const groupLabels = {
  job: "Việc làm trực tuyến & nhiệm vụ",
  impersonation: "Giả danh cơ quan, đơn vị & dịch vụ",
  relationship: "Tình cảm trực tuyến & đầu tư",
  account: "Tài khoản & công nghệ giả mạo",
};
