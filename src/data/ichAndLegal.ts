export interface IchGuideline {
  id: string;
  code: string;
  title: string;
  viTitle: string;
  category: 'quality' | 'multidisciplinary';
  isInterviewHot: boolean;
  appliesTo: string;
  coreConcept: string;
  keyRules: string[];
  thresholdsTable?: {
    headers: string[];
    rows: string[][];
  };
  interviewTip: string;
}

export interface CtdActdRow {
  ichModule: string;
  ichContent: string;
  actdPart: string;
  actdContent: string;
  keyDifference: string;
}

export interface LegalDocRule {
  id: string;
  code: string;
  name: string;
  applicableTo: 'Cả nội địa & nhập khẩu' | 'Thuốc nhập khẩu' | 'Thuốc trong nước';
  legalBasis: string;
  validity: string;
  mandatoryElements: string[];
  legalizationRule: string;
  commonTraps: string[];
}

export const ICH_GUIDELINES: IchGuideline[] = [
  {
    id: 'ich-q3a',
    code: 'ICH Q3A(R2)',
    title: 'Impurities in New Drug Substances',
    viTitle: 'Tạp chất trong Dược chất hóa học mới (Phần S3.2 & S4)',
    category: 'quality',
    isInterviewHot: true,
    appliesTo: 'Dược chất (API) tổng hợp hóa học — Hồ sơ Phần II.S (ACTD) / Module 3.2.S (CTD)',
    coreConcept:
      'Phân loại tạp chất trong API thành 3 nhóm: Tạp hữu cơ (Organic — nguyên liệu ban đầu, sản phẩm phụ, trung gian, tạp phân hủy), Tạp vô cơ (Inorganic — muối, kim loại nặng, xúc tác) và Dung môi tồn dư (Residual solvents — dẫn chiếu Q3C). Thiết lập 3 ngưỡng kiểm soát bắt buộc dựa trên Liều dùng tối đa mỗi ngày (Maximum Daily Dose - MDD).',
    keyRules: [
      'Reporting Threshold (Ngưỡng báo cáo): Tạp vượt ngưỡng này bắt buộc phải báo cáo trong phiếu kiểm nghiệm (CoA).',
      'Identification Threshold (Ngưỡng định danh): Tạp vượt ngưỡng này bắt buộc phải xác định cấu trúc hóa học (NMR, MS, IR...).',
      'Qualification Threshold (Ngưỡng đánh giá an toàn/độc tính): Tạp vượt ngưỡng này bắt buộc phải chứng minh an toàn sinh học (nghiên cứu độc tính hoặc có trong lô thử lâm sàng).',
      'Tạp chất bất thường có độc tính cao (như tạp gây đột biến/Nitrosamine) không áp dụng ngưỡng Q3A mà phải kiểm soát siêu vết theo ICH M7 (TTC 1.5 µg/ngày hoặc AI riêng).',
    ],
    thresholdsTable: {
      headers: [
        'Liều tối đa/ngày (MDD)',
        'Ngưỡng báo cáo (Reporting)',
        'Ngưỡng định danh (Identification)',
        'Ngưỡng đánh giá an toàn (Qualification)',
      ],
      rows: [
        ['≤ 2 g/ngày', '0,05%', '0,10% hoặc 1,0 mg/ngày (chọn giá trị thấp hơn)', '0,15% hoặc 1,0 mg/ngày (chọn giá trị thấp hơn)'],
        ['> 2 g/ngày', '0,03%', '0,05%', '0,05%'],
      ],
    },
    interviewTip:
      'Câu hỏi phỏng vấn kinh điển: "Khác nhau giữa Q3A và Q3B là gì? Nếu API có MDD 500mg/ngày thì ngưỡng Reporting/ID/Qual là bao nhiêu?" → Trả lời ngay: Q3A cho Dược chất (API), Q3B cho Thành phẩm (Drug Product); với MDD 500mg (≤ 2g) thì Q3A là 0,05% / 0,10% / 0,15%!',
  },
  {
    id: 'ich-q3b',
    code: 'ICH Q3B(R2)',
    title: 'Impurities in New Drug Products',
    viTitle: 'Tạp chất phân hủy trong Thành phẩm thuốc (Phần P5.5 & P8)',
    category: 'quality',
    isInterviewHot: true,
    appliesTo: 'Thành phẩm hóa dược (Drug Product) — Hồ sơ Phần II.P5 & P8 (Độ ổn định)',
    coreConcept:
      'CHỈ kiểm soát các sản phẩm phân hủy của dược chất (degradation products) hoặc sản phẩm phản ứng giữa dược chất với tá dược/bao bì tiếp xúc trực tiếp. KHÔNG áp dụng lại cho tạp chất quy trình tổng hợp của API (vốn đã kiểm soát ở Q3A), trừ khi tạp đó cũng là tạp phân hủy.',
    keyRules: [
      'Ngưỡng của Q3B thường "rộng" hơn Q3A vì trong thành phẩm nồng độ tạp phân hủy khó kiểm soát hơn và phụ thuộc nhiều dải liều tối đa/ngày (MDD).',
      'Khi thẩm định hồ sơ độ ổn định (P8), chuyên gia đối chiếu tạp phân hủy tại các thời điểm 6–36 tháng với ngưỡng Q3B để quyết định hạn dùng.',
      'Nếu tạp phân hủy vượt ngưỡng định danh (Identification) trong quá trình bảo quản, bắt buộc định danh cấu trúc và đặt giới hạn riêng trong TCCS (P5.1).',
    ],
    thresholdsTable: {
      headers: [
        'Liều tối đa/ngày (MDD)',
        'Ngưỡng báo cáo',
        'Ngưỡng định danh',
        'Ngưỡng đánh giá an toàn',
      ],
      rows: [
        ['< 1 mg', '0,1%', '1,0% hoặc 5 µg TDI*', '1,0% hoặc 50 µg TDI*'],
        ['1 mg – 10 mg', '0,1%', '0,5% hoặc 20 µg TDI*', '1,0% hoặc 50 µg TDI*'],
        ['> 10 mg – 100 mg', '0,1%', '0,2% hoặc 2 mg TDI*', '0,5% hoặc 200 µg TDI*'],
        ['> 100 mg – 1 g', '0,1%', '0,2% hoặc 2 mg TDI*', '0,2% hoặc 3 mg TDI*'],
        ['> 1 g – 2 g', '0,05%', '0,2% hoặc 2 mg TDI*', '0,2% hoặc 3 mg TDI*'],
        ['> 2 g', '0,05%', '0,10%', '0,15%'],
      ],
    },
    interviewTip:
      'Nhớ rõ ghi chú *TDI = Total Daily Intake (lượng tạp ăn vào mỗi ngày), luôn chọn giá trị THẤP HƠN giữa % và µg/mg TDI. Khi phỏng vấn, nhấn mạnh Q3B chỉ áp dụng cho Degradation Products!',
  },
  {
    id: 'ich-q6a',
    code: 'ICH Q6A',
    title: 'Specifications: Test Procedures & Acceptance Criteria (Chemical)',
    viTitle: 'Xây dựng Tiêu chuẩn chất lượng cho Hóa dược (TCCS — Phần S4 & P5)',
    category: 'quality',
    isInterviewHot: true,
    appliesTo: 'Dược chất hóa học mới và Thành phẩm hóa dược (cũng là khung tham chiếu cho thuốc Generic)',
    coreConcept:
      'Hướng dẫn cách lựa chọn chỉ tiêu và thiết lập mức chấp nhận trong Tiêu chuẩn chất lượng (Specification). Chia chỉ tiêu thành 2 nhóm: Chỉ tiêu chung (Universal tests — mọi thuốc phải có) và Chỉ tiêu đặc thù (Specific tests — tùy dạng bào chế như viên nén, dung dịch uống, thuốc tiêm, thuốc nhỏ mắt).',
    keyRules: [
      '4 Chỉ tiêu chung (Universal Tests) cho thành phẩm: (1) Tính chất (Description), (2) Định tính (Identification), (3) Định lượng (Assay), (4) Tạp chất (Impurities).',
      'Chỉ tiêu đặc thù (Specific Tests) theo dạng bào chế: Viên nén rắn (Độ hòa tan/Độ rã, Độ cứng, Độ mài mòn, Đồng đều hàm lượng); Dung dịch uống (pH, Giới hạn vi sinh, Định lượng chất bảo quản, Thể tích); Thuốc tiêm/Nhỏ mắt (Vô khuẩn, Nội độc tố vi khuẩn/Chất gây sốt, Tiểu phân nhìn thấy & không nhìn thấy, Áp suất thẩm thấu).',
      '8 Cây quyết định (Decision Trees #1–#8): Hướng dẫn khoa học khi nào được bỏ chỉ tiêu (ví dụ: bỏ kiểm tra kích thước tiểu phân, đa hình, thử độ rã thay cho độ hòa tan với thuốc tan rất nhanh BCS I, thử giới hạn vi sinh định kỳ...).',
      'Phân biệt Tiêu chuẩn xuất xưởng (Release) và Tiêu chuẩn hạn dùng (Shelf-life): mức xuất xưởng thường chặt hơn (ví dụ hàm lượng 95–105%) để đảm bảo đến hết hạn dùng vẫn đạt (90–110%).',
    ],
    interviewTip:
      'Khi nhà tuyển dụng hỏi "Làm sao kiểm tra TCCS của một thuốc nhỏ mắt hay thuốc tiêm có đủ chỉ tiêu không?", hãy trích ngay ICH Q6A: 4 Universal tests + Specific tests (Vô khuẩn, Nội độc tố, Tiểu phân, pH, Áp suất thẩm thấu, Chất bảo quản)!',
  },
  {
    id: 'ich-q6b',
    code: 'ICH Q6B',
    title: 'Specifications: Biotechnological / Biological Products',
    viTitle: 'Xây dựng Tiêu chuẩn chất lượng cho Sinh phẩm & Công nghệ sinh học',
    category: 'quality',
    isInterviewHot: true,
    appliesTo: 'Protein tái tổ hợp, Kháng thể đơn dòng (mAb), Sinh phẩm tương tự (Biosimilar), Vắc-xin sinh học',
    coreConcept:
      'Sinh phẩm có cấu trúc đại phân tử phức tạp sản xuất từ tế bào sống nên không thể kiểm soát bằng các phép đo hóa lý đơn giản như Q6A. Q6B quy định cách đặc trưng hóa toàn diện (Characterization) và đặt tiêu chuẩn cho cả tạp liên quan đến sản phẩm lẫn tạp liên quan đến quy trình.',
    keyRules: [
      'Đặc trưng hóa lý & cấu trúc: Trình tự acid amin, cấu trúc bậc 2–3–4, biến đổi sau dịch mã (glycosylation, deamidation, oxidation), đồng dạng điện tích.',
      'Hoạt lực sinh học (Potency / Bioassay): Bắt buộc thử hoạt lực sinh học (in vitro trên tế bào hoặc in vivo) chứ không chỉ định lượng khối lượng protein.',
      'Phân biệt 2 loại tạp chất đặc trưng: (1) Process-related impurities (HCP - protein tế bào chủ, DNA tế bào chủ tồn dư, môi trường nuôi cấy, kháng sinh, Protein A rò rỉ) và (2) Product-related impurities (dạng kết tụ aggregates, mảnh vỡ fragments, dạng cắt cụt).',
      'Kiểm soát an toàn sinh học: Vô khuẩn, Nội độc tố (Endotoxin), Mycoplasma và an toàn virus ngoại lai.',
    ],
    interviewTip:
      'Điểm ăn điểm tuyệt đối khi phỏng vấn mảng Sinh phẩm: phân biệt rành mạch Q6A (hóa dược) vs Q6B (sinh phẩm: Bioassay potency, HCP/HC-DNA, Aggregates, Glycosylation)!',
  },
  {
    id: 'ich-m4-ctd',
    code: 'ICH M4 (CTD)',
    title: 'The Common Technical Document (CTD)',
    viTitle: 'Cấu trúc Hồ sơ Kỹ thuật Chung Quốc tế (5 Module — M4Q, M4S, M4E)',
    category: 'multidisciplinary',
    isInterviewHot: true,
    appliesTo: 'Hồ sơ nộp FDA (Mỹ), EMA (Châu Âu), PMDA (Nhật) và được chấp nhận tại Việt Nam theo TT 12/2025 & TT 32/2026/TT-BYT',
    coreConcept:
      'Mô hình "Tam giác CTD" gồm 5 Module: Module 1 (Hành chính đặc thù từng quốc gia — không thuộc phần chung ICH), Module 2 (Các bản tóm tắt chung: QOS, Nonclinical & Clinical Overviews/Summaries), Module 3 (Chất lượng — 3.2.S & 3.2.P), Module 4 (Báo cáo tiền lâm sàng), Module 5 (Báo cáo lâm sàng).',
    keyRules: [
      'Module 1 là phần riêng của từng nước (ở VN là Đơn đăng ký, CPP, GMP, Nhãn/HDSD tiếng Việt theo TT 32/2026).',
      'Module 2 chứa Quality Overall Summary (2.3 QOS) — còn ở ACTD thì QOS nằm luôn ở đầu Phần II!',
      'Module 3 (3.2.S.1–S.7 và 3.2.P.1–P.8) gần như tương đồng 1-1 với Phần II của ACTD, nhưng ACTD bổ sung thêm mục P.9 (Khả năng thay thế lẫn nhau của sản phẩm / Product Interchangeability — chính là nơi đặt báo cáo BE hoặc hòa tan miễn BE!).',
      'Thông tư 32/2026/TT-BYT cho phép nộp hồ sơ thuốc nhập khẩu theo cả chuẩn ACTD và ICH-CTD giúp doanh nghiệp tiết kiệm rất nhiều thời gian biên soạn lại.',
    ],
    interviewTip:
      'Câu hỏi phỏng vấn tủ: "Sự khác nhau lớn nhất giữa ICH-CTD và ACTD là gì?" → Trả lời 3 ý: (1) CTD có 5 Module còn ACTD có 4 Phần; (2) CTD tách QOS/Overview ra Module 2, còn ACTD gộp tóm tắt vào đầu mỗi phần II, III, IV; (3) ACTD có thêm mục P.9 (Product Interchangeability/BE) ở Phần II.',
  },
  {
    id: 'ich-q1-q2-m7',
    code: 'ICH Q1A · Q2 · Q3C · Q3D · M7',
    title: 'Core Quality Cluster (Stability, Validation, Solvents, Elements, Nitrosamines)',
    viTitle: 'Bộ 5 Guideline chất lượng bắt buộc biết kèm theo khi thẩm định Phần II',
    category: 'quality',
    isInterviewHot: false,
    appliesTo: 'Mọi hồ sơ thuốc hóa dược tại Cục Quản lý Dược Việt Nam',
    coreConcept:
      'Ngoài Q3A/Q3B/Q6A/Q6B, chuyên gia thẩm định chất lượng tại Việt Nam thường xuyên dẫn chiếu 5 hướng dẫn ICH này trong công văn yêu cầu bổ sung.',
    keyRules: [
      'ICH Q1A(R2) & ASEAN Stability (Vùng IVb): Điều kiện dài hạn VN là 30°C ± 2°C / 75% ± 5% RH; cấp tốc 40°C / 75% RH; yêu cầu tối thiểu 2–3 lô pilot/sản xuất.',
      'ICH Q2(R2) — Thẩm định quy trình phân tích: Kiểm tra 7 thông số cốt lõi (Độ đặc hiệu, Tuyến tính, Khoảng xác định, Độ đúng, Độ chính xác/lặp lại, LOD/LOQ, Độ thô/Robustness).',
      'ICH Q3C — Dung môi tồn dư: Class 1 (tránh tuyệt đối: Benzen, CCl4), Class 2 (giới hạn chặt theo PDE: Methanol, Acetonitril, DCM), Class 3 (độc tính thấp ≤ 5000 ppm: Ethanol, Aceton).',
      'ICH Q3D — Tạp chất nguyên tố (Elemental Impurities): Thay thế phép thử kim loại nặng truyền thống bằng phân tích ICP-MS đánh giá nguy cơ Class 1 (Cd, Pb, As, Hg), Class 2A/2B, Class 3.',
      'ICH M7(R2) — Tạp chất gây đột biến & Nitrosamines: Bắt buộc đánh giá nguy cơ hình thành Nitrosamine (NDMA, NDEA, NDSRIs...) trong cả API và thành phẩm!',
    ],
    interviewTip:
      'Chỉ cần bạn nhắc tới "Đánh giá nguy cơ Nitrosamine theo ICH M7 và ICP-MS theo ICH Q3D" khi nói về kinh nghiệm làm Phần II, nhà tuyển dụng sẽ đánh giá bạn có tư duy RA chuẩn quốc tế!',
  },
];

export const CTD_VS_ACTD_MAPPING: CtdActdRow[] = [
  {
    ichModule: 'Module 1',
    ichContent: 'Thông tin hành chính & Thông tin kê đơn (riêng từng quốc gia: FDA Form, EU SmPC...)',
    actdPart: 'Phần I (Part I)',
    actdContent: 'Hồ sơ hành chính & Thông tin sản phẩm (Đơn ĐK, CPP, GMP, LoA, Nhãn, HDSD VN)',
    keyDifference: 'Cả hai đều mang tính đặc thù quốc gia; ở VN tuân thủ Phụ lục TT 32/2026/TT-BYT.',
  },
  {
    ichModule: 'Module 2 (2.3, 2.4–2.7)',
    ichContent: 'Tách riêng toàn bộ bản tóm tắt chung: 2.3 QOS, 2.4–2.5 Nonclinical, 2.6–2.7 Clinical',
    actdPart: 'Gộp vào đầu Phần II, III, IV',
    actdContent: 'ACTD KHÔNG có Phần riêng cho Tóm tắt; QOS nằm ở đầu Phần II, Overview nằm đầu Phần III & IV',
    keyDifference: 'Khác biệt cấu trúc lớn nhất giữa CTD (5 Module) và ACTD (4 Phần)!',
  },
  {
    ichModule: 'Module 3 (3.2.S & 3.2.P)',
    ichContent: 'Chất lượng: 3.2.S.1–S.7 (Dược chất) và 3.2.P.1–P.8 (Thành phẩm)',
    actdPart: 'Phần II (Part II)',
    actdContent: 'Chất lượng: S1–S7 (Dược chất) và P1–P9 (Thành phẩm)',
    keyDifference: 'ACTD có thêm mục P.9 (Product Interchangeability — dữ liệu tương đương sinh học BE / hòa tan f2), trong khi CTD đưa BE vào Module 5 (5.3.1)!',
  },
  {
    ichModule: 'Module 4',
    ichContent: 'Báo cáo nghiên cứu Tiền lâm sàng (Dược lý, Dược động học, Độc tính)',
    actdPart: 'Phần III (Part III)',
    actdContent: 'Tài liệu Tiền lâm sàng (Nonclinical Document)',
    keyDifference: 'Nội dung tương đương; thuốc Generic đều được miễn nộp.',
  },
  {
    ichModule: 'Module 5',
    ichContent: 'Báo cáo nghiên cứu Lâm sàng (Phase I–III, bao gồm cả báo cáo BE 5.3.1)',
    actdPart: 'Phần IV (Part IV)',
    actdContent: 'Tài liệu Lâm sàng (Clinical Document)',
    keyDifference: 'Ở ICH-CTD, báo cáo BE nằm ở Module 5.3.1; ở ACTD, báo cáo BE thường gắn ở P.9 hoặc Phần IV tùy quy định.',
  },
];

export const LEGAL_DOCUMENT_RULES: LegalDocRule[] = [
  {
    id: 'legal-cpp',
    code: 'CPP',
    name: 'Giấy chứng nhận sản phẩm dược phẩm (Certificate of Pharmaceutical Product)',
    applicableTo: 'Thuốc nhập khẩu',
    legalBasis: 'TT 32/2026/TT-BYT · TT 68/2026/TT-BYT · Mẫu WHO',
    validity: 'Còn hiệu lực tại ngày nộp hồ sơ; nếu không ghi ngày hết hạn thì có giá trị 24 tháng kể từ ngày cấp.',
    mandatoryElements: [
      'Đúng mẫu khuyến cáo của WHO, do Cơ quan quản lý dược có thẩm quyền nước sở tại cấp.',
      'Đính kèm công thức đầy đủ (hoạt chất + tá dược) và Tóm tắt đặc tính sản phẩm (SmPC) hoặc xác nhận tên, hàm lượng, dạng bào chế, nhà sản xuất khớp 100% Đơn đăng ký.',
      'Xác nhận rõ tình trạng "Is this product actually on the market in the exporting country?" (thực tế đang lưu hành tại nước cấp CPP).',
      'Xác nhận nhà máy sản xuất tuân thủ GMP và được thanh tra định kỳ.',
    ],
    legalizationRule:
      'Bắt buộc Hợp pháp hóa lãnh sự (Consular Legalization), TRỪ trường hợp CPP điện tử có mã QR / đường link tra cứu trực tuyến chính thức trên website cơ quan quản lý dược nước cấp (hoặc có thư xác thực ngoại giao theo quy định).',
    commonTraps: [
      'CPP tích "No" ở mục "actually on the market" (hàng chỉ sản xuất để xuất khẩu) mà không thuộc trường hợp đặc biệt được chấp nhận.',
      'Địa chỉ nhà sản xuất trên CPP viết khác tên đường/mã bưu chính so với Đơn đăng ký và Giấy GMP.',
      'Nộp CPP đã quá 24 tháng kể từ ngày ký dù nhà máy gửi sang chậm.',
    ],
  },
  {
    id: 'legal-gmp',
    code: 'GMP',
    name: 'Giấy chứng nhận Thực hành tốt sản xuất thuốc (GMP) & Đánh giá cơ sở SX nước ngoài',
    applicableTo: 'Cả nội địa & nhập khẩu',
    legalBasis: 'Nghị định 163/2025/NĐ-CP · TT 35/2018/TT-BYT · TT 32/2026/TT-BYT',
    validity: 'Còn hiệu lực tại thời điểm nộp và cấp phép (thường 03 năm với WHO-GMP/EU-GMP).',
    mandatoryElements: [
      'Phạm vi chứng nhận GMP phải khớp chính xác dạng bào chế đăng ký (ví dụ: dây chuyền Thuốc tiêm vô khuẩn, Thuốc nhỏ mắt vô khuẩn, Dung dịch uống, Viên nén không chứa kháng sinh Beta-lactam...).',
      'Đối với thuốc nhập khẩu: Nhà máy sản xuất nước ngoài bắt buộc được Bộ Y tế VN đánh giá đáp ứng GMP theo NĐ 163/2025 (qua thừa nhận EU/PIC/S/FDA/EMA/PMDA, thẩm định hồ sơ hoặc thanh tra thực tế).',
      'Đối với nhà sản xuất dược chất (API): cần giấy chứng nhận GMP API hoặc CEP / xác nhận của cơ quan có thẩm quyền (ví dụ GMP Ami, GMP Shilpa trong hồ sơ Aboxal).',
    ],
    legalizationRule:
      'Nhà máy trong nước: tra cứu viện dẫn trên Cổng dữ liệu Bộ Y tế (miễn nộp bản giấy nếu đã công bố). Nhà máy nước ngoài: hợp pháp hóa lãnh sự hoặc tra cứu trực tiếp trên EudraGMDP / cơ sở dữ liệu chính thức.',
    commonTraps: [
      'Đăng ký thuốc nhỏ mắt hoặc thuốc tiêm vô khuẩn nhưng dây chuyền trên giấy GMP chỉ ghi "non-sterile liquids"!',
      'Dùng 2 nguồn API (như hồ sơ Aboxal có AMI và Shilpa) nhưng quên nộp GMP còn hạn của 1 trong 2 nhà sản xuất API.',
    ],
  },
  {
    id: 'legal-license',
    code: 'ĐĐKKDD / Giấy phép',
    name: 'Giấy chứng nhận đủ ĐKKD Dược (trong nước) & Giấy phép hoạt động cơ sở ĐK nước ngoài',
    applicableTo: 'Cả nội địa & nhập khẩu',
    legalBasis: 'Luật Dược 44/2024/QH15 · NĐ 163/2025/NĐ-CP · TT 32/2026/TT-BYT',
    validity: 'Không thời hạn (ĐĐKKDD VN) hoặc còn hiệu lực theo giấy phép nước sở tại & Giấy phép Văn phòng đại diện tại VN.',
    mandatoryElements: [
      'Cơ sở đăng ký trong nước: Giấy chứng nhận đủ điều kiện kinh doanh dược có phạm vi phù hợp (sản xuất, bán buôn, xuất nhập khẩu thuốc).',
      'Cơ sở đăng ký nước ngoài: Giấy phép hoạt động về thuốc/nguyên liệu tại nước sở tại + Giấy phép thành lập Văn phòng đại diện tại Việt Nam còn hiệu lực.',
      'Điểm mới TT 32/2026/TT-BYT: Làm rõ giấy tờ pháp lý thay thế tương đương nếu nước sở tại không cấp giấy phép kinh doanh dược theo đúng tên gọi thông thường tại Việt Nam.',
    ],
    legalizationRule:
      'Giấy phép cơ sở nước ngoài phải hợp pháp hóa lãnh sự (nếu không thuộc diện miễn/xác thực trực tuyến).',
    commonTraps: [
      'Giấy phép Văn phòng đại diện tại Việt Nam hết hạn trong lúc hồ sơ đang chờ thẩm định mà quên nộp gia hạn.',
      'Tên công ty trên Giấy ĐĐKKDD mới đổi nhưng chưa đồng bộ trên Đơn đăng ký.',
    ],
  },
  {
    id: 'legal-loa',
    code: 'LoA',
    name: 'Giấy ủy quyền (Letter of Authorization) đứng tên đăng ký & ký hồ sơ',
    applicableTo: 'Cả nội địa & nhập khẩu',
    legalBasis: 'Phụ lục Thông tư 32/2026/TT-BYT',
    validity: 'Còn hiệu lực trong suốt quá trình thẩm định (hoặc ghi rõ hiệu lực đến khi có thông báo thu hồi).',
    mandatoryElements: [
      'Tên, địa chỉ đầy đủ của Bên ủy quyền (Cơ sở sản xuất / Chủ sở hữu sản phẩm) và Bên nhận ủy quyền (Cơ sở đăng ký).',
      'Tên sản phẩm, hàm lượng, dạng bào chế được ủy quyền đăng ký tại Việt Nam.',
      'Phạm vi ủy quyền rõ ràng: đứng tên GĐKLH, ký đơn đăng ký, nộp bổ sung, giải trình, nhận kết quả và chịu trách nhiệm pháp lý.',
      'Chữ ký đúng người đại diện theo pháp luật (hoặc người được ủy quyền lại hợp lệ kèm giấy ủy quyền gốc).',
    ],
    legalizationRule:
      'Giấy ủy quyền cấp ở nước ngoài phải hợp pháp hóa lãnh sự (hoặc chứng thực chữ ký theo đúng quy định).',
    commonTraps: [
      'Người ký giấy ủy quyền là Export Manager không có tên trong đăng ký kinh doanh mà không kèm Power of Attorney.',
      'Thiếu chữ ký xác nhận của cả bên nhận ủy quyền nếu biểu mẫu yêu cầu.',
    ],
  },
  {
    id: 'legal-excipient',
    code: 'Pháp lý Tá dược',
    name: 'Giấy tờ pháp lý Tá dược, Vỏ nang & Công bố tiêu chuẩn nguyên liệu',
    applicableTo: 'Cả nội địa & nhập khẩu',
    legalBasis: 'Chương V NĐ 163/2025/NĐ-CP · TT 32/2026/TT-BYT',
    validity: 'Theo hiệu lực Giấy phép SX / Tiêu chuẩn Dược điển hiện hành.',
    mandatoryElements: [
      'Tiêu chuẩn chất lượng tá dược (theo USP/BP/EP/DĐVN hoặc TCCS) và Phiếu kiểm nghiệm (CoA) của nhà sản xuất tá dược.',
      'Tài liệu chứng minh nguồn gốc, công bố tá dược / giấy tờ pháp lý nhà sản xuất tá dược (như file "Giấy tờ pháp lý tá dược.pdf" trong hồ sơ Aboxal & "công bố tá dược.pdf" trong Hylafore 0,1%).',
      'Với tá dược có nguồn gốc động vật (Gelatin, Lactose, Magnesi stearat...): bắt buộc có cam kết không nhiễm BSE/TSE (bệnh bò điên)!',
    ],
    legalizationRule:
      'Bản sao có đóng dấu xác nhận của cơ sở sản xuất/cơ sở đăng ký; riêng cam kết BSE/TSE có chữ ký nhà sản xuất tá dược.',
    commonTraps: [
      'Quên cam kết BSE/TSE cho vỏ nang Gelatin hoặc tá dược Lactose/Stearat có nguồn gốc động vật.',
      'Dùng tá dược mới (novel excipient) lần đầu có mặt trong đường dùng (như thuốc tiêm/nhỏ mắt) nhưng thiếu dữ liệu an toàn theo ICH.',
    ],
  },
];
