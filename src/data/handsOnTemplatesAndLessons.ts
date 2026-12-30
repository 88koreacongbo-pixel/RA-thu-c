import type { DossierVisualId } from '../components/DossierVisuals';

export interface DossierTemplateForm {
  id: string;
  code: string;
  title: string;
  partRef: string;
  fileName: string;
  purpose: string;
  tips: string[];
  content: string;
}

export interface HandsOnLesson {
  id: string;
  number: string;
  title: string;
  duration: string;
  summary: string;
  visualId: DossierVisualId;
  templateId?: string;
  steps: {
    stepTitle: string;
    action: string;
    checkNote: string;
  }[];
  doList: string[];
  dontList: string[];
  miniCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export const DOSSIER_TEMPLATES: DossierTemplateForm[] = [
  {
    id: 'tpl-don-dk',
    code: 'Mẫu 01',
    title: 'Đơn đăng ký cấp Giấy đăng ký lưu hành thuốc (Khung TT 32/2026/TT-BYT)',
    partRef: 'Phần I.1 — Hành chính',
    fileName: 'Mau_Don_Dang_Ky_Thuoc_TT32_2026.txt',
    purpose: 'Khai báo chính thức thông tin định danh thuốc, công thức, cơ sở đăng ký và tất cả cơ sở sản xuất tham gia.',
    tips: [
      'Tên, địa chỉ nhà máy phải khớp 100% từng ký tự với Giấy GMP/CPP.',
      'Hạn dùng đề xuất phải khớp với dữ liệu độ ổn định P8.3 và không lệch quá 31 ngày so với nhãn.',
    ],
    content: `CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
Độc lập - Tự do - Hạnh phúc
--------------------------------------------------

ĐƠN ĐĂNG KÝ CẤP GIẤY ĐĂNG KÝ LƯU HÀNH THUỐC
(Theo quy định tại Thông tư số 32/2026/TT-BYT của Bộ Y tế)

Kính gửi: Cục Quản lý Dược - Bộ Y tế

1. THÔNG TIN CƠ SỞ ĐĂNG KÝ THUỐC:
- Tên cơ sở đăng ký: [CÔNG TY CỔ PHẦN DƯỢC PHẨM ABC]
- Địa chỉ: [Số ..., Đường ..., Quận/Huyện ..., Tỉnh/Thành phố ...]
- Số Giấy chứng nhận đủ ĐKKD Dược / Giấy phép VPĐD: [Số ... cấp ngày ...]

2. THÔNG TIN CƠ SỞ SẢN XUẤT THUỐC:
- Cơ sở sản xuất thành phẩm: [Tên nhà máy khớp 100% Giấy GMP/CPP]
- Địa chỉ sản xuất: [Địa chỉ chính xác trên Giấy GMP]
- Phạm vi GMP áp dụng: [Ví dụ: Dây chuyền Thuốc tiêm vô khuẩn / Dung dịch uống]

3. THÔNG TIN THUỐC ĐĂNG KÝ:
- Tên thuốc: [ACENAC 300mg/3ml]
- Hoạt chất (INN) & Hàm lượng: [Acetylcystein 100 mg/ml]
- Dạng bào chế: [Dung dịch tiêm]
- Đường dùng: [Tiêm tĩnh mạch / Tiêm bắp]
- Quy cách đóng gói: [Hộp 10 ống thủy tinh loại I x 3 ml]
- Tiêu chuẩn chất lượng: [TCCS (tương đương/cao hơn DĐVN V / USP hiện hành)]
- Tuổi thọ / Hạn dùng đề xuất: [36 tháng kể từ ngày sản xuất]
- Điều kiện bảo quản: [Bảo quản dưới 30°C, tránh ánh sáng]
- Phân loại thuốc: [x] Thuốc kê đơn (Rx)   [ ] Thuốc không kê đơn (OTC)

4. CAM KẾT CỦA CƠ SỞ ĐĂNG KÝ:
Cơ sở đăng ký cam kết toàn bộ tài liệu, số liệu trong hồ sơ là trung thực, chính xác và chịu hoàn toàn trách nhiệm trước pháp luật.

                                        Hà Nội, ngày ... tháng ... năm 2026
                                        ĐẠI DIỆN HỢP PHÁP CƠ SỞ ĐĂNG KÝ
                                        (Ký tên, đóng dấu / Chữ ký số)`,
  },
  {
    id: 'tpl-loa',
    code: 'Mẫu 02',
    title: 'Giấy ủy quyền đứng tên đăng ký thuốc (Letter of Authorization - LoA song ngữ)',
    partRef: 'Phần I.2 — Pháp lý',
    fileName: 'Mau_Giay_Uy_Quyen_LoA_Song_Ngu.txt',
    purpose: 'Ủy quyền hợp pháp từ Cơ sở sản xuất / Chủ sở hữu sản phẩm cho Cơ sở đăng ký tại Việt Nam.',
    tips: [
      'Ghi rõ phạm vi ủy quyền: đứng tên GĐKLH, ký đơn, nộp bổ sung, giải trình, nhận kết quả.',
      'Nếu cấp ở nước ngoài phải Hợp pháp hóa lãnh sự và đúng người đại diện pháp luật ký.',
    ],
    content: `LETTER OF AUTHORIZATION / GIẤY ỦY QUYỀN

We, [NAME OF MANUFACTURER / PRODUCT OWNER], located at [FULL ADDRESS MATCHING GMP/CPP],
(Chúng tôi là [TÊN CƠ SỞ SẢN XUẤT / CHỦ SỞ HỮU], địa chỉ tại [ĐỊA CHỈ KHỚP GMP/CPP],)

hereby authorize / nay ủy quyền cho:
- Applicant Name (Cơ sở đăng ký): [TÊN CÔNG TY ĐĂNG KÝ TẠI VIỆT NAM]
- Address (Địa chỉ): [ĐỊA CHỈ CƠ SỞ ĐĂNG KÝ]

to act as the Marketing Authorization Holder (Applicant) in Viet Nam for the following product(s):
(đứng tên Cơ sở đăng ký lưu hành tại Việt Nam đối với sản phẩm sau:)
1. Product Name (Tên thuốc): [Tên thuốc, hàm lượng, dạng bào chế]
2. Active Ingredient (Hoạt chất): [Tên INN & hàm lượng]

Scope of Authorization (Phạm vi ủy quyền):
- Sign and submit the registration dossier (new registration, renewal, variations) to the Drug Administration of Viet Nam (DAV).
- Respond to deficiency letters, provide explanations, receive Marketing Authorization Certificates, and fulfill pharmacovigilance obligations in Viet Nam.

Validity (Hiệu lực): Valid from [Date] until [Date / revoked in writing].

Signed by Legal Representative (Đại diện hợp pháp ký tên & đóng dấu):
Name / Title: [Họ tên & Chức danh]
Date: [Ngày ký]`,
  },
  {
    id: 'tpl-hdsd-15',
    code: 'Mẫu 03',
    title: 'Khung Tờ Hướng dẫn sử dụng thuốc chuẩn 15 mục (TT 01/2018 & 23/2023)',
    partRef: 'Phần I.4 — Nhãn & HDSD',
    fileName: 'Mau_To_HDSD_15_Muc_TT01_2018.txt',
    purpose: 'Đảm bảo không sót bất kỳ mục bắt buộc nào trong 15 mục theo Thông tư 01/2018/TT-BYT (VBHN 01/VBHN-BYT).',
    tips: [
      'Cỡ chữ in thực tế không nhỏ hơn 9pt; ghi đầy đủ tên INN, hàm lượng và cảnh báo dược cảnh giác mới nhất của Cục QLD.',
      'Điều kiện bảo quản ở mục 13 phải ghi con số °C cụ thể trùng khớp nhãn hộp và hồ sơ độ ổn định P8.',
    ],
    content: `TỜ HƯỚNG DẪN SỬ DỤNG THUỐC (CHUẨN 15 MỤC — TT 01/2018 & 23/2023/TT-BYT)
[Rx - Thuốc kê đơn | Thuốc này chỉ dùng theo đơn thuốc]

1. Tên thuốc: [Tên thuốc thương mại + hàm lượng]
2. Thành phần công thức thuốc:
   - Thành phần dược chất: [Tên INN + hàm lượng trên 1 đơn vị liều]
   - Thành phần tá dược: [Liệt kê đầy đủ tên các tá dược (không bắt buộc ghi khối lượng)]
3. Dạng bào chế: [Mô tả cảm quan hình dạng, màu sắc viên/dung dịch]
4. Chỉ định: [Bám sát biệt dược gốc / Dược thư QG / tài liệu tham khảo]
5. Cách dùng, liều dùng: [Người lớn, trẻ em, người cao tuổi, suy gan/thận]
6. Chống chỉ định: [Liệt kê đầy đủ các trường hợp cấm dùng]
7. Cảnh báo và thận trọng khi dùng thuốc: [Cập nhật các công văn cảnh báo mới nhất của Cục QLD]
8. Sử dụng thuốc cho phụ nữ có thai và cho con bú: [Nêu rõ dữ liệu an toàn]
9. Ảnh hưởng của thuốc lên khả năng lái xe, vận hành máy móc: [Có / Không ảnh hưởng]
10. Tương tác, tương kỵ của thuốc: [Nêu rõ tương tác thuốc & tương kỵ dung môi pha tiêm nếu có]
11. Tác dụng không mong muốn của thuốc (ADR): [Phân theo tần suất: Rất thường gặp, Thường gặp, Ít gặp, Hiếm gặp]
12. Quá liều và cách xử trí: [Triệu chứng và biện pháp giải độc/xử trí]
13. Đặc tính dược lực học & Dược động học (Bắt buộc với thuốc kê đơn): [Cơ chế tác dụng, hấp thu, phân bố, chuyển hóa, thải trừ]
14. Quy cách đóng gói, Điều kiện bảo quản, Hạn dùng & Tiêu chuẩn chất lượng:
    - Quy cách: [Hộp ...]
    - Bảo quản: [Dưới 30°C, tránh ánh sáng] (KHÔNG ghi chung chung "nơi khô mát")
    - Hạn dùng: [36 tháng kể từ ngày sản xuất]
    - Tiêu chuẩn chất lượng: [TCCS / DĐVN V / USP]
15. Tên, địa chỉ của cơ sở sản xuất (và cơ sở đăng ký nếu có).`,
  },
  {
    id: 'tpl-tccs-p5',
    code: 'Mẫu 04',
    title: 'Khung Tiêu chuẩn cơ sở (TCCS — P5.1) chuẩn ICH Q6A & Dược điển',
    partRef: 'Phần II.P5 — Chất lượng',
    fileName: 'Mau_TCCS_Thanh_Pham_P5_1.txt',
    purpose: 'Mẫu bảng chỉ tiêu chất lượng thành phẩm giúp RA kiểm tra đủ chỉ tiêu chung (Universal) và đặc thù (Specific) theo ICH Q6A.',
    tips: [
      'Mức giới hạn trong TCCS tuyệt đối KHÔNG được thấp hơn (lỏng hơn) chuyên luận Dược điển tham chiếu.',
      'Thuốc nhỏ mắt/tiêm bắt buộc có: Vô khuẩn, Nội độc tố (tiêm), Tiểu phân, pH, Áp suất thẩm thấu, Thể tích.',
    ],
    content: `TIÊU CHUẨN CƠ SỞ THÀNH PHẨM (P5.1)
Tên sản phẩm: [ACENAC 300mg/3ml — Dung dịch tiêm Acetylcystein 100 mg/ml]
Áp dụng theo: ICH Q6A, ICH Q3B(R2) và Dược điển Việt Nam V / USP hiện hành

STT | Chỉ tiêu kiểm nghiệm (Test)       | Mức chất lượng (Acceptance Criteria) | Phương pháp thử
----|-----------------------------------|--------------------------------------|-----------------
01  | Tính chất (Description)           | Dung dịch trong suốt, không màu      | Cảm quan (DĐVN V)
02  | Định tính (Identification)        | Thời gian lưu peak chính trùng chuẩn | HPLC (P5.2)
03  | pH                                | 6,0 – 7,5                            | DĐVN V (PL 6.2)
04  | Thể tích thuốc tiêm               | Không dưới 3,0 ml (có thể tích dư)   | DĐVN V (PL 11.1)
05  | Tiểu phân nhìn thấy bằng mắt      | Không có tiểu phân nhìn thấy         | DĐVN V / USP <790>
06  | Tiểu phân không nhìn thấy         | ≥10 µm: ≤6000/ống; ≥25 µm: ≤600/ống | USP <788>
07  | Độ vô khuẩn (Sterility)           | Phải vô khuẩn (kèm BC thẩm định PP)  | DĐVN V (PL 13.7)
08  | Nội độc tố vi khuẩn (BET/LAL)     | < 0,5 EU/mg Acetylcystein            | DĐVN V (PL 13.2)
09  | Tạp chất liên quan (ICH Q3B)      | Tạp định danh A ≤ 0,5%; Tạp khác ≤ 0,2%; Tổng ≤ 1,0% | HPLC (P5.2)
10  | Định lượng (Assay)                | 95,0% – 105,0% (Xuất xưởng) / 90,0% – 110,0% (Hạn dùng) | HPLC (P5.2)

Ghi chú RA: Đính kèm file P5.6 TMTC (Thuyết minh tiêu chuẩn) giải trình căn cứ từng mức giới hạn trên.`,
  },
  {
    id: 'tpl-cam-ket-p8',
    code: 'Mẫu 05',
    title: 'Thư cam kết theo dõi Độ ổn định sau cấp phép (P8.2 — giống ACENAC)',
    partRef: 'Phần II.P8 — Độ ổn định',
    fileName: 'Mau_Thu_Cam_Ket_Do_On_Dinh_P8_2.txt',
    purpose: 'Cam kết bắt buộc tiếp tục theo dõi độ ổn định đến hết hạn dùng đề xuất (24–36 tháng) và theo dõi 3 lô sản xuất thương mại đầu tiên.',
    tips: [
      'Ghi rõ điều kiện Vùng khí hậu IVb: 30°C ± 2°C / 75% ± 5% RH.',
      'Cam kết báo cáo ngay cho Cục QLD nếu phát hiện bất kỳ kết quả OOS (ngoài tiêu chuẩn) nào.',
    ],
    content: `THƯ CAM KẾT NGHIÊN CỨU ĐỘ ỔN ĐỊNH (P8.2)

Kính gửi: Cục Quản lý Dược - Bộ Y tế

Tên cơ sở sản xuất / Cơ sở đăng ký: [CÔNG TY CP DƯỢC PHẨM ABC]
Tên thuốc đăng ký: [ACENAC — Dung dịch tiêm Acetylcystein 100 mg/ml]

Chúng tôi xin cam kết thực hiện chương trình theo dõi độ ổn định sau khi thuốc được cấp Giấy đăng ký lưu hành như sau:
1. Tiếp tục theo dõi độ ổn định dài hạn ở điều kiện Vùng khí hậu IVb (30°C ± 2°C / 75% ± 5% RH) đối với các lô đang nghiên cứu cho đến hết hạn dùng đề xuất là [36 tháng].
2. Đưa ít nhất 03 lô sản xuất thương mại đầu tiên vào chương trình theo dõi độ ổn định dài hạn (30°C ± 2°C / 75% ± 5% RH) và mỗi năm tiếp theo lấy ít nhất 01 lô thương mại để theo dõi độ ổn định định kỳ (Ongoing Stability).
3. Thông báo ngay cho Cục Quản lý Dược và tiến hành điều tra nguyên nhân nếu có bất kỳ lô thuốc nào cho kết quả ngoài tiêu chuẩn (OOS) trong quá trình theo dõi.

                                        Ngày ... tháng ... năm 2026
                                        ĐẠI DIỆN CƠ SỞ SẢN XUẤT / ĐĂNG KÝ
                                        (Ký tên, đóng dấu)`,
  },
  {
    id: 'tpl-giai-trinh',
    code: 'Mẫu 06',
    title: 'Công văn giải trình sửa đổi, bổ sung & Bảng đối chiếu 2 cột (Cũ ↔ Mới)',
    partRef: 'Xử lý Công văn bổ sung / MaV-MiV',
    fileName: 'Mau_Cong_Van_Giai_Trinh_Bo_Sung.txt',
    purpose: 'Cấu trúc chuẩn trả lời 1-đối-1 từng ý của Tiểu ban chuyên gia Cục QLD để hồ sơ được duyệt nhanh ngay ở lần bổ sung thứ 1.',
    tips: [
      'Không bỏ sót bất kỳ ý nhỏ nào trong công văn Cục; trả lời đúng số thứ tự và chỉ rõ tên file đính kèm.',
      'Nộp trước hạn tối đa 06 tháng kể từ ngày ký công văn (tối đa 02 lần bổ sung).',
    ],
    content: `CÔNG TY CỔ PHẦN DƯỢC PHẨM ABC          CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
Số: .../CV-RA                                Độc lập - Tự do - Hạnh phúc
V/v: Giải trình, bổ sung hồ sơ đăng ký thuốc  ----------------------------------
[Tên thuốc] — Mã hồ sơ: [ĐK-2026-XXXXX]

Kính gửi: Cục Quản lý Dược - Bộ Y tế

Thực hiện Công văn số [Số công văn]/QLD-ĐK ngày [Ngày ký] của Cục Quản lý Dược về việc yêu cầu sửa đổi, bổ sung hồ sơ đăng ký thuốc [Tên thuốc], cơ sở đăng ký xin báo cáo giải trình và nộp bổ sung chi tiết từng nội dung như sau:

BẢNG TỔNG HỢP GIẢI TRÌNH 1-ĐỐI-1:
------------------------------------------------------------------------------------------
STT | Yêu cầu của Cục QLD              | Nội dung giải trình & Chỉnh sửa     | Tài liệu đính kèm
----|----------------------------------|-------------------------------------|------------------
01  | [Phần I - Nhãn]: Ghi rõ nhiệt độ | Đã sửa nhãn từ "nơi khô mát" thành  | File: Nhan_sua_doi.pdf
    | bảo quản cụ thể theo P8.         | "Bảo quản dưới 30°C, tránh ánh sáng"| (bôi vàng chỗ sửa)
----|----------------------------------|-------------------------------------|------------------
02  | [Phần II - P5.3]: Bổ sung sắc ký | Đã bổ sung đầy đủ sắc ký đồ mẫu     | File: P5.3_Bo_sung.pdf
    | đồ gốc mẫu trắng và mẫu chuẩn.   | trắng, mẫu chuẩn và bảng tính RSD.  | (Trang 12 - 48)
----|----------------------------------|-------------------------------------|------------------
03  | [Phần II - P8.3]: Bổ sung dữ liệu| Đã cập nhật số liệu dài hạn 12 tháng| File: P8.3_12M_IVb.pdf
    | độ ổn định 12 tháng vùng IVb.    | tại 30°C/75% RH trên 03 lô đạt TCCS.| + Thư cam kết P8.2
------------------------------------------------------------------------------------------

Cơ sở đăng ký cam kết các nội dung khác của hồ sơ giữ nguyên không thay đổi. Kính đề nghị Cục Quản lý Dược xem xét thẩm định và cấp Giấy đăng ký lưu hành cho sản phẩm.

                                        ĐẠI DIỆN HỢP PHÁP CƠ SỞ ĐĂNG KÝ
                                        (Ký tên, đóng dấu / Chữ ký số)`,
  },
];

export const HANDS_ON_LESSONS: HandsOnLesson[] = [
  {
    id: 'lesson-1',
    number: 'Bài 01',
    title: 'Nhận đề bài từ sếp: 5 việc PHẢI làm trước khi mở máy soạn hồ sơ',
    duration: '15 phút',
    summary:
      'Người mới hay lao vào gõ đơn đăng ký ngay mà quên kiểm tra "cửa tử" (nhóm thuốc, Cục tiếp nhận, danh mục BE, tình trạng GMP). Bài này dạy bạn quy trình khởi động chuẩn của chuyên viên RA.',
    visualId: 'actd-tree',
    steps: [
      {
        stepTitle: 'Bước 1: Xác định bản chất thuốc & Cục tiếp nhận',
        action: 'Kiểm tra thành phần: Hóa dược / Dược liệu chuẩn hóa / Sinh phẩm → nộp Cục Quản lý Dược (DAV) theo TT 32/2026. Bài thuốc phối ngũ YHCT → nộp Cục QLYDCT (TMM) theo TT 29/2025 → TT 68/2026.',
        checkNote: 'Tuyệt đối không nhầm Thuốc dược liệu (DAV) với Thuốc cổ truyền (TMM)!',
      },
      {
        stepTitle: 'Bước 2: Kiểm tra xuất xứ (Trong nước vs Nhập khẩu)',
        action: 'Nếu là thuốc nhập khẩu: kiểm tra ngay 2 điều kiện sống còn là CPP (còn hạn ≤ 24 tháng, đang lưu hành thực tế) và nhà máy nước ngoài đã được Bộ Y tế VN đánh giá đạt GMP theo NĐ 163/2025 chưa.',
        checkNote: 'Chưa đánh giá GMP nhà máy nước ngoài thì phải nộp hồ sơ đánh giá GMP trước hoặc song song.',
      },
      {
        stepTitle: 'Bước 3: Tra Danh mục bắt buộc thử Tương đương sinh học (BE)',
        action: 'Mở Thông tư 07/2022/TT-BYT kiểm tra hoạt chất + dạng bào chế. Nếu thuộc danh mục BE: xác định xem có xin miễn BE (BCS I/III + hòa tan 3 pH f2 ≥ 50) được không hay bắt buộc thử BE in vivo.',
        checkNote: 'Dung dịch uống (Aboxal), thuốc nhỏ mắt dung dịch (Hylafore), thuốc tiêm IV (ACENAC) thường được miễn BE.',
      },
      {
        stepTitle: 'Bước 4: Lập bảng Checklist phân công phòng ban (Tracker)',
        action: 'Tạo file Excel giao việc rõ ràng: RA làm Phần I; Nhà cung cấp API gửi Phần S; R&D viết P1–P2–P3–P7–P8; QC viết P4–P5–P6; QA rà soát P3.4 & GMP.',
        checkNote: 'RA là "nhạc trưởng" gom tài liệu và kiểm tra chéo đồng bộ 100%, không tự bịa số liệu kỹ thuật.',
      },
    ],
    doList: [
      'Tạo cây thư mục chuẩn ngay từ ngày đầu giống hệt cấu trúc nộp Cổng DVC (Hành chính / S / P).',
      'Kiểm tra hiệu lực Thông tư mới nhất (TT 32/2026/TT-BYT cho DAV, TT 68/2026 từ 01/03/2027 cho TMM).',
    ],
    dontList: [
      'Không lấy mẫu đơn cũ của Thông tư 08/2022 hay 21/2018 để điền.',
      'Không chờ đến khi làm xong hết Phần II mới phát hiện nhà máy thiếu phạm vi GMP cho dạng bào chế đó.',
    ],
    miniCheck: {
      question: 'Sếp giao bạn đăng ký 1 thuốc viên nén nhập khẩu từ Đức chứa hoạt chất thuộc Danh mục TT 07/2022. Việc đầu tiên bạn cần kiểm tra là gì?',
      options: [
        'Thiết kế ngay màu vỏ hộp cho đẹp',
        'Kiểm tra tình trạng đánh giá GMP nước ngoài (NĐ 163/2025), tính hợp lệ CPP, điều kiện thử/miễn BE và dữ liệu độ ổn định Vùng IVb',
        'Chỉ cần dịch tờ HDSD sang tiếng Việt rồi nộp luôn',
      ],
      correctIndex: 1,
      explanation: 'Với thuốc nhập khẩu thuộc danh mục BE, 4 điểm nghẽn lớn nhất quyết định tiến độ là GMP nước ngoài, CPP hợp lệ, hồ sơ BE và độ ổn định vùng IVb.',
    },
  },
  {
    id: 'lesson-2',
    number: 'Bài 02',
    title: 'Cầm tay chỉ việc làm Phần I (Hành chính): Đơn ĐK, CPP, GMP & LoA',
    duration: '20 phút',
    summary:
      'Phần I chiếm gần 30% lỗi bị trả/bổ sung hồ sơ chỉ vì sai lệch chữ viết giữa các giấy tờ. Học cách điền Đơn đăng ký và soi CPP/LoA chuẩn từng dấu phẩy.',
    visualId: 'admin-form',
    templateId: 'tpl-don-dk',
    steps: [
      {
        stepTitle: 'Bước 1: Mở Mẫu Đơn đăng ký (TT 32/2026) và điền theo nguyên tắc "Tam giác khớp"',
        action: 'Đặt 3 tài liệu cạnh nhau: Đơn đăng ký ↔ Giấy GMP/CPP ↔ Mẫu Nhãn. Tên thuốc, hàm lượng, dạng bào chế, quy cách, tên & địa chỉ nhà máy phải giống hệt nhau từng ký tự.',
        checkNote: 'Ví dụ: trên GMP ghi "Street" thì Đơn ĐK đừng viết tắt thành "Str.".',
      },
      {
        stepTitle: 'Bước 2: Kiểm tra Giấy ủy quyền (LoA) và Tư cách cơ sở đăng ký',
        action: 'Trong nước: kiểm tra Giấy ĐĐKKDD còn hiệu lực & đúng phạm vi. Nước ngoài: kiểm tra Giấy phép hoạt động + Giấy phép VPĐD tại VN còn hạn (hoặc giấy tờ tương đương theo TT 32/2026).',
        checkNote: 'Dùng Mẫu 02 (LoA song ngữ) bên dưới nếu cơ sở đăng ký khác cơ sở sản xuất.',
      },
      {
        stepTitle: 'Bước 3: Soi 5 điểm vàng trên CPP (nếu là thuốc nhập khẩu)',
        action: 'Kiểm tra mẫu WHO, ngày cấp (≤ 24 tháng), tích YES ở mục "actually on the market", đính kèm công thức/SmPC và dấu Hợp pháp hóa lãnh sự (hoặc QR xác thực).',
        checkNote: 'Luôn kiểm tra kỹ mục công thức tá dược đính kèm CPP xem có khớp P1 không!',
      },
      {
        stepTitle: 'Bước 4: Kẹp kèm Tài liệu tham khảo Xuất xứ công thức & Pháp lý tá dược',
        action: 'Giống bộ Aboxal & Hylafore trên Drive của bạn: chuẩn bị file "Tài liệu tham khảo Xuất xứ công thức", "Tài liệu tham khảo HDSD" (biệt dược gốc/Dược thư) và "Giấy tờ pháp lý tá dược".',
        checkNote: 'Có tài liệu tham khảo rõ ràng giúp chuyên gia Pháp chế & Dược lý duyệt rất nhanh.',
      },
    ],
    doList: [
      'Dùng bảng kiểm chéo (Cross-check sheet) so khớp tên/địa chỉ/hàm lượng/hạn dùng trên tất cả tài liệu Phần I.',
      'Kiểm tra hạn của Giấy phép VPĐD, GMP và CPP còn tối thiểu 3–6 tháng trước ngày nộp.',
    ],
    dontList: [
      'Không để người không phải đại diện pháp luật ký Giấy ủy quyền mà thiếu Power of Attorney.',
      'Không bỏ sót giai đoạn sản xuất phụ (đóng gói thứ cấp, xuất xưởng lô) trong Đơn đăng ký.',
    ],
    miniCheck: {
      question: 'Tờ CPP của thuốc nhập khẩu không ghi ngày hết hạn và được cấp ngày 10/01/2024. Đến ngày 15/03/2026 bạn mới nộp hồ sơ thì CPP này có hợp lệ không?',
      options: [
        'Hợp lệ vì không ghi ngày hết hạn nên dùng vô thời hạn',
        'KHÔNG hợp lệ — CPP không ghi hạn chỉ có giá trị 24 tháng kể từ ngày cấp (đã hết hạn ngày 10/01/2026)',
        'Chỉ cần dịch công chứng là dùng tiếp được',
      ],
      correctIndex: 1,
      explanation: 'Theo quy định đăng ký thuốc tại Việt Nam, CPP không ghi thời hạn hiệu lực chỉ có giá trị tối đa 24 tháng kể từ ngày cấp.',
    },
  },
  {
    id: 'lesson-3',
    number: 'Bài 03',
    title: 'Cầm tay chỉ việc làm Nhãn thuốc & Tờ HDSD 15 mục không bị soi',
    duration: '20 phút',
    summary:
      'Nhãn và HDSD là nơi dễ bị công văn bổ sung nhất. Bài học này chỉ bạn từng dòng chữ bắt buộc trên hộp, vỉ, lọ nhỏ mắt/ống tiêm và cách áp dụng quy tắc hạn dùng 31 ngày của TT 32/2026.',
    visualId: 'label-rx',
    templateId: 'tpl-hdsd-15',
    steps: [
      {
        stepTitle: 'Bước 1: Xác định Thuốc kê đơn (Rx) hay Không kê đơn (OTC)',
        action: 'Đối chiếu danh mục và tiêu chí phân loại OTC mới tại TT 32/2026/TT-BYT. Nếu là thuốc kê đơn: đặt chữ "Rx" góc trên bên trái tên thuốc + dòng "Thuốc kê đơn".',
        checkNote: 'Thuốc tiêm (ACENAC) và hầu hết kháng sinh, tim mạch đều là Rx.',
      },
      {
        stepTitle: 'Bước 2: Soạn đủ thông tin Nhãn ngoài, Nhãn trung gian & Nhãn trực tiếp',
        action: 'Nhãn trực tiếp kích thước nhỏ (ống tiêm 3ml, lọ nhỏ mắt 5ml, vỉ bấm) tối thiểu phải có: Tên thuốc, thành phần hoạt chất/hàm lượng, thể tích/khối lượng, số lô, hạn dùng, tên cơ sở sản xuất.',
        checkNote: 'Với thuốc nhỏ mắt đa liều (Hylafore): thêm dòng "Không dùng quá 30 ngày sau khi mở nắp".',
      },
      {
        stepTitle: 'Bước 3: Chuẩn hóa Điều kiện bảo quản & Hạn dùng (TT 32/2026)',
        action: 'Ghi cụ thể nhiệt độ theo dữ liệu P8 (ví dụ: "Bảo quản dưới 30°C, tránh ánh sáng"). Kiểm tra hạn dùng in trên nhãn không dài hơn tuổi thọ duyệt và không ngắn hơn quá 31 ngày.',
        checkNote: 'Tuyệt đối xóa cụm từ chung chung "nơi khô ráo, thoáng mát"!',
      },
      {
        stepTitle: 'Bước 4: Hoàn thiện Tờ HDSD đủ 15 mục theo Mẫu 03',
        action: 'Rà soát đủ 15 mục theo TT 01/2018 & 23/2023, cỡ chữ ≥ 9pt, cập nhật đầy đủ các công văn cảnh báo dược cảnh giác mới nhất của Cục QLD cho hoạt chất đó.',
        checkNote: 'Thuốc nhập khẩu được bổ sung nhãn phụ & HDSD tiếng Việt sau thông quan (TT 23/2023).',
      },
    ],
    doList: [
      'Đính kèm file Tờ HDSD của biệt dược gốc / Dược thư Quốc gia làm tài liệu tham khảo đối chiếu.',
      'Kiểm tra mục "Tương tác, tương kỵ" thật kỹ với thuốc tiêm truyền.',
    ],
    dontList: [
      'Không tự ý mở rộng chỉ định điều trị vượt quá biệt dược gốc hoặc tài liệu tham khảo đối với thuốc Generic.',
      'Không ghi sai tên hoạt chất so với danh pháp quốc tế INN.',
    ],
    miniCheck: {
      question: 'Lỗi nào sau đây trên mẫu nhãn thuốc kê đơn chắc chắn sẽ bị chuyên gia Cục QLD yêu cầu sửa đổi, bổ sung?',
      options: [
        'Ghi "Bảo quản dưới 30°C, tránh ánh sáng"',
        'Có ký hiệu Rx ở góc trên bên trái tên thuốc',
        'Ghi "Bảo quản nơi khô ráo, thoáng mát" thay vì nhiệt độ cụ thể (°C)',
      ],
      correctIndex: 2,
      explanation: 'Theo TT 01/2018 & 23/2023/TT-BYT, điều kiện bảo quản bắt buộc thể hiện nhiệt độ cụ thể phù hợp với nghiên cứu độ ổn định P8.',
    },
  },
  {
    id: 'lesson-4',
    number: 'Bài 04',
    title: 'Cầm tay chỉ việc rà soát Phần II.S (Dược chất API) & 2 nguồn API',
    duration: '20 phút',
    summary:
      'Học cách đọc bộ hồ sơ S1–S7 từ nhà sản xuất API (như S-AMI và S-Shilpa trong bộ Aboxal), phân biệt hồ sơ có CEP vs DMF, và soi tạp chất theo ICH Q3A & M7.',
    visualId: 'cpp-who',
    steps: [
      {
        stepTitle: 'Bước 1: Xin bộ tài liệu chuẩn từ Nhà sản xuất API',
        action: 'Kiểm tra API có Chứng chỉ CEP (Châu Âu) còn hiệu lực không. Nếu có CEP: xin bản sao CEP + CoA 3 lô + cam kết tuân thủ + đánh giá Nitrosamine. Nếu không có CEP: bắt buộc xin trọn bộ Open Part DMF (S1–S7) + GMP của nhà máy API.',
        checkNote: 'Giống bộ Aboxal: dùng 2 nguồn API (AMI & Shilpa) thì phải gom đủ 2 bộ S1–S7 + 2 giấy GMP!',
      },
      {
        stepTitle: 'Bước 2: Soi mục S3.2 (Tạp chất) theo ICH Q3A(R2), Q3C, Q3D & M7',
        action: 'Kiểm tra tạp hữu cơ theo ngưỡng Q3A (MDD ≤ 2g: 0,05% / 0,10% / 0,15%), dung môi tồn dư (Q3C), tạp nguyên tố (Q3D) và BẮT BUỘC có báo cáo đánh giá nguy cơ Nitrosamine (ICH M7).',
        checkNote: 'Thiếu đánh giá Nitrosamine là một trong top 3 lý do nhận công văn bổ sung Phần S hiện nay.',
      },
      {
        stepTitle: 'Bước 3: Kiểm tra S4.1–S4.5 (Tiêu chuẩn, PPPT, Thẩm định & CoA 3 lô)',
        action: 'Kiểm tra phiên bản Dược điển đang dùng (USP/EP/BP mới nhất). Nếu API dùng tiêu chuẩn riêng (In-house) thì S4.3 phải có đầy đủ báo cáo thẩm định + sắc ký đồ gốc (như file S4.3 627 trang của AMI).',
        checkNote: 'CoA phải đủ 3 lô liên tiếp và có chữ ký xác nhận của QA/QC nhà sản xuất API.',
      },
      {
        stepTitle: 'Bước 4: Kiểm tra S7 (Độ ổn định API & Chu kỳ kiểm tra lại - Retest period)',
        action: 'Đảm bảo chu kỳ kiểm tra lại (Retest period) hoặc hạn dùng của API được chứng minh bằng dữ liệu ổn định thực tế ở điều kiện phù hợp.',
        checkNote: 'Tóm tắt lại toàn bộ Phần S vào bản Tổng quan Dược chất (TQ DC).',
      },
    ],
    doList: [
      'Luôn kiểm tra tên và địa chỉ nhà sản xuất API trong S2.1 khớp 100% với giấy GMP API và Đơn đăng ký.',
      'Yêu cầu nhà cung cấp API gửi kèm tuyên bố không dùng nguyên liệu nguồn gốc động vật (BSE/TSE free) nếu có nguy cơ.',
    ],
    dontList: [
      'Không chấp nhận CoA API chỉ có 1 lô hoặc phiếu kiểm nghiệm đã quá cũ không khớp tiêu chuẩn hiện hành.',
      'Không bỏ qua việc so sánh tương đương lý hóa khi đăng ký 2 nguồn API song song.',
    ],
    miniCheck: {
      question: 'Nếu nhà sản xuất API có Chứng chỉ CEP (Certificate of Suitability của EDQM) còn hiệu lực, bạn có được bỏ qua báo cáo đánh giá nguy cơ Nitrosamine (ICH M7) không?',
      options: [
        'Có, có CEP là miễn kiểm tra mọi thứ',
        'Không — vẫn phải kiểm tra xác nhận/đánh giá nguy cơ Nitrosamine cho cả API và thành phẩm, kèm CoA 3 lô API',
        'Chỉ cần nộp trang bìa CEP là đủ',
      ],
      correctIndex: 1,
      explanation: 'CEP giúp rút gọn rất nhiều mục S2–S4, nhưng đánh giá nguy cơ Nitrosamine (ICH M7) và CoA 3 lô API vẫn là yêu cầu bắt buộc.',
    },
  },
  {
    id: 'lesson-5',
    number: 'Bài 05',
    title: 'Cầm tay chỉ việc lắp ghép Phần II.P (Thành phẩm P1–P7) & TCCS',
    duration: '25 phút',
    summary:
      'Phần II.P là "trái tim" của hồ sơ (giống bộ ACENAC có P1–P9 bằng Word/Excel). Học cách soi P2 phát triển công thức, P3 thẩm định quy trình, P5 TCCS & sắc ký đồ HPLC.',
    visualId: 'hplc-chromatogram',
    templateId: 'tpl-tccs-p5',
    steps: [
      {
        stepTitle: 'Bước 1: Kiểm tra P1 (Công thức) & P2 (Phát triển dược học)',
        action: 'Đối chiếu công thức 1 đơn vị liều và 1 lô sản xuất trong P1 & P3.2 khớp nhau tuyệt đối. P2 phải giải thích vai trò từng tá dược, lượng dư (overage nếu có), tương thích hoạt chất – tá dược – bao bì.',
        checkNote: 'Với thuốc tiêm (ACENAC): P2 cần thêm nghiên cứu tương hợp dịch truyền & đối chiếu biệt dược gốc (Mucomucil).',
      },
      {
        stepTitle: 'Bước 2: Soi P3 (Quy trình SX & P3.4 Thẩm định quy trình)',
        action: 'Kiểm tra cỡ lô pilot (viên rắn ≥ 100.000 viên hoặc 1/10 lô thương mại), các thông số kiểm soát trong quá trình (IPC), Đề cương + Báo cáo thẩm định 3 lô liên tiếp.',
        checkNote: 'Với thuốc vô khuẩn (Hylafore, ACENAC): bắt buộc có thẩm định tiệt trùng (F0 ≥ 12 phút) hoặc lọc 0,22 µm + Media Fill!',
      },
      {
        stepTitle: 'Bước 3: Soi P5 (TCCS, PPPT, Thẩm định P5.3 & Thuyết minh P5.6 TMTC)',
        action: 'Dùng Mẫu 04 (TCCS theo ICH Q6A): kiểm tra đủ 4 chỉ tiêu chung + các chỉ tiêu đặc thù dạng bào chế. Soi P5.3 xem đủ 7 thông số ICH Q2(R2) và đính kèm sắc ký đồ gốc (mẫu trắng, chuẩn, thử).',
        checkNote: 'Thuốc vô khuẩn PHẢI có thêm "Báo cáo thẩm định phương pháp thử vô khuẩn" (như file BC PP Thu vo khuan Acenac.doc)!',
      },
      {
        stepTitle: 'Bước 4: Kiểm tra P4 (Tá dược), P6 (Chất chuẩn) & P7 (Bao bì cấp 1, cấp 2)',
        action: 'P4: tiêu chuẩn & CoA tá dược (+ BSE/TSE nếu có Gelatin/Lactose). P6: CoA chất chuẩn đối chiếu (như acetylcystein_c0323260_2.pdf). P7: tiêu chuẩn bao bì cấp 1 (ống thủy tinh Loại I / lọ LDPE) & cấp 2.',
        checkNote: 'Tóm tắt toàn bộ P1–P9 vào bản Tổng quan Thành phẩm (TQ TP).',
      },
    ],
    doList: [
      'Luôn đối chiếu TCCS (P5.1) với chuyên luận Dược điển (DĐVN V, USP, EP) để chắc chắn TCCS bằng hoặc chặt hơn Dược điển.',
      'Kiểm tra xem số lô, ngày SX, cỡ lô trên P3.4, P5.4 (CoA 3 lô) và P8.3 (Độ ổn định) có đồng bộ với nhau không.',
    ],
    dontList: [
      'Không nộp báo cáo thẩm định P5.3 mà chỉ có bảng số liệu tóm tắt, thiếu sắc ký đồ HPLC gốc.',
      'Không quên định lượng chất bảo quản trong TCCS nếu công thức dung dịch uống/nhỏ mắt có chất bảo quản.',
    ],
    miniCheck: {
      question: 'Trong báo cáo thẩm định phương pháp phân tích HPLC (P5.3) theo ICH Q2(R2), tại sao chuyên gia luôn yêu cầu đính kèm sắc ký đồ Mẫu trắng (Blank)?',
      options: [
        'Để làm dày bộ hồ sơ hơn',
        'Để chứng minh Độ đặc hiệu (Specificity): dung môi và tá dược không tạo peak nhiễu trùng thời gian lưu với hoạt chất và tạp chất',
        'Để tính hạn dùng của thuốc',
      ],
      correctIndex: 1,
      explanation: 'Sắc ký đồ mẫu trắng (và mẫu placebo) là bằng chứng trực quan bắt buộc chứng minh độ đặc hiệu (Specificity) của phương pháp HPLC.',
    },
  },
  {
    id: 'lesson-6',
    number: 'Bài 06',
    title: 'Cầm tay chỉ việc kiểm tra Độ ổn định Vùng IVb (P8) & Hồ sơ BE (P9)',
    duration: '20 phút',
    summary:
      'Làm chủ 2 mục kỹ thuật quyết định tuổi thọ thuốc (24–36 tháng) và khả năng tương đương sinh học với biệt dược gốc.',
    visualId: 'stability-ivb',
    templateId: 'tpl-cam-ket-p8',
    steps: [
      {
        stepTitle: 'Bước 1: Kiểm tra Điều kiện & Thời gian thử Độ ổn định (P8.1 & P8.3)',
        action: 'Kiểm tra tủ vi khí hậu có đúng Vùng IVb (30°C ± 2°C / 75% ± 5% RH) và Cấp tốc (40°C / 75% RH) không. Số lô tối thiểu: 2 lô (dược chất ổn định) hoặc 3 lô (dược chất mới/kém bền). Thời gian nộp tối thiểu 6–12 tháng dài hạn + 6 tháng cấp tốc.',
        checkNote: 'Thuốc nhập khẩu từ EU/Mỹ cực hay thiếu dữ liệu 30°C/75% RH — phải soi ngay từ đầu!',
      },
      {
        stepTitle: 'Bước 2: Kiểm tra chỉ tiêu theo dõi ở từng mốc thời gian (0, 3, 6, 9, 12, 18, 24, 36M)',
        action: 'Hàm lượng, tạp chất phân hủy (so ngưỡng ICH Q3B), độ hòa tan (viên rắn), pH/vô khuẩn/chất bảo quản (lỏng/vô khuẩn) phải nằm gọn trong TCCS ở mọi mốc.',
        checkNote: 'Thuốc tiêm/nhỏ mắt cần thêm dữ liệu đặt ngược (inverted) và In-use stability sau mở nắp.',
      },
      {
        stepTitle: 'Bước 3: Đính kèm Thư cam kết Độ ổn định (P8.2 — Mẫu 05)',
        action: 'Sử dụng Mẫu 05 để cam kết tiếp tục theo dõi đến hết hạn dùng đề xuất và đưa 3 lô thương mại đầu tiên vào chương trình độ ổn định.',
        checkNote: 'Đây là file "P8 Thư cam kết Acenac.docx" trong thư mục Drive của bạn.',
      },
      {
        stepTitle: 'Bước 4: Hoàn thiện P9 (Tương đương sinh học BE hoặc Biện luận miễn BE)',
        action: 'Nếu thuộc danh mục TT 07/2022: nộp báo cáo BE in vivo (Cmax, AUC 90% CI trong 80–125%) hoặc hồ sơ miễn BE theo BCS I/III (hòa tan 3 pH 1.2, 4.5, 6.8 đạt f2 ≥ 50). Nếu là dung dịch uống/tiêm IV/nhỏ mắt: viết biện luận miễn BE tại P9.',
        checkNote: 'Kiểm tra thuốc đối chứng (Comparator) phải đúng danh sách biệt dược gốc quy định.',
      },
    ],
    doList: [
      'Đối chiếu tuổi thọ đề xuất trên Đơn ĐK, Nhãn, HDSD và Kết luận P8.1 phải thống nhất 100%.',
      'Kiểm tra quy tắc ngoại suy hạn dùng theo ASEAN Stability (không tự ý xin 36 tháng khi dữ liệu dài hạn mới có 6 tháng mà có xu hướng giảm mạnh).',
    ],
    dontList: [
      'Không nộp dữ liệu Vùng II (25°C/60% RH) cho nhãn ghi "Bảo quản dưới 30°C".',
      'Không quên kiểm tra hạn dùng của thuốc đối chứng lúc tiến hành thử BE.',
    ],
    miniCheck: {
      question: 'Trong nghiên cứu độ ổn định thuốc nhập khẩu từ Châu Âu, nhà máy chỉ có dữ liệu 24 tháng ở 25°C/60% RH và 6 tháng cấp tốc 40°C/75% RH. Nếu muốn nhãn ghi "Bảo quản dưới 30°C" tại Việt Nam thì cần làm gì?',
      options: [
        'Nộp luôn không cần bổ sung',
        'Yêu cầu nhà máy chạy bổ sung dữ liệu dài hạn Vùng IVb (30°C ± 2°C / 75% ± 5% RH) hoặc hạ điều kiện bảo quản trên nhãn xuống "Dưới 25°C"',
        'Chỉ cần viết thư cam kết P8.2 là được',
      ],
      correctIndex: 1,
      explanation: 'Việt Nam thuộc Vùng IVb (30°C/75% RH). Không có dữ liệu Vùng IVb thì không thể duyệt điều kiện bảo quản dưới 30°C.',
    },
  },
  {
    id: 'lesson-7',
    number: 'Bài 07',
    title: 'Cầm tay chỉ việc xử lý Công văn bổ sung & Nộp hồ sơ Cổng DVC',
    duration: '15 phút',
    summary:
      'Học quy trình đóng gói file PDF ký số nộp lên Cổng dịch vụ công Cục QLD (dichvucong.dav.gov.vn) và bí quyết trả lời công văn bổ sung 1-đối-1 trong hạn 06 tháng để về đích ngay lần 1.',
    visualId: 'actd-tree',
    templateId: 'tpl-giai-trinh',
    steps: [
      {
        stepTitle: 'Bước 1: Đóng gói file PDF có Bookmark & Ký số chuẩn Cổng DVC',
        action: 'Đặt tên file ngắn gọn không dấu (VD: `P5.1_TCCS.pdf`, `P8.3_DoOnDinh.pdf`), kiểm tra scan rõ nét (đặc biệt sắc ký đồ & nhãn), tạo mục lục PDF và ký số bằng chữ ký số hợp lệ của doanh nghiệp.',
        checkNote: 'File dung lượng lớn (như S4.3 627 trang của Aboxal) tách thành các tập nhỏ đúng giới hạn tải lên của Cổng DVC.',
      },
      {
        stepTitle: 'Bước 2: Nộp hồ sơ, đóng lệ phí & Lưu Phiếu tiếp nhận',
        action: 'Khai đầy đủ thông tin trên dichvucong.dav.gov.vn, đóng lệ phí thẩm định theo quy định Bộ Tài chính và lưu mã hồ sơ vào file Tracking Excel để theo dõi trạng thái hàng tuần.',
        checkNote: 'Mốc pháp định: 12 tháng cấp mới, 03 tháng gia hạn/TĐBS, ≤ 15 ngày cấp phép khẩn bệnh nhóm A (TT 32/2026).',
      },
      {
        stepTitle: 'Bước 3: Đọc & Mổ xẻ Công văn yêu cầu sửa đổi, bổ sung ngay khi nhận',
        action: 'Ghi ngay ngày ký công văn + cộng 06 tháng = Deadline cứng (đặt lịch nội bộ hoàn thành trước 1 tháng). Tách từng yêu cầu theo Tiểu ban (Pháp chế / Chất lượng / Dược lý) giao ngay cho R&D, QC, Nhà máy.',
        checkNote: 'Nhớ giới hạn tối đa 02 lần bổ sung — hãy giải quyết triệt để ngay ở lần bổ sung 1!',
      },
      {
        stepTitle: 'Bước 4: Viết Công văn giải trình 1-đối-1 theo Mẫu 06',
        action: 'Lập bảng đối chiếu 3 cột: (1) Trích nguyên văn yêu cầu Cục QLD ↔ (2) Giải trình & nội dung đã sửa ↔ (3) Tên file & số trang đính kèm. Đánh dấu bôi vàng chỗ đã chỉnh sửa trên nhãn/TCCS mới.',
        checkNote: 'Chuyên gia đọc rất nhiều hồ sơ mỗi ngày — bảng đối chiếu rõ ràng giúp hồ sơ của bạn được thông qua cực nhanh!',
      },
    ],
    doList: [
      'Đặt lịch nhắc hạn bổ sung 06 tháng trước ít nhất 45 ngày để dự phòng thời gian chạy lại mẫu kiểm nghiệm hoặc xin lại CPP.',
      'Lưu trữ nguyên bản bộ hồ sơ đã nộp + toàn bộ công văn bổ sung để phục vụ gia hạn và Thay đổi bổ sung (MaV/MiV) sau này.',
    ],
    dontList: [
      'Không trả lời qua loa hoặc bỏ sót dù chỉ 1 ý nhỏ trong công văn yêu cầu bổ sung.',
      'Không để quá hạn 06 tháng — quá 1 ngày hồ sơ sẽ tự động mất hiệu lực và phải nộp lại từ đầu.',
    ],
    miniCheck: {
      question: 'Bí quyết quan trọng nhất khi viết Công văn giải trình sửa đổi, bổ sung gửi Cục Quản lý Dược là gì?',
      options: [
        'Viết đoạn văn dài giải thích chung chung, không cần đính kèm lại tài liệu',
        'Lập bảng đối chiếu trả lời 1-đối-1 từng ý yêu cầu của Cục, chỉ rõ tên file & số trang tài liệu bổ sung, nộp trước hạn 06 tháng',
        'Chỉ trả lời những ý dễ làm trước, ý khó để lần bổ sung sau',
      ],
      correctIndex: 1,
      explanation: 'Trả lời 1-đối-1 đầy đủ, khoa học kèm minh chứng cụ thể và nộp trước hạn 06 tháng là tiêu chuẩn vàng giúp hồ sơ đạt ngay sau lần bổ sung đầu tiên.',
    },
  },
];
