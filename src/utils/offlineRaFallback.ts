import { REGULATIONS } from '../data/regulations';
import { DRUG_CATEGORIES, PROCEDURE_TYPES } from '../data/drugCategories';
import { SUPPLEMENTATION_CASES } from '../data/supplementationCases';
import { RA_GLOSSARY } from '../data/learningAndQuiz';

export interface DossierFinding {
  severity: 'nguy-co-cao' | 'can-luu-y' | 'dat-yeu-cau';
  section: string;
  issue: string;
  whyItMatters: string;
  howToFix: string;
}

export interface DossierAnalysisResult {
  summary: string;
  classification: {
    drugGroup: string;
    receivingAgency: string;
    applicableCirculars: string;
    dossierStructure: string;
  };
  readinessLevel: string;
  findings: DossierFinding[];
  teachingLesson: string[];
  suggestedQuestions: string[];
}

export interface SampleDossierPreset {
  id: string;
  title: string;
  tag: string;
  content: string;
  userNote: string;
}

export const SAMPLE_DOSSIER_PRESETS: SampleDossierPreset[] = [
  {
    id: 'preset-tan-duoc-nk',
    title: 'Mẫu 1: Thuốc viên nén Metformin HCl 500mg nhập khẩu từ Châu Âu',
    tag: 'Tân dược Generic · Nhập khẩu',
    userNote:
      'Đây là tóm tắt hồ sơ dự kiến nộp cấp mới của nhà máy đối tác tại Đức. Nhờ kiểm tra giúp có thiếu sót gì không.',
    content: `TÊN THUỐC: GLUCOTABS 500mg
DẠNG BÀO CHẾ: Viên nén bao phim
HOẠT CHẤT: Metformin hydrochlorid 500mg
NHÀ SẢN XUẤT: EuroPharm GmbH (Đức - EU-GMP)
HỒ SƠ HÀNH CHÍNH (PHẦN I):
- Đơn đăng ký: nộp theo mẫu phụ lục Thông tư 08/2022/TT-BYT.
- CPP: Cấp bởi cơ quan Đức năm 2022 (đã quá 26 tháng), ô "Actually on the market" đánh dấu Yes, chưa hợp pháp hóa lãnh sự.
- Nhãn hộp dự kiến: Ghi "GLUCOTABS 500mg - Viên nén bao phim - Thuốc điều trị tiểu đường". Chưa gắn ký hiệu Rx trên góc trái tên thuốc. Điều kiện bảo quản ghi "Nơi khô ráo, thoáng mát".
HỒ SƠ CHẤT LƯỢNG (PHẦN II ACTD):
- Nguyên liệu API: có CEP còn hiệu lực, chưa có báo cáo đánh giá nguy cơ tạp chất Nitrosamine.
- Độ ổn định (II.P8): Nộp dữ liệu 24 tháng dài hạn ở điều kiện 25°C / 60% RH (vùng II), đề xuất hạn dùng 36 tháng ở nhiệt độ thường Việt Nam.
PHẦN IV (LÂM SÀNG / BE):
- Không nộp báo cáo Tương đương sinh học (BE) do cho rằng Metformin là thuốc lâu năm.`,
  },
  {
    id: 'preset-co-truyen',
    title: 'Mẫu 2: Viên nang cứng Hoạt Huyết An Thần (Thuốc cổ truyền trong nước)',
    tag: 'Thuốc cổ truyền · Trong nước',
    userNote:
      'Nhà máy định nộp bài thuốc này diện miễn thử lâm sàng. Xin phân tích xem cách viết chỉ định và hồ sơ cao có ổn không.',
    content: `TÊN THUỐC: VIÊN NANG HOẠT HUYẾT AN THẦN
CÔNG THỨC BÀO CHẾ CHO 1 VIÊN:
- Cao khô hỗn hợp dược liệu (Đương quy, Xuyên khung, Bạch thược, Thục địa, Đan sâm, Viễn chí): 350mg (mua cao khô bán thành phẩm từ Công ty Chiết xuất miền Bắc, chỉ kèm phiếu báo giá, chưa lấy giấy GMP của nhà sản xuất cao).
- Vỏ nang cứng gelatin: 1 vỏ.
CHỈ ĐỊNH TRÊN NHÃN DỰ KIẾN:
"Điều trị thiếu máu não mãn tính, phòng ngừa đột quỵ não và tăng huyết áp độ 1."
TIÊU CHUẨN CƠ SỞ (TCCS):
- Định tính: Mới chỉ làm sắc ký lớp mỏng (TLC) cho 1 vị Cam thảo/Đương quy, chưa chụp ảnh bản mỏng đối chiếu mẫu âm tính (mẫu trắng).
- Dữ liệu độ ổn định: Theo dõi 01 lô ở 30°C / 75% RH trong 6 tháng.`,
  },
  {
    id: 'preset-cong-van-bs',
    title: 'Mẫu 3: Trích đoạn Công văn yêu cầu bổ sung hồ sơ (tình huống thực tế)',
    tag: 'Công văn bổ sung · Cục QLD',
    userNote:
      'Em mới nhận công văn này từ Cục Quản lý Dược, nhờ thầy/cô giải thích từng ý để em biết đường hỏi nhà máy và trả lời.',
    content: `CỤC QUẢN LÝ DƯỢC — THÔNG BÁO SỬA ĐỔI, BỔ SUNG HỒ SƠ ĐĂNG KÝ THUỐC
Ngày ký công văn: 10/11/2026.
1. Phần I (Nhãn & HDSD): Bổ sung cập nhật cảnh báo về nguy cơ nhiễm toan lactic theo công văn cảnh giác dược mới nhất; sửa thống nhất địa chỉ nhà máy sản xuất giữa Đơn đăng ký và Giấy phép GMP.
2. Phần II.S (Dược chất): Bổ sung báo cáo đánh giá nguy cơ tạp chất Nitrosamine của nhà sản xuất API và kết quả kiểm nghiệm LC-MS/MS nếu có nguy cơ.
3. Phần II.P5 (Kiểm nghiệm thành phẩm): Tiêu chuẩn cơ sở đang áp dụng chuyên luận USP 40 đã cũ, đề nghị cập nhật theo USP hiện hành (bổ sung giới hạn tạp chất liên quan) và nộp sắc ký đồ HPLC gốc của báo cáo thẩm định độ đặc hiệu (phân hủy cưỡng bức).`,
  },
];

function includesAny(haystack: string, keywords: string[]): boolean {
  return keywords.some((kw) => haystack.includes(kw));
}

/**
 * Bộ phân tích đối chiếu nội bộ (hoạt động 100% offline không cần API)
 * Dùng khi API hết hạn mức (429), chưa cấu hình key, hoặc người dùng bật chế độ tiết kiệm API.
 */
export function analyzeDossierLocally(params: {
  title: string;
  textContent: string;
  userNote?: string;
  hasBinaryFile?: boolean;
}): DossierAnalysisResult {
  const combined = `${params.title}\n${params.textContent}\n${params.userNote ?? ''}`.toLowerCase();

  const isSupplementationNotice = includesAny(combined, [
    'công văn',
    'thông báo sửa đổi',
    'bổ sung hồ sơ',
    'đề nghị bổ sung',
    'đề nghị giải trình',
  ]);
  const isTraditional = includesAny(combined, [
    'cổ truyền',
    'cổ phương',
    'vị thuốc',
    'y học cổ truyền',
    'yhct',
    'công năng',
    'chủ trị',
    'đương quy',
    'xuyên khung',
    'thục địa',
    'hoàn',
    'tct-',
    'vnct-',
    '29/2025',
  ]);
  const isHerbalModern =
    !isTraditional &&
    includesAny(combined, [
      'dược liệu',
      'bạch quả',
      'ginkgo',
      'thường xuân',
      'silymarin',
      'cao khô lá',
      'der',
      'chuẩn hóa',
    ]);
  const isBiologic = includesAny(combined, [
    'sinh phẩm',
    'vắc-xin',
    'vaccine',
    'kháng thể đơn dòng',
    'biosimilar',
    'insulin',
    'tái tổ hợp',
    'mcb',
    'wcb',
    'nicvb',
  ]);

  let drugGroup = 'Thuốc Tân dược (Hóa dược)';
  let receivingAgency = 'Cục Quản lý Dược (DAV) — Bộ Y tế';
  let applicableCirculars =
    'Luật Dược 44/2024/QH15 · NĐ 163/2025/NĐ-CP · TT 12/2025/TT-BYT & TT 32/2026/TT-BYT · TT 01/2018 & 23/2023/TT-BYT';
  let dossierStructure = 'Chuẩn Hồ sơ kỹ thuật chung ASEAN (ACTD) 4 phần (I, II, III, IV)';

  if (isTraditional) {
    drugGroup = 'Thuốc Cổ truyền / Vị thuốc cổ truyền';
    receivingAgency = 'Cục Quản lý Y, Dược cổ truyền (TMM) — Bộ Y tế';
    applicableCirculars =
      'Luật Dược 44/2024/QH15 · NĐ 163/2025/NĐ-CP · TT 29/2025/TT-BYT · TT 01/2018 & 23/2023/TT-BYT';
    dossierStructure =
      'Cấu trúc riêng Thông tư 29/2025/TT-BYT: Trang bìa & Mục lục → Phần Hành chính → Phần Kỹ thuật';
  } else if (isHerbalModern) {
    drugGroup = 'Thuốc Dược liệu (Chiết xuất chuẩn hóa)';
    receivingAgency = 'Cục Quản lý Dược (DAV) — Bộ Y tế (KHÔNG nộp Cục QLYDCT)';
    applicableCirculars =
      'TT 12/2025/TT-BYT & TT 32/2026/TT-BYT · TT 01/2018 & 23/2023/TT-BYT';
    dossierStructure = 'Chuẩn ACTD điều chỉnh cho thuốc dược liệu (trọng tâm chuẩn hóa cao chiết & y văn hiện đại)';
  } else if (isBiologic) {
    drugGroup = 'Sinh phẩm / Biosimilar / Vắc-xin';
    receivingAgency = 'Cục Quản lý Dược (DAV) + Kiểm định mẫu tại Viện NICVB';
    applicableCirculars =
      'TT 12/2025/TT-BYT & TT 32/2026/TT-BYT · TT 29/2018/TT-BYT (GCP)';
    dossierStructure = 'ACTD / ICH-CTD toàn phần 4 phần (kèm hồ sơ MCB/WCB, an toàn virus, chuỗi lạnh)';
  }

  const findings: DossierFinding[] = [];

  if (params.hasBinaryFile && params.textContent.trim().length < 40) {
    findings.push({
      severity: 'can-luu-y',
      section: 'Đọc tệp đính kèm (Chế độ nội bộ)',
      issue:
        'Bạn đã tải lên tệp PDF/Ảnh và hiện đang chạy ở Chế độ tra cứu nội bộ (không gọi AI đa phương thức nên chưa đọc được chữ bên trong ảnh/PDF).',
      whyItMatters:
        'Các tệp PDF scan hoặc ảnh chụp nhãn cần AI thị giác để trích xuất nội dung trực tiếp.',
      howToFix:
        'Hãy copy đoạn văn bản trong hồ sơ dán vào ô nội dung bên dưới hoặc chờ hết thời gian hồi phục API rồi bấm "Phân tích lại bằng AI".',
    });
  }

  // Rule 1: Old circular 08/2022 or 21/2018
  if (includesAny(combined, ['08/2022', '21/2018', '39/2021'])) {
    findings.push({
      severity: 'nguy-co-cao',
      section: 'Phần I — Biểu mẫu hành chính',
      issue:
        'Hồ sơ vẫn trích dẫn hoặc dùng biểu mẫu của Thông tư cũ (08/2022/TT-BYT hoặc 21/2018/TT-BYT).',
      whyItMatters:
        'Từ 01/07/2025 và 01/10/2026, các Thông tư cũ đã hết hiệu lực và bị thay thế bởi TT 12/2025, TT 32/2026/TT-BYT (Tân dược/DL/SP) và TT 29/2025/TT-BYT (Thuốc cổ truyền).',
      howToFix:
        'Chuyển toàn bộ Đơn đăng ký, Mục lục và bảng kê sang bộ biểu mẫu Phụ lục mới nhất của Thông tư đang có hiệu lực.',
    });
  }

  // Rule 2: Stability Zone II vs IVb
  if (
    includesAny(combined, ['25°c', '25 độ', 'vùng ii', '60% rh']) &&
    !includesAny(combined, ['30°c', 'vùng ivb', '75% rh'])
  ) {
    findings.push({
      severity: 'nguy-co-cao',
      section: 'Phần II.P8 — Nghiên cứu độ ổn định',
      issue:
        'Dữ liệu độ ổn định mới chỉ thực hiện ở Vùng khí hậu II (25°C / 60% RH), thiếu dữ liệu Vùng IVb (30°C / 75% RH).',
      whyItMatters:
        'Việt Nam thuộc Vùng khí hậu IVb (nóng ẩm cao nhất). Nếu chỉ có số liệu 25°C mà xin bảo quản nhiệt độ thường (dưới 30°C), chuyên gia sẽ bác bỏ ngay.',
      howToFix:
        'Yêu cầu nhà máy bổ sung dữ liệu độ ổn định vùng IVb (30°C ± 2°C / 75% ± 5% RH) tối thiểu 6–12 tháng, hoặc hạ điều kiện bảo quản trên nhãn xuống "Dưới 25°C" kèm giải trình.',
    });
  }

  // Rule 3: Vague storage condition or missing Rx
  if (
    includesAny(combined, ['khô ráo, thoáng mát', 'nơi khô mát', 'chưa gắn ký hiệu rx', 'thiếu rx'])
  ) {
    findings.push({
      severity: 'nguy-co-cao',
      section: 'Phần I — Mẫu nhãn & Tờ HDSD',
      issue:
        'Lỗi ghi nhãn kinh điển: thiếu ký hiệu "Rx" (với thuốc kê đơn) hoặc ghi điều kiện bảo quản chung chung ("nơi khô ráo, thoáng mát").',
      whyItMatters:
        'Thông tư 01/2018 & 23/2023/TT-BYT bắt buộc thuốc kê đơn phải có "Rx" ở góc trên trái tên thuốc và phải ghi con số nhiệt độ bảo quản cụ thể khớp với hồ sơ độ ổn định.',
      howToFix:
        'Sửa mẫu nhãn bổ sung "Rx" + dòng "Thuốc kê đơn", và đổi bảo quản thành con số cụ thể như "Nơi khô, nhiệt độ dưới 30°C, tránh ánh sáng".',
    });
  }

  // Rule 4: CPP expired or missing legalization
  if (
    includesAny(combined, ['cpp']) &&
    includesAny(combined, ['24 tháng', '26 tháng', 'quá hạn', 'chưa hợp pháp hóa', 'no'])
  ) {
    findings.push({
      severity: 'nguy-co-cao',
      section: 'Phần I — Giấy chứng nhận sản phẩm dược (CPP)',
      issue:
        'CPP có dấu hiệu quá thời hạn 24 tháng, chưa hợp pháp hóa lãnh sự hoặc chưa xác nhận lưu hành thực tế.',
      whyItMatters:
        'CPP là chứng thư quốc tế chứng minh thuốc đang được phép bán và thực tế lưu hành tại nước xuất khẩu; nếu thiếu hợp pháp hóa (hoặc link QR xác thực chính thức) hồ sơ sẽ bị dừng ngay.',
      howToFix:
        'Xin cấp lại CPP mới theo mẫu WHO, đính kèm đầy đủ công thức/SmPC và hoàn tất hợp pháp hóa lãnh sự (hoặc kèm hướng dẫn tra cứu cổng điện tử chính thức nếu thuộc diện miễn).',
    });
  }

  // Rule 5: Nitrosamine
  if (
    includesAny(combined, ['nitrosamine', 'chưa có báo cáo đánh giá nguy cơ', 'api']) &&
    !isTraditional
  ) {
    findings.push({
      severity: 'nguy-co-cao',
      section: 'Phần II.S / II.P — Kiểm soát tạp chất Nitrosamine',
      issue:
        'Hồ sơ chưa đề cập hoặc đang bị yêu cầu bổ sung Báo cáo đánh giá nguy cơ tạp chất Nitrosamine (Step 1 / Step 2).',
      whyItMatters:
        'Cục Quản lý Dược siết cực chặt đánh giá Nitrosamine cho hầu hết thuốc hóa dược (nhất là Metformin, Sartan, thuốc chứa amin thứ cấp/bậc ba).',
      howToFix:
        'Thu thập Risk Assessment của nhà sản xuất API + đánh giá tổng thể thành phẩm từ nhà máy sản xuất; nếu có nguy cơ phải test khẳng định bằng LC-MS/MS.',
    });
  }

  // Rule 6: Bioequivalence (BE)
  if (
    includesAny(combined, ['metformin', 'amoxicillin', 'cefuroxim', 'atorvastatin', 'tương đương sinh học', 'không nộp báo cáo']) &&
    !isTraditional
  ) {
    findings.push({
      severity: 'nguy-co-cao',
      section: 'Phần IV — Dữ liệu Tương đương sinh học (BE)',
      issue:
        'Hoạt chất có khả năng thuộc Danh mục bắt buộc thử BE theo Thông tư 07/2022/TT-BYT nhưng hồ sơ chưa có báo cáo BE hoặc biện luận miễn BE hợp lệ.',
      whyItMatters:
        'Thuốc Generic tuy được miễn thử lâm sàng Phase I–III nhưng không được miễn BE nếu hoạt chất nằm trong danh mục quy định tại TT 07/2022.',
      howToFix:
        'Kiểm tra lại Danh mục TT 07/2022/TT-BYT theo đúng dạng bào chế & hàm lượng; triển khai thử BE in vivo tại trung tâm GCP/GLP hoặc lập hồ sơ miễn BE theo BCS (I/III) nếu đủ điều kiện.',
    });
  }

  // Rule 7: Traditional medicine pitfalls
  if (isTraditional) {
    if (includesAny(combined, ['tăng huyết áp', 'tiểu đường', 'đột quỵ', 'mãn tính', 'ung thư'])) {
      findings.push({
        severity: 'nguy-co-cao',
        section: 'Phần Hành chính — Nhãn & Công năng chủ trị YHCT',
        issue:
          'Sản phẩm Thuốc cổ truyền đang ghi chỉ định bệnh lý theo Tây y ("tăng huyết áp", "đột quỵ", "mãn tính"...) khi đăng ký diện miễn thử lâm sàng.',
        whyItMatters:
          'Theo Thông tư 29/2025/TT-BYT, thuốc cổ truyền miễn thử lâm sàng chỉ được ghi công năng, chủ trị theo lý luận Y học cổ truyền và y văn cổ phương.',
        howToFix:
          'Sửa lại công năng, chủ trị theo thuật ngữ YHCT (ví dụ: "Hoạt huyết hóa ứ, dưỡng huyết an thần...") kèm bản trích lục y văn cổ phương làm căn cứ.',
      });
    }
    if (includesAny(combined, ['cao khô', 'cao bán thành phẩm', 'chưa lấy giấy gmp', 'mua cao'])) {
      findings.push({
        severity: 'nguy-co-cao',
        section: 'Phần Pháp lý & Kỹ thuật — Bán thành phẩm cao dược liệu',
        issue:
          'Mua cao dược liệu bán thành phẩm từ đơn vị ngoài nhưng thiếu Giấy chứng nhận GMP, quy trình chiết xuất và TCCS của nhà sản xuất cao.',
        whyItMatters:
          'Thông tư 29/2025/TT-BYT yêu cầu minh bạch toàn bộ chuỗi nguồn gốc dược liệu, tá dược, vỏ nang và cao bán thành phẩm.',
        howToFix:
          'Bổ sung bản sao chứng nhận GMP thuốc cổ truyền của nhà sản xuất cao, quy trình chiết (dung môi, tỷ lệ DER), TCCS và Phiếu kiểm nghiệm lô cao.',
      });
    }
    if (includesAny(combined, ['tlc', 'mẫu trắng', '01 lô', '1 lô'])) {
      findings.push({
        severity: 'can-luu-y',
        section: 'Phần Kỹ thuật — TCCS & Độ ổn định thuốc cổ truyền',
        issue:
          'TCCS định tính quá ít vị thuốc / thiếu ảnh sắc ký TLC đối chiếu mẫu trắng, hoặc số lô theo dõi độ ổn định chưa đủ tối thiểu 02 lô.',
        whyItMatters:
          'Cục QLYDCT cần chứng minh độ đặc hiệu của phương pháp sắc ký (không bị nhiễu bởi tá dược hay vị khác) và độ ổn định lặp lại trên ít nhất 02 lô.',
        howToFix:
          'Bổ sung định tính TLC cho các vị Quân–Thần kèm ảnh sắc ký đủ 3 vết (thử – chuẩn – trắng) và hoàn thiện dữ liệu độ ổn định trên tối thiểu 02 lô ở 30°C/75% RH.',
      });
    }
  }

  // Rule 8: Outdated Pharmacopoeia & HPLC validation
  if (includesAny(combined, ['usp 40', 'dược điển cũ', 'sắc ký đồ', 'phân hủy cưỡng bức', 'tccs'])) {
    findings.push({
      severity: 'can-luu-y',
      section: 'Phần II.P5 — Tiêu chuẩn chất lượng & Thẩm định phương pháp',
      issue:
        'Tiêu chuẩn cơ sở dùng Dược điển phiên bản cũ hoặc báo cáo thẩm định HPLC thiếu sắc ký đồ gốc và dữ liệu phân hủy cưỡng bức.',
      whyItMatters:
        'TCCS phải bằng hoặc cao hơn Dược điển hiện hành, và báo cáo thẩm định phải kèm bằng chứng dữ liệu gốc (chromatogram) chứng minh độ tinh khiết pic.',
      howToFix:
        'Nâng cấp TCCS theo Dược điển mới nhất, bổ sung phép thử phân hủy cưỡng bức (acid/base/H2O2/nhiệt/ánh sáng) và xuất toàn bộ sắc ký đồ gốc có chữ ký QC.',
    });
  }

  if (isSupplementationNotice) {
    findings.push({
      severity: 'can-luu-y',
      section: 'Kỷ luật thời hạn công văn bổ sung',
      issue:
        'Đây là công văn yêu cầu sửa đổi, bổ sung — đồng hồ 06 tháng đã bắt đầu chạy kể từ ngày ký công văn.',
      whyItMatters:
        'Cơ sở chỉ có tối đa 06 tháng (và tối đa 02 lần bổ sung) để hoàn thiện. Quá hạn hồ sơ sẽ tự động hết giá trị.',
      howToFix:
        'Lập bảng theo dõi từng gạch đầu dòng (1-đối-1), phân công ngay cho Nhà máy/QC/Y khoa và đặt mốc hoàn tất nội bộ trước tháng thứ 4.',
    });
  }

  if (findings.length === 0) {
    findings.push({
      severity: 'dat-yeu-cau',
      section: 'Đánh giá tổng quan bước đầu',
      issue:
        'Chưa phát hiện các từ khóa lỗi kinh điển trong đoạn trích bạn cung cấp; tuy nhiên cần rà soát chi tiết từng phần theo Checklist cấu trúc hồ sơ.',
      whyItMatters:
        'Nhiều lỗi tinh vi nằm ở sự không đồng nhất giữa Đơn đăng ký, GMP/CPP, Nhãn và số liệu bảng biểu Phần II.',
      howToFix:
        'Đối chiếu chéo tên/địa chỉ nhà máy trên 3 giấy tờ (Đơn ↔ GMP/CPP ↔ Nhãn), kiểm tra điều kiện độ ổn định 30°C/75% RH và chạy lại phân tích bằng AI khi có kết nối.',
    });
  }

  const highCount = findings.filter((f) => f.severity === 'nguy-co-cao').length;
  const readinessLevel =
    highCount >= 2
      ? 'Nguy cơ bị công văn bổ sung cao'
      : highCount === 1
        ? 'Cần hoàn thiện thêm'
        : 'Đạt chuẩn bước đầu';

  return {
    summary: `Phân tích đối chiếu nội bộ cho "${params.title}": thuộc nhóm ${drugGroup}, cơ quan tiếp nhận là ${receivingAgency}. Phát hiện ${highCount} điểm rủi ro cao cần xử lý trước khi nộp.`,
    classification: {
      drugGroup,
      receivingAgency,
      applicableCirculars,
      dossierStructure,
    },
    readinessLevel,
    findings,
    teachingLesson: [
      `Luôn xác định đúng Cục tiếp nhận ngay ngày đầu: ${receivingAgency} để không nộp nhầm cấu trúc hồ sơ.`,
      'Kiểm tra "bộ ba dễ bị soi nhất": Nhãn/HDSD (Rx, nhiệt độ bảo quản) + Độ ổn định vùng IVb (30°C/75% RH) + Nguồn nguyên liệu/cao bán thành phẩm.',
      'Mọi thông tin hành chính (tên thuốc, dạng bào chế, địa chỉ nhà máy, quy cách) phải khớp 100% giữa Đơn đăng ký, GMP/CPP và Mẫu nhãn.',
    ],
    suggestedQuestions: [
      `Với nhóm ${drugGroup}, tôi cần ưu tiên kiểm tra mục nào trong hồ sơ để không bị trả về?`,
      'Cách viết bảng đối chiếu khi trả lời công văn yêu cầu sửa đổi, bổ sung như thế nào?',
      'Hồ sơ độ ổn định vùng II (25°C) có thể quy đổi sang vùng IVb (30°C) được không?',
    ],
  };
}

/**
 * Bộ trả lời Hỏi Đáp Nội bộ (không cần API) dựa trên toàn bộ Kho dữ liệu văn bản & kinh nghiệm đã tích hợp.
 */
export function answerRaQuestionLocally(question: string): string {
  const q = question.toLowerCase();

  const matchedCases = SUPPLEMENTATION_CASES.filter(
    (c) =>
      q.includes(c.code.toLowerCase()) ||
      c.title.toLowerCase().split(' ').some((w) => w.length > 4 && q.includes(w)) ||
      (q.includes('ivb') && c.id === 'sup-cl-01') ||
      (q.includes('ổn định') && c.id === 'sup-cl-01') ||
      (q.includes('nitrosamine') && c.id === 'sup-cl-03') ||
      (q.includes('cpp') && c.id === 'sup-hc-01') ||
      (q.includes('nhãn') && c.id === 'sup-hc-02') ||
      (q.includes('rx') && c.id === 'sup-hc-02') ||
      (q.includes('be') && c.id === 'sup-ls-01') ||
      (q.includes('tương đương sinh học') && c.id === 'sup-ls-01') ||
      (q.includes('cổ truyền') && c.category === 'co-truyen') ||
      (q.includes('cao') && c.id === 'sup-ct-02')
  ).slice(0, 2);

  const matchedRegs = REGULATIONS.filter(
    (r) =>
      q.includes(r.code.toLowerCase()) ||
      (q.includes('cổ truyền') && r.scope === 'co-truyen') ||
      (q.includes('tân dược') && r.scope === 'tan-duoc') ||
      (q.includes('nhãn') && r.id === 'tt-01-2018-vbhn') ||
      (q.includes('be') && r.id === 'tt-07-2022-be') ||
      (q.includes('gia hạn') && r.id === 'luat-duoc-2024') ||
      (q.includes('gmp') && r.id === 'nd-163-2025')
  ).slice(0, 2);

  const matchedGlossary = RA_GLOSSARY.filter(
    (g) => q.includes(g.term.toLowerCase()) || q.includes(g.fullName.toLowerCase())
  ).slice(0, 2);

  const matchedProc = PROCEDURE_TYPES.find(
    (p) =>
      q.includes(p.code.toLowerCase()) ||
      (q.includes('gia hạn') && p.id === 'gia-han') ||
      (q.includes('thay đổi lớn') && p.id === 'mav') ||
      (q.includes('thông báo') && p.id === 'miv-n') ||
      (q.includes('cấp mới') && p.id === 'cap-moi')
  );

  const parts: string[] = [];

  if (q.includes('dược liệu') && q.includes('cổ truyền')) {
    const ct = DRUG_CATEGORIES.find((c) => c.id === 'co-truyen');
    const dl = DRUG_CATEGORIES.find((c) => c.id === 'duoc-lieu');
    if (ct && dl) {
      parts.push(
        `1) Phân biệt nhanh Thuốc Cổ truyền vs Thuốc Dược liệu:\n• Thuốc Cổ truyền (${ct.mainCircular}): Nộp tại ${ct.authorityShort}, phối ngũ theo lý luận YHCT (Quân–Thần–Tá–Sứ), chỉ định ghi theo Công năng – Chủ trị Đông y, mã SĐK TCT-/VNCT-.\n• Thuốc Dược liệu (${dl.mainCircular}): Nộp tại ${dl.authorityShort} cùng hệ thống Tân dược theo chuẩn ACTD, thành phần thường là cao chiết chuẩn hóa (ghi rõ tỷ lệ DER, dung môi, hoạt chất đánh dấu), chỉ định ghi theo Y học hiện đại dựa trên y văn WHO/EMA.`
      );
    }
  }

  if (matchedProc) {
    parts.push(
      `Thủ tục ${matchedProc.name} (${matchedProc.code}):\n• Thời hạn thẩm định: ${matchedProc.timeline}\n• Cơ chế: ${matchedProc.reviewType}\n• Điểm sống còn: ${matchedProc.criticalRule}`
    );
  }

  if (matchedRegs.length > 0) {
    parts.push(
      `Căn cứ văn bản pháp quy liên quan:\n` +
        matchedRegs
          .map(
            (r) =>
              `• ${r.code} (Hiệu lực ${r.effectiveDate}): ${r.summary}\n  → Mẹo thực hành: ${r.beginnerTip}`
          )
          .join('\n')
    );
  }

  if (matchedCases.length > 0) {
    parts.push(
      `Lưu ý lỗi bổ sung thường gặp liên quan:\n` +
        matchedCases
          .map(
            (c) =>
              `• [${c.code}] ${c.title}\n  Nguyên nhân: ${c.rootCause}\n  Cách xử lý: ${c.howToFix[0]}`
          )
          .join('\n')
    );
  }

  if (matchedGlossary.length > 0) {
    parts.push(
      `Giải nghĩa thuật ngữ:\n` +
        matchedGlossary
          .map((g) => `• ${g.term} (${g.fullName}): ${g.meaning}`)
          .join('\n')
    );
  }

  if (parts.length === 0) {
    parts.push(
      `Tóm tắt định hướng tra cứu (Chế độ nội bộ):\n• Nếu hỏi về Tân dược, Dược liệu, Sinh phẩm: đối chiếu TT 12/2025 & TT 32/2026/TT-BYT (Cục Quản lý Dược - cấu trúc ACTD 4 phần).\n• Nếu hỏi về Thuốc cổ truyền, Vị thuốc, Dược liệu: đối chiếu TT 29/2025/TT-BYT (Cục Quản lý Y, Dược cổ truyền - Hành chính & Kỹ thuật).\n• Nếu hỏi về Nhãn & Tờ HDSD: đối chiếu TT 01/2018 & TT 23/2023/TT-BYT.\n• Thời hạn trả lời công văn bổ sung tối đa là 06 tháng (tối đa 02 lần bổ sung).`
    );
  }

  return parts.join('\n\n');
}
