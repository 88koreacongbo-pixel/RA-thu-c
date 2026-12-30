export type RegulationScope =
  | 'chung'
  | 'tan-duoc'
  | 'co-truyen'
  | 'nhan-be-gcp'
  | 'cong-van';

export type RegulationStatus = 'hieu-luc' | 'sap-ap-dung' | 'hop-nhat' | 'huong-dan';

export interface RegulationDoc {
  id: string;
  code: string;
  title: string;
  issuer: string;
  issuedDate: string;
  effectiveDate: string;
  scope: RegulationScope;
  scopeLabel: string;
  status: RegulationStatus;
  statusLabel: string;
  isNew2026?: boolean;
  replaces?: string;
  summary: string;
  applicableTo: string[];
  keyTakeaways: string[];
  beginnerTip: string;
}

export interface LawUpdateAlert {
  id: string;
  code: string;
  title: string;
  issuedDate: string;
  effectiveDate: string;
  urgency: 'moi-ban-hanh' | 'sap-hieu-luc' | 'dang-ap-dung';
  urgencyLabel: string;
  impactSummary: string;
  actionRequired: string;
  comparisonId?: string;
}

export interface LawComparisonRow {
  criterion: string;
  oldRule: string;
  newRule: string;
  raImpact: string;
  changeLevel: 'lon' | 'trung-binh' | 'moi-bo-sung';
}

export interface LawComparisonSet {
  id: string;
  label: string;
  oldTitle: string;
  newTitle: string;
  effectiveDate: string;
  overview: string;
  transitionRule: string;
  rows: LawComparisonRow[];
}

export const REGULATION_SCOPE_FILTERS: { id: 'all' | RegulationScope; label: string }[] = [
  { id: 'all', label: 'Tất cả văn bản' },
  { id: 'chung', label: 'Luật & Nghị định' },
  { id: 'tan-duoc', label: 'Tân dược & Sinh phẩm' },
  { id: 'co-truyen', label: 'Thuốc cổ truyền' },
  { id: 'nhan-be-gcp', label: 'Nhãn, BE & Lâm sàng' },
  { id: 'cong-van', label: 'Công văn thực thi' },
];

export const LAW_ALERTS: LawUpdateAlert[] = [
  {
    id: 'alert-tt-68-2026',
    code: '68/2026/TT-BYT',
    title: 'Thông tư mới về đăng ký lưu hành thuốc cổ truyền, vị thuốc cổ truyền và dược liệu',
    issuedDate: '28/12/2026',
    effectiveDate: '01/03/2027',
    urgency: 'moi-ban-hanh',
    urgencyLabel: 'Mới ban hành (28/12/2026)',
    impactSummary:
      'Thay thế Thông tư 29/2025/TT-BYT; chuẩn hóa lại quy định CPP, tiêu chuẩn chất lượng dược liệu/cao chiết và quy trình thẩm định tại Cục QLYDCT.',
    actionRequired:
      'Rà soát toàn bộ hồ sơ thuốc cổ truyền dự kiến nộp sau 01/03/2027 để chuyển sang bộ biểu mẫu Phụ lục TT 68/2026/TT-BYT.',
    comparisonId: 'tt68-vs-tt29',
  },
  {
    id: 'alert-tt-32-2026',
    code: '32/2026/TT-BYT',
    title: 'Thông tư mới nhất về đăng ký lưu hành thuốc hóa dược, vắc-xin, sinh phẩm, thuốc dược liệu',
    issuedDate: '29/07/2026',
    effectiveDate: '01/10/2026',
    urgency: 'dang-ap-dung',
    urgencyLabel: 'Đang áp dụng từ 01/10/2026',
    impactSummary:
      'Thay thế TT 12/2025/TT-BYT: bổ sung quy trình cấp phép khẩn ≤15 ngày (bệnh truyền nhiễm nhóm A), chuẩn hóa tiêu chí thuốc OTC, siết quy định hạn dùng trên nhãn (không ngắn hơn quá 31 ngày so với tuổi thọ duyệt), chấp nhận song song ACTD & ICH-CTD.',
    actionRequired:
      'Mọi hồ sơ nộp Cục QLD từ 01/10/2026 bắt buộc dùng biểu mẫu TT 32/2026; hồ sơ nộp trước đó được áp dụng điều khoản chuyển tiếp nếu có lợi hơn.',
    comparisonId: 'tt32-vs-tt12',
  },
  {
    id: 'alert-nd-163-2025',
    code: '163/2025/NĐ-CP',
    title: 'Nghị định hướng dẫn thi hành Luật Dược sửa đổi (thay NĐ 54/2017 & 155/2018)',
    issuedDate: '29/06/2025',
    effectiveDate: '01/07/2025',
    urgency: 'dang-ap-dung',
    urgencyLabel: 'Đang có hiệu lực',
    impactSummary:
      'Chuẩn hóa thủ tục đánh giá đáp ứng GMP nhà máy nước ngoài (hồ sơ/thừa nhận EU-PIC/S-FDA-EMA/kiểm tra thực tế) và đăng ký nguyên liệu tá dược, vỏ nang.',
    actionRequired:
      'Kiểm tra trạng thái đánh giá GMP của nhà máy nước ngoài trước khi nộp hồ sơ thuốc nhập khẩu.',
    comparisonId: 'nd163-vs-nd54',
  },
  {
    id: 'alert-luat-44-2024',
    code: '44/2024/QH15',
    title: 'Luật sửa đổi, bổ sung một số điều của Luật Dược 2016',
    issuedDate: '21/11/2024',
    effectiveDate: '01/07/2025',
    urgency: 'dang-ap-dung',
    urgencyLabel: 'Luật nền tảng',
    impactSummary:
      'Cho phép tiếp tục sử dụng GĐKLH đã hết hạn khi đã nộp hồ sơ gia hạn đúng quy định; mở rộng cơ chế thừa nhận/tham chiếu SRA & WLA.',
    actionRequired:
      'Áp dụng quy trình gia hạn sớm (trong 12 tháng trước khi hết hạn) và khai thác cơ chế tham chiếu cho thuốc nhập khẩu từ nước SRA.',
    comparisonId: 'luat44-vs-luat105',
  },
];

export const LAW_COMPARISONS: LawComparisonSet[] = [
  {
    id: 'tt32-vs-tt12',
    label: 'TT 32/2026 vs TT 12/2025 & 08/2022',
    oldTitle: 'TT 12/2025/TT-BYT (và TT 08/2022/TT-BYT trước đó)',
    newTitle: 'TT 32/2026/TT-BYT (Hiệu lực 01/10/2026)',
    effectiveDate: '01/10/2026',
    overview:
      'Thông tư 32/2026/TT-BYT thay thế hoàn toàn TT 12/2025/TT-BYT, tinh gọn thủ tục hành chính nhưng siết chặt đồng bộ dữ liệu điện tử, tiêu chí OTC, hạn dùng trên nhãn và cơ chế cấp phép khẩn cấp.',
    transitionRule:
      'Hồ sơ đã nộp trước ngày 01/10/2026 tiếp tục giải quyết theo quy định tại thời điểm nộp, HOẶC được áp dụng quy định của TT 32/2026/TT-BYT nếu theo hướng thuận lợi và đơn giản hóa thủ tục hơn cho cơ sở đăng ký.',
    rows: [
      {
        criterion: 'Thủ tục cấp phép khẩn cấp (Bệnh truyền nhiễm nhóm A)',
        oldRule: 'Chưa có mốc thời gian rút gọn đặc biệt 15 ngày cho thuốc mới phòng/chống dịch nhóm A trong quy trình thường quy.',
        newRule: 'Rút ngắn thời gian giải quyết hồ sơ cấp GĐKLH thuốc mới phòng, điều trị bệnh truyền nhiễm nhóm A đã công bố dịch xuống không quá 15 ngày kể từ ngày tiếp nhận hợp lệ.',
        raImpact: 'Cho phép doanh nghiệp chuẩn bị hồ sơ tham chiếu quốc tế để đưa thuốc/vắc-xin chống dịch vào Việt Nam siêu tốc.',
        changeLevel: 'moi-bo-sung',
      },
      {
        criterion: 'Cấu trúc hồ sơ kỹ thuật (ACTD & ICH-CTD)',
        oldRule: 'TT 08/2022 chủ yếu bắt buộc chuyển đổi sang ACTD; TT 12/2025 bắt đầu mở rộng nhưng vẫn nhiều điểm chuyển đổi thủ công.',
        newRule: 'Chuẩn hóa chấp nhận linh hoạt cả ACTD (4 phần) và ICH-CTD (5 Module), đặc biệt thuận lợi cho thuốc nhập khẩu từ Mỹ/EU/Nhật Bản, đồng bộ nộp điện tử & chữ ký số.',
        raImpact: 'Giảm đáng kể công sức re-format từ ICH-CTD sang ACTD cho hồ sơ thuốc nhập khẩu; tuy nhiên RA vẫn phải biết mapping Module 3 ↔ Phần II.',
        changeLevel: 'lon',
      },
      {
        criterion: 'Quy định hạn dùng in trên nhãn so với tuổi thọ duyệt',
        oldRule: 'Nhiều doanh nghiệp in hạn dùng ngắn hơn tuổi thọ duyệt mà thiếu quy chuẩn giới hạn chênh lệch cụ thể.',
        newRule: 'Hạn dùng in trên nhãn không được dài hơn tuổi thọ đã phê duyệt trong hồ sơ đăng ký, đồng thời KHÔNG được ngắn hơn quá 31 ngày so với tuổi thọ đã duyệt.',
        raImpact: 'RA phải kiểm tra kỹ hạn dùng thực tế trên artwork nhãn và bảng tổng hợp độ ổn định (P8) trước khi nộp và trước khi in bao bì thương mại.',
        changeLevel: 'lon',
      },
      {
        criterion: 'Phân loại thuốc không kê đơn (OTC)',
        oldRule: 'Áp dụng danh mục và tiêu chí phân loại OTC cũ, chưa gắn chặt cơ chế đánh giá rủi ro tự sử dụng theo Luật Dược sửa đổi.',
        newRule: 'Chuẩn hóa chặt nguyên tắc, tiêu chí và phương pháp phân loại thuốc không kê đơn (OTC) gắn với kiểm soát rủi ro khi người bệnh tự mua dùng.',
        raImpact: 'Khi soạn Đơn đăng ký & Nhãn (Rx hay không Rx), bắt buộc đối chiếu tiêu chí OTC mới trong TT 32/2026.',
        changeLevel: 'trung-binh',
      },
      {
        criterion: 'Giấy tờ pháp lý cơ sở đăng ký nước ngoài & ngoại lệ',
        oldRule: 'Nhiều trường hợp nước sở tại không cấp giấy phép kinh doanh dược đúng tên gọi Việt Nam dẫn đến bị yêu cầu bổ sung kéo dài.',
        newRule: 'Làm rõ các giấy tờ pháp lý thay thế tương đương khi nước sở tại không cấp loại giấy phép theo đúng tên gọi thông thường tại Việt Nam; đẩy mạnh xác thực điện tử & chữ ký số.',
        raImpact: 'Tháo gỡ điểm nghẽn Phần I Hành chính cho hồ sơ thuốc nhập khẩu từ EU/Mỹ/Hàn Quốc.',
        changeLevel: 'trung-binh',
      },
      {
        criterion: 'Kế hoạch quản lý nguy cơ (RMP) & Miễn dữ liệu an toàn/hiệu quả',
        oldRule: 'Yêu cầu RMP và tiêu chí miễn nộp một số tài liệu an toàn/hiệu quả còn phân tán giữa các phụ lục.',
        newRule: 'Quy định rõ mẫu Kế hoạch quản lý nguy cơ (RMP) cho thuốc hóa dược mới, vắc-xin, sinh phẩm (trừ probiotics) và cập nhật rõ trường hợp miễn nộp tài liệu an toàn, hiệu quả đặc thù.',
        raImpact: 'Bắt buộc rà soát Phụ lục RMP khi làm hồ sơ thuốc mới / sinh phẩm tại Cục QLD.',
        changeLevel: 'lon',
      },
    ],
  },
  {
    id: 'tt68-vs-tt29',
    label: 'TT 68/2026 vs TT 29/2025 & 21/2018',
    oldTitle: 'TT 29/2025/TT-BYT (và TT 21/2018, 39/2021 cũ)',
    newTitle: 'TT 68/2026/TT-BYT (Ban hành 28/12/2026 · Hiệu lực 01/03/2027)',
    effectiveDate: '01/03/2027',
    overview:
      'Thông tư 68/2026/TT-BYT vừa ban hành cuối tháng 12/2026 để thay thế TT 29/2025/TT-BYT, hoàn thiện khung pháp lý chuyên biệt cho thuốc cổ truyền, vị thuốc cổ truyền và dược liệu tại Cục Quản lý Y, Dược cổ truyền.',
    transitionRule:
      'Hiệu lực thi hành từ 01/03/2027. Trong giai đoạn từ 28/12/2026 đến 28/02/2027 vẫn áp dụng TT 29/2025/TT-BYT và chuẩn bị chuyển đổi biểu mẫu sang TT 68/2026/TT-BYT.',
    rows: [
      {
        criterion: 'Hiệu lực & phạm vi điều chỉnh',
        oldRule: 'TT 29/2025/TT-BYT (hiệu lực từ 01/07/2025) thay thế TT 21/2018 & 39/2021.',
        newRule: 'TT 68/2026/TT-BYT thay thế TT 29/2025/TT-BYT từ 01/03/2027, tách biệt hoàn toàn mảng y dược cổ truyền với TT 32/2026/TT-BYT.',
        raImpact: 'Cập nhật căn cứ pháp lý trong công văn giải trình và biểu mẫu nộp tại Cục QLYDCT từ quý I/2027.',
        changeLevel: 'lon',
      },
      {
        criterion: 'Yêu cầu CPP & hồ sơ thuốc cổ truyền nhập khẩu (VNCT)',
        oldRule: 'TT 29/2025 quy định khung chung về CPP và hợp pháp hóa lãnh sự.',
        newRule: 'Quy định chi tiết, rõ ràng hơn về yêu cầu CPP, thành phần hồ sơ hành chính và quy trình thẩm định riêng cho thuốc cổ truyền nhập khẩu.',
        raImpact: 'Giảm rủi ro sai lệch giấy tờ pháp lý khi đăng ký thuốc cổ truyền từ Trung Quốc, Hàn Quốc, Đài Loan, Ấn Độ.',
        changeLevel: 'trung-binh',
      },
      {
        criterion: 'Tiêu chuẩn chất lượng dược liệu & cao bán thành phẩm',
        oldRule: 'Bắt đầu siết nguồn gốc dược liệu và cao bán thành phẩm từ TT 39/2021 và TT 29/2025.',
        newRule: 'Chuẩn hóa sâu hơn yêu cầu tiêu chuẩn chất lượng dược liệu đầu vào, tỷ lệ chiết, định tính sắc ký (TLC/HPLC) và giới hạn kim loại nặng, aflatoxin.',
        raImpact: 'Nhà máy phải phối hợp chặt với nhà cung cấp cao chiết và kiểm nghiệm đầy đủ chỉ tiêu theo DĐVN V/TCCS.',
        changeLevel: 'lon',
      },
      {
        criterion: 'Miễn thử lâm sàng & Ghi công năng chủ trị',
        oldRule: 'Miễn thử lâm sàng cho bài thuốc cổ phương kinh điển hoặc tương tự SĐK trước 01/01/2017.',
        newRule: 'Tiếp tục duy trì nguyên tắc chặt chẽ: công năng chủ trị phải đúng lý luận YHCT theo y văn; tuyệt đối không tự ý ghi chỉ định Tây y nếu không thử lâm sàng.',
        raImpact: 'Giữ nguyên nguyên tắc "bất di bất dịch" khi viết Nhãn và Tờ HDSD thuốc cổ truyền.',
        changeLevel: 'trung-binh',
      },
    ],
  },
  {
    id: 'luat44-vs-luat105',
    label: 'Luật 44/2024 vs Luật Dược 2016',
    oldTitle: 'Luật Dược 105/2016/QH13',
    newTitle: 'Luật sửa đổi số 44/2024/QH15 (Hiệu lực 01/07/2025)',
    effectiveDate: '01/07/2025',
    overview:
      'Cuộc cải cách lớn nhất của ngành dược Việt Nam trong gần 10 năm, giải quyết tận gốc tình trạng ách tắc gia hạn SĐK và mở rộng hội nhập với các cơ quan quản lý dược hàng đầu thế giới.',
    transitionRule:
      'Có hiệu lực từ 01/07/2025; là căn cứ gốc để ban hành NĐ 163/2025/NĐ-CP, TT 12/2025, TT 29/2025, TT 32/2026 và TT 68/2026.',
    rows: [
      {
        criterion: 'Duy trì hiệu lực GĐKLH khi đang chờ gia hạn',
        oldRule: 'Hết ngày hiệu lực mà Bộ Y tế chưa kịp cấp quyết định gia hạn thì thuốc buộc phải dừng lưu hành/nhập khẩu (gây đứt gãy nguồn cung).',
        newRule: 'Cơ sở đã nộp hồ sơ gia hạn đúng quy định nhưng chưa có kết quả được TIẾP TỤC SỬ DỤNG GĐKLH cho đến khi có thông báo gia hạn hoặc không gia hạn.',
        raImpact: 'Thay đổi cuộc chơi cho phòng RA! Miễn nộp đúng hạn trước khi SĐK hết hiệu lực, doanh nghiệp không bị gián đoạn kinh doanh.',
        changeLevel: 'lon',
      },
      {
        criterion: 'Cơ chế tham chiếu & thừa nhận (SRA / WLA)',
        oldRule: 'Thẩm định lại gần như toàn bộ dữ liệu kỹ thuật và lâm sàng dù thuốc đã được FDA/EMA phê duyệt.',
        newRule: 'Mở rộng mạnh cơ chế thừa nhận, tham chiếu kết quả thẩm định của cơ quan quản lý dược chặt chẽ (SRA / WHO-Listed Authorities) cho thuốc mới, thuốc hiếm, vắc-xin.',
        raImpact: 'Rút ngắn thời gian tiếp cận thị trường cho thuốc phát minh và thuốc nhập khẩu chất lượng cao.',
        changeLevel: 'lon',
      },
      {
        criterion: 'Thủ tục gia hạn GĐKLH',
        oldRule: 'Phải nộp lại nhiều giấy tờ hành chính và báo cáo lặp lại qua hội đồng thẩm định.',
        newRule: 'Đơn giản hóa thủ tục gia hạn, bỏ yêu cầu nộp lại các tài liệu đã có trên hệ thống dữ liệu quốc gia; không phải qua Hội đồng tư vấn với trường hợp không có vấn đề an toàn.',
        raImpact: 'Hồ sơ gia hạn gọn nhẹ hơn nhiều, giảm tải công việc hành chính cho chuyên viên RA.',
        changeLevel: 'trung-binh',
      },
    ],
  },
  {
    id: 'nd163-vs-nd54',
    label: 'NĐ 163/2025 vs NĐ 54/2017',
    oldTitle: 'NĐ 54/2017/NĐ-CP & NĐ 155/2018/NĐ-CP',
    newTitle: 'Nghị định 163/2025/NĐ-CP (Hiệu lực 01/07/2025)',
    effectiveDate: '01/07/2025',
    overview:
      'Nghị định hợp nhất và thay thế NĐ 54/2017, NĐ 88/2023 và phần dược của NĐ 155/2018, hướng dẫn chi tiết đánh giá GMP cơ sở sản xuất nước ngoài, kinh doanh dược và xuất nhập khẩu.',
    transitionRule:
      'Có hiệu lực từ 01/07/2025. Các kết quả đánh giá đáp ứng GMP nước ngoài còn hiệu lực tiếp tục được sử dụng đến hết thời hạn.',
    rows: [
      {
        criterion: 'Đánh giá đáp ứng GMP cơ sở sản xuất nước ngoài',
        oldRule: 'Quy định rải rác giữa NĐ 54/2017 và NĐ 155/2018, thời gian xử lý hồ sơ đánh giá GMP kéo dài.',
        newRule: 'Quy định tập trung, minh bạch 3 hình thức: thừa nhận kết quả thanh tra (EU, PIC/S, FDA, EMA, PMDA, TGA...), thẩm định hồ sơ GMP, hoặc kiểm tra thực tế tại nhà máy.',
        raImpact: 'RA thuốc nhập khẩu phải kiểm tra danh sách cơ sở sản xuất nước ngoài đã được công bố đạt GMP trên web Cục QLD trước khi nộp SĐK.',
        changeLevel: 'lon',
      },
      {
        criterion: 'Đăng ký lưu hành tá dược, vỏ nang & dược liệu',
        oldRule: 'Một số quy định về hồ sơ tá dược, vỏ nang và nguyên liệu chưa đồng bộ.',
        newRule: 'Chương V quy định rõ đăng ký lưu hành dược liệu, tá dược, vỏ nang và chuẩn hóa quy trình pháp lý chuỗi cung ứng nguyên liệu.',
        raImpact: 'Liên quan trực tiếp đến mục "Giấy tờ pháp lý tá dược / công bố tá dược" trong hồ sơ Phần I & P4.',
        changeLevel: 'trung-binh',
      },
    ],
  },
];

export const REGULATIONS: RegulationDoc[] = [
  {
    id: 'tt-68-2026',
    code: '68/2026/TT-BYT',
    title: 'Thông tư quy định chi tiết việc đăng ký lưu hành thuốc cổ truyền, vị thuốc cổ truyền và dược liệu',
    issuer: 'Bộ Y tế',
    issuedDate: '28/12/2026',
    effectiveDate: '01/03/2027',
    scope: 'co-truyen',
    scopeLabel: 'Mới nhất · Thuốc cổ truyền',
    status: 'sap-ap-dung',
    statusLabel: 'Mới ban hành (Hiệu lực 01/03/2027)',
    isNew2026: true,
    replaces: 'Thay thế Thông tư 29/2025/TT-BYT kể từ ngày 01/03/2027',
    summary:
      'Văn bản mới nhất vừa được Bộ Y tế ban hành ngày 28/12/2026 dành riêng cho mảng Y, Dược cổ truyền, chuẩn hóa thành phần hồ sơ, tiêu chuẩn chất lượng dược liệu, yêu cầu CPP và quy trình thẩm định tại Cục Quản lý Y, Dược cổ truyền.',
    applicableTo: [
      'Thuốc cổ truyền sản xuất trong nước (TCT) và nhập khẩu (VNCT)',
      'Vị thuốc cổ truyền (VCT) và Dược liệu lưu hành độc lập (DL)',
    ],
    keyTakeaways: [
      'Thay thế Thông tư 29/2025/TT-BYT kể từ 01/03/2027, đồng bộ với Luật Dược 44/2024/QH15 và NĐ 163/2025/NĐ-CP.',
      'Quy định rõ hơn về thành phần hồ sơ, tiêu chuẩn chất lượng dược liệu, cao bán thành phẩm và yêu cầu Giấy chứng nhận sản phẩm dược phẩm (CPP) đối với thuốc cổ truyền nhập khẩu.',
      'Chuẩn hóa quy trình thẩm định, phân loại thay đổi bổ sung và lộ trình chuyển đổi biểu mẫu tại Cục Quản lý Y, Dược cổ truyền.',
    ],
    beginnerTip:
      'Nếu bạn nộp hồ sơ thuốc cổ truyền trước 01/03/2027 thì vẫn dùng biểu mẫu TT 29/2025/TT-BYT; nộp từ 01/03/2027 trở đi bắt buộc chuyển sang bộ biểu mẫu của TT 68/2026/TT-BYT!',
  },
  {
    id: 'tt-32-2026',
    code: '32/2026/TT-BYT',
    title: 'Thông tư quy định chi tiết việc đăng ký lưu hành thuốc hóa dược, vắc-xin, sinh phẩm, thuốc dược liệu và nguyên liệu làm thuốc',
    issuer: 'Bộ Y tế',
    issuedDate: '29/07/2026',
    effectiveDate: '01/10/2026',
    scope: 'tan-duoc',
    scopeLabel: 'Cập nhật mới nhất 2026',
    status: 'hieu-luc',
    statusLabel: 'Đang có hiệu lực (từ 01/10/2026)',
    isNew2026: true,
    replaces: 'Thay thế hoàn toàn Thông tư 12/2025/TT-BYT (trước đó là 08/2022/TT-BYT)',
    summary:
      'Khung pháp lý trọng tâm mới nhất của Cục Quản lý Dược (DAV): chuẩn hóa đồng thời ACTD & ICH-CTD, rút gọn cấp phép khẩn ≤15 ngày cho bệnh truyền nhiễm nhóm A, chuẩn hóa tiêu chí thuốc OTC, siết hạn dùng trên nhãn (không ngắn quá 31 ngày so với tuổi thọ duyệt) và mở rộng xác thực điện tử.',
    applicableTo: [
      'Thuốc hóa dược (thuốc mới, generic), thuốc dược liệu, vắc-xin, sinh phẩm và nguyên liệu làm thuốc',
      'Mọi hồ sơ cấp mới, gia hạn, thay đổi bổ sung nộp từ ngày 01/10/2026 tại Cục Quản lý Dược (không điều chỉnh thuốc cổ truyền)',
    ],
    keyTakeaways: [
      'Cấp phép khẩn cấp ≤ 15 ngày đối với thuốc mới có chỉ định phòng, điều trị bệnh truyền nhiễm nhóm A đã công bố dịch.',
      'Hạn dùng in trên nhãn không được dài hơn tuổi thọ đã phê duyệt và không được ngắn hơn quá 31 ngày so với tuổi thọ đã duyệt.',
      'Chuẩn hóa nguyên tắc, tiêu chí và phương pháp phân loại thuốc không kê đơn (OTC) gắn với quản lý rủi ro.',
      'Chấp nhận linh hoạt cả ACTD (4 phần) và ICH-CTD (5 Module), đẩy mạnh chữ ký số, làm rõ giấy tờ thay thế tương đương cho cơ sở đăng ký nước ngoài.',
      'Quy định Kế hoạch quản lý nguy cơ (RMP) cho thuốc hóa dược mới, vắc-xin, sinh phẩm (trừ probiotics) và điều khoản chuyển tiếp có lợi cho hồ sơ nộp trước 01/10/2026.',
    ],
    beginnerTip:
      'Đây là câu hỏi phỏng vấn RA "hot" nhất cuối năm 2026! Hãy thuộc nằm lòng 5 điểm mới của TT 32/2026/TT-BYT so với TT 12/2025/TT-BYT ở tab "So sánh Luật Mới vs Luật Cũ".',
  },
  {
    id: 'luat-duoc-2024',
    code: '44/2024/QH15',
    title: 'Luật sửa đổi, bổ sung một số điều của Luật Dược (sửa đổi Luật 105/2016/QH13)',
    issuer: 'Quốc hội',
    issuedDate: '21/11/2024',
    effectiveDate: '01/07/2025',
    scope: 'chung',
    scopeLabel: 'Luật nền tảng',
    status: 'hieu-luc',
    statusLabel: 'Đang có hiệu lực',
    replaces: 'Sửa đổi nhiều điều quan trọng của Luật Dược 105/2016/QH13',
    summary:
      'Văn bản pháp lý cao nhất quy định về chính sách dược, thẩm quyền cấp giấy đăng ký lưu hành (GĐKLH), cơ chế tham chiếu/thừa nhận kết quả thẩm định từ các cơ quan quản lý dược nghiêm ngặt (SRA/WHO-Listed Authorities) và cơ chế duy trì hiệu lực SĐK khi đang chờ gia hạn.',
    applicableTo: [
      'Tất cả thuốc hóa dược, dược liệu, thuốc cổ truyền, vắc-xin, sinh phẩm',
      'Nguyên liệu làm thuốc và cơ sở đăng ký, sản xuất, nhập khẩu',
    ],
    keyTakeaways: [
      'Cơ chế tiếp tục sử dụng GĐKLH đã hết hiệu lực nếu cơ sở đã nộp hồ sơ gia hạn đúng hạn mà chưa có kết quả — giúp tránh đứt gãy nguồn cung thuốc.',
      'Rút ngắn thủ tục gia hạn: miễn yêu cầu nộp lại nhiều tài liệu hành chính đã có dữ liệu trên hệ thống quốc gia.',
      'Mở rộng cơ chế thừa nhận, tham chiếu kết quả thẩm định từ cơ quan quản lý dược chặt chẽ (SRA/WLA) cho thuốc mới, thuốc hiếm, vắc-xin.',
      'Phân định rõ trách nhiệm giữa cơ sở đăng ký và cơ sở sản xuất về cập nhật thông tin an toàn, dược cảnh giác.',
    ],
    beginnerTip:
      'Khi mới học RA, hãy nhớ Luật Dược là "xương sống": mọi quy định ở Nghị định và Thông tư đều không được trái Luật Dược. Đặc biệt nắm Điều 54–58 về điều kiện và thời hạn cấp/gia hạn SĐK.',
  },
  {
    id: 'nd-163-2025',
    code: '163/2025/NĐ-CP',
    title: 'Nghị định quy định chi tiết một số điều và biện pháp để tổ chức, hướng dẫn thi hành Luật Dược',
    issuer: 'Chính phủ',
    issuedDate: '29/06/2025',
    effectiveDate: '01/07/2025',
    scope: 'chung',
    scopeLabel: 'Nghị định hướng dẫn',
    status: 'hieu-luc',
    statusLabel: 'Đang có hiệu lực',
    replaces: 'Thay thế NĐ 54/2017/NĐ-CP, NĐ 88/2023/NĐ-CP và một phần NĐ 155/2018/NĐ-CP',
    summary:
      'Quy định chi tiết điều kiện kinh doanh dược, đánh giá đáp ứng thực hành tốt sản xuất (GMP) đối với cơ sở sản xuất nước ngoài khi đăng ký thuốc vào Việt Nam, quản lý giá thuốc, xuất nhập khẩu và đăng ký tá dược, vỏ nang, dược liệu.',
    applicableTo: [
      'Cơ sở sản xuất thuốc trong nước và nước ngoài',
      'Cơ sở đăng ký lưu hành thuốc, doanh nghiệp xuất nhập khẩu dược phẩm',
    ],
    keyTakeaways: [
      'Quy định thủ tục đánh giá đáp ứng GMP của cơ sở sản xuất nước ngoài (thừa nhận GMP EU/PIC/S/FDA/EMA/PMDA, thẩm định hồ sơ hoặc kiểm tra thực tế) — điều kiện tiên quyết trước khi được cấp SĐK thuốc nhập khẩu.',
      'Chương V quy định chi tiết về đăng ký lưu hành dược liệu, tá dược, vỏ nang.',
      'Đồng bộ hóa thủ tục công bố, kê khai giá thuốc sau khi được cấp số đăng ký lưu hành.',
    ],
    beginnerTip:
      'Người mới hay quên: muốn đăng ký thuốc nhập khẩu từ nhà máy nước ngoài, nhà máy đó bắt buộc phải được Bộ Y tế đánh giá đạt GMP trước hoặc song song với hồ sơ đăng ký thuốc!',
  },
  {
    id: 'tt-12-2025',
    code: '12/2025/TT-BYT',
    title: 'Thông tư quy định việc đăng ký lưu hành thuốc, nguyên liệu làm thuốc (Khung nền tảng 2025)',
    issuer: 'Bộ Y tế',
    issuedDate: '16/05/2025',
    effectiveDate: '01/07/2025',
    scope: 'tan-duoc',
    scopeLabel: 'Đã thay thế bởi TT 32/2026',
    status: 'huong-dan',
    statusLabel: 'Tham chiếu chuyển tiếp',
    replaces: 'Từng thay thế TT 08/2022/TT-BYT; nay được thay thế bởi TT 32/2026/TT-BYT từ 01/10/2026',
    summary:
      'Thông tư bản lề triển khai Luật Dược 44/2024/QH15 trong giai đoạn 01/07/2025 – 30/09/2026. Vẫn cần nắm vững để xử lý các hồ sơ chuyển tiếp nộp trước 01/10/2026 và so sánh các điểm thay đổi sang TT 32/2026/TT-BYT.',
    applicableTo: [
      'Hồ sơ chuyển tiếp đã nộp trong giai đoạn 01/07/2025 – 30/09/2026 tại Cục Quản lý Dược',
    ],
    keyTakeaways: [
      'Đặt nền móng cấu trúc ACTD 4 phần và phân loại thay đổi lớn/nhỏ Phụ lục II (MaV, MiV-PA, MiV-N) theo Luật Dược sửa đổi.',
      'Quy định thời hạn thẩm định: tối đa 12 tháng cấp mới, tối đa 03 tháng gia hạn & TĐBS; thời hạn bổ sung tối đa 06 tháng.',
      'Hồ sơ nộp theo TT 12/2025 trước 01/10/2026 vẫn tiếp tục giải quyết hoặc được áp dụng TT 32/2026 nếu thuận lợi hơn.',
    ],
    beginnerTip:
      'Trong CV hoặc phỏng vấn, hiểu rõ lộ trình chuyển đổi 08/2022 → 12/2025 → 32/2026 chứng tỏ bạn thực sự theo sát pháp luật ngành dược!',
  },
  {
    id: 'tt-29-2025',
    code: '29/2025/TT-BYT',
    title: 'Thông tư quy định về việc đăng ký lưu hành thuốc cổ truyền, vị thuốc cổ truyền, dược liệu',
    issuer: 'Bộ Y tế',
    issuedDate: '01/07/2025',
    effectiveDate: '01/07/2025',
    scope: 'co-truyen',
    scopeLabel: 'Thuốc cổ truyền (đến 28/02/2027)',
    status: 'hieu-luc',
    statusLabel: 'Hiệu lực đến 28/02/2027',
    replaces: 'Thay thế TT 21/2018 & 39/2021; sẽ được thay thế bởi TT 68/2026/TT-BYT từ 01/03/2027',
    summary:
      'Văn bản chuyên biệt đang áp dụng đến hết 28/02/2027 tại Cục Quản lý Y, Dược cổ truyền đối với thuốc cổ truyền (TCT/VNCT), vị thuốc cổ truyền (VCT) và dược liệu (DL).',
    applicableTo: [
      'Thuốc cổ truyền sản xuất trong nước (TCT) và nhập khẩu (VNCT)',
      'Vị thuốc cổ truyền (VCT) và Dược liệu lưu hành độc lập (DL)',
    ],
    keyTakeaways: [
      'Chia cấu trúc riêng: Trang bìa/Mục lục → Phần Hồ sơ hành chính → Phần Hồ sơ kỹ thuật (Chất lượng, An toàn, Hiệu quả).',
      'Miễn nộp bản sao giấy tờ pháp lý (GMP, ĐĐKKDD) nếu dữ liệu đã công bố trên Cổng thông tin điện tử Bộ Y tế.',
      'Quy định minh bạch tiêu chí miễn thử lâm sàng (bài thuốc cổ phương kinh điển hoặc tương tự SĐK trước 01/01/2017).',
      'Giới hạn tối đa 02 lần sửa đổi, bổ sung; thời hạn hoàn thiện mỗi lần tối đa 06 tháng kể từ ngày thông báo.',
    ],
    beginnerTip:
      'Điểm phân biệt cực quan trọng: Thuốc cổ truyền nộp tại Cục QLYDCT (TT 29/2025 → TT 68/2026); còn Thuốc dược liệu nộp tại Cục QLD (TT 32/2026)!',
  },
  {
    id: 'tt-01-2018-vbhn',
    code: '01/2018/TT-BYT & 23/2023/TT-BYT',
    title: 'Quy định ghi nhãn thuốc, nguyên liệu làm thuốc và tờ hướng dẫn sử dụng thuốc (VBHN 01/VBHN-BYT)',
    issuer: 'Bộ Y tế',
    issuedDate: '18/01/2018 (SĐ 30/11/2023)',
    effectiveDate: '15/01/2024 (bản sửa đổi)',
    scope: 'nhan-be-gcp',
    scopeLabel: 'Ghi nhãn & Tờ HDSD',
    status: 'hop-nhat',
    statusLabel: 'Văn bản hợp nhất',
    replaces: 'Hợp nhất tại Văn bản hợp nhất số 01/VBHN-BYT năm 2024',
    summary:
      'Quy định chi tiết từng dòng thông tin bắt buộc trên nhãn bao bì ngoài, nhãn bao bì trung gian, nhãn trực tiếp (vỉ, lọ, ống tiêm), nhãn phụ tiếng Việt và cấu trúc 15 mục chuẩn của Tờ hướng dẫn sử dụng thuốc.',
    applicableTo: [
      'Mọi loại thuốc (tân dược, cổ truyền, dược liệu, sinh phẩm, vắc-xin) và nguyên liệu làm thuốc lưu hành tại Việt Nam',
    ],
    keyTakeaways: [
      'Bắt buộc phân biệt dấu hiệu lưu ý: Thuốc kê đơn phải có ký hiệu "Rx" ở góc trên bên trái tên thuốc và dòng "Thuốc kê đơn".',
      'Quy định rõ cỡ chữ tối thiểu (không nhỏ hơn 9pt cho tờ HDSD), tên dược chất theo INN, điều kiện bảo quản ghi cụ thể nhiệt độ (°C) khớp với nghiên cứu độ ổn định.',
      'Thông tư 23/2023/TT-BYT cho phép bổ sung nhãn phụ và tờ HDSD tiếng Việt sau thông quan đối với thuốc nhập khẩu (trước khi đưa ra thị trường).',
      'Cơ chế ghi nhãn đặc thù cho thuốc phóng xạ và thuốc phòng chống dịch cấp bách.',
    ],
    beginnerTip:
      'Nhãn và tờ HDSD là lỗi bị yêu cầu bổ sung nhiều nhất ở Phần I Hành chính! Chỉ cần ghi "bảo quản nơi khô mát" thay vì "bảo quản dưới 30°C" là chuyên gia sẽ ra công văn yêu cầu sửa ngay.',
  },
  {
    id: 'tt-07-2022-be',
    code: '07/2022/TT-BYT',
    title: 'Quy định yêu cầu về dữ liệu lâm sàng, thử tương đương sinh học (BE) trong đăng ký thuốc',
    issuer: 'Bộ Y tế',
    issuedDate: '05/09/2022',
    effectiveDate: '20/10/2022',
    scope: 'nhan-be-gcp',
    scopeLabel: 'Tương đương sinh học (BE)',
    status: 'hieu-luc',
    statusLabel: 'Đang có hiệu lực',
    replaces: 'Sửa đổi, bổ sung Thông tư 08/2010/TT-BYT và các danh mục BE trước đó',
    summary:
      'Ban hành Danh mục dược chất dạng bào chế uống giải phóng ngay/giải phóng biến đổi bắt buộc phải nộp báo cáo số liệu nghiên cứu tương đương sinh học (Bioequivalence - BE) in vivo khi đăng ký thuốc generic.',
    applicableTo: [
      'Thuốc hóa dược generic dạng uống (viên nén, viên nang, hỗn dịch uống...)',
      'Hồ sơ thay đổi lớn công thức, quy trình sản xuất hoặc địa điểm sản xuất của thuốc thuộc danh mục BE',
    ],
    keyTakeaways: [
      'Xác định rõ hoạt chất nào bắt buộc thử BE trên người tình nguyện khỏe mạnh so với thuốc đối chứng (Comparator/RLD).',
      'Quy định các trường hợp được miễn thử BE dựa trên hệ thống phân loại sinh dược học (BCS nhóm I và nhóm III) kèm hồ sơ độ hòa tan in vitro 3 môi trường pH (1.2; 4.5; 6.8).',
      'Cơ sở thử nghiệm BE phải đạt tiêu chuẩn GLP/GCP hoặc được công nhận bởi cơ quan quản lý dược.',
    ],
    beginnerTip:
      'Trước khi nhận làm hồ sơ thuốc Generic, câu hỏi đầu tiên của chuyên viên RA là: "Hoạt chất này có nằm trong danh mục bắt buộc thử BE không?" Nếu có, chi phí và thời gian chuẩn bị hồ sơ sẽ tăng thêm 6–12 tháng.',
  },
  {
    id: 'tt-29-2018-gcp',
    code: '29/2018/TT-BYT',
    title: 'Quy định về thử thuốc trên lâm sàng (Good Clinical Practice - GCP)',
    issuer: 'Bộ Y tế',
    issuedDate: '29/10/2018',
    effectiveDate: '01/01/2019',
    scope: 'nhan-be-gcp',
    scopeLabel: 'Thử nghiệm lâm sàng',
    status: 'hieu-luc',
    statusLabel: 'Đang có hiệu lực',
    summary:
      'Quy định quy trình phê duyệt đề cương nghiên cứu, đánh giá đạo đức (Hội đồng đạo đức quốc gia/cơ sở), các giai đoạn thử lâm sàng (Phase I–IV) và điều kiện chấp nhận dữ liệu lâm sàng nước ngoài khi đăng ký thuốc mới, vắc-xin, thuốc cổ truyền có phối hợp mới.',
    applicableTo: [
      'Thuốc hóa dược mới, vắc-xin, sinh phẩm mới, sinh phẩm tương tự',
      'Thuốc dược liệu và thuốc cổ truyền có kết hợp mới không thuộc diện miễn thử lâm sàng',
    ],
    keyTakeaways: [
      'Phân rõ 4 giai đoạn thử lâm sàng và điều kiện cơ sở nhận thử thuốc đạt GCP.',
      'Vắc-xin và sinh phẩm mới khi vào Việt Nam thường đòi hỏi đánh giá dữ liệu lâm sàng chặt chẽ hoặc nghiên cứu cầu nối (bridging study) tùy cơ chế miễn/giảm.',
      'Thuốc cổ truyền nếu có công thức mới hoàn toàn (không có trong y văn cổ phương) bắt buộc phải có hồ sơ nghiên cứu độc tính cấp/bán trường diễn và thử lâm sàng.',
    ],
    beginnerTip:
      'Thuốc Generic thông thường được miễn Phần III và Phần IV (chỉ cần BE nếu thuộc danh mục), nhưng Thuốc mới, Vắc-xin và Thuốc cổ truyền công thức mới sẽ cần hiểu rõ Thông tư này.',
  },
  {
    id: 'cv-dav-cpp-xacthuc',
    code: 'Công văn hướng dẫn Cục QLD (DAV)',
    title: 'Hướng dẫn xác thực CPP, hợp pháp hóa lãnh sự và nộp hồ sơ trực tuyến trên Cổng DVC Bộ Y tế',
    issuer: 'Cục Quản lý Dược — Bộ Y tế',
    issuedDate: 'Cập nhật định kỳ 2024–2026',
    effectiveDate: 'Áp dụng hiện hành',
    scope: 'cong-van',
    scopeLabel: 'Công văn thực thi DAV',
    status: 'huong-dan',
    statusLabel: 'Hướng dẫn thực hành',
    summary:
      'Tập hợp các công văn điều hành thực tế của Cục Quản lý Dược về kiểm tra tính xác thực Giấy chứng nhận sản phẩm dược (CPP), quy cách nộp bản điện tử có chữ ký số trên hệ thống dichvucong.dav.gov.vn và cập nhật tờ HDSD theo các đợt cảnh báo dược cảnh giác.',
    applicableTo: [
      'Hồ sơ thuốc nhập khẩu có CPP cấp tại nước sở tại',
      'Tất cả doanh nghiệp nộp hồ sơ trực tuyến trên Cổng dịch vụ công Cục Quản lý Dược',
    ],
    keyTakeaways: [
      'CPP phải theo mẫu WHO, còn hiệu lực tại thời điểm nộp hồ sơ (nếu không ghi thời hạn thì tính 24 tháng kể từ ngày cấp) và phải ghi rõ tình trạng "thực tế đang lưu hành" tại nước sở tại.',
      'Trường hợp CPP điện tử có mã QR/link tra cứu trực tuyến chính thức của cơ quan quản lý nước ngoài được miễn hợp pháp hóa lãnh sự theo quy định mới nếu xác minh được trên cổng chính thức.',
      'Cơ sở đăng ký phải theo dõi thường xuyên các công văn yêu cầu cập nhật tờ HDSD của Cục QLD (về nhóm kháng sinh Quinolon, NSAIDs, thuốc tim mạch, Paracetamol...) để nộp hồ sơ thay đổi bổ sung đúng hạn.',
    ],
    beginnerTip:
      'Rất nhiều hồ sơ bị dừng thẩm định vì nộp CPP "có phép lưu hành" nhưng ô "is this product actually on the market?" lại tích "No" mà không có giải trình hợp lệ!',
  },
];
