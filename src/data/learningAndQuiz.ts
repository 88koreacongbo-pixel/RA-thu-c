export interface LearningStep {
  id: string;
  order: string;
  title: string;
  duration: string;
  goal: string;
  summary: string;
  actionItems: string[];
  targetSection: 'van-ban' | 'phan-loai' | 'cau-truc' | 'bo-sung' | 'thuc-hanh';
  targetLabel: string;
}

export interface GlossaryTerm {
  term: string;
  fullName: string;
  meaning: string;
  context: string;
}

export interface QuizQuestion {
  id: string;
  scenario: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  legalRef: string;
}

export const BEGINNER_ROADMAP: LearningStep[] = [
  {
    id: 'step-1',
    order: '01',
    title: 'Hiểu bản chất nghề Đăng ký thuốc (RA) & Hệ thống cơ quan quản lý',
    duration: 'Ngày 1–2',
    goal: 'Phân biệt được 2 Cục tiếp nhận hồ sơ tại Bộ Y tế và quy trình 4 bước từ nộp đến cấp SĐK.',
    summary:
      'Một loại thuốc chỉ được phép sản xuất, nhập khẩu và bán hợp pháp tại Việt Nam sau khi được Bộ Y tế cấp Giấy đăng ký lưu hành (GĐKLH / Số đăng ký - SĐK). Bộ Y tế chia làm 2 đầu mối chính: Cục Quản lý Dược (DAV) quản lý Tân dược, Thuốc dược liệu, Sinh phẩm, Vắc-xin; và Cục Quản lý Y, Dược cổ truyền (TMM) quản lý Thuốc cổ truyền, Vị thuốc cổ truyền, Dược liệu.',
    actionItems: [
      'Nắm vững Luật Dược 2016 sửa đổi 44/2024/QH15 và Nghị định 163/2025/NĐ-CP',
      'Phân biệt đúng khi nào nộp Cục QLD (DAV) và khi nào nộp Cục QLYDCT (TMM)',
      'Ghi nhớ mốc thời gian pháp định: 12 tháng cấp mới · 03 tháng gia hạn/thay đổi · 06 tháng nộp bổ sung',
    ],
    targetSection: 'van-ban',
    targetLabel: 'Xem Thư viện văn bản',
  },
  {
    id: 'step-2',
    order: '02',
    title: 'Phân loại chính xác 4 nhóm thuốc & 5 loại thủ tục đăng ký',
    duration: 'Ngày 3–4',
    goal: 'Không bao giờ nhầm lẫn giữa Thuốc Cổ truyền với Thuốc Dược liệu, hay giữa MaV với MiV-N.',
    summary:
      'Sai một ly đi cả năm: chọn sai nhóm thuốc sẽ nộp nhầm Cục; chọn sai loại thủ tục (ví dụ nộp thay đổi lớn vào diện chỉ cần thông báo) sẽ bị thu hồi hoặc yêu cầu nộp lại từ đầu.',
    actionItems: [
      'So sánh 4 nhóm thuốc: Tân dược, Cổ truyền, Dược liệu, Sinh phẩm & Vắc-xin',
      'Nắm rõ 5 loại hình thủ tục: Cấp mới, Gia hạn, MaV, MiV-PA, MiV-N',
      'Phân biệt ký hiệu Số đăng ký (VD, VN, TCT, VNCT, VCT, DL, QLVX, QLSP)',
    ],
    targetSection: 'phan-loai',
    targetLabel: 'Mở Bảng so sánh 4 nhóm',
  },
  {
    id: 'step-3',
    order: '03',
    title: 'Làm chủ cấu trúc Hồ sơ ACTD (Tân dược) & Cấu trúc TT 29/2025 (Cổ truyền)',
    duration: 'Ngày 5–10',
    goal: 'Đọc hiểu từng đầu mục hồ sơ, biết bộ phận nào cung cấp tài liệu nào và cách kiểm tra chéo.',
    summary:
      'Người làm RA không tự tạo ra số liệu kiểm nghiệm hay độ ổn định, mà đóng vai trò "nhạc trưởng" thu thập tài liệu từ R&D, QA, QC, Nhà cung cấp API, Bộ phận Y khoa và Nhà máy nước ngoài để lắp ghép thành bộ hồ sơ đồng nhất 100%.',
    actionItems: [
      'Học sâu 4 phần ACTD: Phần I (Hành chính), Phần II (Chất lượng S & P), Phần III & IV',
      'Học cấu trúc Hành chính + Kỹ thuật của Thuốc cổ truyền theo TT 29/2025/TT-BYT',
      'Thực hành rà soát từng đầu mục trong Checklist chuẩn bị hồ sơ',
    ],
    targetSection: 'cau-truc',
    targetLabel: 'Khám phá Cấu trúc hồ sơ',
  },
  {
    id: 'step-4',
    order: '04',
    title: 'Thành thạo Ghi nhãn (TT 01/2018 & 23/2023) và Tương đương sinh học (TT 07/2022)',
    duration: 'Ngày 11–14',
    goal: 'Kiểm soát 2 điểm nóng dễ bị soi nhất ở Phần I (Nhãn/HDSD) và Phần IV (BE/Lâm sàng).',
    summary:
      'Dù chất lượng thuốc rất tốt, chỉ cần thiếu ký hiệu Rx, ghi sai nhiệt độ bảo quản hoặc quên kiểm tra hoạt chất thuộc danh mục bắt buộc thử BE là hồ sơ sẽ lập tức bị đình trệ hàng tháng trời.',
    actionItems: [
      'Rà soát checklist 15 mục Tờ HDSD và nội dung bắt buộc trên nhãn ngoài/trực tiếp',
      'Kiểm tra Danh mục dược chất bắt buộc thử BE và điều kiện miễn BE (BCS I/III)',
      'Biết cách tra cứu Công văn cập nhật dược cảnh giác trên Cổng Cục QLD',
    ],
    targetSection: 'van-ban',
    targetLabel: 'Đọc TT Ghi nhãn & BE',
  },
  {
    id: 'step-5',
    order: '05',
    title: 'Luyện kỹ năng phòng tránh & giải trình Công văn yêu cầu bổ sung',
    duration: 'Ngày 15–18',
    goal: 'Hiểu tư duy chuyên gia thẩm định và biết cách viết công văn giải trình thuyết phục 1-đối-1.',
    summary:
      'Hơn 80% hồ sơ cấp mới tại Việt Nam nhận ít nhất 1 công văn yêu cầu sửa đổi, bổ sung. Đọc trước 15+ lỗi thực tế giúp bạn chủ động vá lỗ hổng ngay từ lúc soạn hồ sơ và xử lý bình tĩnh trong thời hạn 06 tháng.',
    actionItems: [
      'Nắm quy tắc tối đa 02 lần bổ sung và thời hạn cứng 06 tháng',
      'Đọc kỹ các lỗi hay gặp ở Độ ổn định IVb, TCCS, Nitrosamine, CPP và Cao dược liệu',
      'Thực hành cấu trúc viết công văn giải trình kèm bảng đối chiếu Cũ – Mới',
    ],
    targetSection: 'bo-sung',
    targetLabel: 'Mở Cẩm nang lỗi bổ sung',
  },
  {
    id: 'step-6',
    order: '06',
    title: 'Thực chiến phân loại hồ sơ & Kiểm tra năng lực thẩm định',
    duration: 'Ngày 19–21',
    goal: 'Tự tin xác định lộ trình đăng ký cho bất kỳ sản phẩm thuốc nào và vượt qua bài kiểm tra tình huống.',
    summary:
      'Sử dụng Máy phân loại hồ sơ tương tác để thử nghiệm nhiều kịch bản sản phẩm khác nhau, sau đó hoàn thành bộ 10 tình huống trắc nghiệm thực tế để kiểm chứng mức độ nắm vững kiến thức.',
    actionItems: [
      'Chạy thử tối thiểu 3 kịch bản trên Máy phân loại hồ sơ tương tác',
      'Hoàn thành bài kiểm tra 10 tình huống thực chiến với điểm số ≥ 8/10',
      'Ôn lại Từ điển thuật ngữ RA để giao tiếp trôi chảy với nhà máy và chuyên gia',
    ],
    targetSection: 'thuc-hanh',
    targetLabel: 'Vào Phòng thực hành',
  },
];

export const RA_GLOSSARY: GlossaryTerm[] = [
  {
    term: 'GĐKLH / SĐK',
    fullName: 'Giấy đăng ký lưu hành / Số đăng ký thuốc',
    meaning: 'Giấy phép pháp lý do Bộ Y tế cấp cho phép một sản phẩm thuốc được sản xuất, nhập khẩu và lưu hành hợp pháp tại Việt Nam (thường có hiệu lực 05 năm).',
    context: 'Mục tiêu cuối cùng của hồ sơ đăng ký thuốc.',
  },
  {
    term: 'ACTD',
    fullName: 'ASEAN Common Technical Dossier',
    meaning: 'Bộ hồ sơ kỹ thuật chung của khu vực ASEAN gồm 4 phần (I: Hành chính, II: Chất lượng, III: Tiền lâm sàng, IV: Lâm sàng), chuẩn bắt buộc cho hồ sơ thuốc tân dược, dược liệu và sinh phẩm.',
    context: 'TT 12/2025 & TT 32/2026/TT-BYT.',
  },
  {
    term: 'CPP',
    fullName: 'Certificate of Pharmaceutical Product',
    meaning: 'Giấy chứng nhận sản phẩm dược theo mẫu của WHO do cơ quan quản lý nước xuất khẩu cấp, xác nhận thuốc được cấp phép và thực tế đang lưu hành tại nước sở tại.',
    context: 'Tài liệu hành chính bắt buộc cho thuốc nhập khẩu.',
  },
  {
    term: 'GMP',
    fullName: 'Good Manufacturing Practice (Thực hành tốt sản xuất)',
    meaning: 'Hệ thống tiêu chuẩn đảm bảo thuốc được sản xuất và kiểm soát đồng nhất theo tiêu chuẩn chất lượng (WHO-GMP, EU-GMP, PIC/S-GMP, GMP thuốc cổ truyền).',
    context: 'Điều kiện tiên quyết của nhà máy sản xuất.',
  },
  {
    term: 'BE',
    fullName: 'Bioequivalence (Tương đương sinh học)',
    meaning: 'Nghiên cứu so sánh tốc độ và mức độ hấp thu vào máu giữa thuốc Generic và biệt dược gốc trên người tình nguyện khỏe mạnh (Cmax, AUC trong khoảng tin cậy 90% từ 80%–125%).',
    context: 'Thông tư 07/2022/TT-BYT.',
  },
  {
    term: 'Vùng IVb',
    fullName: 'Climatic Zone IVb (Khí hậu nóng và rất ẩm)',
    meaning: 'Điều kiện thử nghiệm độ ổn định dài hạn áp dụng tại Việt Nam: nhiệt độ 30°C ± 2°C và độ ẩm tương đối 75% ± 5% RH.',
    context: 'Phần II.P8 ACTD & Hồ sơ kỹ thuật TT 29/2025.',
  },
  {
    term: 'MaV / MiV-PA / MiV-N',
    fullName: 'Major Variation / Minor Variation (Prior Approval / Notification)',
    meaning: 'Ba cấp độ phân loại thay đổi sau khi thuốc đã được cấp SĐK: Thay đổi lớn (MaV), Thay đổi nhỏ cần phê duyệt trước (MiV-PA) và Thay đổi nhỏ chỉ cần thông báo (MiV-N).',
    context: 'Phụ lục II TT 12/2025 & TT 32/2026/TT-BYT.',
  },
  {
    term: 'CEP / DMF',
    fullName: 'Certificate of Suitability / Drug Master File',
    meaning: 'Hồ sơ kỹ thuật chuyên sâu của nhà sản xuất hoạt chất (API) chứng minh quy trình tổng hợp, tạp chất và độ tinh khiết của nguyên liệu đạt chuẩn Dược điển Châu Âu (CEP) hoặc chuẩn quốc tế (DMF).',
    context: 'Phần II.S (Dược chất) trong hồ sơ ACTD.',
  },
  {
    term: 'TCCS & CoA',
    fullName: 'Tiêu chuẩn cơ sở & Certificate of Analysis',
    meaning: 'TCCS là bộ chỉ tiêu chất lượng do cơ sở sản xuất ban hành (phải bằng hoặc cao hơn Dược điển). CoA là Phiếu kiểm nghiệm chứng minh lô thuốc thực tế đạt các chỉ tiêu trong TCCS.',
    context: 'Phần II.P5 (Kiểm soát thành phẩm).',
  },
  {
    term: 'SRA / WLA',
    fullName: 'Stringent Regulatory Authority / WHO-Listed Authority',
    meaning: 'Các cơ quan quản lý dược nghiêm ngặt hàng đầu thế giới (FDA Mỹ, EMA Châu Âu, PMDA Nhật, TGA Úc, Swissmedic...) được Việt Nam áp dụng cơ chế tham chiếu/thừa nhận kết quả thẩm định.',
    context: 'Luật Dược sửa đổi 44/2024/QH15.',
  },
  {
    term: 'DER',
    fullName: 'Drug Extract Ratio (Tỷ lệ dược liệu / cao chiết)',
    meaning: 'Tỷ lệ khối lượng dược liệu thô ban đầu cần để chiết ra 1 phần cao chiết (ví dụ 35–67:1 nghĩa là cần 35 đến 67 kg lá khô để chiết được 1 kg cao khô).',
    context: 'Hồ sơ Thuốc dược liệu & Cao bán thành phẩm.',
  },
  {
    term: 'GACP-WHO',
    fullName: 'Good Agricultural and Collection Practices',
    meaning: 'Thực hành tốt nuôi trồng và thu hái dược liệu theo khuyến cáo WHO, đảm bảo dược liệu sạch, đúng loài, không dư lượng thuốc bảo vệ thực vật.',
    context: 'Hồ sơ Thuốc cổ truyền & Dược liệu.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    scenario: 'Một công ty dược sản xuất viên nén chứa duy nhất Cao khô lá Bạch quả (Ginkgo biloba) chuẩn hóa 24% flavonoid, chỉ định theo y học hiện đại là "Điều trị rối loạn tuần hoàn não".',
    question: 'Hồ sơ này phải nộp tại cơ quan nào và theo Thông tư đăng ký thuốc nào hiện nay?',
    options: [
      'Cục Quản lý Y, Dược cổ truyền theo Thông tư 29/2025/TT-BYT',
      'Cục Quản lý Dược theo Thông tư 12/2025/TT-BYT & 32/2026/TT-BYT (nhóm Thuốc dược liệu)',
      'Cục An toàn thực phẩm theo quy định Thực phẩm bảo vệ sức khỏe',
      'Sở Y tế tỉnh/thành phố nơi đặt nhà máy sản xuất',
    ],
    correctIndex: 1,
    explanation:
      'Sản phẩm chứa dịch chiết dược liệu chuẩn hóa và ghi chỉ định theo y học hiện đại (không phối ngũ theo lý luận Y học cổ truyền) thuộc nhóm Thuốc dược liệu, do Cục Quản lý Dược (DAV) tiếp nhận và thẩm định theo TT 12/2025 & TT 32/2026/TT-BYT.',
    legalRef: 'Luật Dược 2016/2024 · TT 12/2025/TT-BYT & TT 32/2026/TT-BYT',
  },
  {
    id: 'q2',
    scenario: 'Cơ sở đăng ký nhận được Công văn yêu cầu sửa đổi, bổ sung hồ sơ cấp mới thuốc tân dược ký ngày 15/03/2026 của Cục Quản lý Dược.',
    question: 'Thời hạn tối đa để cơ sở nộp tài liệu sửa đổi, bổ sung trước khi hồ sơ bị mất giá trị là bao lâu?',
    options: [
      '30 ngày kể từ ngày ký công văn',
      '03 tháng kể từ ngày ký công văn',
      '06 tháng kể từ ngày ký công văn',
      '12 tháng kể từ ngày ký công văn',
    ],
    correctIndex: 2,
    explanation:
      'Theo quy định hiện hành về đăng ký lưu hành thuốc, cơ sở đăng ký có tối đa 06 tháng kể từ ngày cơ quan quản lý ký văn bản thông báo để hoàn thiện và nộp hồ sơ bổ sung. Quá thời hạn này, hồ sơ sẽ không còn giá trị.',
    legalRef: 'TT 12/2025/TT-BYT, TT 32/2026/TT-BYT & TT 29/2025/TT-BYT',
  },
  {
    id: 'q3',
    scenario: 'Một công ty muốn thay đổi thiết kế màu sắc và bố cục thẩm mỹ của vỏ hộp thuốc tân dược đã có SĐK, nhưng giữ nguyên 100% nội dung chữ, cỡ chữ, thông tin pháp lý và quy cách đóng gói đã duyệt.',
    question: 'Thay đổi này thuộc phân loại nào tại Phụ lục II và có phải chờ Cục thẩm định phê duyệt trước khi in hộp mới không?',
    options: [
      'Thay đổi lớn (MaV) — phải chờ phê duyệt tối đa 3 tháng',
      'Thay đổi nhỏ cần phê duyệt trước (MiV-PA) — phải chờ công văn đồng ý',
      'Thay đổi nhỏ chỉ yêu cầu thông báo (MiV-N) — được thực hiện sau khi thông báo, không cần chờ thẩm định',
      'Phải làm hồ sơ đăng ký cấp mới lại từ đầu',
    ],
    correctIndex: 2,
    explanation:
      'Thay đổi hình thức mỹ thuật bao bì không làm thay đổi nội dung thông tin đã phê duyệt thuộc nhóm Thay đổi nhỏ chỉ yêu cầu thông báo (MiV-N). Doanh nghiệp gửi thông báo và tự chịu trách nhiệm trước khi thực hiện.',
    legalRef: 'Phụ lục II — TT 12/2025/TT-BYT & TT 32/2026/TT-BYT',
  },
  {
    id: 'q4',
    scenario: 'Bạn tiếp nhận hồ sơ một thuốc viên nén nhập khẩu từ Đức để nộp cấp mới tại Việt Nam. Xem Phần II.P8 thấy nhà máy chỉ có dữ liệu độ ổn định dài hạn ở 25°C / 60% RH trong 24 tháng.',
    question: 'Nếu nộp nguyên bộ hồ sơ này với nhãn ghi "Bảo quản dưới 30°C", điều gì gần như chắc chắn sẽ xảy ra?',
    options: [
      'Được cấp SĐK ngay vì thuốc sản xuất tại Đức đạt EU-GMP',
      'Bị ra công văn yêu cầu bổ sung dữ liệu độ ổn định vùng khí hậu IVb (30°C ± 2°C / 75% ± 5% RH) hoặc điều chỉnh điều kiện bảo quản',
      'Chỉ cần dịch tài liệu sang tiếng Việt là đạt',
      'Chuyển sang đăng ký miễn thẩm định Phần II',
    ],
    correctIndex: 1,
    explanation:
      'Việt Nam thuộc Vùng khí hậu IVb (nóng ẩm: 30°C / 75% RH). Dữ liệu 25°C / 60% RH của Châu Âu (Vùng II) không đủ chứng minh thuốc ổn định dưới 30°C tại Việt Nam, dẫn đến công văn yêu cầu bổ sung dữ liệu IVb hoặc hạ nhiệt độ bảo quản.',
    legalRef: 'Hướng dẫn ASEAN về nghiên cứu độ ổn định — Phần II.P8 ACTD',
  },
  {
    id: 'q5',
    scenario: 'Một nhà máy sản xuất Thuốc cổ truyền theo bài thuốc cổ phương nổi tiếng của Hải Thượng Lãn Ông (thuộc diện miễn thử lâm sàng). Phòng Marketing đề nghị ghi lên hộp: "Điều trị tăng huyết áp và phòng ngừa đột quỵ".',
    question: 'Với vai trò chuyên viên RA, bạn xử lý đề nghị này như thế nào để hồ sơ không bị yêu cầu bổ sung/từ chối?',
    options: [
      'Đồng ý vì bài thuốc rất tốt và dễ bán tại nhà thuốc',
      'Từ chối cách ghi Tây y; đề nghị viết lại Công năng, Chủ trị theo đúng thuật ngữ Y học cổ truyền bám sát y văn cổ phương',
      'Ghi thêm chữ "Hỗ trợ" trước "Điều trị tăng huyết áp" là hợp lệ cho thuốc cổ truyền',
      'Bỏ trống mục chỉ định trên nhãn hộp',
    ],
    correctIndex: 1,
    explanation:
      'Thuốc cổ truyền miễn thử lâm sàng theo Thông tư 29/2025/TT-BYT phải ghi công năng, chủ trị bám sát lý luận Y học cổ truyền và y văn gốc. Nếu muốn ghi chỉ định bệnh lý Tây y, bắt buộc phải thực hiện thử nghiệm lâm sàng.',
    legalRef: 'Thông tư 29/2025/TT-BYT về đăng ký lưu hành thuốc cổ truyền',
  },
  {
    id: 'q6',
    scenario: 'Giấy đăng ký lưu hành (SĐK) của một thuốc thiết yếu sẽ hết hạn vào ngày 01/10/2026. Doanh nghiệp đã nộp hồ sơ gia hạn đầy đủ từ tháng 04/2026 nhưng đến 01/10/2026 vẫn chưa nhận được quyết định gia hạn.',
    question: 'Theo Luật Dược sửa đổi số 44/2024/QH15 (hiệu lực từ 01/07/2025), tình trạng pháp lý của SĐK này ra sao?',
    options: [
      'Buộc phải ngừng sản xuất và thu hồi toàn bộ thuốc ngay lập tức',
      'Được tiếp tục sử dụng GĐKLH đã cấp cho đến khi Bộ Y tế có văn bản gia hạn hoặc thông báo không gia hạn',
      'Phải nộp phạt hành chính và nộp lại hồ sơ cấp mới',
      'Chỉ được bán nốt hàng tồn kho trong 30 ngày',
    ],
    correctIndex: 1,
    explanation:
      'Điểm đột phá lớn của Luật số 44/2024/QH15 sửa đổi Luật Dược là cho phép tiếp tục sử dụng GĐKLH khi cơ sở đã nộp hồ sơ gia hạn đúng quy định nhưng chưa có kết quả giải quyết (trừ trường hợp có thông báo dừng/thu hồi về an toàn, chất lượng).',
    legalRef: 'Luật số 44/2024/QH15 sửa đổi, bổ sung một số điều của Luật Dược',
  },
  {
    id: 'q7',
    scenario: 'Một công ty muốn sản xuất thuốc Generic chứa hoạt chất thuộc Danh mục bắt buộc thử tương đương sinh học (BE) theo Thông tư 07/2022/TT-BYT.',
    question: 'Chỉ số thống kê cốt lõi nào trong báo cáo BE in vivo quyết định thuốc Generic có tương đương sinh học với biệt dược gốc (thuốc có khoảng điều trị thông thường)?',
    options: [
      'Hàm lượng định lượng đạt 95%–105%',
      'Khoảng tin cậy 90% của tỷ lệ trung bình nhân Cmax và AUC (Test/Reference) nằm trong [80,00% – 125,00%]',
      'Độ rã viên dưới 15 phút trong nước cất',
      'Thời gian theo dõi độ ổn định đạt đủ 36 tháng',
    ],
    correctIndex: 1,
    explanation:
      'Tiêu chuẩn vàng toàn cầu và của Bộ Y tế Việt Nam để kết luận tương đương sinh học là khoảng tin cậy 90% của các thông số dược động học chính (Cmax, AUC0-t, AUC0-∞) của thuốc thử so với thuốc đối chứng phải nằm trong giới hạn 80,00% – 125,00%.',
    legalRef: 'Thông tư 07/2022/TT-BYT & Hướng dẫn thử BE ASEAN',
  },
  {
    id: 'q8',
    scenario: 'Một nhà máy dược trong nước chuẩn bị hoàn thiện nhãn thuốc cổ truyền để nộp cấp mới theo Thông tư 29/2025/TT-BYT.',
    question: 'Ký hiệu mã số đăng ký lưu hành nào sau đây được cấp cho Thuốc cổ truyền sản xuất trong nước?',
    options: [
      'VD-XXXXX-XX',
      'TCT-XXXXX-XX',
      'QLSP-XXXXX-XX',
      'VN-XXXXX-XX',
    ],
    correctIndex: 1,
    explanation:
      'Theo Phụ lục Thông tư 29/2025/TT-BYT, cấu trúc số đăng ký được phân tách rõ: Thuốc cổ truyền trong nước là TCT-XXXXX-XX; Thuốc cổ truyền nước ngoài là VNCT-XXXXX-XX; Vị thuốc cổ truyền là VCT-XXXXX-XX; Dược liệu là DL-XXXXX-XX.',
    legalRef: 'Phụ lục Thông tư 29/2025/TT-BYT',
  },
  {
    id: 'q9',
    scenario: 'Một doanh nghiệp muốn đăng ký thuốc có chứa Kháng thể đơn dòng (sinh phẩm tương tự - Biosimilar) với sinh phẩm gốc đã hết hạn bằng sáng chế.',
    question: 'Hồ sơ đăng ký Biosimilar có được miễn hoàn toàn Phần III & IV giống như thuốc hóa dược Generic không?',
    options: [
      'Có, chỉ cần nộp Phần I, II và thử BE giống thuốc Generic',
      'Không — Biosimilar không phải Generic, bắt buộc phải thực hiện nghiên cứu tương đồng (Comparability) gồm chất lượng, tiền lâm sàng và lâm sàng (đặc biệt tính sinh miễn dịch)',
      'Chỉ cần nộp Giấy chứng nhận GMP là đủ',
      'Được miễn toàn bộ hồ sơ kỹ thuật nếu có CPP',
    ],
    correctIndex: 1,
    explanation:
      'Sinh phẩm có cấu trúc đại phân tử phức tạp sản xuất từ tế bào sống nên không thể tạo bản sao y hệt như hóa dược. Do đó Sinh phẩm tương tự (Biosimilar) bắt buộc chứng minh tính tương đồng từng bước về chất lượng, tiền lâm sàng và lâm sàng.',
    legalRef: 'TT 12/2025/TT-BYT, TT 32/2026/TT-BYT & Hướng dẫn WHO về Biosimilar',
  },
  {
    id: 'q10',
    scenario: 'Khi rà soát mẫu nhãn hộp thuốc kháng sinh kê đơn (Amoxicillin 500mg), bạn thấy trên mặt chính hộp thuốc có tên thuốc, hàm lượng, quy cách, nhưng thiếu ký hiệu "Rx" và dòng bảo quản ghi "Nơi khô ráo, thoáng mát".',
    question: 'Cần sửa mấy lỗi cơ bản ngay trước khi nộp hồ sơ để tránh công văn bổ sung Phần I?',
    options: [
      'Không cần sửa vì kháng sinh ai cũng biết là thuốc kê đơn',
      'Cần sửa ít nhất 2 lỗi: thêm ký hiệu "Rx" góc trên trái tên thuốc (+ dòng "Thuốc kê đơn") và sửa bảo quản thành nhiệt độ cụ thể (ví dụ "Dưới 30°C") khớp độ ổn định',
      'Chỉ cần thêm số điện thoại hotline công ty',
      'Chỉ cần in thêm lên tờ HDSD, không cần sửa hộp ngoài',
    ],
    correctIndex: 1,
    explanation:
      'Theo Thông tư 01/2018/TT-BYT & 23/2023/TT-BYT (VBHN 01/VBHN-BYT), thuốc kê đơn bắt buộc có ký hiệu "Rx" ở góc trên bên trái tên thuốc cùng dòng "Thuốc kê đơn", và điều kiện bảo quản phải thể hiện nhiệt độ cụ thể phù hợp hồ sơ độ ổn định.',
    legalRef: 'Thông tư 01/2018/TT-BYT & 23/2023/TT-BYT (VBHN 01/VBHN-BYT)',
  },
  {
    id: 'q11',
    scenario: 'Một thuốc hóa dược mới có Liều dùng tối đa mỗi ngày (MDD) là 500 mg/ngày. Trong phiếu kiểm nghiệm Dược chất (API), phát hiện một tạp chất hữu cơ chưa định danh ở mức 0,12%.',
    question: 'Theo hướng dẫn ICH Q3A(R2), mức tạp 0,12% trong API này đã vượt ngưỡng nào và doanh nghiệp bắt buộc phải làm gì?',
    options: [
      'Chưa vượt ngưỡng nào, không cần báo cáo',
      'Chỉ vượt ngưỡng Báo cáo (0,05%), chưa cần định danh',
      'Đã vượt ngưỡng Định danh (Identification Threshold = 0,10%), bắt buộc phải xác định cấu trúc hóa học của tạp chất này',
      'Áp dụng ngưỡng của ICH Q3B chứ không áp dụng ICH Q3A',
    ],
    correctIndex: 2,
    explanation:
      'Với MDD ≤ 2 g/ngày, ICH Q3A(R2) quy định cho Dược chất (API): Reporting = 0,05%, Identification = 0,10%, Qualification = 0,15%. Mức 0,12% đã vượt ngưỡng định danh 0,10% nên bắt buộc phải xác định cấu trúc.',
    legalRef: 'ICH Q3A(R2) — Impurities in New Drug Substances',
  },
  {
    id: 'q12',
    scenario: 'Bạn đang rà soát mục tạp chất trong Tiêu chuẩn thành phẩm (P5.1) và dữ liệu Độ ổn định (P8.3) của một thuốc viên nén hóa dược.',
    question: 'Hướng dẫn ICH Q3B(R2) điều chỉnh nhóm tạp chất nào trong thành phẩm thuốc?',
    options: [
      'Tất cả tạp quy trình tổng hợp của nguyên liệu API và dung môi tồn dư',
      'Chỉ các sản phẩm phân hủy của dược chất (degradation products) hoặc sản phẩm phản ứng giữa dược chất với tá dược/bao bì',
      'Chỉ kim loại nặng và tạp nguyên tố',
      'Chỉ protein tế bào chủ (HCP) của sinh phẩm',
    ],
    correctIndex: 1,
    explanation:
      'ICH Q3B(R2) chỉ áp dụng cho sản phẩm phân hủy (degradation products) phát sinh trong thành phẩm hoặc do tương tác dược chất – tá dược/bao bì. Tạp quy trình của API đã được kiểm soát riêng theo ICH Q3A(R2).',
    legalRef: 'ICH Q3B(R2) — Impurities in New Drug Products',
  },
  {
    id: 'q13',
    scenario: 'Khi xây dựng Tiêu chuẩn cơ sở (TCCS) cho một chế phẩm sinh học (kháng thể đơn dòng tái tổ hợp), phòng QC hỏi nên áp dụng khung hướng dẫn ICH nào.',
    question: 'Hướng dẫn ICH nào quy định việc xây dựng tiêu chuẩn chất lượng (bao gồm hoạt lực sinh học Bioassay, HCP, DNA tồn dư, aggregates) cho sinh phẩm?',
    options: [
      'ICH Q6A',
      'ICH Q6B',
      'ICH Q3C',
      'ICH Q1E',
    ],
    correctIndex: 1,
    explanation:
      'ICH Q6A dành cho Hóa dược (Chemical Substances), còn ICH Q6B dành riêng cho Sinh phẩm / Công nghệ sinh học (Biotechnological/Biological Products).',
    legalRef: 'ICH Q6B — Specifications for Biotechnological/Biological Products',
  },
  {
    id: 'q14',
    scenario: 'Một đối tác Châu Âu gửi cho bạn bộ hồ sơ thuốc nhập khẩu chuẩn ICH-CTD (5 Module) để nộp đăng ký tại Việt Nam theo Thông tư 32/2026/TT-BYT.',
    question: 'Trong ICH-CTD, bản Tóm tắt tổng thể về Chất lượng (Quality Overall Summary - QOS) và Báo cáo tương đương sinh học (BE) lần lượt nằm ở Module nào?',
    options: [
      'QOS nằm ở Module 2 (2.3) và Báo cáo BE nằm ở Module 5 (5.3.1)',
      'QOS nằm ở Module 1 và Báo cáo BE nằm ở Module 3 (P.9)',
      'Cả hai đều nằm ở Module 4',
      'ICH-CTD không có bản QOS',
    ],
    correctIndex: 0,
    explanation:
      'Đây là khác biệt cốt lõi giữa ICH-CTD và ACTD: ở ICH-CTD, QOS nằm ở Module 2.3 và BE nằm ở Module 5.3.1; còn ở ACTD, QOS gộp vào đầu Phần II và BE đặt tại P.9/Phần IV.',
    legalRef: 'ICH M4 (CTD) & Thông tư 32/2026/TT-BYT',
  },
  {
    id: 'q15',
    scenario: 'Theo Thông tư 32/2026/TT-BYT (hiệu lực từ 01/10/2026), một thuốc đã được phê duyệt tuổi thọ trong hồ sơ đăng ký là 36 tháng.',
    question: 'Hạn dùng in trên nhãn thuốc lưu hành phải tuân thủ quy định nào sau đây?',
    options: [
      'Có thể in tùy ý ngắn hơn 6 tháng cho an toàn',
      'Không được dài hơn tuổi thọ đã phê duyệt và KHÔNG được ngắn hơn quá 31 ngày so với tuổi thọ đã duyệt',
      'Có thể in dài hơn 3 tháng nếu bảo quản kho lạnh',
      'Không cần in hạn dùng nếu đã có số lô',
    ],
    correctIndex: 1,
    explanation:
      'Thông tư 32/2026/TT-BYT quy định rõ: hạn dùng của thuốc, nguyên liệu làm thuốc in trên nhãn không được dài hơn tuổi thọ đã được phê duyệt trong hồ sơ đăng ký và không được ngắn hơn quá 31 ngày so với tuổi thọ đã duyệt.',
    legalRef: 'Thông tư 32/2026/TT-BYT (hiệu lực 01/10/2026)',
  },
  {
    id: 'q16',
    scenario: 'Bộ Y tế vừa công bố dịch bệnh truyền nhiễm thuộc nhóm A và doanh nghiệp nộp hồ sơ cấp GĐKLH cho một thuốc mới có chỉ định phòng, điều trị bệnh này.',
    question: 'Theo Thông tư 32/2026/TT-BYT, thời gian giải quyết hồ sơ cấp GĐKLH trong tình huống cấp bách này được rút ngắn tối đa bao lâu?',
    options: [
      'Không quá 12 tháng',
      'Không quá 03 tháng',
      'Không quá 15 ngày kể từ ngày tiếp nhận hồ sơ hợp lệ',
      'Không quá 90 ngày',
    ],
    correctIndex: 2,
    explanation:
      'Một điểm cải cách nổi bật của Thông tư 32/2026/TT-BYT là rút ngắn thời gian giải quyết hồ sơ cấp GĐKLH đối với thuốc mới phòng, điều trị bệnh truyền nhiễm nhóm A đã công bố dịch xuống không quá 15 ngày.',
    legalRef: 'Thông tư 32/2026/TT-BYT',
  },
  {
    id: 'q17',
    scenario: 'Ngày 28/12/2026, Bộ Y tế ban hành Thông tư 68/2026/TT-BYT (hiệu lực từ 01/03/2027).',
    question: 'Thông tư 68/2026/TT-BYT điều chỉnh nhóm sản phẩm nào và thay thế Thông tư nào trước đó?',
    options: [
      'Điều chỉnh thuốc hóa dược, thay thế TT 32/2026/TT-BYT',
      'Điều chỉnh thuốc cổ truyền, vị thuốc cổ truyền và dược liệu — thay thế TT 29/2025/TT-BYT',
      'Điều chỉnh ghi nhãn thuốc, thay thế TT 01/2018/TT-BYT',
      'Điều chỉnh thử tương đương sinh học, thay thế TT 07/2022/TT-BYT',
    ],
    correctIndex: 1,
    explanation:
      'Thông tư 68/2026/TT-BYT ban hành ngày 28/12/2026, có hiệu lực từ 01/03/2027 quy định chi tiết việc đăng ký lưu hành thuốc cổ truyền và dược liệu, thay thế cho Thông tư 29/2025/TT-BYT.',
    legalRef: 'Thông tư 68/2026/TT-BYT',
  },
  {
    id: 'q18',
    scenario: 'Bạn đang rà soát bộ hồ sơ Thuốc nhỏ mắt vô khuẩn đóng lọ nhựa bán thấm LDPE đa liều (tương tự bộ Hylafore 0,1%).',
    question: 'Ngoài độ ổn định đóng kín ở 30°C/75% RH, 02 dữ liệu đặc thù nào cực kỳ dễ bị thiếu ở Phần P8 cho dạng thuốc nhỏ mắt lọ nhựa đa liều?',
    options: [
      'Thử độ rã và độ mài mòn',
      'Độ ổn định ở độ ẩm thấp (đánh giá mất nước qua vách nhựa bán thấm) & Độ ổn định sau khi mở nắp (In-use stability 28–30 ngày)',
      'Hồ sơ hòa tan 3 môi trường pH (1.2; 4.5; 6.8)',
      'Báo cáo thử BE in vivo lúc đói và lúc no',
    ],
    correctIndex: 1,
    explanation:
      'Thuốc nhỏ mắt đóng lọ nhựa bán thấm (LDPE) có nguy cơ bay hơi mất nước (làm cô đặc hoạt chất) nên cần đánh giá mất nước ở điều kiện độ ẩm thấp; đồng thời lọ đa liều bắt buộc có In-use stability chứng minh thuốc vẫn vô khuẩn và đạt chất lượng trong 28–30 ngày sau mở nắp.',
    legalRef: 'Hướng dẫn ASEAN về Độ ổn định & ICH Q1A(R2) — Phần II.P8',
  },
  {
    id: 'q19',
    scenario: 'Khi xây dựng hồ sơ Phần P5 cho Thuốc tiêm dung dịch vô khuẩn Acetylcystein 100mg/ml (tương tự bộ ACENAC), ngoài thẩm định PP định lượng HPLC (P5.3), chuyên gia sẽ kiểm tra báo cáo thẩm định nào sau đây?',
    question: 'Tài liệu bắt buộc nào chứng minh bản thân dung dịch thuốc tiêm không gây ức chế vi sinh vật làm sai lệch kết quả thử vô khuẩn?',
    options: [
      'Báo cáo thẩm định phương pháp thử vô khuẩn (Method Suitability Test — ví dụ BC PP Thu vo khuan)',
      'Giấy chứng nhận GACP-WHO',
      'Báo cáo độ hòa tan f2',
      'Bảng phân tích sắc ký lớp mỏng TLC',
    ],
    correctIndex: 0,
    explanation:
      'Đối với thuốc tiêm và thuốc nhỏ mắt vô khuẩn, bắt buộc phải có Báo cáo thẩm định phương pháp thử vô khuẩn (Method Suitability Test) và thẩm định phương pháp thử Nội độc tố vi khuẩn (BET) để đảm bảo không cho kết quả âm tính giả.',
    legalRef: 'DĐVN V / USP <71> & Phần II.P5 ACTD',
  },
  {
    id: 'q20',
    scenario: 'Một công ty dược trong nước muốn đăng ký thuốc dung dịch uống sử dụng song song 02 nguồn nguyên liệu dược chất API từ Ấn Độ (tương tự bộ Aboxal có 2 nguồn AMI & Shilpa).',
    question: 'Hồ sơ đăng ký cấp mới bắt buộc phải chuẩn bị như thế nào đối với Phần S và Giấy tờ pháp lý?',
    options: [
      'Chỉ cần nộp Phần S của 1 nguồn chính, nguồn còn lại nộp mỗi Phiếu kiểm nghiệm CoA',
      'Nộp đủ 02 bộ Phần S (S1–S7) riêng biệt, kèm GMP/giấy tờ pháp lý của cả 02 nhà sản xuất API và dữ liệu chứng minh tương đương chất lượng',
      'Không được phép đăng ký 2 nguồn API trong cùng một hồ sơ',
      'Chỉ cần nộp CPP của nước xuất khẩu API',
    ],
    correctIndex: 1,
    explanation:
      'Khi đăng ký đồng thời 2 nguồn API ngay từ hồ sơ cấp mới (giống hồ sơ thực tế Aboxal), phải nộp trọn bộ S1–S7 và GMP cho cả 2 nhà sản xuất API, kèm thuyết minh/dữ liệu chứng minh chất lượng thành phẩm đồng nhất giữa 2 nguồn.',
    legalRef: 'Thông tư 32/2026/TT-BYT — Phần II.S ACTD',
  },
];
