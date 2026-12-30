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
  replaces?: string;
  summary: string;
  applicableTo: string[];
  keyTakeaways: string[];
  beginnerTip: string;
}

export const REGULATION_SCOPE_FILTERS: { id: 'all' | RegulationScope; label: string }[] = [
  { id: 'all', label: 'Tất cả văn bản' },
  { id: 'chung', label: 'Luật & Nghị định' },
  { id: 'tan-duoc', label: 'Tân dược & Sinh phẩm' },
  { id: 'co-truyen', label: 'Thuốc cổ truyền' },
  { id: 'nhan-be-gcp', label: 'Nhãn, BE & Lâm sàng' },
  { id: 'cong-van', label: 'Công văn thực thi' },
];

export const REGULATIONS: RegulationDoc[] = [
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
      'Mở rộng cơ chế thừa nhận, tham chiếu kết quả thẩm định từ cơ quan quản lý dược chặt chẽ (SRA) cho thuốc mới, thuốc hiếm, vắc-xin.',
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
    replaces: 'Thay thế NĐ 54/2017/NĐ-CP và NĐ 155/2018/NĐ-CP',
    summary:
      'Quy định chi tiết điều kiện kinh doanh dược, đánh giá đáp ứng thực hành tốt sản xuất (GMP) đối với cơ sở sản xuất nước ngoài khi đăng ký thuốc vào Việt Nam, quản lý giá thuốc và xuất nhập khẩu nguyên liệu/thuốc.',
    applicableTo: [
      'Cơ sở sản xuất thuốc trong nước và nước ngoài',
      'Cơ sở đăng ký lưu hành thuốc, doanh nghiệp xuất nhập khẩu dược phẩm',
    ],
    keyTakeaways: [
      'Quy định thủ tục đánh giá đáp ứng GMP của cơ sở sản xuất nước ngoài (đánh giá hồ sơ, thừa nhận GMP EU/PIC/S/FDA/EMA/PMDA hoặc kiểm tra thực tế) — điều kiện tiên quyết trước khi được cấp SĐK thuốc nhập khẩu.',
      'Làm rõ quyền và phạm vi hoạt động của doanh nghiệp có vốn đầu tư nước ngoài (FIE) trong phân phối và đăng ký thuốc.',
      'Đồng bộ hóa thủ tục công bố, kê khai giá thuốc sau khi được cấp số đăng ký lưu hành.',
    ],
    beginnerTip:
      'Người mới hay quên: muốn đăng ký thuốc nhập khẩu từ nhà máy nước ngoài, nhà máy đó bắt buộc phải được Bộ Y tế đánh giá đạt GMP trước hoặc song song với hồ sơ đăng ký thuốc!',
  },
  {
    id: 'tt-12-2025',
    code: '12/2025/TT-BYT',
    title: 'Thông tư quy định việc đăng ký lưu hành thuốc, nguyên liệu làm thuốc',
    issuer: 'Bộ Y tế',
    issuedDate: '16/05/2025',
    effectiveDate: '01/07/2025',
    scope: 'tan-duoc',
    scopeLabel: 'Tân dược · Dược liệu · Sinh phẩm',
    status: 'hieu-luc',
    statusLabel: 'Khung nền tảng 2025',
    replaces: 'Thay thế Thông tư 08/2022/TT-BYT',
    summary:
      'Thông tư trụ cột quy định chi tiết cấu trúc hồ sơ ACTD, biểu mẫu, quy trình thẩm định, phân loại thay đổi lớn/nhỏ (Phụ lục II), gia hạn và cấp mới GĐKLH đối với thuốc hóa dược, thuốc dược liệu, vắc-xin, sinh phẩm và nguyên liệu làm thuốc.',
    applicableTo: [
      'Thuốc hóa dược (tân dược): thuốc mới, thuốc generic',
      'Thuốc dược liệu (thuộc Cục Quản lý Dược tiếp nhận)',
      'Vắc-xin, sinh phẩm, sinh phẩm tương tự (biosimilar)',
      'Nguyên liệu làm thuốc (dược chất, tá dược, vỏ nang)',
    ],
    keyTakeaways: [
      'Áp dụng triệt để cấu trúc Hồ sơ kỹ thuật chung ASEAN (ACTD) gồm 4 phần: Phần I (Hành chính), Phần II (Chất lượng), Phần III (Tiền lâm sàng), Phần IV (Lâm sàng).',
      'Phụ lục II phân loại chi tiết Thay đổi lớn (MaV), Thay đổi nhỏ cần phê duyệt trước (MiV-PA) và Thay đổi nhỏ chỉ yêu cầu thông báo (MiV-N).',
      'Quy định thời hạn thẩm định: tối đa 12 tháng với hồ sơ cấp mới, tối đa 03 tháng với hồ sơ gia hạn và thay đổi/bổ sung cần thẩm định.',
      'Giới hạn thời hạn nộp bổ sung hồ sơ tối đa 06 tháng kể từ ngày Cục Quản lý Dược ký công văn yêu cầu sửa đổi, bổ sung.',
    ],
    beginnerTip:
      'Đây là "kinh thánh" của dân làm RA Tân dược. Bạn cần tải kèm toàn bộ các Phụ lục (nhất là Phụ lục I về yêu cầu hồ sơ ACTD và Phụ lục II về phân loại thay đổi lớn/nhỏ).',
  },
  {
    id: 'tt-32-2026',
    code: '32/2026/TT-BYT',
    title: 'Thông tư cập nhật quy định chi tiết đăng ký lưu hành thuốc hóa dược, vắc-xin, sinh phẩm, thuốc dược liệu và nguyên liệu',
    issuer: 'Bộ Y tế',
    issuedDate: '29/07/2026',
    effectiveDate: '01/10/2026',
    scope: 'tan-duoc',
    scopeLabel: 'Cập nhật mới nhất 2026',
    status: 'hieu-luc',
    statusLabel: 'Đang có hiệu lực',
    replaces: 'Cập nhật và thay thế các quy định trước đó tại TT 12/2025/TT-BYT',
    summary:
      'Bản cập nhật mới nhất năm 2026 tiếp tục hoàn thiện chuẩn hóa hồ sơ điện tử trên Cổng Dịch vụ công Bộ Y tế, siết chặt kiểm soát chất lượng Phần II ACTD (tạp chất, độ ổn định) và cập nhật biểu mẫu hành chính đồng bộ với dữ liệu quốc gia.',
    applicableTo: [
      'Tất cả hồ sơ đăng ký nộp mới, gia hạn, thay đổi bổ sung từ ngày 01/10/2026 tại Cục Quản lý Dược',
    ],
    keyTakeaways: [
      'Cập nhật hệ thống biểu mẫu điện tử mới trên Cổng DVC Bộ Y tế và Hệ thống một cửa quốc gia.',
      'Chuẩn hóa yêu cầu nộp hồ sơ theo cả chuẩn ACTD và ICH-CTD (linh hoạt hơn với thuốc nhập khẩu từ Mỹ/EU/Nhật Bản).',
      'Siết chặt tính đồng bộ giữa tiêu chuẩn chất lượng, kiểm soát tạp chất nguy cơ (như Nitrosamine) và dữ liệu độ ổn định vùng khí hậu IVb.',
      'Rút gọn thủ tục cập nhật thông tin an toàn trên tờ hướng dẫn sử dụng theo khuyến cáo dược cảnh giác.',
    ],
    beginnerTip:
      'Luôn kiểm tra ngày nộp hồ sơ để dùng đúng bộ biểu mẫu mới nhất! Nộp nhầm mẫu đơn của Thông tư cũ (như mẫu 08/2022) là lỗi bị trả hồ sơ ngay từ khâu tiếp nhận.',
  },
  {
    id: 'tt-29-2025',
    code: '29/2025/TT-BYT',
    title: 'Thông tư quy định về việc đăng ký lưu hành thuốc cổ truyền, vị thuốc cổ truyền, dược liệu',
    issuer: 'Bộ Y tế',
    issuedDate: '01/07/2025',
    effectiveDate: '01/07/2025',
    scope: 'co-truyen',
    scopeLabel: 'Thuốc cổ truyền · Vị thuốc · Dược liệu',
    status: 'hieu-luc',
    statusLabel: 'Đang có hiệu lực',
    replaces: 'Thay thế TT 21/2018/TT-BYT, TT 39/2021/TT-BYT và TT 54/2024/TT-BYT',
    summary:
      'Văn bản chuyên biệt điều chỉnh toàn bộ hoạt động đăng ký lưu hành tại Cục Quản lý Y, Dược cổ truyền đối với thuốc cổ truyền, vị thuốc cổ truyền và dược liệu. Chuẩn hóa ký hiệu số đăng ký mới (TCT, VNCT, VCT, DL) và quy tắc miễn thử lâm sàng.',
    applicableTo: [
      'Thuốc cổ truyền sản xuất trong nước (TCT) và nhập khẩu (VNCT)',
      'Vị thuốc cổ truyền (VCT)',
      'Dược liệu lưu hành độc lập (DL)',
    ],
    keyTakeaways: [
      'Không dùng mẫu ACTD của tân dược mà chia rõ thành: Trang bìa/Mục lục → Phần Hồ sơ hành chính → Phần Hồ sơ kỹ thuật (Chất lượng, An toàn, Hiệu quả).',
      'Miễn nộp bản sao giấy tờ pháp lý (GMP, ĐĐKKDD) nếu dữ liệu đã công bố trên Cổng thông tin điện tử Bộ Y tế.',
      'Quy định minh bạch tiêu chí miễn thử lâm sàng (bài thuốc cổ phương trong y văn Hải Thượng Lãn Ông, Tuệ Tĩnh, Dược điển; hoặc thuốc tương tự đã cấp SĐK trước 01/01/2017).',
      'Siết chặt minh bạch nguồn gốc tá dược, vỏ nang và bán thành phẩm cao dược liệu.',
      'Giới hạn tối đa 02 lần sửa đổi, bổ sung; thời hạn hoàn thiện mỗi lần tối đa 06 tháng kể từ ngày thông báo.',
    ],
    beginnerTip:
      'Điểm phân biệt cực quan trọng: Thuốc cổ truyền nộp tại Cục Quản lý Y, Dược cổ truyền theo TT 29/2025; còn Thuốc dược liệu (chiết xuất hiện đại, không bào chế theo lý luận y học cổ truyền) lại nộp tại Cục Quản lý Dược theo TT 12/2025 & 32/2026!',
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
  {
    id: 'cv-tmm-co-truyen',
    code: 'Công văn hướng dẫn Cục QLYDCT (TMM)',
    title: 'Hướng dẫn chuẩn hóa hồ sơ thuốc cổ truyền, truy xuất nguồn gốc dược liệu và cao bán thành phẩm',
    issuer: 'Cục Quản lý Y, Dược cổ truyền — Bộ Y tế',
    issuedDate: 'Cập nhật 2025–2026',
    effectiveDate: 'Áp dụng hiện hành',
    scope: 'cong-van',
    scopeLabel: 'Công văn thực thi TMM',
    status: 'huong-dan',
    statusLabel: 'Hướng dẫn thực hành',
    summary:
      'Các văn bản hướng dẫn doanh nghiệp chuyển đổi biểu mẫu từ Thông tư 21/2018 sang Thông tư 29/2025/TT-BYT, quy định về chứng minh nguồn gốc dược liệu hợp pháp, kiểm nghiệm chỉ tiêu giới hạn kim loại nặng, dư lượng thuốc bảo vệ thực vật và aflatoxin.',
    applicableTo: [
      'Cơ sở sản xuất thuốc cổ truyền đạt GMP-WHO thuốc cổ truyền',
      'Cơ sở đăng ký vị thuốc cổ truyền, dược liệu',
    ],
    keyTakeaways: [
      'Tài liệu chứng minh nguồn gốc dược liệu đầu vào: hợp đồng mua bán từ cơ sở đủ điều kiện kinh doanh dược liệu, giấy chứng nhận GACP-WHO (nếu công bố), phiếu kiểm nghiệm của lô dược liệu.',
      'Nếu sử dụng cao bán thành phẩm mua từ nhà máy khác, phải kèm tài liệu pháp lý GMP của nhà sản xuất cao và tiêu chuẩn chất lượng cao (tỷ lệ chiết xuất, dung môi chiết, hàm ẩm, hoạt chất đánh dấu).',
      'Cách ghi công năng, chủ trị trên nhãn thuốc cổ truyền phải bám sát thuật ngữ Y học cổ truyền, không được tự ý "tây y hóa" chỉ định nếu không có thử nghiệm lâm sàng.',
    ],
    beginnerTip:
      'Lỗi kinh điển của người mới làm hồ sơ thuốc cổ truyền: viết chỉ định theo kiểu Tây y (ví dụ "điều trị tăng huyết áp độ 2") thay vì công năng chủ trị Y học cổ truyền ("bình can tiềm dương, hỗ trợ giảm triệu chứng đau đầu, chóng mặt do can dương thượng亢").',
  },
];
