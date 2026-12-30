export type DossierTrackId =
  | 'actd-tan-duoc'
  | 'tt29-co-truyen'
  | 'duoc-lieu'
  | 'thay-doi-bo-sung';

export interface DossierItem {
  id: string;
  code: string;
  title: string;
  requiredFor: string;
  provider: string;
  legalFormat: string;
  purpose: string;
  commonPitfall: string;
  beginnerTip: string;
}

export interface DossierSection {
  id: string;
  partLabel: string;
  title: string;
  subtitle: string;
  rejectionShare: string;
  items: DossierItem[];
}

export interface DossierTrack {
  id: DossierTrackId;
  name: string;
  shortName: string;
  circular: string;
  agency: string;
  overview: string;
  sections: DossierSection[];
}

export const DOSSIER_TRACKS: DossierTrack[] = [
  {
    id: 'actd-tan-duoc',
    name: 'Hồ sơ Thuốc Tân dược (Chuẩn ACTD)',
    shortName: 'Tân dược (ACTD)',
    circular: 'TT 12/2025/TT-BYT & TT 32/2026/TT-BYT',
    agency: 'Cục Quản lý Dược (DAV)',
    overview:
      'Hồ sơ kỹ thuật chung ASEAN (ACTD) chia làm 4 Phần rõ rệt. Với thuốc Generic thông thường, doanh nghiệp tập trung 95% nguồn lực vào Phần I (Hành chính) và Phần II (Chất lượng — phần khó nhất), kèm báo cáo BE nếu thuộc danh mục. Thuốc mới (NCE) phải nộp đủ cả 4 phần.',
    sections: [
      {
        id: 'actd-p1',
        partLabel: 'Phần I',
        title: 'Tài liệu hành chính & Thông tin sản phẩm',
        subtitle: 'Chứng minh tư cách pháp lý, quyền đăng ký và nội dung nhãn/HDSD dự kiến lưu hành.',
        rejectionShare: 'Khoảng 28% lỗi bổ sung',
        items: [
          {
            id: 'p1-don-dk',
            code: 'I.1',
            title: 'Đơn đăng ký thuốc & Trang bìa, Mục lục chuẩn',
            requiredFor: 'Bắt buộc 100% hồ sơ',
            provider: 'Chuyên viên RA cơ sở đăng ký soạn thảo & Giám đốc ký tên, đóng dấu / ký số',
            legalFormat: 'Biểu mẫu mới nhất tại Phụ lục TT 12/2025 & 32/2026/TT-BYT, nộp trên Cổng DVC',
            purpose:
              'Khai báo chính thức toàn bộ thông tin định danh thuốc: tên thuốc, hoạt chất, hàm lượng, dạng bào chế, quy cách, hạn dùng, tên địa chỉ cơ sở đăng ký và tất cả cơ sở sản xuất tham gia (đóng gói, xuất xưởng...).',
            commonPitfall:
              'Ghi sai tên/địa chỉ nhà sản xuất không khớp từng dấu phẩy với CPP hoặc Giấy chứng nhận GMP; chọn nhầm biểu mẫu của Thông tư 08/2022 cũ.',
            beginnerTip:
              'Luôn đối chiếu chéo 3 tài liệu: Đơn đăng ký ↔ CPP/GMP ↔ Mẫu nhãn. Chỉ lệch một chữ viết tắt địa chỉ (như "Str." vs "Street") cũng có thể bị yêu cầu giải trình.',
          },
          {
            id: 'p1-giay-uy-quyen',
            code: 'I.2',
            title: 'Giấy ủy quyền & Tài liệu pháp lý cơ sở đăng ký / sản xuất',
            requiredFor: 'Bắt buộc (nhất là khi cơ sở đăng ký khác cơ sở sản xuất)',
            provider: 'Cơ sở sản xuất / Chủ sở hữu sản phẩm cấp cho Cơ sở đăng ký',
            legalFormat: 'Bản chính hoặc bản sao hợp lệ; nếu cấp ở nước ngoài phải hợp pháp hóa lãnh sự (trừ diện miễn)',
            purpose:
              'Xác nhận cơ sở đăng ký có quyền hợp pháp đứng tên hồ sơ tại Việt Nam, ký tên trên hồ sơ và chịu trách nhiệm trước pháp luật về sản phẩm.',
            commonPitfall:
              'Thiếu phạm vi ủy quyền cụ thể (ký hồ sơ, đứng tên SĐK, nộp bổ sung, giải trình), chữ ký người không có thẩm quyền đại diện pháp luật, hoặc hết hạn ủy quyền.',
            beginnerTip:
              'Với cơ sở trong nước, kiểm tra Giấy chứng nhận đủ điều kiện kinh doanh dược (ĐĐKKDD) còn hiệu lực và phạm vi kinh doanh có phù hợp loại thuốc không.',
          },
          {
            id: 'p1-cpp-gmp',
            code: 'I.3',
            title: 'Giấy chứng nhận sản phẩm dược (CPP) & Giấy chứng nhận GMP',
            requiredFor: 'CPP bắt buộc với thuốc nhập khẩu · GMP bắt buộc với mọi nhà máy sản xuất',
            provider: 'Cơ quan quản lý dược nước sở tại (nhập khẩu) hoặc Bộ Y tế VN (trong nước)',
            legalFormat: 'CPP mẫu WHO còn hiệu lực (tối đa 24 tháng nếu không ghi hạn), hợp pháp hóa lãnh sự hoặc có link xác thực điện tử chính thức',
            purpose:
              'Chứng minh thuốc đã được cấp phép và thực tế đang lưu hành an toàn tại nước sản xuất/tham chiếu, đồng thời nhà máy đạt chuẩn Thực hành tốt sản xuất thuốc (GMP).',
            commonPitfall:
              'CPP không đính kèm tờ tóm tắt đặc tính sản phẩm (SmPC) hoặc công thức đầy đủ; ô "actually on the market" ghi "No" mà không thuộc trường hợp đặc biệt; thiếu đánh giá GMP nhà máy nước ngoài theo NĐ 163/2025.',
            beginnerTip:
              'Với thuốc sản xuất trong nước đã có dữ liệu GMP trên Cổng thông tin Cục QLD, theo quy định chuyển đổi số mới có thể tra cứu viện dẫn thay vì nộp bản sao giấy dày cộp.',
          },
          {
            id: 'p1-nhan-hdsd',
            code: 'I.4',
            title: 'Mẫu nhãn thuốc (ngoài, trung gian, trực tiếp) & Tờ hướng dẫn sử dụng (HDSD)',
            requiredFor: 'Bắt buộc 100% hồ sơ',
            provider: 'Bộ phận RA phối hợp Marketing (thiết kế nhãn) & Y khoa (soạn HDSD)',
            legalFormat: 'Tuân thủ nghiêm ngặt Thông tư 01/2018/TT-BYT & 23/2023/TT-BYT (VBHN 01/VBHN-BYT)',
            purpose:
              'Cung cấp thông tin chính xác cho bác sĩ, dược sĩ và người bệnh về cách dùng, liều lượng, chống chỉ định, cảnh báo đặc biệt và điều kiện bảo quản.',
            commonPitfall:
              'Thiếu ký hiệu "Rx" với thuốc kê đơn; chỉ định/liều dùng không khớp biệt dược gốc; điều kiện bảo quản ghi chung chung ("nơi khô mát") thay vì con số nhiệt độ cụ thể ("dưới 30°C").',
            beginnerTip:
              'Hãy tra cứu tờ HDSD của biệt dược gốc hoặc công văn cập nhật dược cảnh giác mới nhất của Cục QLD trước khi chốt bản thảo HDSD.',
          },
        ],
      },
      {
        id: 'actd-p2',
        partLabel: 'Phần II',
        title: 'Tài liệu về Chất lượng (Quality — CMC)',
        subtitle: 'Trái tim kỹ thuật của hồ sơ ACTD: gồm Phần S (Dược chất - Drug Substance) và Phần P (Thành phẩm - Drug Product).',
        rejectionShare: 'Khoảng 55%–60% lỗi bổ sung',
        items: [
          {
            id: 'p2-s-api',
            code: 'II.S (S1–S7)',
            title: 'Hồ sơ Dược chất (API): Quy trình tổng hợp, Tạp chất, Tiêu chuẩn & Độ ổn định API',
            requiredFor: 'Bắt buộc cho mọi dược chất trong công thức',
            provider: 'Nhà sản xuất hoạt chất (API Manufacturer) cung cấp qua hồ sơ mở (Open Part DMF) hoặc Chứng chỉ CEP (Châu Âu)',
            legalFormat: 'Bản gốc từ nhà sản xuất API có ký xác nhận, kèm bản xác nhận nguồn gốc GMP của nhà máy sản xuất API',
            purpose:
              'Chứng minh hoạt chất đầu vào tinh khiết, quy trình tổng hợp ổn định, kiểm soát chặt tạp chất liên quan, dung môi tồn dư, tạp nguyên tố (ICH Q3D) và nguy cơ tạp Nitrosamine.',
            commonPitfall:
              'Thiếu đánh giá nguy cơ tạp Nitrosamine; dùng tiêu chuẩn dược điển cũ (ví dụ USP 38 thay vì bản hiện hành); thiếu CoA của 3 lô API liên tiếp.',
            beginnerTip:
              'Nếu nhà sản xuất API có chứng chỉ CEP (Certificate of Suitability của EDQM Châu Âu) còn hiệu lực, hồ sơ Phần S sẽ gọn và rất dễ được chuyên gia chấp nhận!',
          },
          {
            id: 'p2-p1-p2',
            code: 'II.P1–P2',
            title: 'Mô tả thành phần, Công thức bào chế & Nghiên cứu phát triển dược học',
            requiredFor: 'Bắt buộc 100% hồ sơ',
            provider: 'Phòng R&D (Nghiên cứu & Phát triển) của nhà máy sản xuất',
            legalFormat: 'Báo cáo phát triển công thức, biện luận lựa chọn tá dược, bao bì, độ hòa tan so sánh',
            purpose:
              'Giải thích vì sao chọn công thức tá dược này, hàm lượng có dư (overage) hay không, chứng minh độ tương thích giữa hoạt chất – tá dược – bao bì tiếp xúc trực tiếp.',
            commonPitfall:
              'Không giải thích rõ vai trò của từng tá dược; dùng tá dược đóng vai trò đặc biệt (chất bảo quản, chống oxy hóa) nhưng không định lượng trong tiêu chuẩn thành phẩm.',
            beginnerTip:
              'Thuốc muốn xin miễn thử BE theo nhóm BCS phải trình bày dữ liệu thử độ hòa tan so sánh ở 3 môi trường pH (1.2, 4.5, 6.8) kèm hệ số tương đồng f2 ≥ 50 ngay tại mục này.',
          },
          {
            id: 'p2-p3',
            code: 'II.P3',
            title: 'Quy trình sản xuất, Kiểm soát trong quá trình (IPC) & Thẩm định quy trình',
            requiredFor: 'Bắt buộc 100% hồ sơ',
            provider: 'Bộ phận Sản xuất & QA (Đảm bảo chất lượng)',
            legalFormat: 'Sơ đồ quy trình, mô tả từng công đoạn, cỡ lô sản xuất thương mại, đề cương/báo cáo thẩm định quy trình trên 3 lô liên tiếp',
            purpose:
              'Chứng minh nhà máy có thể sản xuất lặp lại ổn định ở quy mô thương mại mà mọi lô đều đạt đồng đều chất lượng.',
            commonPitfall:
              'Cỡ lô sản xuất thử nghiệm (pilot batch) quá nhỏ so với quy định tối thiểu (thông thường ≥ 1/10 cỡ lô thương mại hoặc ≥ 100.000 đơn vị liều với viên uống rắn); thiếu thông số thiết bị trọng yếu.',
            beginnerTip:
              'Với thuốc tiêm/thuốc nhỏ mắt vô khuẩn, bắt buộc phải có báo cáo thẩm định quy trình tiệt trùng hoặc mô phỏng đóng lọ vô trùng (Media Fill) cực kỳ chặt chẽ.',
          },
          {
            id: 'p2-p5',
            code: 'II.P5',
            title: 'Tiêu chuẩn chất lượng thành phẩm, Phương pháp kiểm nghiệm & Thẩm định phương pháp',
            requiredFor: 'Bắt buộc 100% hồ sơ',
            provider: 'Phòng Kiểm nghiệm (QC) / Trung tâm kiểm nghiệm đạt GLP',
            legalFormat: 'Bản Tiêu chuẩn cơ sở (TCCS) có chữ ký đóng dấu + Báo cáo thẩm định phương pháp phân tích (ICH Q2) + Phiếu kiểm nghiệm (CoA) 3 lô',
            purpose:
              'Thiết lập bộ "thước đo" chất lượng thành phẩm (độ hòa tan, định lượng, đồng đều hàm lượng, tạp chất, giới hạn vi sinh) và chứng minh phương pháp đo chính xác, tuyến tính, đặc hiệu.',
            commonPitfall:
              'Xây dựng TCCS có mức giới hạn lỏng lẻo hơn chuyên luận Dược điển (DĐVN V, USP, BP, EP); thiếu sắc ký đồ HPLC gốc đính kèm báo cáo thẩm định phương pháp phân tích.',
            beginnerTip:
              'Luôn nhớ nguyên tắc: Tiêu chuẩn cơ sở (TCCS) chỉ được phép bằng hoặc CAO HƠN (chặt hơn) chuyên luận Dược điển tham chiếu, tuyệt đối không được thấp hơn!',
          },
          {
            id: 'p2-p8',
            code: 'II.P8',
            title: 'Hồ sơ nghiên cứu Độ ổn định (Stability Study — Vùng khí hậu IVb)',
            requiredFor: 'Bắt buộc 100% hồ sơ',
            provider: 'Phòng R&D / QA / QC theo dõi trong tủ vi khí hậu chuẩn',
            legalFormat: 'Bảng số liệu thực tế ở điều kiện dài hạn (30°C ± 2°C / 75% ± 5% RH) và lão hóa cấp tốc (40°C / 75% RH) + cam kết tiếp tục theo dõi đến hết hạn dùng',
            purpose:
              'Chứng minh thuốc giữ nguyên chất lượng, hàm lượng và an toàn trong suốt hạn dùng đề xuất (24 hoặc 36 tháng) trong điều kiện khí hậu nóng ẩm của Việt Nam (Vùng IVb).',
            commonPitfall:
              'Thuốc nhập khẩu từ Châu Âu/Mỹ chỉ nộp dữ liệu vùng khí hậu II (25°C/60% RH) mà không có dữ liệu vùng IVb (30°C/75% RH); đề xuất hạn dùng 36 tháng khi dữ liệu dài hạn mới đạt 6 tháng mà ngoại suy không hợp lệ.',
            beginnerTip:
              'Việt Nam thuộc Vùng khí hậu IVb (nóng ẩm cao nhất). Đây là bẫy lớn nhất khi nhận hồ sơ thuốc nhập khẩu từ Châu Âu — luôn kiểm tra nhiệt độ/độ ẩm thử nghiệm đầu tiên!',
          },
        ],
      },
      {
        id: 'actd-p3-p4',
        partLabel: 'Phần III & IV',
        title: 'Dữ liệu Tiền lâm sàng, Lâm sàng & Tương đương sinh học (BE)',
        subtitle: 'Chứng minh tính an toàn và hiệu quả điều trị trên động vật và trên người.',
        rejectionShare: 'Khoảng 12%–17% lỗi bổ sung',
        items: [
          {
            id: 'p3-preclinical',
            code: 'III (Tiền lâm sàng)',
            title: 'Báo cáo Dược lý học, Dược động học & Độc tính (Thuốc mới)',
            requiredFor: 'Bắt buộc với Thuốc mới (NCE), Sinh phẩm mới · Miễn với Thuốc Generic',
            provider: 'Chủ sở hữu phát minh thuốc (Originator) / Trung tâm nghiên cứu đạt GLP',
            legalFormat: 'Tổng quan tiền lâm sàng (Nonclinical Overview) & các báo cáo nghiên cứu độc tính cấp, bán trường diễn, gây đột biến, sinh ung thư',
            purpose:
              'Xác định giới hạn liều an toàn trước khi đưa thuốc vào thử nghiệm trên người và phát hiện độc tính cơ quan đích.',
            commonPitfall:
              'Thuốc phối hợp liều cố định mới (FDC) nhưng lại nhầm tưởng là Generic nên bỏ trống hoàn toàn Phần III mà không có biện luận tương tác dược lý.',
            beginnerTip:
              'Nếu là Thuốc Generic 100% cùng hoạt chất, hàm lượng, dạng bào chế đã có lâu năm, bạn chỉ cần ghi chú "Miễn nộp theo quy định đối với thuốc Generic".',
          },
          {
            id: 'p4-clinical-be',
            code: 'IV (Lâm sàng / BE)',
            title: 'Dữ liệu Lâm sàng (Phase I–III) hoặc Báo cáo Tương đương sinh học (BE)',
            requiredFor: 'Thuốc mới: Phase I–III · Thuốc Generic thuộc danh mục TT 07/2022: Báo cáo BE',
            provider: 'Trung tâm thử nghiệm lâm sàng / thử BE đạt GCP & GLP (trong nước hoặc quốc tế)',
            legalFormat: 'Báo cáo nghiên cứu BE hoàn chỉnh (đề cương, chấp thuận Hội đồng đạo đức, hồ sơ phân tích mẫu sinh học, thống kê khoảng tin cậy 90% của Cmax và AUC nằm trong 80,00%–125,00%)',
            purpose:
              'Với thuốc mới: chứng minh hiệu quả điều trị và hồ sơ an toàn trên bệnh nhân. Với thuốc Generic: chứng minh tốc độ và mức độ hấp thu vào máu tương đương với biệt dược gốc.',
            commonPitfall:
              'Chọn sai thuốc đối chứng (Comparator) không phải biệt dược gốc theo quy định; cỡ mẫu thử BE quá nhỏ; lô thuốc đem thử BE không trùng công thức/cỡ lô tối thiểu so với hồ sơ đăng ký.',
            beginnerTip:
              'Chỉ cần nắm chắc con số vàng của BE: Khoảng tin cậy 90% của tỷ lệ trung bình nhân (Test/Reference) cho Cmax và AUC phải nằm gọn trong [80,00% – 125,00%] (thuốc có khoảng điều trị hẹp còn siết chặt hơn: 90,00% – 111,11%).',
          },
        ],
      },
    ],
  },
  {
    id: 'tt29-co-truyen',
    name: 'Hồ sơ Thuốc Cổ truyền (Thông tư 29/2025/TT-BYT)',
    shortName: 'Thuốc cổ truyền (TT 29)',
    circular: 'TT 29/2025/TT-BYT (thay thế TT 21/2018 & 39/2021)',
    agency: 'Cục Quản lý Y, Dược cổ truyền (TMM)',
    overview:
      'Khác hoàn toàn cấu trúc ACTD của tân dược, hồ sơ Thuốc cổ truyền theo Thông tư 29/2025/TT-BYT gồm 2 trụ cột lớn: Phần Hồ sơ hành chính và Phần Hồ sơ kỹ thuật (Chất lượng, An toàn, Hiệu quả), tập trung mạnh vào nguồn gốc dược liệu, căn cứ bài thuốc y văn và cao bán thành phẩm.',
    sections: [
      {
        id: 'tt29-hc',
        partLabel: 'Phần Hành chính',
        title: 'Pháp lý cơ sở, Bài thuốc & Mẫu nhãn YHCT',
        subtitle: 'Xác lập tư cách cơ sở sản xuất GMP thuốc cổ truyền và nội dung công năng chủ trị đúng chuẩn YHCT.',
        rejectionShare: 'Khoảng 35% lỗi bổ sung',
        items: [
          {
            id: 'ct-don-muc-luc',
            code: 'HC.1',
            title: 'Trang bìa, Mục lục, Đơn đăng ký theo biểu mẫu TT 29/2025/TT-BYT',
            requiredFor: 'Bắt buộc cho TCT, VNCT, VCT, DL',
            provider: 'Cơ sở đăng ký soạn lập, người đại diện pháp luật ký đóng dấu',
            legalFormat: 'Biểu mẫu Phụ lục Thông tư 29/2025/TT-BYT; phần phân cách đánh số thứ tự rõ ràng',
            purpose:
              'Khai báo nhóm sản phẩm đăng ký (thuốc cổ truyền trong nước TCT, nước ngoài VNCT, vị thuốc VCT hay dược liệu DL), thành phần vị thuốc tính theo gam dược liệu khô và tương đương cao.',
            commonPitfall:
              'Không quy đổi rõ lượng cao chiết tương ứng với bao nhiêu gam dược liệu khô nguyên bản; ghi sai tên khoa học Latin hoặc bộ phận dùng của dược liệu theo Dược điển VN V.',
            beginnerTip:
              'Trong công thức thuốc cổ truyền, luôn phải ghi rõ: Tên tiếng Việt + Tên Latin + Bộ phận dùng (ví dụ: Đương quy - Radix Angelicae sinensis - rễ) + khối lượng quy về dược liệu khô!',
          },
          {
            id: 'ct-gmp-phaply',
            code: 'HC.2',
            title: 'Giấy chứng nhận GMP thuốc cổ truyền, ĐĐKKDD & Pháp lý nhà cung cấp bán thành phẩm',
            requiredFor: 'Bắt buộc (miễn nộp bản giấy nếu đã có dữ liệu trên Cổng Bộ Y tế)',
            provider: 'Cơ sở đăng ký, Cơ sở sản xuất thành phẩm & Cơ sở sản xuất cao dược liệu / vỏ nang',
            legalFormat: 'Viện dẫn số giấy phép điện tử trên hệ thống Bộ Y tế; bản hợp pháp hóa lãnh sự với thuốc nhập khẩu VNCT',
            purpose:
              'Bảo đảm cả chuỗi từ chế biến dược liệu, chiết xuất cao bán thành phẩm đến đóng gói viên thành phẩm đều đạt chuẩn GMP thuốc cổ truyền.',
            commonPitfall:
              'Mua cao khô bán thành phẩm từ đơn vị ngoài nhưng quên nộp hồ sơ pháp lý và tiêu chuẩn của nhà sản xuất cao (lỗi cực kỳ phổ biến từ sau TT 39/2021 và siết chặt tiếp ở TT 29/2025).',
            beginnerTip:
              'Kiểm tra xem phạm vi trên giấy GMP của nhà máy có đúng dạng bào chế dự kiến không (ví dụ GMP dây chuyền viên hoàn cứng khác với viên nang cứng hoặc siro).',
          },
          {
            id: 'ct-nhan-hdsd',
            code: 'HC.3',
            title: 'Mẫu nhãn & Tờ HDSD (Công năng, Chủ trị theo lý luận Y học cổ truyền)',
            requiredFor: 'Bắt buộc 100%',
            provider: 'Bộ phận RA phối hợp Bác sĩ/Dược sĩ YHCT',
            legalFormat: 'Tuân thủ TT 01/2018, TT 23/2023 và quy định ghi nhãn riêng cho thuốc cổ truyền trong TT 29/2025 (chuẩn bị lộ trình mã QR/truy xuất)',
            purpose:
              'Truyền đạt chính xác công năng, chủ trị, kiêng kỵ (phụ nữ có thai, thể hàn/nhiệt) và liều dùng của bài thuốc cổ truyền.',
            commonPitfall:
              'Tự ý viết chỉ định điều trị bệnh lý theo danh pháp Tây y (như "chữa tiểu đường tuýp 2", "hạ mỡ máu LDL") khi không có thử nghiệm lâm sàng chứng minh.',
            beginnerTip:
              'Mẹo vàng: Chỉ định thuốc cổ truyền miễn thử lâm sàng phải trích khớp sát với y văn cổ phương hoặc chuyên luận thuốc cổ truyền tương tự đã được Bộ Y tế cấp phép.',
          },
        ],
      },
      {
        id: 'tt29-kt',
        partLabel: 'Phần Kỹ thuật',
        title: 'Chất lượng dược liệu, Quy trình bào chế & Căn cứ An toàn – Hiệu quả',
        subtitle: 'Chứng minh dược liệu sạch, định tính đúng loài, ổn định chất lượng và căn cứ miễn/thử lâm sàng.',
        rejectionShare: 'Khoảng 65% lỗi bổ sung',
        items: [
          {
            id: 'ct-nguon-goc-dl',
            code: 'KT.1',
            title: 'Tiêu chuẩn chất lượng dược liệu đầu vào, tá dược, vỏ nang & Chứng minh nguồn gốc',
            requiredFor: 'Bắt buộc 100%',
            provider: 'Nhà cung cấp dược liệu + Phòng QC nhà máy',
            legalFormat: 'Tiêu chuẩn theo DĐVN V / TCCS, hồ sơ truy xuất nguồn gốc hợp pháp, phiếu kiểm nghiệm lô dược liệu',
            purpose:
              'Ngăn ngừa dược liệu giả, nhầm loài, tồn dư thuốc trừ sâu, lưu huỳnh (SO2) sấy quá mức, kim loại nặng (As, Pb, Hg, Cd) và độc tố vi nấm Aflatoxin.',
            commonPitfall:
              'Phiếu kiểm nghiệm dược liệu thiếu chỉ tiêu định tính đặc trưng, thiếu kiểm soát kim loại nặng hoặc giới hạn nhiễm khuẩn/nấm mốc theo DĐVN V.',
            beginnerTip:
              'Nếu bài thuốc chứa vị thuốc có độc tính (ví dụ Mã tiền, Phụ tử, Bán hạ sống...), bắt buộc phải mô tả cực kỳ chi tiết quy trình bào chế giảm độc (chích, chế) và chỉ tiêu giới hạn độc chất.',
          },
          {
            id: 'ct-qt-tccs',
            code: 'KT.2',
            title: 'Quy trình chiết xuất, bào chế, Tiêu chuẩn thành phẩm (TCCS) & Độ ổn định',
            requiredFor: 'Bắt buộc 100%',
            provider: 'Phòng R&D, Sản xuất và QC của nhà máy (có chữ ký & đóng dấu xác nhận)',
            legalFormat: 'Mô tả quy trình chiết (dung môi, tỷ lệ nước/dược liệu, nhiệt độ, thời gian cô cao), TCCS có sắc ký lớp mỏng (TLC) / HPLC, dữ liệu độ ổn định ít nhất 2 lô vùng IVb',
            purpose:
              'Chứng minh bài thuốc được bào chế đồng nhất giữa các lô và định tính được sự hiện diện thực sự của các vị thuốc chính (Quân, Thần) trong thành phẩm.',
            commonPitfall:
              'Thành phẩm có 10 vị thuốc nhưng TCCS chỉ định tính sơ sài 1–2 vị; không đính kèm ảnh chụp bản sắc ký lớp mỏng (TLC) rõ nét đối chiếu với dược liệu chuẩn và mẫu trắng.',
            beginnerTip:
              'Chuyên gia Cục QLYDCT rất kỹ ảnh sắc ký TLC: bản sắc ký phải thể hiện rõ vết của mẫu thử, mẫu dược liệu chuẩn (hoặc chất chuẩn) và mẫu âm tính (không có vị thuốc đó) để chứng minh độ đặc hiệu!',
          },
          {
            id: 'ct-an-toan-hieu-qua',
            code: 'KT.3',
            title: 'Tài liệu chứng minh An toàn – Hiệu quả & Biện luận miễn thử lâm sàng',
            requiredFor: 'Bắt buộc 100%',
            provider: 'Bộ phận RA + Chuyên gia YHCT (hoặc Trung tâm GCP nếu phải thử lâm sàng)',
            legalFormat: 'Bản sao trích lục sách y văn kinh điển (Hải Thượng Y Tông Tâm Lĩnh, Nam Dược Thần Hiệu, Dược điển...) hoặc báo cáo thử độc tính & lâm sàng',
            purpose:
              'Xác nhận bài thuốc an toàn, có căn cứ điều trị xác thực theo tiêu chí Thông tư 29/2025/TT-BYT.',
            commonPitfall:
              'Gia giảm (thêm/bớt) vị thuốc hoặc thay đổi mạnh tỷ lệ so với bài thuốc cổ phương gốc nhưng vẫn xin miễn thử lâm sàng mà không có căn cứ khoa học hợp lệ.',
            beginnerTip:
              'Kiểm tra kỹ 2 cửa miễn thử lâm sàng trong TT 29/2025: (1) Đúng bài thuốc cổ phương kinh điển, hoặc (2) Cùng thành phần, hàm lượng, dạng bào chế, chỉ định với thuốc đã cấp SĐK trước 01/01/2017.',
          },
        ],
      },
    ],
  },
  {
    id: 'duoc-lieu',
    name: 'Hồ sơ Thuốc Dược liệu (Nộp tại Cục QLD)',
    shortName: 'Thuốc dược liệu',
    circular: 'TT 12/2025/TT-BYT & TT 32/2026/TT-BYT',
    agency: 'Cục Quản lý Dược (DAV)',
    overview:
      'Thuốc dược liệu là "cầu nối" giữa cây cỏ và khoa học hiện đại: nộp theo chuẩn ACTD tại Cục Quản lý Dược giống Tân dược, nhưng trọng tâm Phần II là chuẩn hóa dịch chiết (DER, hoạt chất đánh dấu) và Phần IV là bằng chứng y văn hiện đại (WHO, EMA HMPC).',
    sections: [
      {
        id: 'dl-p1-p2',
        partLabel: 'Phần I & II',
        title: 'Hành chính ACTD & Tiêu chuẩn Cao chiết chuẩn hóa',
        subtitle: 'Kiểm soát từ vùng trồng dược liệu (GACP) đến tỷ lệ chiết xuất và định lượng hoạt chất đánh dấu.',
        rejectionShare: 'Khoảng 70% lỗi bổ sung',
        items: [
          {
            id: 'dl-cao-chiet',
            code: 'DL.II.S',
            title: 'Hồ sơ Nguyên liệu dược liệu & Cao chiết chuẩn hóa (DER, Dung môi, Marker)',
            requiredFor: 'Bắt buộc 100%',
            provider: 'Nhà sản xuất cao chiết đạt GMP & Nhà cung cấp dược liệu',
            legalFormat: 'Tiêu chuẩn dược liệu, quy trình chiết xuất, tỷ lệ dược liệu/cao (DER), tồn dư dung môi chiết (ethanol, methanol, aceton...), định lượng nhóm chất chính',
            purpose:
              'Đảm bảo hàm lượng hoạt chất có tác dụng dược lý (ví dụ 24% Flavonol glycosid & 6% Terpen lacton trong cao Bạch quả) luôn ổn định ở mọi lô.',
            commonPitfall:
              'Chỉ ghi "Cao khô lá Bạch quả 40mg" mà không nêu tỷ lệ chiết (35–67:1), dung môi chiết (aceton 60%) và giới hạn acid ginkgolic (< 5 ppm) theo Dược điển Châu Âu/Mỹ.',
            beginnerTip:
              'Trong thuốc dược liệu, 2 loại cao cùng tên cây nhưng khác dung môi chiết (nước vs cồn 70%) sẽ cho thành phần hóa học hoàn toàn khác nhau — chuyên gia luôn kiểm tra tỷ lệ DER và dung môi đầu tiên!',
          },
          {
            id: 'dl-y-van',
            code: 'DL.III–IV',
            title: 'Bằng chứng Dược lý & Lâm sàng hiện đại (WHO / EMA Monographs)',
            requiredFor: 'Bắt buộc (thay cho thử lâm sàng mới nếu thuộc diện công nhận y văn)',
            provider: 'Chuyên viên RA & Bộ phận Y khoa tra cứu và tổng hợp',
            legalFormat: 'Trích dẫn chuyên luận WHO Monographs on Selected Medicinal Plants, EMA HMPC (Well-established use), Dược điển hoặc báo cáo thử lâm sàng',
            purpose:
              'Chứng minh chỉ định y học hiện đại trên tờ HDSD có bằng chứng khoa học tin cậy về hiệu lực và liều dùng an toàn.',
            commonPitfall:
              'Nhầm lẫn lấy tài liệu thực phẩm bảo vệ sức khỏe (TPCN) hoặc bài báo không uy tín làm căn cứ cho chỉ định điều trị bệnh của thuốc dược liệu.',
            beginnerTip:
              'Nếu không có dữ liệu y văn hiện đại (WHO/EMA) chứng minh chỉ định Tây y, hãy cân nhắc xem sản phẩm có bản chất là Thuốc cổ truyền để chuyển hướng đăng ký sang Cục QLYDCT.',
          },
        ],
      },
    ],
  },
  {
    id: 'thay-doi-bo-sung',
    name: 'Hồ sơ Thay đổi, Bổ sung sau cấp phép (MaV / MiV)',
    shortName: 'Thay đổi, bổ sung',
    circular: 'Phụ lục II TT 12/2025 & TT 32/2026 (hoặc TT 29/2025 với CT)',
    agency: 'Cục QLD (DAV) hoặc Cục QLYDCT (TMM)',
    overview:
      'Sau khi thuốc có SĐK, mọi chỉnh sửa từ màu vỏ hộp đến đổi nhà máy sản xuất đều phải nộp hồ sơ thay đổi, bổ sung. Bí quyết cốt lõi là tra đúng mã phân loại tại Phụ lục II: MaV (Thay đổi lớn), MiV-PA (Nhỏ cần duyệt trước) hay MiV-N (Nhỏ chỉ cần thông báo).',
    sections: [
      {
        id: 'tdbs-core',
        partLabel: 'Phụ lục II',
        title: 'Thành phần cốt lõi của hồ sơ Thay đổi, Bổ sung',
        subtitle: 'Tập trung chứng minh "Trước khi đổi" và "Sau khi đổi" là tương đương về chất lượng, an toàn và hiệu quả.',
        rejectionShare: 'Khoảng 40% lỗi do phân loại sai mã hoặc thiếu bảng đối chiếu',
        items: [
          {
            id: 'tdbs-bang-so-sanh',
            code: 'TĐBS.1',
            title: 'Đơn đề nghị & Bảng tóm tắt đối chiếu Nội dung Cũ vs Nội dung Đề nghị Mới',
            requiredFor: 'Bắt buộc cho cả MaV, MiV-PA và MiV-N',
            provider: 'Chuyên viên RA lập bảng song song 2 cột (Đã phê duyệt / Đề nghị thay đổi)',
            legalFormat: 'Biểu mẫu Phụ lục II hiện hành, ghi rõ mã số thay đổi (ví dụ MaV-1, MiV-PA3, MiV-N2)',
            purpose:
              'Giúp chuyên gia thẩm định nhìn thấy ngay trong 30 giây chính xác những gì đang thay đổi và cam kết mọi nội dung khác giữ nguyên 100%.',
            commonPitfall:
              'Chỉ nộp bản mới (nhãn mới/TCCS mới) mà không làm bảng so sánh gạch chân/bôi đậm điểm khác biệt; gộp thay đổi MaV vào hồ sơ MiV-N.',
            beginnerTip:
              'Khi gộp nhiều thay đổi nhỏ và lớn trong cùng 1 bộ hồ sơ, toàn bộ hồ sơ đó sẽ được phân loại theo mức CAO NHẤT (ví dụ: 1 MaV + 2 MiV-N = 1 hồ sơ MaV).',
          },
          {
            id: 'tdbs-du-lieu-chung-minh',
            code: 'TĐBS.2',
            title: 'Dữ liệu kỹ thuật chứng minh tính tương đương (Độ ổn định, Độ hòa tan, CoA)',
            requiredFor: 'Bắt buộc với MaV và các MiV-PA liên quan chất lượng',
            provider: 'Phòng QC / QA / R&D của nhà máy',
            legalFormat: 'Tùy từng mã thay đổi trong Phụ lục II (thường gồm CoA so sánh 2–3 lô trước/sau đổi, độ hòa tan f2, độ ổn định 6 tháng cấp tốc & dài hạn)',
            purpose:
              'Chứng minh việc đổi nhà cung cấp API, đổi quy trình hay tăng hạn dùng không làm giảm chất lượng thuốc.',
            commonPitfall:
              'Xin đổi nhà sản xuất API hoặc tăng hạn dùng từ 24 lên 36 tháng nhưng chỉ nộp cam kết suông mà thiếu số liệu độ ổn định thực tế đủ 36 tháng trên 3 lô.',
            beginnerTip:
              'Mỗi mã thay đổi trong Phụ lục II đều liệt kê sẵn 2 cột: "Điều kiện đáp ứng (C)" và "Tài liệu phải nộp (D)". Hãy rà soát từng chữ C và D như checklist tuyệt đối!',
          },
        ],
      },
    ],
  },
];
