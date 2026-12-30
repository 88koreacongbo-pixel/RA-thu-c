export interface DossierTreeNode {
  folder: string;
  files: string[];
  teachingNote: string;
}

export interface RealDossierExample {
  id: string;
  name: string;
  sourceBadge: 'Từ Drive RA của bạn' | 'Mẫu chuẩn bổ sung';
  origin: 'Thuốc trong nước' | 'Thuốc nhập khẩu';
  dosageForm: string;
  activeIngredient: string;
  format: string;
  highlightSummary: string;
  driveUrl?: string;
  tree: DossierTreeNode[];
  keyLessons: string[];
  auditorCheckpoints: string[];
}

export interface DosageFormLesson {
  id: string;
  name: string;
  exampleRef: string;
  sterility: 'Vô khuẩn (Sterile)' | 'Không vô khuẩn (Non-sterile)';
  criticalQualityAttributes: string[];
  processValidationFocus: string;
  stabilityAndPackaging: string;
  beRequirement: string;
  topRejectionReasons: string[];
}

export interface DomesticVsImportRow {
  criterion: string;
  domestic: string;
  imported: string;
  raKeyNote: string;
}

export const DRIVE_RA_FOLDER_URL =
  'https://drive.google.com/drive/folders/1wdnLZRu3UHXD_j4AMBJzHSXqDIcUEvMO';

export const REAL_DOSSIER_EXAMPLES: RealDossierExample[] = [
  {
    id: 'aboxal-oral-solution',
    name: 'Aboxal — Dung dịch uống (2 nguồn API: AMI & Shilpa)',
    sourceBadge: 'Từ Drive RA của bạn',
    origin: 'Thuốc trong nước',
    dosageForm: 'Dung dịch uống (Oral Solution)',
    activeIngredient: 'Hóa dược dung dịch uống (Đăng ký song song 2 nhà sản xuất API: AMI & Shilpa)',
    format: 'ACTD (Hành chính + Phần S kép + Phần P1–P9)',
    highlightSummary:
      'Bộ hồ sơ thực tế cực kỳ hay để học cách đăng ký ĐỒNG THỜI 02 nguồn nguyên liệu dược chất (Dual API Sources: AMI và Shilpa) trong cùng 1 hồ sơ cấp mới, kèm đầy đủ Tổng quan Dược chất (TQ DC) và Tổng quan Thành phẩm (TQ TP).',
    driveUrl: DRIVE_RA_FOLDER_URL,
    tree: [
      {
        folder: 'Hành chính/',
        files: [
          '1.1. Đơn đăng ký.pdf',
          'Giấy chứng nhận đủ ĐKKD Dược.pdf',
          'Giấy tờ pháp lý tá dược.pdf',
          'GMP Ami.pdf · GMP Shilpa.pdf',
          'Nhãn thuốc.pdf · HDSD.pdf',
          'TQ DC.pdf · TQ TP.pdf',
          'Tài liệu tham khảo hướng dẫn sử dụng.pdf · Xuất xứ công thức.pdf',
        ],
        teachingNote:
          'Chú ý: Có tới 2 giấy GMP của nhà sản xuất API (AMI và Shilpa), kèm "Tài liệu tham khảo Xuất xứ công thức" để biện luận công thức bào chế và "Giấy tờ pháp lý tá dược".',
      },
      {
        folder: 'S/ (S-AMI & S-Shilpa — Hồ sơ Dược chất kép)',
        files: [
          'S-AMI: S1.1–S1.3, S2.1–S2.6, S3.1–S3.2, S4.1–S4.5 (S4.3 tách 4 tập 627 trang!), S5, S6, S7',
          'S-Shilpa: S1.1–S1.3, S2.1–S2.6, S3.1–S3.2, S4.1–S4.5, S5, S6, S7',
        ],
        teachingNote:
          'Khi đăng ký 2 nguồn API ngay từ đầu, BẮT BUỘC nộp đủ bộ S1–S7 cho CẢ 2 nhà sản xuất! Đặc biệt S4.3 (Thẩm định PPPT) của AMI dài tới 627 trang chứa đầy đủ sắc ký đồ HPLC gốc.',
      },
      {
        folder: 'P/ (P1 → P9 — Hồ sơ Thành phẩm)',
        files: [
          'P1.pdf · P2/ (P2.1–P2.7) · P3/ (P3.1–P3.4)',
          'P4/ (P4.1–P4.4) · P5/ (P5.1–P5.6 M)',
          'P6.pdf · P7.pdf · P8/ (P8.1, P8.2, P8.2 M, P8.3) · P9.pdf',
        ],
        teachingNote:
          'Đủ trọn bộ P1–P9 chuẩn ACTD: P2.1–P2.7 phát triển dược học, P5.6 M (thuyết minh tiêu chuẩn cập nhật), P8.2 M (cam kết độ ổn định sau cấp phép), P9 (biện luận tương đương/miễn BE cho dung dịch uống).',
      },
    ],
    keyLessons: [
      'Đăng ký 2 nguồn API (AMI & Shilpa) ngay từ đầu giúp nhà máy chủ động nguồn cung sau này mà không phải nộp hồ sơ Thay đổi lớn (MaV) bổ sung nhà cung cấp API.',
      'Dung dịch uống thông thường được MIỄN thử tương đương sinh học (BE) nếu chứa cùng hoạt chất, cùng nồng độ với thuốc đối chiếu và không chứa tá dược ảnh hưởng đến hấp thu (trình bày biện luận ngay trong P9.pdf).',
      'File S4.3 (Thẩm định phương pháp phân tích) rất nặng vì phải đính kèm đầy đủ sắc ký đồ gốc (Chromatograms) theo ICH Q2(R2) — chuyên gia luôn kiểm tra xem có bị thiếu sắc ký đồ mẫu trắng/mẫu chuẩn/mẫu thử hay không.',
    ],
    auditorCheckpoints: [
      'Kiểm tra xem TCCS thành phẩm (P5.1) đã có chỉ tiêu pH, Giới hạn vi sinh vật, Thể tích/độ đồng đều thể tích và Định lượng chất bảo quản chưa.',
      'Đối chiếu 2 nguồn API: lô nghiên cứu độ ổn định (P8.3) và lô thẩm định quy trình (P3.4) đã chạy thử trên nguồn API nào? Nếu chỉ chạy 1 nguồn thì phải chứng minh tương đương lý hóa giữa AMI và Shilpa.',
    ],
  },
  {
    id: 'hylafore-eye-drops',
    name: 'Hylafore 0,1% — Thuốc nhỏ mắt vô khuẩn (Natri hyaluronat 0,1%)',
    sourceBadge: 'Từ Drive RA của bạn',
    origin: 'Thuốc trong nước',
    dosageForm: 'Thuốc nhỏ mắt vô khuẩn (Sterile Eye Drops)',
    activeIngredient: 'Natri hyaluronat (Sodium hyaluronate) 0,1%',
    format: 'ACTD (Hành chính + TQDC/TQTP + Phần S1–S7 + Phần P1–P9)',
    highlightSummary:
      'Mẫu hồ sơ tiêu biểu cho dạng bào chế VÔ KHUẨN nhỏ mắt: yêu cầu khắt khe về lọc vô khuẩn, độ nhớt, áp suất thẩm thấu, tương thích bao bì lọ nhỏ giọt LDPE và độ ổn định sau khi mở nắp (In-use stability).',
    driveUrl: DRIVE_RA_FOLDER_URL,
    tree: [
      {
        folder: 'hành chính/ + Tổng quan gốc',
        files: [
          'đơn đăng ký.pdf · công bố tá dược.pdf · giấy tờ NSX dược chất m.pdf',
          'NHÃN THUỐC.pdf · hdsd.pdf',
          'tài liệu tham khảo hdsd.pdf · tài liệu tham khảo xxct.pdf',
          'TQDC.pdf · TQTP.pdf (nằm ở thư mục gốc)',
        ],
        teachingNote:
          'Để ý file "công bố tá dược.pdf" và "giấy tờ NSX dược chất m.pdf" — hậu tố "m" thường đánh dấu bản mới/đã cập nhật sau rà soát nội bộ trước khi nộp.',
      },
      {
        folder: 'S/ (S1.1 → S7 — Dược chất Natri hyaluronat)',
        files: [
          'S1.1–S1.3 (Thông tin chung, cấu trúc, đặc tính)',
          'S2.1–S2.6 (NSX, quy trình lên men/chiết xuất, kiểm soát)',
          'S3.1–S3.2 (Cấu trúc, tạp chất — lưu ý nội độc tố & protein tồn dư)',
          'S4.1–S4.5 · S5 · S6 · S7',
        ],
        teachingNote:
          'Natri hyaluronat dùng cho nhỏ mắt phải đạt cấp độ nhãn khoa (Ophthalmic grade), kiểm soát chặt độ nhớt nội tại/khối lượng phân tử, protein tồn dư và nội độc tố vi khuẩn.',
      },
      {
        folder: 'P/ (P1 → P9 — Thành phẩm Thuốc nhỏ mắt)',
        files: [
          'P1.pdf · P2.1–P2.7.pdf (biện luận hệ đệm, độ đẳng trương, chất bảo quản)',
          'P3.1–P3.4.pdf (quy trình pha chế vô khuẩn, lọc 0,22 µm, Media Fill)',
          'P4.1–P4.4.pdf · P5.1–P5.6.pdf (TCCS vô khuẩn, pH, độ nhớt, áp suất thẩm thấu)',
          'P6.pdf · P7 m.pdf (bao bì lọ nhỏ giọt vô khuẩn) · P8.1–P8.3.pdf · P9.pdf',
        ],
        teachingNote:
          'P7 m.pdf (Hệ thống bao bì đóng gói) cực kỳ quan trọng với thuốc nhỏ mắt: phải có tiêu chuẩn lọ nhựa LDPE/nút nhỏ giọt, phương pháp tiệt trùng bao bì (EO/Gamma) và kiểm soát chất thôi nhiễm (Extractables/Leachables).',
      },
    ],
    keyLessons: [
      'Thuốc nhỏ mắt là chế phẩm VÔ KHUẨN: dây chuyền GMP của nhà máy bắt buộc có phạm vi "Thuốc nhỏ mắt vô khuẩn".',
      'Ngoài độ ổn định đóng kín (P8.3, 24–36 tháng vùng IVb), thuốc nhỏ mắt đa liều BẮT BUỘC có dữ liệu độ ổn định sau khi mở nắp (In-use stability — thường 28 hoặc 30 ngày) và thử nghiệm hiệu lực chất bảo quản (PET) trong P2/P8.',
      'Nhãn trực tiếp lọ nhỏ mắt (thường 5ml–10ml) rất nhỏ nên phải tuân thủ quy định nhãn kích thước nhỏ của TT 01/2018 & 23/2023 và ghi rõ dòng "Không dùng quá ... ngày sau khi mở nắp".',
    ],
    auditorCheckpoints: [
      'Kiểm tra P3.4 đã có báo cáo thẩm định màng lọc vô khuẩn (Bacterial Retention Test, Bubble Point) và thử nghiệm mô phỏng đóng lọ vô khuẩn (Media Fill) hay chưa.',
      'Kiểm tra TCCS (P5.1): đủ chỉ tiêu pH, Áp suất thẩm thấu (Osmolality), Độ nhớt, Tiểu phân nhìn thấy/không nhìn thấy, Vô khuẩn, Định lượng chất bảo quản (nếu dùng lọ đa liều).',
    ],
  },
  {
    id: 'acenac-injection',
    name: 'ACENAC — Thuốc tiêm vô khuẩn (Acetylcystein 100mg/ml)',
    sourceBadge: 'Từ Drive RA của bạn',
    origin: 'Thuốc trong nước',
    dosageForm: 'Dung dịch tiêm (Injectable Solution — 300mg/3ml)',
    activeIngredient: 'Acetylcystein 100 mg/ml (Đối chiếu: Mucomucil 300mg/3ml)',
    format: 'ACTD Phần P (File Word/Excel đang biên soạn hoàn chỉnh P1–P9)',
    highlightSummary:
      'Kho tài liệu thực hành quý giá ở định dạng gốc (.docx/.xlsx) cho thấy từng bước R&D & RA xây dựng hồ sơ thuốc tiêm vô khuẩn: từ nghiên cứu tương hợp, đề cương/báo cáo thẩm định quy trình, báo cáo thẩm định phương pháp thử vô khuẩn đến thuyết minh TCCS và thư cam kết độ ổn định.',
    driveUrl: DRIVE_RA_FOLDER_URL,
    tree: [
      {
        folder: 'P1 & P2 ACENAC (Phát triển dược học & Tương hợp)',
        files: [
          'P1 ACENAC.docx · P2 ACENAC.docx',
          'Acetylcystein tương hợp.pdf',
          'Mucomucil 300mg.3ml.pdf (Biệt dược tham chiếu)',
          'Bồ đào nha.pdf (Tài liệu tham khảo châu Âu)',
        ],
        teachingNote:
          'Vì là thuốc tiêm dễ bị oxy hóa (Acetylcystein có nhóm -SH), P2 bắt buộc có tài liệu chứng minh tương hợp với dịch truyền/tá dược chống oxy hóa (EDTA, sục khí Nitơ) và so sánh với thuốc đối chiếu Mucomucil 300mg/3ml.',
      },
      {
        folder: 'P3 & P4 ACENAC (Quy trình SX & Thẩm định)',
        files: [
          'P3 ACENAC.docx · P3.4 Đề cương thẩm định.docx · P3.4 Báo cáo thẩm định.docx',
          'PKN ACENAC.xlsx (Phiếu kiểm nghiệm lô thẩm định)',
          'P4 ACENAC.doc (Kiểm soát tá dược)',
        ],
        teachingNote:
          'Hồ sơ thực tế tách rõ "Đề cương thẩm định" (Protocol) và "Báo cáo thẩm định" (Report) kèm dữ liệu kiểm nghiệm lô (PKN ACENAC.xlsx) — đúng chuẩn thẩm định quy trình sản xuất vô khuẩn.',
      },
      {
        folder: 'P5 ACENAC (Tiêu chuẩn & Thẩm định PP thử vô khuẩn)',
        files: [
          'P5.1-TCCS Acetylcystein 100mg.ml.docx',
          'P5.3. Acetylcystein 100mg.ml.docx (Thẩm định PPPT)',
          'BC PP Thu vo khuan Acenac.doc (Báo cáo thẩm định PP thử vô khuẩn)',
          'P5.6 TMTC Acetylcystein.docx (Thuyết minh tiêu chuẩn)',
        ],
        teachingNote:
          'Điểm đắt giá nhất của bộ ACENAC: có riêng file "BC PP Thu vo khuan Acenac.doc" (chứng minh bản thân thuốc không ức chế vi sinh vật khi thử vô khuẩn theo DĐVN/USP) và "P5.6 TMTC" (giải trình mọi chỉ tiêu trong TCCS theo ICH Q6A!).',
      },
      {
        folder: 'P6, P7, P8, P9 ACENAC (Chất chuẩn, Bao bì, Độ ổn định)',
        files: [
          'P6.doc · acetylcystein_c0323260_2.pdf (CoA chất chuẩn đối chiếu)',
          'P7.docx · BBC1 ACENAC.docx (Ống tiêm thủy tinh) · BBC2 ACENAC.doc (Hộp ngoài)',
          'P8 ACENAC.docx · P8 Thư cam kết Acenac.docx · P9.docx',
        ],
        teachingNote:
          'P7 tách rõ Bao bì cấp 1 (BBC1 — ống thủy tinh loại I chịu kiềm, thử độ kín CCIT) và Bao bì cấp 2 (BBC2). P8 có sẵn "Thư cam kết" tiếp tục theo dõi độ ổn định đến hết hạn dùng trên 3 lô thương mại đầu tiên.',
      },
    ],
    keyLessons: [
      'Với thuốc tiêm, ngoài thẩm định định lượng/tạp chất bằng HPLC (P5.3), BẮT BUỘC phải có Báo cáo thẩm định phương pháp thử vô khuẩn (Method Suitability Test) và thử Nội độc tố vi khuẩn (BET/LAL).',
      'Thuyết minh tiêu chuẩn (P5.6 TMTC) là nơi RA & R&D bảo vệ TCCS trước chuyên gia thẩm định: giải thích căn cứ từng giới hạn theo Dược điển & ICH Q6A/Q3B.',
      'Thuốc tiêm chứa hoạt chất dễ oxy hóa (như Acetylcystein) cần đặc biệt kiểm soát khí Nitơ đầu ống (headspace O2), hàm lượng chất tạo phức EDTA và tạp chất phân hủy (như N,N-diacetylcystine) trong P8.',
    ],
    auditorCheckpoints: [
      'Kiểm tra TCCS (P5.1) đã đủ: Độ trong & màu sắc, pH, Thể tích thuốc tiêm (phải có lượng dư theo Dược điển), Tiểu phân nhìn thấy & không nhìn thấy, Vô khuẩn, Nội độc tố vi khuẩn, Tạp chất liên quan.',
      'Kiểm tra P7 (BBC1): ống tiêm thủy tinh đạt Loại I (Type I borosilicate glass) theo USP <660> / EP 3.2.1.',
    ],
  },
  {
    id: 'metformin-xr-generic-be',
    name: 'Metformin HCl 500mg XR — Viên nén phóng thích kéo dài (Generic cần BE)',
    sourceBadge: 'Mẫu chuẩn bổ sung',
    origin: 'Thuốc trong nước',
    dosageForm: 'Viên nén phóng thích kéo dài (Extended-Release Tablet)',
    activeIngredient: 'Metformin hydrochloride 500 mg',
    format: 'ACTD đầy đủ + Báo cáo BE in vivo (TT 07/2022) + Đánh giá Nitrosamine (NDMA)',
    highlightSummary:
      'Ví dụ kinh điển cho dạng thuốc rắn uống giải phóng biến đổi thuộc danh mục bắt buộc thử Tương đương sinh học (BE) và nằm trong nhóm nguy cơ cao tạp chất Nitrosamine (NDMA).',
    tree: [
      {
        folder: 'Phần I — Hành chính & Nhãn',
        files: [
          'Đơn đăng ký TT 32/2026 · Nhãn hộp & vỉ (ký hiệu Rx, thuốc kê đơn)',
          'HDSD cập nhật cảnh báo nhiễm toan lactic & suy thận theo công văn DAV',
        ],
        teachingNote: 'Thuốc phóng thích kéo dài (XR/ER/SR) phải ghi rõ cảnh báo "Nuốt nguyên viên, không nhai hoặc nghiền nát".',
      },
      {
        folder: 'Phần II — Chất lượng (Điểm nóng: Hòa tan đa điểm & NDMA)',
        files: [
          'S1–S7 (CEP/DMF của API + Báo cáo đánh giá & kiểm nghiệm NDMA < 96 ng/ngày)',
          'P2 (Hồ sơ hòa tan so sánh 3 pH 1.2, 4.5, 6.8 ở nhiều mốc giờ 1h, 3h, 6h, 10h; f2 ≥ 50)',
          'P3.4 (Cỡ lô pilot ≥ 100.000 viên hoặc 1/10 lô thương mại)',
          'P5.1 (TCCS có giới hạn hòa tan đa điểm + giới hạn NDMA theo ICH M7)',
          'P8 (Độ ổn định 30°C/75% RH theo dõi cả tốc độ giải phóng & NDMA)',
        ],
        teachingNote:
          'Metformin là hoạt chất "huyền thoại" về kiểm soát tạp NDMA (Nitrosamine) — thiếu đánh giá ICH M7 là chắc chắn nhận công văn bổ sung!',
      },
      {
        folder: 'Phần P.9 / Phần IV — Tương đương sinh học (BE)',
        files: [
          'Báo cáo nghiên cứu BE in vivo (lúc đói & lúc no — Fasted & Fed) so với biệt dược gốc Glucophage XR',
          'Chứng nhận GCP/GLP của trung tâm thử BE · Thống kê 90% CI của Cmax & AUC trong 80,00%–125,00%',
        ],
        teachingNote:
          'Thuốc giải phóng biến đổi (MR/XR) thường bắt buộc thử BE cả trạng thái ĐÓI và NO (2 nghiên cứu), không được xin miễn BE theo BCS!',
      },
    ],
    keyLessons: [
      'Dạng giải phóng biến đổi (XR/SR/CR) KHÔNG bao giờ được miễn thử BE theo BCS — bắt buộc làm BE in vivo.',
      'Cỡ lô thử BE và lô ổn định phải đại diện cho lô thương mại (tối thiểu 1/10 cỡ lô thương mại hoặc 100.000 viên, chọn số lớn hơn).',
      'Luôn rà soát nguy cơ Nitrosamine (ICH M7) cho các thuốc chứa nhóm amin bậc 2/3 hoặc có tiền sử cảnh báo (Metformin, Sartan, Ranitidine, Rifampicin...).',
    ],
    auditorCheckpoints: [
      'Kiểm tra xem lô thuốc đem thử BE có cùng công thức, cùng nguồn API và cùng địa điểm sản xuất với hồ sơ đăng ký không.',
      'Kiểm tra biên bản mua thuốc đối chứng (Comparator) có hóa đơn, nguồn gốc rõ ràng và còn hạn dùng tại ngày thử BE.',
    ],
  },
  {
    id: 'rosuvastatin-eu-import',
    name: 'Rosuvastatin 10mg — Viên nén bao phim (Thuốc nhập khẩu EU — ICH-CTD)',
    sourceBadge: 'Mẫu chuẩn bổ sung',
    origin: 'Thuốc nhập khẩu',
    dosageForm: 'Viên nén bao phim (Film-coated Tablet)',
    activeIngredient: 'Rosuvastatin calcium tương đương Rosuvastatin 10 mg',
    format: 'ICH-CTD (Module 1 VN + Module 2–5 từ nhà máy EU) theo TT 32/2026/TT-BYT',
    highlightSummary:
      'Ví dụ thực chiến cho quy trình đăng ký Thuốc Nhập Khẩu từ Châu Âu: xử lý CPP, đánh giá EU-GMP theo NĐ 163/2025, chuyển đổi Module 1–5 sang chuẩn Việt Nam và vượt bẫy Độ ổn định Vùng II vs Vùng IVb.',
    tree: [
      {
        folder: 'Module 1 (Phần I — Hành chính đặc thù Việt Nam)',
        files: [
          'Đơn đăng ký TT 32/2026 · Giấy ủy quyền (LoA) hợp pháp hóa lãnh sự',
          'CPP mẫu WHO do EMA/Cơ quan dược EU cấp (có QR xác thực, xác nhận "actually on the market: Yes")',
          'Kết quả đánh giá đáp ứng EU-GMP nhà máy nước ngoài (NĐ 163/2025)',
          'Mẫu nhãn gốc EU + Mẫu nhãn phụ tiếng Việt & Tờ HDSD tiếng Việt (TT 01/2018 & 23/2023)',
        ],
        teachingNote:
          'Điểm sống còn của thuốc nhập khẩu: kiểm tra nhà máy EU đã có tên trong danh sách công bố đạt GMP của Cục QLD chưa trước khi nộp!',
      },
      {
        folder: 'Module 2 & Module 3 (3.2.S & 3.2.P)',
        files: [
          '2.3 Quality Overall Summary (QOS)',
          '3.2.S: Chứng chỉ CEP của EDQM còn hiệu lực + dữ liệu bổ sung không có trong CEP (độ ổn định API, cỡ hạt)',
          '3.2.P.1–P.7 (Công thức, Quy trình, TCCS tiếng Anh + Bản tóm tắt/dịch tiếng Việt)',
          '3.2.P.8: Dữ liệu độ ổn định bổ sung Vùng IVb (30°C/75% RH) — KHÔNG chỉ nộp Vùng II (25°C/60% RH)!',
        ],
        teachingNote:
          'Nhà máy EU thường chỉ có sẵn dữ liệu 25°C/60% RH. RA phải yêu cầu nhà máy chạy bổ sung tối thiểu 6–12 tháng ở 30°C/75% RH trước khi nộp vào Việt Nam.',
      },
      {
        folder: 'Module 5 (5.3.1 — Báo cáo BE)',
        files: [
          'Báo cáo nghiên cứu BE tại trung tâm EU-GCP so với biệt dược gốc Crestor 10mg',
        ],
        teachingNote:
          'Trong ICH-CTD, báo cáo BE nằm ở Module 5.3.1 (khác với ACTD thường để ở P.9). TT 32/2026 cho phép nộp giữ nguyên cấu trúc CTD.',
      },
    ],
    keyLessons: [
      'Khi nhà máy nước ngoài cung cấp hồ sơ ICH-CTD, bạn không nhất thiết phải cắt ghép lại sang ACTD theo TT 32/2026, nhưng BẮT BUỘC xây dựng lại toàn bộ Module 1 (Phần I) theo biểu mẫu Việt Nam.',
      'Nếu API có chứng chỉ CEP (Châu Âu) còn hiệu lực, phần 3.2.S được rút gọn rất nhiều nhưng vẫn phải nộp CoA 3 lô API, xác nhận nhà sản xuất thành phẩm chấp nhận tiêu chuẩn CEP và đánh giá Nitrosamine.',
      'Thuốc nhập khẩu được phép bổ sung nhãn phụ và tờ HDSD tiếng Việt sau thông quan (trước khi lưu hành ra thị trường) theo TT 23/2023/TT-BYT.',
    ],
    auditorCheckpoints: [
      'Đối chiếu từng ký tự tên, địa chỉ nhà sản xuất (Bulk, Primary packaging, Secondary packaging, Batch release) giữa CPP, GMP và Đơn đăng ký.',
      'Kiểm tra hạn dùng in trên nhãn không ngắn hơn quá 31 ngày so với tuổi thọ đã duyệt theo quy định mới của TT 32/2026/TT-BYT.',
    ],
  },
];

export const DOSAGE_FORM_LESSONS: DosageFormLesson[] = [
  {
    id: 'form-solid-oral',
    name: '1. Thuốc rắn uống (Viên nén, Viên nang, Bột/Cốm pha uống)',
    exampleRef: 'VD: Metformin 500mg XR, Rosuvastatin 10mg, Paracetamol 500mg',
    sterility: 'Không vô khuẩn (Non-sterile)',
    criticalQualityAttributes: [
      'Độ hòa tan (Dissolution) — đặc biệt quan trọng với hoạt chất ít tan & dạng phóng thích biến đổi',
      'Đồng đều hàm lượng (Content Uniformity — bắt buộc khi liều < 25mg hoặc < 25% khối lượng viên)',
      'Độ rã, Độ cứng, Độ mài mòn, Khối lượng trung bình, Hàm ẩm (Karl Fischer/LOD)',
      'Định lượng, Tạp chất phân hủy (ICH Q3B), Giới hạn vi sinh vật (nếu có nguy cơ)',
    ],
    processValidationFocus:
      'Độ đồng đều trộn bột (Blend uniformity), lực dập viên, độ đồng đều khối lượng đầu-giữa-cuối lô, tỷ lệ tăng khối lượng màng bao phim. Cỡ lô pilot tối thiểu 1/10 lô thương mại hoặc ≥ 100.000 viên.',
    stabilityAndPackaging:
      'Vỉ PVC/Alu, Alu/Alu (chống ẩm tốt hơn cho hoạt chất hút ẩm) hoặc lọ HDPE có gói hút ẩm. Chạy ổn định IVb (30°C/75% RH) kiểm soát hàm ẩm, độ hòa tan và tạp phân hủy.',
    beRequirement:
      'Nhóm có nhiều hoạt chất nhất trong Danh mục bắt buộc thử BE (TT 07/2022). Viên giải phóng ngay BCS I/III có thể xin miễn BE bằng hồ sơ hòa tan 3 pH (f2 ≥ 50); viên giải phóng kéo dài bắt buộc BE in vivo.',
    topRejectionReasons: [
      'Cỡ lô pilot quá nhỏ (< 100.000 viên) không giải trình hợp lệ.',
      'Thiếu đánh giá tạp Nitrosamine (ICH M7) hoặc không kiểm đồng đều hàm lượng với viên hàm lượng thấp.',
      'Không có cam kết BSE/TSE cho vỏ nang Gelatin hoặc tá dược Lactose.',
    ],
  },
  {
    id: 'form-oral-liquid',
    name: '2. Dung dịch uống, Siro & Hỗn dịch uống',
    exampleRef: 'VD: Aboxal (dung dịch uống — Drive RA của bạn)',
    sterility: 'Không vô khuẩn (Non-sterile)',
    criticalQualityAttributes: [
      'Tính chất (độ trong, màu sắc, mùi vị), pH, Tỷ trọng, Độ nhớt (với siro/hỗn dịch)',
      'Độ đồng đều thể tích / Thể tích giao nhận, Phân bố kích thước tiểu phân & khả năng tái phân tán (với hỗn dịch)',
      'Định lượng chất bảo quản (Nipagin/Nipasol/Natri benzoat...) và chất chống oxy hóa trong suốt hạn dùng',
      'Giới hạn nhiễm khuẩn (Microbial Limit Test — TAMC, TYMC, không có E. coli)',
    ],
    processValidationFocus:
      'Thẩm định độ đồng nhất pha chế (nhiệt độ hòa tan, tốc độ khuấy), thời gian giữ bán thành phẩm (Holding time), độ chính xác thể tích đóng chai/ống và độ kín nắp.',
    stabilityAndPackaging:
      'Chai thủy tinh tối màu / nhựa PET / ống nhựa PVC-PE. Chú ý thử nghiệm độ ổn định đặt ngược/nằm ngang để kiểm tra rò rỉ và tương tác nắp; cần có In-use stability nếu là chai đa liều dùng nhiều ngày.',
    beRequirement:
      'Dung dịch uống thông thường được MIỄN thử BE nếu cùng hoạt chất, nồng độ và tá dược không ảnh hưởng đến hấp thu (như P9 của Aboxal). Hỗn dịch uống có thể vẫn phải thử BE nếu thuộc danh mục.',
    topRejectionReasons: [
      'Có chất bảo quản trong công thức nhưng TCCS (P5.1) quên không có chỉ tiêu định lượng chất bảo quản.',
      'Thiếu thử nghiệm hiệu quả bảo quản kháng khuẩn (PET) ở nồng độ thấp nhất của chất bảo quản trong P2/P8.',
    ],
  },
  {
    id: 'form-ophthalmic',
    name: '3. Thuốc nhỏ mắt vô khuẩn (Eye Drops / Eye Ointments)',
    exampleRef: 'VD: Hylafore 0,1% (Natri hyaluronat — Drive RA của bạn)',
    sterility: 'Vô khuẩn (Sterile)',
    criticalQualityAttributes: [
      'VÔ KHUẨN (Sterility — tuyệt đối!) và Hiệu lực chất bảo quản (PET) với lọ đa liều',
      'pH (thường 6,0–8,0 gần sinh lý nước mắt) và Áp suất thẩm thấu (Osmolality ~270–330 mOsm/kg)',
      'Độ nhớt (rất quan trọng với nước mắt nhân tạo như Natri hyaluronat), Tiểu phân nhìn thấy & không nhìn thấy',
      'Định lượng hoạt chất, Tạp chất phân hủy, Định lượng chất bảo quản (ví dụ Benzalkonium chloride)',
    ],
    processValidationFocus:
      'Bắt buộc dây chuyền GMP vô khuẩn! Thẩm định lọc vô khuẩn qua màng 0,22 µm (Integrity test, Bacterial retention), thẩm định tiệt trùng bao bì (EO/Gamma) và mô phỏng đóng lọ vô khuẩn (Media Fill trên 3 lô liên tiếp).',
    stabilityAndPackaging:
      'Lọ nhựa LDPE nhỏ giọt vô khuẩn (thử Extractables/Leachables và tốc độ mất nước qua vách nhựa ở điều kiện độ ẩm thấp 40°C/NMT 25% RH cho bao bì bán thấm!). Bắt buộc có In-use stability (28–30 ngày sau mở nắp).',
    beRequirement:
      'Miễn thử BE in vivo nếu là dung dịch nhỏ mắt cùng công thức định tính & định lượng (Q1/Q2) và tương đương đặc tính hóa lý (pH, độ nhớt, áp suất thẩm thấu, sức căng bề mặt) với thuốc đối chiếu.',
    topRejectionReasons: [
      'Quên chạy độ ổn định ở điều kiện độ ẩm thấp (25% RH / 35% RH) để đánh giá sự bay hơi/mất nước qua lọ nhựa bán thấm LDPE!',
      'Thiếu dữ liệu độ ổn định sau khi mở nắp (In-use stability) và thiếu Media Fill trong P3.4.',
    ],
  },
  {
    id: 'form-injectable',
    name: '4. Thuốc tiêm & Thuốc tiêm truyền vô khuẩn',
    exampleRef: 'VD: ACENAC (Acetylcystein 100mg/ml — Drive RA của bạn)',
    sterility: 'Vô khuẩn (Sterile)',
    criticalQualityAttributes: [
      'VÔ KHUẨN (kèm Báo cáo thẩm định PP thử vô khuẩn như BC PP Thu vo khuan Acenac.doc)',
      'Nội độc tố vi khuẩn (Bacterial Endotoxins - BET/LAL) hoặc Chất gây sốt',
      'Tiểu phân nhìn thấy (100% kiểm tra ngoại quan) & Tiểu phân không nhìn thấy (USP <788>: ≥10 µm và ≥25 µm)',
      'pH, Độ trong, Màu sắc, Thể tích thuốc tiêm (có thể tích dư), Độ kín bao bì (CCIT), Tạp chất phân hủy',
    ],
    processValidationFocus:
      'Nếu tiệt trùng cuối bằng nhiệt ẩm: thẩm định nồi hấp (F0 ≥ 12 phút, phân bố nhiệt, chỉ thị sinh học). Nếu pha chế vô khuẩn: thẩm định lọc 0,22 µm + Media Fill + kiểm soát Bioburden trước lọc (≤ 10 CFU/100ml).',
    stabilityAndPackaging:
      'Ống tiêm/lọ thủy tinh Loại I (Type I borosilicate) + nút cao su butyl đạt tiêu chuẩn dược dụng. Phải chạy độ ổn định ở tư thế ĐẶT NGƯỢC (inverted) để đánh giá tương tác thuốc – nút cao su, và thử tương hợp pha loãng dịch truyền (như Acetylcystein tương hợp.pdf).',
    beRequirement:
      'Dung dịch tiêm tĩnh mạch (IV) chứa cùng hoạt chất, cùng nồng độ với biệt dược gốc thường được MIỄN thử BE in vivo.',
    topRejectionReasons: [
      'Thiếu Báo cáo thẩm định phương pháp thử vô khuẩn (Method Suitability) và thẩm định phương pháp thử Nội độc tố vi khuẩn.',
      'Chưa chứng minh độ kín bao bì (CCIT) trong nghiên cứu độ ổn định P8 hoặc dùng thủy tinh không đạt Loại I.',
    ],
  },
  {
    id: 'form-topical',
    name: '5. Thuốc dùng ngoài (Kem, Gel, Thuốc mỡ) & Thuốc xịt/hít',
    exampleRef: 'VD: Kem bôi Ketoconazol 2%, Gel Diclofenac 1%, Xịt mũi Fluticason',
    sterility: 'Không vô khuẩn (Non-sterile)',
    criticalQualityAttributes: [
      'Độ đồng nhất phân tán, Độ nhớt, pH, Giới hạn vi sinh (không có P. aeruginosa & S. aureus)',
      'Định lượng chất bảo quản & hiệu lực bảo quản (PET)',
      'Với thuốc bôi chứa hoạt chất không tan hoàn toàn: kích thước tiểu phân & thử giải phóng hoạt chất in vitro (IVRT)',
      'Với thuốc xịt/hít: Độ đồng đều liều phân liều, Phân bố kích thước giọt/khí dung (APS/NGI)',
    ],
    processValidationFocus:
      'Thẩm định đồng hóa nhũ tương (tốc độ cánh khuấy, nhiệt độ nhũ hóa, thời gian làm nguội), độ đồng đều hàm lượng ở các vị trí trên-giữa-dưới bồn pha chế và đầu-giữa-cuối lô đóng tuýp.',
    stabilityAndPackaging:
      'Tuýp nhôm tráng epoxy hoặc tuýp nhựa đa lớp (laminated tube); theo dõi tách lớp, rỉ dầu, biến đổi độ nhớt và ăn mòn mặt trong tuýp ở 30°C/75% RH.',
    beRequirement:
      'Thuốc dùng ngoài tác dụng tại chỗ hoặc thuốc hít thường có yêu cầu chứng minh tương đương phức tạp hơn (IVRT/IVPT hoặc lâm sàng so sánh nếu là thuốc kê đơn đặc thù).',
    topRejectionReasons: [
      'Thiếu kiểm tra độ đồng nhất hàm lượng tại các tầng bồn pha chế (top/middle/bottom) trong P3.4.',
      'Bỏ sót chỉ tiêu không có vi khuẩn gây bệnh da (Staphylococcus aureus, Pseudomonas aeruginosa) trong TCCS.',
    ],
  },
];

export const DOMESTIC_VS_IMPORT_ROWS: DomesticVsImportRow[] = [
  {
    criterion: 'Mã Số đăng ký (SĐK)',
    domestic: 'VD-XXXXX-XX (Tân dược/DL), TCT-XXXXX-XX (Cổ truyền), QLSP/QLVX (Sinh phẩm/Vắc-xin), hoặc mã số chuẩn hóa 893...',
    imported: 'VN-XXXXX-XX (Tân dược/DL), VNCT-XXXXX-XX (Cổ truyền), SP/VX (Sinh phẩm/Vắc-xin), hoặc mã theo quốc gia sản xuất.',
    raKeyNote: 'Nhìn mã SĐK biết ngay xuất xứ và Cục quản lý.',
  },
  {
    criterion: 'Giấy chứng nhận sản phẩm dược (CPP)',
    domestic: 'KHÔNG phải nộp CPP (vì thuốc sản xuất trực tiếp tại Việt Nam).',
    imported: 'BẮT BUỘC nộp CPP mẫu WHO còn hiệu lực (tối đa 24 tháng nếu không ghi hạn), xác nhận đang lưu hành thực tế và hợp pháp hóa lãnh sự (trừ bản điện tử có QR/link xác thực chính thức).',
    raKeyNote: 'CPP là "cửa ải" số 1 hay gây chậm tiến độ hồ sơ nhập khẩu.',
  },
  {
    criterion: 'Đánh giá đáp ứng GMP nhà máy sản xuất',
    domestic: 'Nhà máy VN đã được Cục QLD/QLYDCT cấp GMP-WHO hoặc EU-GMP → viện dẫn tra cứu trực tuyến trên Cổng dữ liệu Bộ Y tế.',
    imported: 'Bắt buộc thực hiện thủ tục đánh giá đáp ứng GMP cơ sở sản xuất nước ngoài theo NĐ 163/2025/NĐ-CP (thừa nhận EU/PIC/S/FDA/EMA/PMDA, thẩm định hồ sơ hoặc thanh tra thực tế).',
    raKeyNote: 'Chưa được công bố đạt GMP nước ngoài thì không thể được cấp SĐK!',
  },
  {
    criterion: 'Tư cách Cơ sở đăng ký thuốc',
    domestic: 'Doanh nghiệp VN có Giấy chứng nhận đủ ĐKKD Dược phạm vi phù hợp (sản xuất / bán buôn / XNK).',
    imported: 'Cơ sở nước ngoài có Giấy phép hoạt động về dược tại nước sở tại + Giấy phép Văn phòng đại diện tại VN (hoặc ủy quyền cho cơ sở VN đứng tên đăng ký). TT 32/2026 làm rõ giấy tờ thay thế tương đương.',
    raKeyNote: 'Cần theo dõi sát ngày hết hạn Giấy phép VPĐD của công ty nước ngoài.',
  },
  {
    criterion: 'Ngôn ngữ & Định dạng hồ sơ kỹ thuật',
    domestic: 'Nộp 100% tiếng Việt theo chuẩn ACTD (Tân dược/Dược liệu) hoặc cấu trúc TT 29/2025 → TT 68/2026 (Cổ truyền).',
    imported: 'Hồ sơ kỹ thuật (Phần II, III, IV) được nộp bằng tiếng Anh theo chuẩn ACTD hoặc giữ nguyên ICH-CTD (TT 32/2026); riêng Phần I (Đơn ĐK, Nhãn, HDSD, Tóm tắt) phải bằng tiếng Việt.',
    raKeyNote: 'RA thuốc nhập khẩu cần tiếng Anh chuyên ngành Dược rất tốt để đọc hiểu CTD & trao đổi với nhà máy nước ngoài.',
  },
  {
    criterion: 'Thử nghiệm Độ ổn định (Phần P8)',
    domestic: 'Nhà máy VN chủ động thiết kế ngay từ đầu theo Vùng khí hậu IVb (30°C ± 2°C / 75% ± 5% RH).',
    imported: 'Rủi ro cao: nhà máy EU/Mỹ/Hàn Quốc thường chỉ có dữ liệu Vùng II (25°C/60% RH) → bắt buộc xin bổ sung dữ liệu Vùng IVb hoặc phải hạ điều kiện bảo quản trên nhãn ("Dưới 25°C").',
    raKeyNote: 'Luôn kiểm tra điều kiện nhiệt độ/độ ẩm P8 ngay khi tiếp nhận dossier từ đối tác ngoại!',
  },
  {
    criterion: 'Ghi nhãn & Tờ HDSD (TT 01/2018 & 23/2023)',
    domestic: 'Thiết kế và in trực tiếp nhãn tiếng Việt chuẩn lên hộp, vỉ, lọ và tờ HDSD trước khi xuất xưởng.',
    imported: 'Được dùng nhãn gốc tiếng Anh/nước ngoài + Nhãn phụ tiếng Việt & Tờ HDSD tiếng Việt (TT 23/2023 cho phép bổ sung nhãn phụ và HDSD tiếng Việt sau thông quan trước khi lưu hành).',
    raKeyNote: 'Cả nội địa và nhập khẩu đều tuân thủ quy định mới TT 32/2026: hạn dùng trên nhãn không ngắn hơn quá 31 ngày so với tuổi thọ duyệt.',
  },
  {
    criterion: 'Cơ chế rút gọn / Tham chiếu (SRA / WLA)',
    domestic: 'Áp dụng quy trình thẩm định thông thường (12 tháng cấp mới) hoặc ưu tiên với thuốc công nghệ cao/chuyển giao công nghệ.',
    imported: 'Hưởng lợi lớn từ Luật Dược 44/2024 & TT 32/2026: cơ chế tham chiếu/thừa nhận kết quả thẩm định từ cơ quan SRA/WLA (FDA, EMA, PMDA, TGA...) và cấp phép khẩn ≤15 ngày cho dịch nhóm A.',
    raKeyNote: 'Thuốc nhập khẩu từ nước SRA có lợi thế lớn khi đăng ký thuốc mới, sinh phẩm và vắc-xin.',
  },
];
