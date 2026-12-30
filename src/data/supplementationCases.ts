export type SupplementationCategory =
  | 'hanh-chinh'
  | 'chat-luong'
  | 'lam-sang-be'
  | 'co-truyen';

export type SeverityLevel = 'cao' | 'trung-binh';

export interface SupplementationCase {
  id: string;
  code: string;
  category: SupplementationCategory;
  categoryLabel: string;
  severity: SeverityLevel;
  severityLabel: string;
  title: string;
  appliesTo: string;
  examinerQuote: string;
  rootCause: string;
  howToFix: string[];
  sampleResponse: string;
}

export const SUPPLEMENTATION_FILTERS: { id: 'all' | SupplementationCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả lỗi bổ sung' },
  { id: 'hanh-chinh', label: 'Hành chính & Nhãn' },
  { id: 'chat-luong', label: 'Chất lượng & Kiểm nghiệm' },
  { id: 'lam-sang-be', label: 'Lâm sàng, HDSD & BE' },
  { id: 'co-truyen', label: 'Đặc thù Cổ truyền & DL' },
];

export const SUPPLEMENTATION_RULES = [
  {
    label: 'Thời hạn nộp hồ sơ bổ sung',
    value: 'Tối đa 06 tháng',
    detail: 'Tính từ ngày cơ quan quản lý (Cục QLD / Cục QLYDCT) ký ban hành công văn thông báo yêu cầu sửa đổi, bổ sung.',
  },
  {
    label: 'Số lần sửa đổi, bổ sung',
    value: 'Tối đa 02 lần',
    detail: 'Nếu sau lần bổ sung cuối cùng mà hồ sơ vẫn không đạt hoặc trả lời thiếu ý, cơ quan quản lý sẽ ra văn bản không cấp SĐK.',
  },
  {
    label: 'Hậu quả khi quá hạn',
    value: 'Hồ sơ hết giá trị',
    detail: 'Quá 06 tháng không nộp tài liệu bổ sung, hồ sơ tự động bị hủy/từ chối và mất toàn bộ phí thẩm định đã nộp.',
  },
  {
    label: 'Nguyên tắc trả lời công văn',
    value: 'Đúng — Đủ — 1 đối 1',
    detail: 'Trả lời lần lượt theo đúng số thứ tự từng gạch đầu dòng trong công văn, kèm tài liệu chứng minh đã sửa mới và đóng dấu xác nhận.',
  },
];

export const SUPPLEMENTATION_CASES: SupplementationCase[] = [
  {
    id: 'sup-hc-01',
    code: 'BS-HC01',
    category: 'hanh-chinh',
    categoryLabel: 'Hành chính & Pháp lý',
    severity: 'cao',
    severityLabel: 'Rủi ro cao',
    title: 'CPP thiếu thông tin lưu hành thực tế hoặc chưa hợp pháp hóa lãnh sự đúng quy định',
    appliesTo: 'Thuốc nhập khẩu (Tân dược, Sinh phẩm, Cổ truyền VNCT)',
    examinerQuote:
      '“Đề nghị nộp bổ sung Giấy chứng nhận sản phẩm dược (CPP) theo đúng mẫu WHO còn hiệu lực, thể hiện rõ tình trạng sản phẩm thực tế đang lưu hành tại nước cấp CPP và được hợp pháp hóa lãnh sự (hoặc cung cấp đường dẫn xác thực điện tử chính thức).”',
    rootCause:
      'Cơ sở đăng ký nộp CPP cũ đã quá 24 tháng, thiếu phần công thức/tờ HDSD đính kèm, hoặc ô "Is this product actually on the market in the exporting country?" tích "No" (thuốc chỉ sản xuất để xuất khẩu).',
    howToFix: [
      'Liên hệ nhà sản xuất xin cấp lại CPP mới nhất theo đúng mẫu WHO (có kèm công thức đầy đủ và SmPC).',
      'Nếu CPP là bản giấy, thực hiện hợp pháp hóa lãnh sự tại Đại sứ quán/Lãnh sự quán Việt Nam tại nước sở tại.',
      'Nếu CPP là bản điện tử thuộc diện miễn hợp pháp hóa, đính kèm hướng dẫn kiểm tra mã QR/URL trên cổng thông tin chính thức của Cơ quan quản lý dược nước cấp.',
    ],
    sampleResponse:
      'Cơ sở đăng ký xin tiếp thu ý kiến thẩm định và nộp bổ sung bản chính CPP số [XXX] do [Cơ quan quản lý nước sở tại] cấp ngày [DD/MM/YYYY] (còn hiệu lực), xác nhận thuốc thực tế đang lưu hành tại nước sở tại, kèm bản dịch công chứng và chứng nhận hợp pháp hóa lãnh sự số [YYY] tại Phụ lục 1 của công văn này.',
  },
  {
    id: 'sup-hc-02',
    code: 'BS-HC02',
    category: 'hanh-chinh',
    categoryLabel: 'Hành chính & Nhãn',
    severity: 'trung-binh',
    severityLabel: 'Rất thường gặp',
    title: 'Mẫu nhãn và Tờ HDSD thiếu thông tin bắt buộc theo Thông tư 01/2018 & 23/2023/TT-BYT',
    appliesTo: 'Tất cả các nhóm thuốc',
    examinerQuote:
      '“Đề nghị chỉnh sửa mẫu nhãn: bổ sung ký hiệu Rx tại góc trên bên trái tên thuốc; sửa điều kiện bảo quản từ ‘nơi khô ráo, thoáng mát’ thành nhiệt độ cụ thể phù hợp dữ liệu độ ổn định; bổ sung đầy đủ tên, địa chỉ cơ sở sản xuất trên nhãn trực tiếp.”',
    rootCause:
      'Thiết kế nhãn đẹp về mỹ thuật nhưng quên kiểm tra checklist bắt buộc của VBHN 01/VBHN-BYT (ký hiệu Rx, dòng "Để xa tầm tay trẻ em", "Đọc kỹ HDSD trước khi dùng", nhiệt độ bảo quản cụ thể).',
    howToFix: [
      'Đối chiếu lại từng mục trong Điều 18–26 Thông tư 01/2018/TT-BYT (đã sửa đổi bởi TT 23/2023/TT-BYT).',
      'Chỉnh sửa file thiết kế nhãn (nhãn hộp, nhãn vỉ/lọ) và Tờ HDSD, bôi vàng hoặc lập bảng đối chiếu các mục đã chỉnh sửa.',
      'Ký tên, đóng dấu xác nhận lại toàn bộ bộ mẫu nhãn mới để nộp thay thế bộ cũ.',
    ],
    sampleResponse:
      'Cơ sở đã chỉnh sửa mẫu nhãn bao bì ngoài, nhãn trực tiếp và Tờ HDSD theo đúng Thông tư 01/2018/TT-BYT & 23/2023/TT-BYT: (1) Bổ sung ký hiệu "Rx" và dòng "Thuốc kê đơn"; (2) Sửa điều kiện bảo quản thành "Bảo quản nơi khô, nhiệt độ dưới 30°C, tránh ánh sáng" khớp với dữ liệu độ ổn định Phần II.P8. Đính kèm bộ mẫu nhãn mới có đóng dấu xác nhận.',
  },
  {
    id: 'sup-hc-03',
    code: 'BS-HC03',
    category: 'hanh-chinh',
    categoryLabel: 'Hành chính & Pháp lý',
    severity: 'trung-binh',
    severityLabel: 'Thường gặp',
    title: 'Thông tin giữa Đơn đăng ký, GMP, CPP và Mẫu nhãn không đồng nhất',
    appliesTo: 'Tất cả các nhóm thuốc',
    examinerQuote:
      '“Đề nghị giải trình và thống nhất địa chỉ cơ sở sản xuất, quy cách đóng gói và tên dạng bào chế giữa Đơn đăng ký, Giấy chứng nhận GMP và Mẫu nhãn dự kiến.”',
    rootCause:
      'Đơn đăng ký ghi "Viên nén bao phim", nhãn ghi "Viên bao phim"; hoặc địa chỉ nhà máy thay đổi hành chính (đổi tên phường/xã/đường) chưa đồng bộ trên tất cả các giấy tờ.',
    howToFix: [
      'Rà soát toàn văn hồ sơ để chuẩn hóa 1 cách ghi duy nhất khớp với Giấy chứng nhận GMP và Dược điển VN.',
      'Nếu do thay đổi địa giới hành chính, bổ sung văn bản xác nhận của cơ quan có thẩm quyền chứng minh hai địa chỉ là cùng một địa điểm vật lý.',
      'Nộp lại Đơn đăng ký và Mẫu nhãn đã thống nhất thông tin.',
    ],
    sampleResponse:
      'Cơ sở xin giải trình sự sai khác là do lỗi đánh máy khi soạn thảo mẫu nhãn. Cơ sở đã chuẩn hóa tên dạng bào chế thành "Viên nén bao phim" và địa chỉ nhà sản xuất đồng nhất 100% với Giấy chứng nhận GMP số [XXX]. Nộp kèm Đơn đăng ký và Mẫu nhãn đã cập nhật.',
  },
  {
    id: 'sup-hc-04',
    code: 'BS-HC04',
    category: 'hanh-chinh',
    categoryLabel: 'Hành chính & Pháp lý',
    severity: 'cao',
    severityLabel: 'Rủi ro cao',
    title: 'Tên thuốc thương mại trùng hoặc dễ gây nhầm lẫn về bản chất, tác dụng điều trị',
    appliesTo: 'Tất cả các nhóm thuốc',
    examinerQuote:
      '“Tên thuốc dự kiến có tính chất quảng cáo công dụng / trùng hoặc tương tự gây nhầm lẫn với thuốc đã được cấp GĐKLH khác chứa hoạt chất khác. Đề nghị đổi tên thuốc và cập nhật lại toàn bộ hồ sơ liên quan.”',
    rootCause:
      'Đặt tên thuốc mang tính thổi phồng công dụng ("Siêu bổ não", "Trị dứt điểm"), hoặc phát âm gần giống thuốc khác có hoạt chất hoàn toàn khác gây nguy cơ nhầm lẫn khi kê đơn, cấp phát.',
    howToFix: [
      'Tra cứu trước cơ sở dữ liệu thuốc đã cấp SĐK trên cổng Cục Quản lý Dược / Cục QLYDCT để chọn tên thương mại mới an toàn hoặc dùng tên chung quốc tế (INN) + tên nhà sản xuất.',
      'Cập nhật tên thuốc mới đồng loạt trên Đơn đăng ký, Mẫu nhãn, Tờ HDSD, Tiêu chuẩn cơ sở và hồ sơ kỹ thuật.',
    ],
    sampleResponse:
      'Cơ sở xin tiếp thu và đổi tên thuốc dự kiến từ "[Tên cũ]" sang "[Tên mới]" (đã rà soát không trùng lặp, không gây nhầm lẫn theo quy định đặt tên thuốc tại Thông tư hiện hành). Đính kèm Đơn đăng ký, Mẫu nhãn, HDSD và TCCS cập nhật tên thuốc mới.',
  },
  {
    id: 'sup-cl-01',
    code: 'BS-CL01',
    category: 'chat-luong',
    categoryLabel: 'Chất lượng & Kiểm nghiệm',
    severity: 'cao',
    severityLabel: 'Lỗi số 1 Phần II',
    title: 'Dữ liệu độ ổn định không đúng vùng khí hậu IVb (30°C / 75% RH) hoặc thiếu thời gian theo dõi',
    appliesTo: 'Tân dược, Dược liệu, Thuốc cổ truyền',
    examinerQuote:
      '“Hồ sơ chỉ nộp dữ liệu độ ổn định dài hạn ở điều kiện 25°C/60% RH (vùng II), không phù hợp với điều kiện khí hậu Việt Nam (vùng IVb: 30°C ± 2°C / 75% ± 5% RH). Đề nghị bổ sung dữ liệu độ ổn định vùng IVb hoặc điều chỉnh điều kiện bảo quản phù hợp.”',
    rootCause:
      'Thuốc nhập khẩu từ Châu Âu/Bắc Mỹ thường chỉ chạy độ ổn định vùng II (25°C/60% RH); hoặc nhà máy trong nước xin hạn dùng 36 tháng nhưng mới nộp số liệu 6 tháng dài hạn và có xu hướng biến đổi hàm lượng.',
    howToFix: [
      'Bổ sung số liệu độ ổn định thực tế ở điều kiện 30°C ± 2°C / 75% ± 5% RH (tối thiểu 6–12 tháng trên 2–3 lô) cùng cam kết theo dõi đến hết hạn dùng.',
      'Nếu không có dữ liệu 30°C/75% RH (do thuốc nhạy nhiệt), điều chỉnh điều kiện bảo quản trên nhãn xuống "Bảo quản dưới 25°C" (kèm giải trình tính khả thi khi bảo quản tại Việt Nam).',
      'Nếu chưa đủ cơ sở ngoại suy hạn dùng 36 tháng, chủ động giảm hạn dùng đề xuất xuống 24 tháng để được cấp SĐK trước, sau này làm hồ sơ thay đổi tăng hạn dùng.',
    ],
    sampleResponse:
      'Cơ sở xin nộp bổ sung báo cáo cập nhật độ ổn định đến tháng thứ 12 ở điều kiện dài hạn 30°C ± 2°C / 75% ± 5% RH trên 03 lô sản xuất (Lô 01, 02, 03), tất cả chỉ tiêu đều đạt giới hạn TCCS và không có xu hướng biến đổi đáng kể. Đồng thời cơ sở điều chỉnh hạn dùng đề xuất từ 36 tháng xuống 24 tháng để phù hợp dữ liệu hiện có.',
  },
  {
    id: 'sup-cl-02',
    code: 'BS-CL02',
    category: 'chat-luong',
    categoryLabel: 'Chất lượng & Kiểm nghiệm',
    severity: 'cao',
    severityLabel: 'Rủi ro cao',
    title: 'Tiêu chuẩn cơ sở (TCCS) thấp hơn Dược điển hiện hành hoặc thiếu chỉ tiêu tạp chất quan trọng',
    appliesTo: 'Tân dược, Nguyên liệu làm thuốc',
    examinerQuote:
      '“Tiêu chuẩn thành phẩm áp dụng chuyên luận USP 41 đã cũ, thiếu chỉ tiêu tạp chất liên quan và chưa cập nhật giới hạn độ hòa tan theo USP hiện hành / DĐVN V. Đề nghị cập nhật TCCS, thẩm định phương pháp và nộp lại Phiếu kiểm nghiệm.”',
    rootCause:
      'R&D xây dựng TCCS theo phiên bản Dược điển cũ từ nhiều năm trước, hoặc tự bỏ bớt chỉ tiêu tạp chất liên quan / đồng đều đơn vị liều để giảm chi phí kiểm nghiệm.',
    howToFix: [
      'Cập nhật TCCS tối thiểu bằng chuyên luận mới nhất của DĐVN V hoặc các Dược điển tham chiếu được công nhận (USP, BP, EP, JP, IP).',
      'Bổ sung đầy đủ chỉ tiêu tạp chất liên quan (tạp đơn định danh, tạp đơn không định danh, tổng tạp chất theo ngưỡng ICH Q3B).',
      'Thực hiện kiểm nghiệm bổ sung theo TCCS mới và nộp Phiếu kiểm nghiệm (CoA) cập nhật của các lô đại diện.',
    ],
    sampleResponse:
      'Cơ sở đã nâng cấp Tiêu chuẩn cơ sở thành phẩm cập nhật theo chuyên luận [Tên thuốc] - USP hiện hành (bổ sung chỉ tiêu tạp chất liên quan bằng phương pháp HPLC và thắt chặt giới hạn độ hòa tan Q = 80%). Đính kèm bản TCCS mới, báo cáo thẩm định phương pháp HPLC và CoA kiểm nghiệm lại trên 03 lô.',
  },
  {
    id: 'sup-cl-03',
    code: 'BS-CL03',
    category: 'chat-luong',
    categoryLabel: 'Chất lượng & Kiểm nghiệm',
    severity: 'cao',
    severityLabel: 'Rủi ro cao',
    title: 'Thiếu đánh giá nguy cơ tạp chất Nitrosamine và tạp chất nguyên tố (ICH Q3D)',
    appliesTo: 'Thuốc Tân dược (đặc biệt nhóm Sartan, Metformin, Ranitidine, thuốc chứa amin thứ cấp)',
    examinerQuote:
      '“Đề nghị bổ sung báo cáo đánh giá nguy cơ hình thành tạp chất Nitrosamine từ nguồn dược chất, tá dược, quy trình sản xuất và bao bì; nếu có nguy cơ, bổ sung kết quả kiểm nghiệm định lượng và giới hạn kiểm soát.”',
    rootCause:
      'Đây là yêu cầu siết chặt toàn cầu từ EMA/FDA/WHO và được Cục Quản lý Dược Việt Nam áp dụng triệt để trong thẩm định Phần II ACTD từ giai đoạn 2022–2026.',
    howToFix: [
      'Yêu cầu nhà sản xuất API cung cấp bản đánh giá nguy cơ Nitrosamine (Step 1 Risk Assessment) cho hoạt chất.',
      'Nhà máy sản xuất thành phẩm lập báo cáo đánh giá nguy cơ tổng thể (xem xét nitrit trong tá dược, dung môi tái chế, bao bì màng nitrocellulose...).',
      'Nếu đánh giá có nguy cơ, thực hiện kiểm nghiệm khẳng định bằng LC-MS/MS hoặc GC-MS (Step 2) chứng minh hàm lượng dưới ngưỡng chấp nhận (AI limit) và đưa vào TCCS nếu cần.',
    ],
    sampleResponse:
      'Cơ sở nộp bổ sung Báo cáo đánh giá nguy cơ tạp chất Nitrosamine (gồm đánh giá từ nhà sản xuất API và đánh giá thành phẩm) và Phiếu kết quả thử nghiệm LC-MS/MS trên 03 lô thành phẩm xác nhận NDMA, NDEA và NDSRI đều dưới giới hạn phát hiện (< 10% ngưỡng AI cho phép).',
  },
  {
    id: 'sup-cl-04',
    code: 'BS-CL04',
    category: 'chat-luong',
    categoryLabel: 'Chất lượng & Kiểm nghiệm',
    severity: 'trung-binh',
    severityLabel: 'Rất thường gặp',
    title: 'Báo cáo thẩm định phương pháp phân tích thiếu chỉ tiêu hoặc không kèm sắc ký đồ gốc',
    appliesTo: 'Tân dược, Dược liệu, Sinh phẩm',
    examinerQuote:
      '“Báo cáo thẩm định phương pháp định lượng và tạp chất bằng HPLC chưa đánh giá độ đặc hiệu trong điều kiện phân hủy cưỡng bức (forced degradation) và không đính kèm sắc ký đồ đại diện. Đề nghị bổ sung.”',
    rootCause:
      'Phòng QC chỉ nộp bảng tóm tắt kết quả "Đạt/Không đạt" mà quên xuất dữ liệu gốc (sắc ký đồ mẫu trắng, mẫu chuẩn, mẫu thử, mẫu phân hủy acid/kiềm/oxy hóa/nhiệt/ánh sáng) theo hướng dẫn ICH Q2(R1)/ASEAN.',
    howToFix: [
      'Rà soát đủ các thông số thẩm định: Tính tương thích hệ thống, Độ đặc hiệu (kèm phân hủy cưỡng bức với phương pháp chỉ thị độ ổn định), Tính tuyến tính, Độ đúng, Độ lặp lại, Độ chính xác trung gian, LOD/LOQ (với tạp chất).',
      'Xuất toàn bộ sắc ký đồ HPLC/GC rõ thông số thời gian lưu, diện tích pic, độ phân giải và chữ ký kiểm nghiệm viên.',
    ],
    sampleResponse:
      'Cơ sở xin nộp bổ sung Báo cáo thẩm định phương pháp phân tích đầy đủ (bổ sung thí nghiệm phân hủy cưỡng bức trong 5 điều kiện acid, base, H2O2, nhiệt, ánh sáng chứng minh độ tinh khiết pic ≥ 99,9%) kèm toàn bộ bộ sắc ký đồ gốc tại Phụ lục 3.',
  },
  {
    id: 'sup-cl-05',
    code: 'BS-CL05',
    category: 'chat-luong',
    categoryLabel: 'Chất lượng & Kiểm nghiệm',
    severity: 'trung-binh',
    severityLabel: 'Thường gặp',
    title: 'Cỡ lô sản xuất thử nghiệm (Pilot Batch) không đạt quy mô tối thiểu hoặc thiếu thẩm định quy trình',
    appliesTo: 'Tân dược sản xuất trong nước & nhập khẩu',
    examinerQuote:
      '“Cỡ lô sản xuất thử nghiệm nộp dữ liệu độ ổn định (10.000 viên) nhỏ hơn quy định tối thiểu (≥ 1/10 cỡ lô thương mại hoặc ≥ 100.000 đơn vị đối với dạng rắn phân liều uống). Đề nghị giải trình hoặc nộp bổ sung dữ liệu trên lô đạt cỡ lô quy định.”',
    rootCause:
      'Nhà máy sản xuất lô quá nhỏ ở phòng thí nghiệm R&D để tiết kiệm nguyên liệu, không phản ánh đúng điều kiện chạy máy thương mại thực tế.',
    howToFix: [
      'Sản xuất lại lô thử nghiệm đạt tối thiểu 10% cỡ lô thương mại hoặc ≥ 100.000 đơn vị liều (chọn mức lớn hơn theo hướng dẫn ASEAN về độ ổn định).',
      'Bổ sung hồ sơ lô sản xuất mẫu (Batch Manufacturing Record - BMR) và đề cương/báo cáo thẩm định quy trình sản xuất trên 3 lô liên tiếp.',
    ],
    sampleResponse:
      'Cơ sở đã triển khai sản xuất 02 lô ở quy mô 100.000 viên (đạt 20% cỡ lô thương mại 500.000 viên), đính kèm Hồ sơ lô sản xuất (BMR), CoA thành phẩm và dữ liệu độ ổn định cập nhật của 02 lô mới thay thế lô cũ.',
  },
  {
    id: 'sup-ls-01',
    code: 'BS-LS01',
    category: 'lam-sang-be',
    categoryLabel: 'Lâm sàng, HDSD & BE',
    severity: 'cao',
    severityLabel: 'Rủi ro rất cao',
    title: 'Thiếu báo cáo Tương đương sinh học (BE) hoặc hồ sơ xin miễn BE theo BCS chưa thuyết phục',
    appliesTo: 'Thuốc Tân dược Generic dạng uống thuộc Danh mục TT 07/2022/TT-BYT',
    examinerQuote:
      '“Dược chất thuộc Danh mục phải báo cáo số liệu nghiên cứu tương đương sinh học theo TT 07/2022/TT-BYT. Hồ sơ xin miễn BE theo BCS nhóm I nhưng độ hòa tan so sánh tại pH 6,8 không đạt tương đồng (f2 = 43 < 50). Đề nghị nộp báo cáo nghiên cứu BE in vivo.”',
    rootCause:
      'Doanh nghiệp cố gắng xin miễn BE (biowaiver) để tiết kiệm chi phí nhưng dữ liệu độ hòa tan 3 môi trường pH (1.2, 4.5, 6.8) không đạt tiêu chuẩn hòa tan rất nhanh / tương đồng f2 ≥ 50, hoặc tá dược ảnh hưởng hấp thu không giống thuốc đối chứng.',
    howToFix: [
      'Kiểm tra kỹ xem hoạt chất có thực sự đủ điều kiện miễn BE theo hướng dẫn BCS hay không (nhóm I hoặc nhóm III, khoảng điều trị không hẹp, tá dược tương đồng).',
      'Nếu không đủ điều kiện miễn BE, buộc phải ký hợp đồng với Trung tâm thử BE đạt GCP/GLP (như Viện Kiểm nghiệm thuốc TW/TP.HCM hoặc trung tâm nước ngoài được công nhận) để triển khai thử BE in vivo.',
      'Lưu ý: thời gian thử BE mất 4–6 tháng, phải tận dụng tối đa mốc 06 tháng bổ sung hoặc rút hồ sơ để làm kỹ rồi nộp lại.',
    ],
    sampleResponse:
      'Cơ sở xin tiếp thu ý kiến chuyên gia và đã hoàn thành nghiên cứu Tương đương sinh học in vivo (thiết kế chéo 2 giai đoạn, 24 người tình nguyện khỏe mạnh) tại [Trung tâm thử BE đạt GLP/GCP] so sánh với thuốc đối chứng [Tên biệt dược gốc]. Kết quả khoảng tin cậy 90% của Cmax đạt [94,2%–106,8%] và AUC0-t đạt [96,1%–104,5%], nằm gọn trong khoảng [80,00%–125,00%]. Đính kèm toàn văn báo cáo BE.',
  },
  {
    id: 'sup-ls-02',
    code: 'BS-LS02',
    category: 'lam-sang-be',
    categoryLabel: 'Lâm sàng, HDSD & BE',
    severity: 'trung-binh',
    severityLabel: 'Rất thường gặp',
    title: 'Nội dung Chỉ định, Liều dùng, Cảnh báo trên tờ HDSD vượt quá thuốc tham chiếu hoặc chưa cập nhật dược cảnh giác',
    appliesTo: 'Thuốc Tân dược, Sinh phẩm, Thuốc dược liệu',
    examinerQuote:
      '“Đề nghị loại bỏ chỉ định [X] do không có trong tờ HDSD biệt dược gốc; đồng thời cập nhật bổ sung cảnh báo nguy cơ kéo dài khoảng QT và phản ứng có hại trên da nghiêm trọng (SCARs) theo Công văn cảnh giác dược mới nhất của Cục Quản lý Dược.”',
    rootCause:
      'Copy tờ HDSD cũ từ một thuốc lưu hành từ 10 năm trước mà không đối chiếu SmPC mới nhất của biệt dược gốc và các Công văn yêu cầu cập nhật HDSD của Cục QLD.',
    howToFix: [
      'Tra cứu mục "Cảnh giác dược / Cập nhật thông tin thuốc" trên cổng thông tin Cục Quản lý Dược (dav.gov.vn) và SmPC mới nhất trên EMC/EMA/FDA.',
      'Lược bỏ các chỉ định không có căn cứ, bổ sung đầy đủ các mục Cảnh báo & thận trọng, Tương tác thuốc, Phụ nữ có thai/cho con bú và Tác dụng không mong muốn.',
      'Lập bảng đối chiếu 2 cột (HDSD cũ vs HDSD mới sửa theo công văn).',
    ],
    sampleResponse:
      'Cơ sở đã rà soát, loại bỏ chỉ định [X] và cập nhật đầy đủ cảnh báo về kéo dài khoảng QT và SCARs vào mục "Cảnh báo và thận trọng khi dùng thuốc" & "Tác dụng không mong muốn" theo đúng Công văn số [XXX/QLD-ĐK] của Cục Quản lý Dược. Nộp kèm bảng đối chiếu và tờ HDSD mới.',
  },
  {
    id: 'sup-ct-01',
    code: 'BS-CT01',
    category: 'co-truyen',
    categoryLabel: 'Đặc thù Cổ truyền & Dược liệu',
    severity: 'cao',
    severityLabel: 'Lỗi kinh điển YHCT',
    title: 'Ghi chỉ định Tây y trên nhãn Thuốc cổ truyền miễn thử lâm sàng hoặc thiếu căn cứ bài thuốc y văn',
    appliesTo: 'Thuốc cổ truyền (TCT / VNCT)',
    examinerQuote:
      '“Thuốc đăng ký diện miễn thử lâm sàng theo bài thuốc cổ phương nhưng mục Công năng, chủ trị lại ghi chỉ định theo bệnh lý Y học hiện đại (‘Điều trị thoái hóa đốt sống cổ, thoát vị đĩa đệm’). Đề nghị sửa lại đúng thuật ngữ Y học cổ truyền bám sát y văn cổ phương.”',
    rootCause:
      'Bộ phận kinh doanh/marketing muốn ghi bệnh lý Tây y cho dễ bán hàng nhưng không hiểu quy định tách bạch giữa Thuốc cổ truyền miễn thử lâm sàng và Thuốc có thử nghiệm lâm sàng.',
    howToFix: [
      'Trích lục bản sao có công chứng/xác nhận trang sách y văn cổ phương (ví dụ Hải Thượng Y Tông Tâm Lĩnh, Phương Tễ Học, Dược điển) làm căn cứ.',
      'Viết lại mục Công năng, Chủ trị hoàn toàn theo lý luận YHCT (ví dụ: "Bổ can thận, khu phong trừ thấp, thông kinh hoạt lạc. Chủ trị chứng tý, đau mỏi vai gáy, tê bì chân tay do phong hàn thấp").',
      'Nếu vẫn muốn giữ chỉ định điều trị bệnh Tây y, bắt buộc phải thực hiện thử nghiệm lâm sàng theo Thông tư 29/2018/TT-BYT.',
    ],
    sampleResponse:
      'Cơ sở xin tiếp thu ý kiến Hội đồng và điều chỉnh mục Công năng, chủ trị trên mẫu nhãn và Tờ HDSD về đúng thuật ngữ Y học cổ truyền theo bài thuốc cổ phương [Tên bài thuốc] (đính kèm bản trích lục tài liệu y văn trang [XX]). Đính kèm mẫu nhãn và HDSD sửa đổi.',
  },
  {
    id: 'sup-ct-02',
    code: 'BS-CT02',
    category: 'co-truyen',
    categoryLabel: 'Đặc thù Cổ truyền & Dược liệu',
    severity: 'cao',
    severityLabel: 'Rủi ro cao',
    title: 'Thiếu hồ sơ pháp lý và tiêu chuẩn kiểm soát bán thành phẩm cao dược liệu / vỏ nang',
    appliesTo: 'Thuốc cổ truyền & Thuốc dược liệu',
    examinerQuote:
      '“Công thức sử dụng Cao khô [Tên dược liệu] mua từ cơ sở khác nhưng hồ sơ chưa có Giấy chứng nhận GMP của nhà sản xuất cao, quy trình chiết xuất, tỷ lệ chiết xuất và tiêu chuẩn chất lượng cao bán thành phẩm.”',
    rootCause:
      'Nhiều doanh nghiệp chỉ đóng viên từ cao khô mua sẵn nhưng quên rằng Thông tư 29/2025/TT-BYT (kế thừa TT 39/2021) yêu cầu minh bạch toàn bộ hồ sơ của bán thành phẩm dược liệu và tá dược/vỏ nang.',
    howToFix: [
      'Thu thập Giấy chứng nhận GMP (hoặc tài liệu pháp lý hợp lệ) của nhà sản xuất cao bán thành phẩm và nhà sản xuất vỏ nang.',
      'Bổ sung quy trình chiết xuất cao (dung môi, tỷ lệ dược liệu/cao), TCCS cao bán thành phẩm và Phiếu kiểm nghiệm lô cao sử dụng.',
      'Kiểm tra sự tương khớp giữa khối lượng cao trong công thức với hàm lượng dược liệu khô quy đổi ghi trên nhãn.',
    ],
    sampleResponse:
      'Cơ sở xin nộp bổ sung bộ hồ sơ bán thành phẩm Cao khô [Tên dược liệu] gồm: Giấy chứng nhận GMP của nhà sản xuất cao, quy trình chiết xuất (tỷ lệ 10:1, dung môi nước tinh khiết), Tiêu chuẩn chất lượng cao và Phiếu kiểm nghiệm lô cao số [XXX] tại Phụ lục 2.',
  },
  {
    id: 'sup-ct-03',
    code: 'BS-CT03',
    category: 'co-truyen',
    categoryLabel: 'Đặc thù Cổ truyền & Dược liệu',
    severity: 'trung-binh',
    severityLabel: 'Rất thường gặp',
    title: 'Tiêu chuẩn chất lượng thành phẩm thuốc cổ truyền định tính quá ít vị thuốc hoặc ảnh sắc ký TLC không rõ',
    appliesTo: 'Thuốc cổ truyền & Thuốc dược liệu',
    examinerQuote:
      '“Bài thuốc gồm 08 vị dược liệu nhưng TCCS thành phẩm mới chỉ định tính 01 vị (Cam thảo) và không có ảnh sắc ký lớp mỏng đối chiếu mẫu trắng. Đề nghị bổ sung chỉ tiêu định tính các vị thuốc chính (Quân, Thần) và định lượng hoạt chất đánh dấu.”',
    rootCause:
      'Chiết xuất hỗn hợp nhiều dược liệu rất khó tách vết trên bản mỏng TLC nên phòng QC thường chỉ chọn 1 vị dễ làm nhất để đưa vào TCCS, không đủ chứng minh có đủ các vị thuốc chủ đạo.',
    howToFix: [
      'Phát triển thêm phương pháp định tính TLC/HPLC cho ít nhất các vị thuốc đóng vai trò Quân và Thần (và bắt buộc định tính/kiểm giới hạn nếu có vị thuốc độc bảng A/B).',
      'Chụp ảnh sắc ký đồ độ phân giải cao (dưới ánh sáng thường / UV 254nm / UV 366nm) thể hiện đầy đủ 3 đường chấm: Mẫu thử – Mẫu dược liệu đối chiếu – Mẫu trắng (mẫu thiếu vị thuốc đó).',
      'Bổ sung chỉ tiêu giới hạn nhiễm khuẩn, nấm mốc, kim loại nặng và aflatoxin theo phụ lục DĐVN V.',
    ],
    sampleResponse:
      'Cơ sở đã hoàn thiện lại TCCS thành phẩm: bổ sung chỉ tiêu định tính TLC cho 03 vị thuốc chính [Vị A, Vị B, Vị C] và định lượng [Hoạt chất đánh dấu] bằng HPLC. Nộp kèm ảnh sắc ký TLC đầy đủ mẫu thử/chuẩn/trắng và Phiếu kiểm nghiệm cập nhật.',
  },
  {
    id: 'sup-ct-04',
    code: 'BS-CT04',
    category: 'co-truyen',
    categoryLabel: 'Đặc thù Cổ truyền & Dược liệu',
    severity: 'trung-binh',
    severityLabel: 'Thường gặp',
    title: 'Nộp nhầm cơ quan tiếp nhận giữa Thuốc Cổ truyền và Thuốc Dược liệu',
    appliesTo: 'Sản phẩm từ dược liệu / thảo dược',
    examinerQuote:
      '“Sản phẩm chứa đơn chất Cao khô lá Bạch quả chuẩn hóa với chỉ định y học hiện đại, không bào chế theo lý luận Y học cổ truyền nên không thuộc phạm vi tiếp nhận theo Thông tư 29/2025/TT-BYT. Đề nghị nộp hồ sơ đăng ký Thuốc dược liệu tại Cục Quản lý Dược.”',
    rootCause:
      'Người mới làm hồ sơ cứ thấy thành phần từ thảo dược/cây cỏ là nộp hết sang Cục Quản lý Y, Dược cổ truyền mà không phân biệt bản chất Thuốc cổ truyền vs Thuốc dược liệu.',
    howToFix: [
      'Phân định rõ ngay từ đầu: Bài thuốc phối ngũ theo lý luận YHCT (Quân-Thần-Tá-Sứ, công năng chủ trị Đông y) → Cục QLYDCT (TT 29/2025). Chiết xuất hiện đại, chỉ định Tây y dựa trên bằng chứng khoa học (WHO/EMA) → Cục QLD (TT 12/2025 & 32/2026).',
      'Chuyển đổi cấu trúc hồ sơ sang chuẩn ACTD phù hợp trước khi nộp lại tại đúng Cục quản lý.',
    ],
    sampleResponse:
      'Lưu ý: Trường hợp bị xác định sai phân loại cơ quan quản lý, doanh nghiệp không thể "sửa bổ sung" trong cùng hồ sơ mà phải rút hồ sơ và nộp mới đúng cơ quan có thẩm quyền (tốn lại từ đầu 12 tháng nếu phân loại sai ngay từ đầu!).',
  },
];
