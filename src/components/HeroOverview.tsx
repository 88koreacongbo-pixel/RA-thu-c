import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  FileSearch,
  Scale,
} from 'lucide-react';
import type { NavSectionId } from './Navbar';

interface HeroOverviewProps {
  onNavigate: (section: NavSectionId) => void;
  completedChecklistCount: number;
  totalChecklistCount: number;
  completedRoadmapCount: number;
  totalRoadmapCount: number;
  bestQuizScore: number | null;
}

const LIFECYCLE_STAGES = [
  {
    id: 1,
    step: '01',
    title: 'Phân loại & Chuẩn bị hồ sơ',
    duration: '2–6 tháng chuẩn bị',
    owner: 'Doanh nghiệp (RA + R&D + QC + QA)',
    description:
      'Xác định đúng nhóm thuốc (Tân dược, Cổ truyền, Dược liệu hay Sinh phẩm), kiểm tra xem hoạt chất có phải thử Tương đương sinh học (BE) hay không, đối chiếu GMP/CPP và lắp ghép toàn bộ tài liệu theo chuẩn ACTD hoặc Thông tư 29/2025/TT-BYT.',
    deliverables: [
      'Xác định đúng Cục tiếp nhận (Cục QLD hay Cục QLYDCT)',
      'Hoàn tất dữ liệu độ ổn định vùng IVb (30°C / 75% RH) và TCCS',
      'Soạn mẫu nhãn và tờ HDSD đúng Thông tư 01/2018 & 23/2023/TT-BYT',
    ],
  },
  {
    id: 2,
    step: '02',
    title: 'Nộp trực tuyến & Tiếp nhận',
    duration: '15–30 ngày rà soát hành chính',
    owner: 'Cổng Dịch vụ công Bộ Y tế',
    description:
      'Cơ sở đăng ký khai báo hồ sơ điện tử, ký số và đóng phí thẩm định trên Cổng dịch vụ công (dichvucong.dav.gov.vn hoặc hệ thống Cục QLYDCT). Bộ phận tiếp nhận kiểm tra tính hợp lệ ban đầu và cấp Phiếu tiếp nhận hồ sơ.',
    deliverables: [
      'Kê khai đúng biểu mẫu điện tử hiện hành (TT 12/2025, TT 32/2026 hoặc TT 29/2025)',
      'Đóng đủ lệ phí thẩm định theo quy định Bộ Tài chính',
      'Nhận mã hồ sơ theo dõi tiến độ thẩm định trực tuyến',
    ],
  },
  {
    id: 3,
    step: '03',
    title: 'Thẩm định chuyên gia & Bổ sung',
    duration: 'Tối đa 06 tháng để nộp bổ sung',
    owner: 'Tiểu ban chuyên gia (Pháp chế, Chất lượng, Dược lý/Lâm sàng)',
    description:
      'Hồ sơ được phân công cho các nhóm chuyên gia độc lập thẩm định từng phần. Nếu có thiếu sót hoặc cần làm rõ (rất phổ biến), Cục ban hành Công văn yêu cầu sửa đổi, bổ sung. Doanh nghiệp có tối đa 06 tháng (và giới hạn số lần bổ sung) để giải trình và hoàn thiện.',
    deliverables: [
      'Đọc kỹ từng ý yêu cầu của Tiểu ban Pháp chế, Bào chế–Kiểm nghiệm, Dược lý',
      'Phối hợp nhà máy / QC khắc phục tận gốc (test lại, sửa nhãn, xin lại CPP)',
      'Nộp Công văn giải trình trả lời 1-đối-1 kèm tài liệu cập nhật đúng hạn 06 tháng',
    ],
  },
  {
    id: 4,
    step: '04',
    title: 'Hội đồng tư vấn & Cấp SĐK',
    duration: 'Hiệu lực SĐK 05 năm (hoặc 03 năm)',
    owner: 'Hội đồng tư vấn cấp GĐKLH — Bộ Y tế',
    description:
      'Sau khi các chuyên gia đánh giá Đạt, hồ sơ được trình Hội đồng tư vấn cấp Giấy đăng ký lưu hành thuốc họp xét duyệt. Khi có Quyết định cấp SĐK, doanh nghiệp thực hiện kê khai giá, in ấn bao bì đúng mẫu duyệt và theo dõi gia hạn/thay đổi sau cấp phép.',
    deliverables: [
      'Nhận Quyết định cấp GĐKLH và mã Số đăng ký (VD, VN, TCT, VNCT, QLSP...)',
      'Lưu trữ bộ hồ sơ gốc đối chiếu phục vụ hậu kiểm & thanh tra',
      'Nộp hồ sơ Thay đổi/Bổ sung (MaV/MiV) khi có điều chỉnh và Gia hạn trước hạn 12 tháng',
    ],
  },
];

const KEY_BENCHMARKS = [
  {
    metric: '12 tháng',
    label: 'Thẩm định cấp mới GĐKLH',
    note: 'Thời hạn pháp định tối đa với hồ sơ cấp mới đầy đủ',
  },
  {
    metric: '03 tháng',
    label: 'Gia hạn & Thay đổi bổ sung',
    note: 'Áp dụng cho Gia hạn, MaV và MiV-PA cần phê duyệt',
  },
  {
    metric: '06 tháng',
    label: 'Hạn trả lời công văn bổ sung',
    note: 'Quá 06 tháng không nộp bổ sung, hồ sơ tự động hết giá trị',
  },
  {
    metric: '02 lần',
    label: 'Số lần sửa đổi, bổ sung',
    note: 'Chuẩn bị kỹ từ đầu giúp rút ngắn 6–12 tháng chờ đợi',
  },
];

export const HeroOverview: React.FC<HeroOverviewProps> = ({
  onNavigate,
  completedChecklistCount,
  totalChecklistCount,
  completedRoadmapCount,
  totalRoadmapCount,
  bestQuizScore,
}) => {
  const [activeStageId, setActiveStageId] = useState<number>(1);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const activeStage =
    LIFECYCLE_STAGES.find((s) => s.id === activeStageId) ?? LIFECYCLE_STAGES[0];

  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-18">
        {/* 2-Column Balanced Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-sm font-medium text-teal-800">
                Cập nhật pháp lý mới nhất 2026 · Luật Dược 44/2024 · TT 32/2026 · TT 68/2026 · ICH Q3A/Q3B/Q6A/Q6B &amp; CTD/ACTD
              </p>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-slate-900 leading-[1.16] max-w-2xl">
                Học Đăng ký lưu hành thuốc tại Việt Nam từ con số 0
              </h1>

              <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-2xl">
                Hệ thống kiến thức thực chiến dành cho người mới bắt đầu và chuyên viên pháp chế dược (RA):
                tra cứu đầy đủ văn bản hiện hành, phân biệt rành mạch hồ sơ Tân dược, Thuốc cổ truyền,
                Thuốc dược liệu, Sinh phẩm và nắm trọn cách xử lý công văn yêu cầu bổ sung.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('phan-loai')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
              >
                So sánh các loại hồ sơ thuốc
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('bo-sung')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
              >
                Xem các lỗi hay bị bổ sung
              </button>
            </div>

            {/* Quiet Learning Progress Summary (Real persisted user state) */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600 tabular-nums">
              <span>
                Lộ trình nhập môn:{' '}
                <strong className="text-slate-900 font-semibold">
                  {completedRoadmapCount}/{totalRoadmapCount} chặng
                </strong>
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>
                Checklist hồ sơ:{' '}
                <strong className="text-slate-900 font-semibold">
                  {completedChecklistCount}/{totalChecklistCount} đầu mục
                </strong>
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>
                Trắc nghiệm thẩm định:{' '}
                <strong className="text-slate-900 font-semibold">
                  {bestQuizScore !== null ? `${bestQuizScore}/20 điểm` : 'Chưa làm bài'}
                </strong>
              </span>
            </div>
          </div>

          {/* Right Visual Anchor */}
          <div className="lg:col-span-5">
            <div className="h-full min-h-[260px] lg:min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100 relative">
              {!heroImgFailed ? (
                <img
                  src="./src/assets/images/hero_pharma_dossier_1797395824068.jpg"
                  alt="Bàn làm việc chuyên viên đăng ký thuốc với tập hồ sơ kỹ thuật ACTD, lọ mẫu kiểm nghiệm và sắc ký đồ phân tích"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-100 text-slate-600">
                  <FileSearch className="w-10 h-10 text-teal-700 mb-3" />
                  <p className="font-serif text-lg font-semibold text-slate-900">
                    Hồ sơ kỹ thuật ACTD &amp; Pháp quy Dược
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Chuẩn hóa quy trình đăng ký lưu hành thuốc tại Bộ Y tế
                  </p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-5">
                <p className="text-xs text-slate-200 font-medium">
                  Chuẩn ACTD · Thông tư 12/2025 &amp; 32/2026 · Thông tư 29/2025/TT-BYT
                </p>
                <p className="text-sm text-white font-semibold mt-0.5">
                  Từ phân loại hồ sơ, kiểm tra nhãn đến giải trình công văn thẩm định
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Statutory Benchmarks Row */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KEY_BENCHMARKS.map((item) => (
            <div
              key={item.label}
              className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between"
            >
              <div className="font-mono text-2xl font-semibold text-teal-800 tabular-nums">
                {item.metric}
              </div>
              <div className="mt-2">
                <h2 className="text-sm font-semibold text-slate-900">{item.label}</h2>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.note}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive 4-Stage Drug Registration Lifecycle Explorer */}
        <div className="mt-12 pt-10 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-medium text-teal-800">
                Tổng quan cho người mới bắt đầu
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                Vòng đời một bộ hồ sơ đăng ký thuốc diễn ra như thế nào?
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Chọn từng giai đoạn bên dưới để xem ai thực hiện, cơ quan nào thẩm định và chuyên viên RA cần chuẩn bị gì.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Stage Selector Steps */}
            <div className="lg:col-span-5 space-y-2.5">
              {LIFECYCLE_STAGES.map((stage) => {
                const isSelected = stage.id === activeStageId;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStageId(stage.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                      isSelected
                        ? 'bg-teal-50/70 border-teal-600 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`font-mono text-sm font-semibold tabular-nums mt-0.5 ${
                          isSelected ? 'text-teal-800' : 'text-slate-400'
                        }`}
                      >
                        {stage.step}.
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-slate-900">
                          {stage.title}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          {stage.duration} · {stage.owner}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Inspector Card */}
            <div className="lg:col-span-7 p-6 sm:p-7 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
                <div className="text-xs font-medium text-slate-600">
                  Giai đoạn {activeStage.step} / 04 · {activeStage.duration}
                </div>
                <div className="text-xs font-medium text-teal-800">
                  Đơn vị chủ trì: {activeStage.owner}
                </div>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mt-4">
                {activeStage.step}. {activeStage.title}
              </h3>

              <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed mt-3">
                {activeStage.description}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-semibold text-slate-900 mb-3">
                  Đầu việc trọng tâm ở giai đoạn này
                </h4>
                <ul className="space-y-2.5">
                  {activeStage.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4 text-xs text-slate-600">
                  <button
                    type="button"
                    onClick={() => onNavigate('van-ban')}
                    className="inline-flex items-center gap-1.5 font-medium text-teal-800 hover:underline whitespace-nowrap"
                  >
                    <Scale className="w-3.5 h-3.5" />
                    Xem căn cứ pháp lý
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('cau-truc')}
                    className="inline-flex items-center gap-1.5 font-medium text-teal-800 hover:underline whitespace-nowrap"
                  >
                    <ClipboardList className="w-3.5 h-3.5" />
                    Mở checklist hồ sơ
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('thuc-hanh')}
                    className="inline-flex items-center gap-1.5 font-medium text-teal-800 hover:underline whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Học theo lộ trình 21 ngày
                  </button>
                </div>

                {activeStageId < 4 && (
                  <button
                    type="button"
                    onClick={() => setActiveStageId((prev) => prev + 1)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-teal-800 whitespace-nowrap"
                  >
                    Bước tiếp theo
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
