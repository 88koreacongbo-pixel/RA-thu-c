export interface CvBulletTemplate {
  id: string;
  roleLevel: string;
  viBullet: string;
  enBullet: string;
  whyItWorks: string;
}

export interface InterviewQuestion {
  id: string;
  category: 'kinh-nghiem' | 'ich' | 'ctd-actd' | 'phap-ly' | 'thong-tu-moi';
  categoryLabel: string;
  question: string;
  whatRecruiterLooksFor: string;
  modelAnswer: string;
  redFlags: string;
}

export const CV_SECTIONS_CHECKLIST = [
  {
    title: '1. Tóm tắt chuyên môn (Professional Summary) có số liệu rõ ràng',
    detail:
      'Nêu thẳng số năm kinh nghiệm, mảng thuốc đã làm (Tân dược trong nước / Nhập khẩu / Sinh phẩm / Cổ truyền), loại hồ sơ (Cấp mới ACTD/CTD, Gia hạn, MaV/MiV) và hiểu biết cập nhật TT 32/2026/TT-BYT.',
  },
  {
    title: '2. Liệt kê cụ thể các Dạng bào chế & Bộ hồ sơ đã trực tiếp phụ trách',
    detail:
      'Nhà tuyển dụng RA cực thích ứng viên ghi rõ đã làm dạng bào chế nào (viên nén cần BE, dung dịch uống, thuốc nhỏ mắt vô khuẩn, thuốc tiêm vô khuẩn...) vì mỗi dạng có độ khó Phần II rất khác nhau.',
  },
  {
    title: '3. Nhấn mạnh thành tích xử lý Công văn bổ sung & Tỷ lệ đạt SĐK',
    detail:
      'Thay vì chỉ ghi "chuẩn bị hồ sơ đăng ký thuốc", hãy ghi "Phối hợp R&D/QC giải trình thành công 12 công văn bổ sung của Cục QLD đúng hạn 06 tháng, góp phần đạt 08 SĐK mới".',
  },
  {
    title: '4. Đưa từ khóa kỹ thuật & tiêu chuẩn quốc tế vào mục Kỹ năng',
    detail:
      'Liệt kê rõ: ACTD, ICH-CTD (M4), ICH Q1A/Q2/Q3A/Q3B/Q6A/Q6B/M7, BE (TT 07/2022), Ghi nhãn (TT 01/2018 & 23/2023), Đánh giá GMP nước ngoài (NĐ 163/2025), Cổng DVC Cục QLD.',
  },
];

export const CV_BULLET_TEMPLATES: CvBulletTemplate[] = [
  {
    id: 'cv-1',
    roleLevel: 'Hồ sơ Cấp mới (ACTD / Nhiều dạng bào chế)',
    viBullet:
      'Trực tiếp tổng hợp, rà soát và nộp [X] bộ hồ sơ đăng ký cấp mới chuẩn ACTD (bao gồm thuốc tiêm vô khuẩn, thuốc nhỏ mắt vô khuẩn, dung dịch uống và viên nén) lên Cổng DVC Cục Quản lý Dược theo TT 12/2025 & TT 32/2026/TT-BYT.',
    enBullet:
      'Compiled, reviewed, and submitted [X] new ACTD registration dossiers (covering sterile injectables, sterile eye drops, oral solutions, and solid oral dosage forms) via DAV e-portal in compliance with Circular 12/2025 & 32/2026/TT-BYT.',
    whyItWorks:
      'Thể hiện ngay bạn đã làm qua cả dạng không vô khuẩn lẫn dạng vô khuẩn khó (thuốc tiêm, nhỏ mắt) và cập nhật luật 2026.',
  },
  {
    id: 'cv-2',
    roleLevel: 'Hồ sơ Dược chất kép & Thẩm định Phần II (ICH)',
    viBullet:
      'Rà soát hồ sơ Phần II (S1–S7 cho 02 nguồn API song song và P1–P9), đối chiếu TCCS, tạp chất phân hủy (ICH Q3A/Q3B), đánh giá nguy cơ Nitrosamine (ICH M7) và độ ổn định vùng khí hậu IVb (30°C/75% RH).',
    enBullet:
      'Reviewed Quality Module (Part II: dual-source API S1–S7 and finished product P1–P9) against ICH Q3A/Q3B impurity thresholds, ICH M7 Nitrosamine risk assessment, ICH Q6A specifications, and ASEAN Zone IVb stability.',
    whyItWorks:
      'Chứng minh bạn thực sự đọc hiểu kỹ thuật Phần II chứ không chỉ làm giấy tờ hành chính thuần túy.',
  },
  {
    id: 'cv-3',
    roleLevel: 'Thuốc Nhập khẩu & Giấy tờ Pháp lý (CPP / GMP / CTD)',
    viBullet:
      'Phụ trách đăng ký [X] sản phẩm thuốc nhập khẩu từ EU/Ấn Độ/Hàn Quốc: kiểm tra tính hợp lệ CPP mẫu WHO, hồ sơ đánh giá GMP nhà máy nước ngoài (NĐ 163/2025), chuyển đổi ICH-CTD sang VN và rà soát nhãn phụ theo TT 23/2023.',
    enBullet:
      'Managed [X] imported drug registrations from EU/India/Korea: verified WHO-format CPPs, foreign GMP compliance dossiers (Decree 163/2025), ICH-CTD adaptation, and Vietnamese secondary labeling under Circular 23/2023.',
    whyItWorks:
      'Ghi điểm tuyệt đối cho các công ty đa quốc gia (MNC) hoặc công ty phân phối thuốc nhập khẩu.',
  },
  {
    id: 'cv-4',
    roleLevel: 'Thay đổi bổ sung (MaV/MiV) & Giải trình Công văn',
    viBullet:
      'Quản lý vòng đời [X] số đăng ký (Gia hạn, MaV, MiV-PA, MiV-N theo Phụ lục II); điều phối R&D/QC/QA giải trình 100% công văn bổ sung của Cục QLD trước hạn 06 tháng.',
    enBullet:
      'Maintained lifecycle management for [X] marketing authorizations (Renewals, MaV, MiV-PA, MiV-N); coordinated cross-functionally with R&D/QC/QA to resolve 100% of DAV deficiency letters within the 6-month statutory timeline.',
    whyItWorks:
      'Cho thấy khả năng giữ SĐK an toàn, không để đứt gãy nguồn cung và kỹ năng phối hợp liên phòng ban.',
  },
];

export const INTERVIEW_CATEGORIES: { id: 'all' | InterviewQuestion['category']; label: string }[] = [
  { id: 'all', label: 'Tất cả câu hỏi' },
  { id: 'kinh-nghiem', label: 'Kinh nghiệm hồ sơ cũ' },
  { id: 'ich', label: 'ICH (Q3A, Q3B, Q6A, Q6B)' },
  { id: 'ctd-actd', label: 'CTD vs ACTD & Dạng thuốc' },
  { id: 'phap-ly', label: 'Giấy tờ Pháp lý' },
  { id: 'thong-tu-moi', label: 'TT 32/2026 & Luật mới' },
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'iv-1',
    category: 'kinh-nghiem',
    categoryLabel: 'Kinh nghiệm hồ sơ cũ',
    question:
      'Hãy kể về một bộ hồ sơ đăng ký thuốc khó nhất hoặc một công văn yêu cầu bổ sung ấn tượng nhất mà bạn từng xử lý?',
    whatRecruiterLooksFor:
      'Kiểm tra xem bạn có THỰC SỰ làm hồ sơ không, tư duy phân tích nguyên nhân gốc rễ, cách phối hợp với R&D/QC/Nhà máy nước ngoài và quản lý deadline 06 tháng.',
    modelAnswer:
      'Trả lời theo cấu trúc STAR: (1) Tình huống: Hồ sơ thuốc tiêm vô khuẩn (hoặc thuốc nhỏ mắt / thuốc nhập khẩu EU) nhận công văn bổ sung Phần II về thẩm định phương pháp thử vô khuẩn / thiếu dữ liệu độ ổn định vùng IVb / tạp chất phân hủy vượt ngưỡng Q3B. (2) Nhiệm vụ: Trong hạn 06 tháng phải hoàn thiện giải trình thuyết phục. (3) Hành động: Họp với QC/R&D (hoặc gửi query list cụ thể cho nhà máy), thiết kế đề cương bổ sung, lập bảng đối chiếu Cũ–Mới và công văn giải trình trả lời 1-đối-1 kèm bằng chứng sắc ký đồ. (4) Kết quả: Nộp bổ sung trước hạn 1 tháng và hồ sơ được Tiểu ban chuyên gia đánh giá Đạt.',
    redFlags:
      'Trả lời chung chung kiểu "em chỉ thu thập tài liệu rồi nộp", không nhớ tên phần hồ sơ (P5.3, P8.3, S4.3...) hoặc đổ lỗi cho phòng QC/nhà máy.',
  },
  {
    id: 'iv-2',
    category: 'ich',
    categoryLabel: 'ICH Guidelines',
    question:
      'Phân biệt ICH Q3A(R2) và ICH Q3B(R2)? Nếu thuốc có liều tối đa 500 mg/ngày thì ngưỡng Reporting, Identification và Qualification của Q3A là bao nhiêu?',
    whatRecruiterLooksFor:
      'Kiểm tra kiến thức nền tảng chuẩn quốc tế về kiểm soát tạp chất — cực kỳ hay hỏi ở cả công ty nội địa lẫn MNC.',
    modelAnswer:
      'ICH Q3A(R2) áp dụng cho tạp chất trong Dược chất mới (Drug Substance / API — Phần S), bao gồm tạp hữu cơ, vô cơ và dung môi tồn dư. ICH Q3B(R2) CHỈ áp dụng cho sản phẩm phân hủy (Degradation Products) trong Thành phẩm thuốc (Drug Product — Phần P), không áp dụng lại cho tạp quy trình tổng hợp của API. Với MDD = 500 mg/ngày (≤ 2g/ngày), theo Q3A(R2): Reporting = 0,05%, Identification = 0,10% (hoặc 1,0 mg/ngày, chọn mức thấp hơn), Qualification = 0,15% (hoặc 1,0 mg/ngày, chọn mức thấp hơn). Lưu ý riêng tạp gây đột biến/Nitrosamine phải theo ICH M7.',
    redFlags:
      'Nhầm Q3A là thành phẩm, Q3B là dược chất; hoặc không biết khái niệm liều tối đa mỗi ngày (MDD).',
  },
  {
    id: 'iv-3',
    category: 'ich',
    categoryLabel: 'ICH Guidelines',
    question:
      'ICH Q6A và ICH Q6B khác nhau ở điểm nào? Khi kiểm tra TCCS của một thuốc nhỏ mắt hoặc thuốc tiêm vô khuẩn theo Q6A, bạn sẽ soi những chỉ tiêu nào?',
    whatRecruiterLooksFor:
      'Khả năng rà soát Tiêu chuẩn cơ sở (P5.1) theo từng dạng bào chế và phân biệt hóa dược vs sinh phẩm.',
    modelAnswer:
      'ICH Q6A quy định xây dựng tiêu chuẩn chất lượng cho Hóa dược (Chemical), còn ICH Q6B quy định cho Sinh phẩm/Công nghệ sinh học (Biologics — nhấn mạnh đặc trưng cấu trúc bậc cao, glycosylation, hoạt lực sinh học Bioassay, tạp HCP/DNA tế bào chủ và aggregates). Theo Q6A, khi soi TCCS thuốc nhỏ mắt/thuốc tiêm ngoài 4 chỉ tiêu chung (Tính chất, Định tính, Định lượng, Tạp chất) bắt buộc phải có các chỉ tiêu đặc thù: Vô khuẩn (kèm thẩm định PP thử vô khuẩn), Nội độc tố vi khuẩn (BET — với thuốc tiêm), Tiểu phân nhìn thấy & không nhìn thấy, pH, Áp suất thẩm thấu, Độ nhớt/Chất bảo quản (với nhỏ mắt đa liều) và Thể tích.',
    redFlags:
      'Chỉ kể tên chung chung vài chỉ tiêu như định tính, định lượng mà quên Vô khuẩn, Nội độc tố và Tiểu phân.',
  },
  {
    id: 'iv-4',
    category: 'ctd-actd',
    categoryLabel: 'CTD vs ACTD',
    question:
      'Sự khác nhau cơ bản giữa cấu trúc ICH-CTD và ACTD là gì? Hiện tại Việt Nam có chấp nhận hồ sơ định dạng ICH-CTD không?',
    whatRecruiterLooksFor:
      'Hiểu rõ cấu trúc hồ sơ quốc tế và cập nhật pháp luật Việt Nam (TT 32/2026/TT-BYT).',
    modelAnswer:
      'Có 3 khác biệt lớn: (1) Số phần: ICH-CTD gồm 5 Module (Module 1–5), còn ACTD gồm 4 Phần (Phần I–IV). (2) Vị trí bản tóm tắt (QOS/Overview): CTD tách riêng toàn bộ bản tóm tắt vào Module 2 (2.3 QOS, 2.4–2.7), trong khi ACTD gộp QOS vào đầu Phần II và Overview vào đầu Phần III, IV. (3) Vị trí báo cáo BE: Trong CTD, báo cáo BE nằm ở Module 5 (5.3.1), còn trong ACTD có riêng mục P.9 (Product Interchangeability) ở cuối Phần II. Hiện nay theo TT 32/2026/TT-BYT, Việt Nam chấp nhận linh hoạt cả ACTD và ICH-CTD (nhất là cho thuốc nhập khẩu), chỉ cần xây dựng Phần I/Module 1 đúng biểu mẫu Việt Nam.',
    redFlags:
      'Nói Việt Nam chỉ nhận ACTD, hoặc không biết Module 2 CTD chứa gì.',
  },
  {
    id: 'iv-5',
    category: 'phap-ly',
    categoryLabel: 'Giấy tờ Pháp lý',
    question:
      'Khi nhận một tờ CPP của thuốc nhập khẩu từ nhà máy nước ngoài, bạn kiểm tra những điểm gì đầu tiên để chắc chắn hợp lệ?',
    whatRecruiterLooksFor:
      'Kỹ năng rà soát giấy tờ pháp lý sắc bén — tránh bị trả hồ sơ Phần I ngay từ vòng đầu.',
    modelAnswer:
      'Kiểm tra 6 điểm vàng: (1) Đúng mẫu WHO do cơ quan quản lý dược có thẩm quyền cấp; (2) Hiệu lực còn hạn tại ngày nộp (nếu không ghi hạn thì ≤ 24 tháng từ ngày cấp); (3) Ô "Is this product actually on the market?" phải xác nhận đang thực tế lưu hành (Yes); (4) Tên thuốc, hàm lượng, dạng bào chế, công thức đầy đủ và tên/địa chỉ nhà sản xuất (từng công đoạn) khớp 100% với Đơn đăng ký và giấy GMP; (5) Có đính kèm SmPC/nhãn phê duyệt tại nước sở tại; (6) Đã hợp pháp hóa lãnh sự hoặc là bản điện tử có mã QR/link tra cứu trực tuyến chính thức trên website cơ quan cấp.',
    redFlags:
      'Quên kiểm tra mục "actually on the market" và quên kiểm tra quy tắc 24 tháng khi CPP không ghi ngày hết hạn.',
  },
  {
    id: 'iv-6',
    category: 'thong-tu-moi',
    categoryLabel: 'TT 32/2026 & Luật mới',
    question:
      'Thông tư 32/2026/TT-BYT có hiệu lực từ khi nào và có những cập nhật mới nào nổi bật so với Thông tư 12/2025/TT-BYT?',
    whatRecruiterLooksFor:
      'Đánh giá mức độ chủ động cập nhật pháp luật mới nhất của ứng viên RA.',
    modelAnswer:
      'Thông tư 32/2026/TT-BYT ban hành ngày 29/07/2026, hiệu lực từ 01/10/2026, thay thế hoàn toàn TT 12/2025/TT-BYT (cho thuốc hóa dược, vắc-xin, sinh phẩm, thuốc dược liệu, nguyên liệu; không điều chỉnh thuốc cổ truyền). 5 điểm nổi bật: (1) Rút gọn cấp phép khẩn ≤ 15 ngày với thuốc mới phòng/điều trị bệnh truyền nhiễm nhóm A đã công bố dịch; (2) Quy định rõ hạn dùng in trên nhãn không dài hơn tuổi thọ duyệt và không ngắn hơn quá 31 ngày so với tuổi thọ đã duyệt; (3) Chuẩn hóa nguyên tắc, tiêu chí phân loại thuốc không kê đơn (OTC); (4) Chấp nhận song song ACTD/ICH-CTD, chữ ký số và làm rõ giấy tờ pháp lý thay thế cho cơ sở nước ngoài; (5) Quy định mẫu Kế hoạch quản lý nguy cơ (RMP) và điều khoản chuyển tiếp có lợi cho hồ sơ nộp trước 01/10/2026.',
    redFlags:
      'Vẫn chỉ nhắc tới Thông tư 08/2022/TT-BYT cũ mà không biết đến lộ trình 08/2022 → 12/2025 → 32/2026!',
  },
  {
    id: 'iv-7',
    category: 'thong-tu-moi',
    categoryLabel: 'TT 32/2026 & Luật mới',
    question:
      'Thuốc đang chờ gia hạn SĐK mà đến ngày hết hạn vẫn chưa có quyết định gia hạn thì có được tiếp tục sản xuất/nhập khẩu không? Căn cứ vào đâu?',
    whatRecruiterLooksFor:
      'Hiểu biết về Luật Dược sửa đổi 44/2024/QH15 — quy định tác động trực tiếp đến doanh thu doanh nghiệp.',
    modelAnswer:
      'Có! Theo Luật sửa đổi, bổ sung một số điều của Luật Dược số 44/2024/QH15 (hiệu lực 01/07/2025), nếu cơ sở đăng ký đã nộp hồ sơ gia hạn đầy đủ, đúng thời hạn trước khi GĐKLH hết hiệu lực mà Bộ Y tế chưa kịp cấp quyết định gia hạn, cơ sở được TIẾP TỤC SỬ DỤNG GĐKLH đã cấp cho đến khi có thông báo gia hạn hoặc không gia hạn (trừ trường hợp có cảnh báo dừng/thu hồi về an toàn, chất lượng).',
    redFlags:
      'Trả lời theo Luật cũ 2016 là "phải dừng lưu hành ngay lập tức".',
  },
  {
    id: 'iv-8',
    category: 'ctd-actd',
    categoryLabel: 'CTD vs ACTD & Dạng thuốc',
    question:
      'Nếu công ty muốn đăng ký một thuốc sản xuất trong nước dùng đồng thời 02 nguồn nguyên liệu dược chất (API) thì hồ sơ Phần S và P cần lưu ý gì?',
    whatRecruiterLooksFor:
      'Tư duy thực chiến xử lý hồ sơ phức tạp (giống hệt bộ Aboxal có 2 nguồn AMI & Shilpa trong Drive của bạn!).',
    modelAnswer:
      'Phải nộp đầy đủ 02 bộ tài liệu Phần S (S1–S7) riêng biệt cùng Giấy chứng nhận GMP/CEP của CẢ 02 nhà sản xuất API. Trong Phần P, cần chứng minh hai nguồn API có đặc tính hóa lý tương đương (tạp chất, cỡ hạt, đa hình), và dữ liệu lô thẩm định quy trình (P3.4), phiếu kiểm nghiệm thành phẩm (P5.4), nghiên cứu độ ổn định (P8.3) phải thể hiện rõ sự tương đương chất lượng khi sản xuất từ từng nguồn API (hoặc cam kết chạy ổn định trên nguồn thứ 2 theo quy định).',
    redFlags:
      'Nghĩ rằng chỉ cần nộp thêm 1 tờ CoA của nhà cung cấp API thứ 2 là đủ.',
  },
];
