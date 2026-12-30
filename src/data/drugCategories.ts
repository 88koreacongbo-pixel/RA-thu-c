export type DrugCategoryId =
  | 'tan-duoc'
  | 'co-truyen'
  | 'duoc-lieu'
  | 'sinh-pham';

export interface DrugCategory {
  id: DrugCategoryId;
  name: string;
  shortName: string;
  englishName: string;
  imageUrl?: string;
  authority: string;
  authorityShort: string;
  mainCircular: string;
  registrationCodePattern: string;
  dossierFormat: string;
  statutoryTimeline: string;
  tagline: string;
  definition: string;
  examples: string[];
  comparison: {
    agency: string;
    legalBasis: string;
    structure: string;
    regNumberFormat: string;
    beRequirement: string;
    clinicalRequirement: string;
    qualityFocus: string;
    stabilityRequirement: string;
    difficultyLevel: string;
  };
  keyDifferencesFromOthers: string[];
}

export const DRUG_CATEGORIES: DrugCategory[] = [
  {
    id: 'tan-duoc',
    name: 'Thuốc Tân dược (Thuốc Hóa dược)',
    shortName: 'Tân dược',
    englishName: 'Chemical Drugs (New & Generic)',
    imageUrl: './src/assets/images/cat_modern_drug_1797395824486.jpg',
    authority: 'Cục Quản lý Dược (DAV) — Bộ Y tế',
    authorityShort: 'Cục Quản lý Dược (DAV)',
    mainCircular: 'TT 12/2025/TT-BYT & TT 32/2026/TT-BYT',
    registrationCodePattern: 'VD-XXXXX-XX (Nội) · VN-XXXXX-XX (Ngoại) · 893... (mã số mới)',
    dossierFormat: 'ACTD (4 phần: I, II, III, IV) hoặc ICH-CTD',
    statutoryTimeline: '12 tháng (Cấp mới) · 03 tháng (Gia hạn/TĐBS)',
    tagline: 'Thuốc chứa dược chất hóa học đã xác định rõ thành phần, công thức phân tử và độ tinh khiết.',
    definition:
      'Gồm 2 nhánh lớn: (1) Thuốc hóa dược mới (New Chemical Entity - NCE, chứa hoạt chất mới hoặc phối hợp mới lần đầu đăng ký) và (2) Thuốc Generic (thuốc tương đương với biệt dược gốc đã hết bảo hộ độc quyền — chiếm >85% hồ sơ tại Việt Nam).',
    examples: [
      'Paracetamol 500mg viên nén (Generic)',
      'Amoxicillin + Acid Clavulanic 875/125mg (Generic cần BE)',
      'Metformin HCl 500mg phóng thích kéo dài (Cần BE)',
      'Thuốc ức chế SGLT2 mới lần đầu đăng ký (Thuốc mới NCE)',
    ],
    comparison: {
      agency: 'Cục Quản lý Dược (DAV)',
      legalBasis: 'Luật Dược 2016/2024, NĐ 163/2025, TT 12/2025 & TT 32/2026/TT-BYT',
      structure: 'Chuẩn ACTD (Phần I: Hành chính, II: Chất lượng, III: Tiền lâm sàng, IV: Lâm sàng) hoặc ICH-CTD',
      regNumberFormat: 'Trong nước: VD- / 893100... · Nước ngoài: VN- / mã nước...',
      beRequirement: 'Bắt buộc thử BE in vivo nếu hoạt chất thuộc Danh mục TT 07/2022/TT-BYT (trừ khi chứng minh miễn BE theo BCS I/III)',
      clinicalRequirement: 'Thuốc mới: bắt buộc đủ Phần III & IV (Phase I–III). Thuốc Generic: miễn Phần III & IV (tham chiếu thuốc gốc)',
      qualityFocus: 'Cực kỳ khắt khe: nguồn API (DMF/CEP), tạp chất liên quan, Nitrosamine, thẩm định quy trình SX & phương pháp phân tích',
      stabilityRequirement: 'Độ ổn định vùng khí hậu IVb (30°C ± 2°C / 75% RH ± 5%), tối thiểu 6–12 tháng dài hạn + 6 tháng lão hóa cấp tốc trên 2–3 lô',
      difficultyLevel: 'Cao về kỹ thuật hóa lý & kiểm nghiệm (Phần II ACTD chiếm >60% công văn bổ sung)',
    },
    keyDifferencesFromOthers: [
      'Bắt buộc tuân thủ chuẩn ACTD quốc tế (hoặc ICH-CTD), không dùng khung hồ sơ của thuốc cổ truyền.',
      'Thuốc Generic được miễn thử lâm sàng nhưng phải đối mặt với hàng rào Tương đương sinh học (BE) và kiểm soát tạp chất rất chặt.',
      'Cơ chế tham chiếu/thừa nhận kết quả thẩm định từ cơ quan SRA (FDA, EMA, PMDA, TGA...) áp dụng mạnh cho thuốc mới nhập khẩu.',
    ],
  },
  {
    id: 'co-truyen',
    name: 'Thuốc Cổ truyền & Vị thuốc Cổ truyền',
    shortName: 'Thuốc cổ truyền',
    englishName: 'Traditional Medicine & Processed Herbs',
    imageUrl: './src/assets/images/cat_traditional_medicine_1797395824956.jpg',
    authority: 'Cục Quản lý Y, Dược cổ truyền (TMM) — Bộ Y tế',
    authorityShort: 'Cục QLYDCT (TMM)',
    mainCircular: 'TT 29/2025/TT-BYT (thay thế TT 21/2018 & 39/2021)',
    registrationCodePattern: 'TCT-XXXXX-XX (Nội) · VNCT-XXXXX-XX (Ngoại) · VCT- · DL-',
    dossierFormat: 'Cấu trúc riêng TT 29/2025 (Hồ sơ Hành chính + Hồ sơ Kỹ thuật)',
    statutoryTimeline: '12 tháng (Cấp mới) · 03–06 tháng (Gia hạn/TĐBS)',
    tagline: 'Thuốc phối ngũ theo lý luận và phương pháp của Y học cổ truyền (Quân - Thần - Tá - Sứ).',
    definition:
      'Thuốc có thành phần dược liệu được chế biến, bào chế hoặc phối ngũ theo lý luận và phương pháp của y học cổ truyền hoặc theo kinh nghiệm dân gian thành chế phẩm có dạng bào chế truyền thống (hoàn, tán, cao, đơn) hoặc hiện đại (viên nang, viên nén, siro).',
    examples: [
      'Bài thuốc cổ phương: Lục vị địa hoàng hoàn, Bát vị hoàn',
      'Thuốc cổ truyền dạng hiện đại: Viên nang Hoạt huyết dưỡng não (theo công năng YHCT)',
      'Vị thuốc cổ truyền đã bào chế (Đương quy tửu chích, Cam thảo trích mật)',
      'Bài thuốc gia truyền đã được Sở Y tế công nhận',
    ],
    comparison: {
      agency: 'Cục Quản lý Y, Dược cổ truyền (TMM)',
      legalBasis: 'Luật Dược 2016/2024, NĐ 163/2025, TT 29/2025/TT-BYT',
      structure: 'Trang bìa + Mục lục → Phần I: Hồ sơ hành chính → Phần II: Hồ sơ kỹ thuật (Chất lượng, An toàn, Hiệu quả)',
      regNumberFormat: 'TCT- (Nội), VNCT- (Ngoại), VCT- (Vị thuốc CT), DL- (Dược liệu)',
      beRequirement: 'Không áp dụng yêu cầu thử Tương đương sinh học (BE) như thuốc tân dược',
      clinicalRequirement: 'Miễn thử lâm sàng nếu là bài thuốc cổ phương kinh điển (Hải Thượng Lãn Ông, Tuệ Tĩnh, Dược điển) hoặc tương tự thuốc cấp SĐK trước 01/01/2017. Công thức mới bắt buộc thử độc tính & lâm sàng',
      qualityFocus: 'Nguồn gốc dược liệu hợp pháp, kiểm soát cao bán thành phẩm, định tính sắc ký lớp mỏng (TLC/HPLC), giới hạn kim loại nặng, nấm mốc, aflatoxin',
      stabilityRequirement: 'Theo dõi độ ổn định trên tối thiểu 02 lô sản xuất ở điều kiện vùng IVb (30°C/75% RH) tương ứng với dạng bào chế (hoàn, cao, viên nang...)',
      difficultyLevel: 'Khó ở khâu chứng minh căn cứ bài thuốc y văn, chỉ định YHCT và nguồn gốc cao/dược liệu',
    },
    keyDifferencesFromOthers: [
      'Cơ quan tiếp nhận và thẩm định hoàn toàn khác Tân dược: nộp tại Cục Quản lý Y, Dược cổ truyền, không phải Cục Quản lý Dược.',
      'Chỉ định ghi theo ngôn ngữ công năng, chủ trị của Y học cổ truyền (bổ khí huyết, hoạt huyết hóa ứ...), không tự ý ghi chỉ định bệnh lý Tây y nếu không thử lâm sàng.',
      'Yêu cầu chứng minh nguồn gốc dược liệu, nhà sản xuất bán thành phẩm cao dược liệu và GMP thuốc cổ truyền.',
    ],
  },
  {
    id: 'duoc-lieu',
    name: 'Thuốc Dược liệu',
    shortName: 'Thuốc dược liệu',
    englishName: 'Herbal Medicines (Modern Phytotherapy)',
    authority: 'Cục Quản lý Dược (DAV) — Bộ Y tế',
    authorityShort: 'Cục Quản lý Dược (DAV)',
    mainCircular: 'TT 12/2025/TT-BYT & TT 32/2026/TT-BYT',
    registrationCodePattern: 'VD- / VN- (Quản lý chung hệ thống Cục QLD)',
    dossierFormat: 'ACTD rút gọn/điều chỉnh cho thuốc dược liệu',
    statutoryTimeline: '12 tháng (Cấp mới) · 03 tháng (Gia hạn/TĐBS)',
    tagline: 'Thuốc có thành phần từ dược liệu, tác dụng dựa trên bằng chứng khoa học hiện đại (không theo lý luận YHCT).',
    definition:
      'Rất nhiều người mới nhầm lẫn Thuốc Dược liệu với Thuốc Cổ truyền! Điểm cốt lõi: Thuốc dược liệu chứa dịch chiết chuẩn hóa hoặc dược liệu có tác dụng điều trị được chứng minh bằng nghiên cứu dược lý/lâm sàng hiện đại (ví dụ: Cao khô lá Bạch quả Ginkgo biloba chuẩn hóa 24% flavonoid, Cao lá Thường xuân Hedera helix).',
    examples: [
      'Viên nén chứa Cao khô lá Bạch quả (Ginkgo biloba) chuẩn hóa',
      'Siro ho chứa Cao khô lá Thường xuân (Hedera helix)',
      'Viên nang Silymarin chiết xuất từ cây Kế sữa (Carduus marianus)',
      'Thuốc bôi chứa chiết xuất Rau má (Centella asiatica) chuẩn hóa',
    ],
    comparison: {
      agency: 'Cục Quản lý Dược (DAV) — cùng Cục với Tân dược!',
      legalBasis: 'Luật Dược 2016/2024, TT 12/2025 & TT 32/2026/TT-BYT',
      structure: 'Hồ sơ theo chuẩn ACTD (có điều chỉnh mục Chất lượng cho dược liệu & dịch chiết chuẩn hóa)',
      regNumberFormat: 'Hệ thống số đăng ký của Cục Quản lý Dược (VD/VN hoặc mã số chuẩn hóa)',
      beRequirement: 'Không áp dụng thử BE thông thường (trừ trường hợp đặc biệt có hoạt chất tinh khiết hóa học)',
      clinicalRequirement: 'Chứng minh bằng tài liệu y văn hiện đại (WHO Monographs, EMA HMPC, Ủy ban E Đức) hoặc dữ liệu thử lâm sàng nếu là phối hợp mới',
      qualityFocus: 'Chuẩn hóa hàm lượng hoạt chất đánh dấu (marker compound), tỷ lệ chiết DER (ví dụ 35–67:1), dung môi tồn dư, thuốc BVTV, kim loại nặng',
      stabilityRequirement: 'Độ ổn định dài hạn và cấp tốc tại 30°C/75% RH; phải theo dõi độ ổn định của hàm lượng hoạt chất đánh dấu theo thời gian',
      difficultyLevel: 'Trung bình–Cao: khó ở khâu phân định ranh giới với thuốc cổ truyền và chuẩn hóa hồ sơ cao chiết',
    },
    keyDifferencesFromOthers: [
      'Tuy làm từ cây cỏ giống Thuốc cổ truyền nhưng nộp tại Cục Quản lý Dược (DAV) và theo Thông tư 12/2025 & 32/2026, KHÔNG theo TT 29/2025.',
      'Chỉ định được ghi theo y học hiện đại (ví dụ: "Điều trị rối loạn tuần hoàn não", "Long đờm trong viêm đường hô hấp cấp").',
      'Phải chứng minh tiêu chuẩn cao chiết chuẩn hóa (DER, dung môi chiết, hàm lượng hoạt chất chính) chặt chẽ hơn nhiều so với thuốc cổ truyền.',
    ],
  },
  {
    id: 'sinh-pham',
    name: 'Sinh phẩm & Vắc-xin',
    shortName: 'Sinh phẩm & Vắc-xin',
    englishName: 'Biologics, Biosimilars & Vaccines',
    imageUrl: './src/assets/images/cat_biologics_vaccine_1797395826237.jpg',
    authority: 'Cục Quản lý Dược (DAV) + Viện Kiểm định Quốc gia Vắc-xin (NICVB)',
    authorityShort: 'Cục QLD (DAV) & NICVB',
    mainCircular: 'TT 12/2025/TT-BYT, TT 32/2026/TT-BYT & TT 29/2018 (GCP)',
    registrationCodePattern: 'QLSP- / QLVX- (Nội) · SP- / VX- (Ngoại)',
    dossierFormat: 'ACTD / ICH-CTD đầy đủ 4 phần (đặc biệt nặng Phần II, III, IV)',
    statutoryTimeline: '12 tháng (hoặc rút gọn theo cơ chế tham chiếu SRA/WHO-PQ)',
    tagline: 'Thuốc sản xuất bằng công nghệ sinh học (kháng thể đơn dòng, insulin, vắc-xin) có cấu trúc phân tử lớn và phức tạp.',
    definition:
      'Thuốc có nguồn gốc sinh học được sản xuất từ tế bào sống, vi sinh vật hoặc công nghệ DNA tái tổ hợp. Gồm Vắc-xin, Sinh phẩm tham chiếu (Originator Biologics) và Sinh phẩm tương tự (Biosimilars).',
    examples: [
      'Vắc-xin phòng HPV, Vắc-xin cúm mùa, Vắc-xin 6 trong 1',
      'Insulin glargine / Insulin aspart tái tổ hợp',
      'Kháng thể đơn dòng điều trị ung thư (Trastuzumab, Bevacizumab, Pembrolizumab)',
      'Erythropoietin tái tổ hợp (Sinh phẩm tương tự - Biosimilar)',
    ],
    comparison: {
      agency: 'Cục Quản lý Dược (DAV) — kèm kiểm định mẫu tại Viện NICVB',
      legalBasis: 'Luật Dược 2016/2024, TT 12/2025 & TT 32/2026/TT-BYT, hướng dẫn WHO/EMA',
      structure: 'ACTD hoặc ICH-CTD toàn phần, bổ sung tài liệu ngân hàng tế bào (MCB/WCB), an toàn virus, dây chuyền lạnh',
      regNumberFormat: 'QLVX- / QLVX-H... (Vắc-xin) · QLSP- / SP-... (Sinh phẩm)',
      beRequirement: 'Không làm BE kiểu tân dược; với Biosimilar bắt buộc nghiên cứu tương đồng (Comparability exercise) về chất lượng, tiền lâm sàng và lâm sàng',
      clinicalRequirement: 'Yêu cầu dữ liệu lâm sàng đầy đủ (tính sinh miễn dịch, an toàn, hiệu lực). Vắc-xin thường cần dữ liệu trên quần thể châu Á/Việt Nam hoặc cơ chế WHO-PQ/SRA',
      qualityFocus: 'Kiểm soát ngân hàng tế bào gốc (MCB/WCB), loại bỏ virus ngoại lai, cấu trúc bậc 2–3–4, độ đồng nhất glycan, kiểm định xuất xưởng từng lô (Lot Release)',
      stabilityRequirement: 'Độ ổn định chuỗi lạnh (2°C–8°C hoặc -20°C/-70°C), độ ổn định sau khi mở nắp/hoàn nguyên và nghiên cứu dao động nhiệt độ vận chuyển',
      difficultyLevel: 'Cao nhất trong tất cả các nhóm thuốc — đòi hỏi đội ngũ chuyên gia sinh học phân tử & lâm sàng',
    },
    keyDifferencesFromOthers: [
      'Không tồn tại khái niệm "Generic sinh phẩm": bản sao của sinh phẩm gọi là Sinh phẩm tương tự (Biosimilar) và vẫn phải thử lâm sàng chứng minh tương đồng.',
      'Bắt buộc đánh giá tính an toàn virus (viral clearance), ngân hàng tế bào (MCB/WCB) và quản lý dây chuyền lạnh (Cold Chain).',
      'Vắc-xin phải nộp mẫu kiểm định tại Viện Kiểm định Quốc gia Vắc-xin và Sinh phẩm y tế (NICVB) và chịu kiểm soát xuất xưởng từng lô khi lưu hành.',
    ],
  },
];

export interface ProcedureType {
  id: string;
  code: string;
  name: string;
  timeline: string;
  reviewType: string;
  riskTag: string;
  description: string;
  examples: string[];
  criticalRule: string;
}

export const PROCEDURE_TYPES: ProcedureType[] = [
  {
    id: 'cap-moi',
    code: 'CẤP MỚI',
    name: 'Đăng ký cấp mới GĐKLH',
    timeline: 'Tối đa 12 tháng',
    reviewType: 'Thẩm định toàn diện qua Tiểu ban chuyên gia & Hội đồng tư vấn',
    riskTag: 'Hồ sơ đầy đủ nhất',
    description:
      'Áp dụng cho thuốc chưa từng có số đăng ký tại Việt Nam, hoặc thuốc đã có SĐK nhưng thay đổi lớn đến mức bắt buộc đăng ký mới (thay đổi hoạt chất, hàm lượng, dạng bào chế, đường dùng, hoặc chuyển từ nhập khẩu sang gia công/chuyển giao công nghệ mới hoàn toàn).',
    examples: [
      'Thuốc mới lần đầu ra mắt thị trường Việt Nam',
      'Thuốc Generic mới phát triển của nhà máy',
      'Thuốc đã có SĐK nhưng thay đổi dạng bào chế từ viên nén sang viên nang',
    ],
    criticalRule:
      'Hiệu lực GĐKLH cấp mới thông thường là 05 năm (hoặc 03 năm với thuốc mới cần tiếp tục theo dõi an toàn/hiệu quả).',
  },
  {
    id: 'gia-han',
    code: 'GIA HẠN',
    name: 'Gia hạn Giấy đăng ký lưu hành',
    timeline: 'Tối đa 03 tháng',
    reviewType: 'Thẩm định rút gọn (tập trung hành chính, GMP, báo cáo an toàn PSUR/lưu hành)',
    riskTag: 'Nộp trước 12 tháng trước khi hết hạn',
    description:
      'Thực hiện trước khi GĐKLH hiện tại hết hiệu lực (trong vòng 12 tháng trước ngày hết hạn). Theo Luật Dược sửa đổi 44/2024/QH15, nếu đã nộp hồ sơ gia hạn đúng quy định mà cơ quan quản lý chưa kịp cấp kết quả thì SĐK cũ được tiếp tục sử dụng cho đến khi có thông báo mới.',
    examples: [
      'Thuốc có SĐK sắp hết hạn 5 năm, không thay đổi công thức và chất lượng',
      'Gia hạn kèm cập nhật báo cáo lưu hành và cảnh giác dược 5 năm gần nhất',
    ],
    criticalRule:
      'Tuyệt đối không để quá ngày hết hạn SĐK mới nộp hồ sơ gia hạn! Nếu nộp trễ dù 1 ngày, thuốc mất quyền gia hạn và buộc phải làm hồ sơ Cấp mới lại từ đầu (mất 12+ tháng).',
  },
  {
    id: 'mav',
    code: 'MaV',
    name: 'Thay đổi lớn (Major Variation)',
    timeline: 'Tối đa 03 tháng',
    reviewType: 'Bắt buộc thẩm định chuyên gia & phê duyệt trước khi thực hiện',
    riskTag: 'Ảnh hưởng trực tiếp Chất lượng / An toàn / Hiệu quả',
    description:
      'Các thay đổi sau cấp phép có tác động đáng kể đến đặc tính chất lượng, độ an toàn hoặc hiệu quả điều trị của thuốc (quy định tại Phụ lục II Thông tư 12/2025 & 32/2026/TT-BYT). Doanh nghiệp CHỈ ĐƯỢC áp dụng sau khi có công văn phê duyệt.',
    examples: [
      'Bổ sung chỉ định điều trị mới hoặc thay đổi liều dùng, đối tượng bệnh nhân',
      'Thay đổi địa điểm sản xuất thành phẩm (đổi nhà máy sản xuất)',
      'Thay đổi nhà sản xuất hoạt chất (API) không có CEP hoặc thay đổi quy trình tổng hợp API',
      'Thay đổi thành phần tá dược ảnh hưởng đến giải phóng dược chất hoặc tăng hạn dùng thuốc',
    ],
    criticalRule:
      'Nếu thuốc thuộc danh mục BE mà thực hiện MaV (ví dụ đổi địa điểm sản xuất hoặc thay đổi công thức tá dược lớn), có thể phải nộp bổ sung dữ liệu độ hòa tan hoặc thử lại BE!',
  },
  {
    id: 'miv-pa',
    code: 'MiV-PA',
    name: 'Thay đổi nhỏ cần phê duyệt trước',
    timeline: 'Tối đa 03 tháng',
    reviewType: 'Cần phê duyệt của Cục trước khi triển khai áp dụng',
    riskTag: 'Ảnh hưởng mức độ vừa',
    description:
      'Thay đổi nhỏ (Minor Variation — Prior Approval) có mức độ tác động ít hơn MaV nhưng vẫn cần cơ quan quản lý rà soát và cấp văn bản đồng ý trước khi doanh nghiệp sản xuất/nhập khẩu theo thay đổi mới.',
    examples: [
      'Thay đổi tên thuốc thương mại (nhưng giữ nguyên công thức, tiêu chuẩn)',
      'Thay đổi quy cách đóng gói (thêm hộp 100 viên bên cạnh hộp 30 viên) có thay đổi kích cỡ bao bì tiếp xúc trực tiếp',
      'Thắt chặt hoặc cập nhật tiêu chuẩn chất lượng, phương pháp phân tích',
      'Thay đổi điều kiện bảo quản hoặc cập nhật nội dung an toàn trên tờ HDSD',
    ],
    criticalRule:
      'Nhầm lẫn giữa MiV-PA và MiV-N (tự ý triển khai khi chưa được phê duyệt) là vi phạm hành chính nghiêm trọng khi hậu kiểm.',
  },
  {
    id: 'miv-n',
    code: 'MiV-N',
    name: 'Thay đổi nhỏ chỉ yêu cầu thông báo',
    timeline: 'Thực hiện ngay sau khi nộp thông báo',
    reviewType: 'Không qua thẩm định chuyên gia — Cục tiếp nhận & công bố',
    riskTag: 'Hậu kiểm — Tự chịu trách nhiệm',
    description:
      'Thay đổi hành chính hoặc kỹ thuật rất nhỏ (Minor Variation — Notification) hầu như không ảnh hưởng tới chất lượng, an toàn và hiệu quả của thuốc. Cơ sở đăng ký gửi thông báo lên hệ thống và chịu hoàn toàn trách nhiệm về tính chính xác.',
    examples: [
      'Thay đổi tên hoặc địa chỉ cơ sở đăng ký / cơ sở sản xuất (nhưng KHÔNG thay đổi địa điểm vật lý của nhà máy)',
      'Thay đổi thiết kế màu sắc, bố cục mỹ thuật bao bì ngoài nhưng giữ nguyên 100% nội dung chữ đã duyệt',
      'Cập nhật tiêu chuẩn theo phiên bản mới nhất của Dược điển (USP, BP, EP, DĐVN) cùng chỉ tiêu tương đương',
      'Xóa bớt một quy cách đóng gói đã được cấp phép',
    ],
    criticalRule:
      'Dù không thẩm định trước, Cục vẫn hậu kiểm! Nếu doanh nghiệp phân loại sai (đáng lẽ là MiV-PA hoặc MaV nhưng cố nộp vào MiV-N), Cục sẽ ra văn bản thu hồi thông báo và yêu cầu nộp lại đúng loại.',
  },
];
