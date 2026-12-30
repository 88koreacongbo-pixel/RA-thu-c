import React from 'react';
import { AlertTriangle, CheckCircle2, FileText, QrCode, ShieldCheck } from 'lucide-react';

export type DossierVisualId =
  | 'actd-tree'
  | 'admin-form'
  | 'cpp-who'
  | 'label-rx'
  | 'hplc-chromatogram'
  | 'stability-ivb';

interface DossierVisualProps {
  visualId: DossierVisualId;
}

export const DossierVisual: React.FC<DossierVisualProps> = ({ visualId }) => {
  switch (visualId) {
    case 'label-rx':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="text-xs font-semibold text-teal-800 mb-3 flex items-center justify-between gap-2">
            <span>Ví dụ hình ảnh: Mẫu Nhãn hộp thuốc kê đơn chuẩn (TT 01/2018 &amp; 23/2023 + TT 32/2026)</span>
            <span className="font-mono text-[11px] text-slate-500">Phần I.4</span>
          </div>

          {/* Medicine Box Mockup */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
            {/* Front Panel of Box */}
            <div className="md:col-span-7 bg-white rounded-xl border-2 border-teal-700 p-4 shadow-sm relative">
              <div className="flex items-start justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-rose-600 text-white font-mono text-xs font-bold">
                  Rx
                  <span className="font-sans font-semibold text-[10px]">Thuốc kê đơn</span>
                </div>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-semibold">
                  ① Góc trên trái
                </span>
              </div>

              <div className="mt-3 border-l-4 border-teal-700 pl-3">
                <div className="font-serif text-lg font-bold text-slate-900 tracking-tight">
                  ACENAC 300mg/3ml
                </div>
                <div className="text-xs font-semibold text-teal-800">
                  Acetylcystein 100 mg/ml (Tên INN)
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5">
                  Dung dịch tiêm · Hộp 10 ống x 3 ml
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-200 grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2 rounded bg-emerald-50 border border-emerald-200">
                  <div className="font-semibold text-emerald-900">② Bảo quản (ĐÚNG):</div>
                  <div className="text-emerald-950 font-mono">Dưới 30°C, tránh ánh sáng</div>
                </div>
                <div className="p-2 rounded bg-rose-50 border border-rose-200">
                  <div className="font-semibold text-rose-900">Lỗi hay bị soi (SAI):</div>
                  <div className="text-rose-800 line-through">Bảo quản nơi khô mát</div>
                </div>
              </div>

              <div className="mt-2.5 p-2 rounded bg-slate-50 border border-slate-200 text-[11px] flex flex-wrap justify-between gap-2 font-mono text-slate-700">
                <span>SĐK: VD-XXXXX-26</span>
                <span>Số lô: 011026</span>
                <span>NSX: 01/10/2026</span>
                <span className="text-teal-800 font-semibold">HD: 01/10/2029 ③</span>
              </div>

              <div className="mt-2 text-[10px] text-slate-600 leading-snug">
                <strong>Cơ sở SX &amp; ĐK:</strong> Công ty CP Dược phẩm ABC — Địa chỉ khớp 100% Giấy GMP &amp; Đơn đăng ký ④ ·{' '}
                <em>Đọc kỹ HDSD trước khi dùng · Để xa tầm tay trẻ em.</em>
              </div>
            </div>

            {/* Callout Annotations */}
            <div className="md:col-span-5 bg-white rounded-xl border border-slate-200 p-4 space-y-2.5 text-xs">
              <div className="font-semibold text-slate-900">Chú thích 4 điểm chuyên gia soi kỹ:</div>
              <div className="flex items-start gap-2 text-slate-700">
                <span className="font-mono font-bold text-rose-700 shrink-0">①</span>
                <span>Thuốc kê đơn BẮT BUỘC có ký hiệu <strong>Rx</strong> góc trên bên trái tên thuốc + dòng <em>&quot;Thuốc kê đơn&quot;</em>.</span>
              </div>
              <div className="flex items-start gap-2 text-slate-700">
                <span className="font-mono font-bold text-emerald-700 shrink-0">②</span>
                <span>Điều kiện bảo quản phải ghi <strong>con số nhiệt độ cụ thể (°C)</strong> khớp dữ liệu độ ổn định P8 (Vùng IVb).</span>
              </div>
              <div className="flex items-start gap-2 text-slate-700">
                <span className="font-mono font-bold text-teal-700 shrink-0">③</span>
                <span><strong>Quy định mới TT 32/2026:</strong> Hạn dùng in trên nhãn không dài hơn tuổi thọ duyệt và <strong>không ngắn hơn quá 31 ngày</strong> so với tuổi thọ duyệt.</span>
              </div>
              <div className="flex items-start gap-2 text-slate-700">
                <span className="font-mono font-bold text-slate-800 shrink-0">④</span>
                <span>Tên, địa chỉ CSĐK &amp; CSSX phải trùng khớp từng ký tự với Đơn đăng ký, GMP/CPP.</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'cpp-who':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="text-xs font-semibold text-teal-800 mb-3 flex items-center justify-between gap-2">
            <span>Ví dụ hình ảnh: Giấy chứng nhận sản phẩm dược (CPP mẫu WHO — Thuốc nhập khẩu)</span>
            <span className="font-mono text-[11px] text-slate-500">Phần I.3</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
            <div className="md:col-span-7 bg-white rounded-xl border-2 border-slate-300 p-4 shadow-sm font-serif">
              <div className="text-center border-b border-slate-200 pb-2.5">
                <div className="text-[10px] font-sans uppercase tracking-wider text-slate-500">
                  MODEL CERTIFICATE (WHO FORMAT) ①
                </div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">
                  CERTIFICATE OF A PHARMACEUTICAL PRODUCT
                </div>
                <div className="text-[11px] font-sans text-slate-600">
                  Exporting country: Germany (EMA / BfArM) · Importing country: Viet Nam
                </div>
              </div>

              <div className="mt-3 space-y-2 font-sans text-[11px] text-slate-800">
                <div className="flex justify-between gap-2">
                  <span><strong>1. Name &amp; dosage form:</strong> Rosuvastatin 10mg Film-coated tablet</span>
                  <span className="font-mono text-teal-800 font-semibold">②</span>
                </div>
                <div className="p-2 rounded bg-emerald-50 border border-emerald-300">
                  <div className="font-semibold text-emerald-950 flex items-center justify-between">
                    <span>2.A.1 Is this product actually on the market in exporting country?</span>
                    <span className="font-mono text-emerald-800">③</span>
                  </div>
                  <div className="mt-1 font-mono text-xs font-bold text-emerald-800">
                    [✓] YES &nbsp;&nbsp;&nbsp; [ ] NO &nbsp;&nbsp;&nbsp; [ ] UNKNOWN
                  </div>
                </div>
                <div>
                  <strong>2.A.3 Manufacturer:</strong> Pharma GmbH, Industriestr. 12, Germany (EU-GMP verified)
                </div>
                <div>
                  <strong>Attachments:</strong> Complete quantitative formula + Approved SmPC
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-200 flex items-center justify-between font-sans text-[10px] text-slate-600">
                <div>
                  <div><strong>Date of issue:</strong> 15/06/2026 ④</div>
                  <div className="text-teal-800 font-semibold">(Còn hiệu lực ≤ 24 tháng)</div>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-slate-100 border border-slate-300 text-slate-800">
                  <QrCode className="w-4 h-4 text-teal-800" />
                  <span className="font-mono font-semibold">QR / Hợp pháp hóa ⑤</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 bg-white rounded-xl border border-slate-200 p-4 space-y-2 text-xs text-slate-700">
              <div className="font-semibold text-slate-900">5 điểm RA phải kiểm tra ngay trên CPP:</div>
              <p><strong className="text-teal-800">① Đúng mẫu WHO:</strong> Phải do cơ quan quản lý dược có thẩm quyền nước xuất khẩu cấp.</p>
              <p><strong className="text-teal-800">② Khớp 100% thông tin:</strong> Tên thuốc, hàm lượng, công thức, tên &amp; địa chỉ NSX khớp từng dấu phẩy với Đơn ĐK.</p>
              <p><strong className="text-emerald-800">③ Đang lưu hành thực tế:</strong> Ô <em>actually on the market</em> bắt buộc tích <strong>YES</strong> (nếu NO sẽ bị soi rất gắt hoặc từ chối).</p>
              <p><strong className="text-amber-800">④ Hạn hiệu lực 24 tháng:</strong> Nếu CPP không ghi ngày hết hạn thì chỉ có giá trị 24 tháng kể từ ngày ký.</p>
              <p><strong className="text-slate-900">⑤ Xác thực hợp pháp:</strong> Hợp pháp hóa lãnh sự HOẶC bản điện tử có mã QR/link tra cứu chính thức trên web cơ quan cấp.</p>
            </div>
          </div>
        </div>
      );

    case 'hplc-chromatogram':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="text-xs font-semibold text-teal-800 mb-3 flex items-center justify-between gap-2">
            <span>Ví dụ hình ảnh: Sắc ký đồ HPLC &amp; Đánh giá Tạp chất (P5.3 / S4.3 — ICH Q2 &amp; Q3B)</span>
            <span className="font-mono text-[11px] text-slate-500">Phần II.P5</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-7 bg-white rounded-xl border border-slate-200 p-4">
              <svg viewBox="0 0 420 175" className="w-full h-auto" role="img" aria-label="Sắc ký đồ HPLC mẫu thử và mẫu trắng">
                {/* Axes */}
                <line x1="36" y1="142" x2="405" y2="142" stroke="#64748B" strokeWidth="1.2" />
                <line x1="36" y1="16" x2="36" y2="142" stroke="#64748B" strokeWidth="1.2" />
                <text x="10" y="24" fontSize="9" fill="#475569" fontFamily="monospace">mAU</text>
                <text x="372" y="158" fontSize="9" fill="#475569" fontFamily="monospace">Phút</text>

                {/* Blank baseline (dashed) */}
                <path d="M36 136 L120 136 L126 131 L132 136 L400 136" fill="none" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
                <text x="44" y="131" fontSize="8.5" fill="#64748B">Mẫu trắng (Blank) — không có peak nhiễu tại RT hoạt chất</text>

                {/* Sample chromatogram */}
                <path
                  d="M36 122 L95 122 L102 108 L109 122 L168 122 L175 102 L182 122 L225 122 L238 26 L251 122 L292 122 L298 113 L304 122 L400 122"
                  fill="none"
                  stroke="#0F766E"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Impurity threshold line */}
                <line x1="36" y1="106" x2="400" y2="106" stroke="#DC2626" strokeWidth="1" strokeDasharray="3 3" />
                <text x="278" y="102" fontSize="8.5" fill="#B91C1C" fontWeight="600">Ngưỡng định danh ICH Q3B (0,20%)</text>

                {/* Peak labels */}
                <circle cx="175" cy="102" r="3" fill="#DC2626" />
                <text x="132" y="92" fontSize="8.5" fill="#B91C1C" fontWeight="600">Tạp phân hủy A (0,24%)</text>

                <circle cx="238" cy="26" r="3.5" fill="#0F766E" />
                <text x="247" y="31" fontSize="9.5" fill="#0F766E" fontWeight="700">Peak Hoạt chất chính</text>
                <text x="247" y="43" fontSize="8.5" fill="#334155">RT = 8,42 phút · Rs = 3,2</text>

                <text x="84" y="155" fontSize="8.5" fill="#475569" fontFamily="monospace">2.0</text>
                <text x="166" y="155" fontSize="8.5" fill="#475569" fontFamily="monospace">5.5</text>
                <text x="230" y="155" fontSize="8.5" fill="#475569" fontFamily="monospace">8.4</text>
                <text x="292" y="155" fontSize="8.5" fill="#475569" fontFamily="monospace">11.0</text>
              </svg>
            </div>

            <div className="md:col-span-5 bg-white rounded-xl border border-slate-200 p-4 space-y-2.5 text-xs text-slate-700">
              <div className="font-semibold text-slate-900">Cách đọc nhanh báo cáo P5.3 / S4.3:</div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                <span><strong>Độ đặc hiệu (Specificity):</strong> Mẫu trắng (nét đứt) không được có peak trùng thời gian lưu RT = 8,42 phút của hoạt chất.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                <span><strong>Tương thích hệ thống:</strong> RSD diện tích peak (6 lần tiêm) ≤ 2,0%; độ phân giải Rs ≥ 1,5; hệ số đối xứng T = 0,8–1,5.</span>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-700 shrink-0 mt-0.5" />
                <span><strong>Bẫy ICH Q3B:</strong> Tạp phân hủy A đạt 0,24% &gt; ngưỡng định danh 0,20% → bắt buộc định danh cấu trúc &amp; đưa vào TCCS!</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'stability-ivb':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="text-xs font-semibold text-teal-800 mb-3 flex items-center justify-between gap-2">
            <span>Ví dụ hình ảnh: Bảng theo dõi Độ ổn định Vùng IVb (30°C/75% RH) — Hồ sơ P8.3</span>
            <span className="font-mono text-[11px] text-slate-500">Phần II.P8</span>
          </div>

          <div className="overflow-x-auto bg-white rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse text-xs min-w-[600px]">
              <thead>
                <tr className="bg-teal-900 text-white">
                  <th className="py-2.5 px-3">Điều kiện thử nghiệm</th>
                  <th className="py-2.5 px-3">T0 (Ban đầu)</th>
                  <th className="py-2.5 px-3">3 tháng</th>
                  <th className="py-2.5 px-3">6 tháng</th>
                  <th className="py-2.5 px-3">12 tháng</th>
                  <th className="py-2.5 px-3">24–36 tháng</th>
                  <th className="py-2.5 px-3">Đánh giá VN</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="bg-emerald-50/40">
                  <td className="py-2.5 px-3 font-semibold text-emerald-950">
                    Dài hạn Vùng IVb<br />
                    <span className="font-mono text-[11px] text-emerald-800">30°C ± 2°C / 75% ± 5% RH</span>
                  </td>
                  <td className="py-2.5 px-3 font-mono">100,4%</td>
                  <td className="py-2.5 px-3 font-mono">99,8%</td>
                  <td className="py-2.5 px-3 font-mono">99,1%</td>
                  <td className="py-2.5 px-3 font-mono">98,3%</td>
                  <td className="py-2.5 px-3 font-mono">96,9%</td>
                  <td className="py-2.5 px-3 font-semibold text-emerald-800">✓ ĐẠT CHUẨN VN</td>
                </tr>
                <tr className="bg-teal-50/30">
                  <td className="py-2.5 px-3 font-semibold text-slate-900">
                    Lão hóa cấp tốc<br />
                    <span className="font-mono text-[11px] text-teal-800">40°C ± 2°C / 75% ± 5% RH</span>
                  </td>
                  <td className="py-2.5 px-3 font-mono">100,4%</td>
                  <td className="py-2.5 px-3 font-mono">98,5%</td>
                  <td className="py-2.5 px-3 font-mono">96,8%</td>
                  <td className="py-2.5 px-3 text-slate-400">Không bắt buộc</td>
                  <td className="py-2.5 px-3 text-slate-400">Không bắt buộc</td>
                  <td className="py-2.5 px-3 font-semibold text-teal-800">✓ ĐỦ 6 THÁNG</td>
                </tr>
                <tr className="bg-rose-50/40">
                  <td className="py-2.5 px-3 font-semibold text-rose-950">
                    Vùng II Châu Âu/Mỹ<br />
                    <span className="font-mono text-[11px] text-rose-800">25°C ± 2°C / 60% ± 5% RH</span>
                  </td>
                  <td className="py-2.5 px-3 font-mono">100,4%</td>
                  <td className="py-2.5 px-3 font-mono">100,1%</td>
                  <td className="py-2.5 px-3 font-mono">99,9%</td>
                  <td className="py-2.5 px-3 font-mono">99,4%</td>
                  <td className="py-2.5 px-3 font-mono">98,8%</td>
                  <td className="py-2.5 px-3 font-semibold text-rose-800">✗ BỊ BỔ SUNG nếu nhãn ghi &quot;Dưới 30°C&quot;</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-600 mt-2.5">
            <strong>Lưu ý cho Thuốc nhỏ mắt lọ nhựa bán thấm (Hylafore):</strong> Ngoài bảng trên phải có thêm thử mất nước ở độ ẩm thấp (≤ 25% hoặc 35% RH) và <strong>In-use stability 28–30 ngày sau mở nắp</strong>.
          </p>
        </div>
      );

    case 'admin-form':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="text-xs font-semibold text-teal-800 mb-3 flex items-center justify-between gap-2">
            <span>Ví dụ hình ảnh: Mặt trước Đơn đăng ký thuốc (Mẫu TT 32/2026/TT-BYT)</span>
            <span className="font-mono text-[11px] text-slate-500">Phần I.1</span>
          </div>

          <div className="bg-white rounded-xl border border-slate-300 p-4 sm:p-5 text-xs space-y-3 shadow-sm">
            <div className="flex justify-between items-start border-b border-slate-200 pb-2.5">
              <div>
                <div className="font-bold text-slate-900 uppercase">CÔNG TY CP DƯỢC PHẨM ABC</div>
                <div className="text-[11px] text-slate-500">Mẫu 6A/TT (Cập nhật TT 32/2026/TT-BYT)</div>
              </div>
              <div className="text-right font-semibold text-slate-900">
                CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
                <div className="text-[11px] font-normal text-slate-600">Độc lập – Tự do – Hạnh phúc</div>
              </div>
            </div>

            <div className="text-center font-serif text-base font-bold text-slate-900">
              ĐƠN ĐĂNG KÝ CẤP GIẤY ĐĂNG KÝ LƯU HÀNH THUỐC
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="p-2.5 rounded bg-teal-50/70 border border-teal-200">
                <span className="text-[10px] font-semibold text-teal-800 block">1. Tên thuốc &amp; Dạng bào chế</span>
                <span className="font-semibold text-slate-900">ACENAC · Dung dịch tiêm 100 mg/ml</span>
              </div>
              <div className="p-2.5 rounded bg-teal-50/70 border border-teal-200">
                <span className="text-[10px] font-semibold text-teal-800 block">2. Quy cách &amp; Hạn dùng đề xuất</span>
                <span className="font-semibold text-slate-900">Hộp 10 ống x 3 ml · 36 tháng (khớp P8)</span>
              </div>
              <div className="p-2.5 rounded bg-amber-50/70 border border-amber-200">
                <span className="text-[10px] font-semibold text-amber-900 block">3. Cơ sở đăng ký (khớp ĐĐKKDD / VPĐD)</span>
                <span className="font-medium text-slate-900">Công ty CP Dược phẩm ABC — Hà Nội</span>
              </div>
              <div className="p-2.5 rounded bg-amber-50/70 border border-amber-200">
                <span className="text-[10px] font-semibold text-amber-900 block">4. Cơ sở sản xuất (khớp 100% GMP/CPP)</span>
                <span className="font-medium text-slate-900">Nhà máy GMP-WHO ABC — KCN Yên Phong</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-[11px] text-slate-600">
              <span className="inline-flex items-center gap-1 text-teal-800 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                Nộp điện tử ký số trên dichvucong.dav.gov.vn
              </span>
              <span className="font-semibold text-slate-900">Giám đốc ký tên &amp; đóng dấu / Chữ ký số</span>
            </div>
          </div>
        </div>
      );

    case 'actd-tree':
    default:
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="text-xs font-semibold text-teal-800 mb-3 flex items-center justify-between gap-2">
            <span>Sơ đồ trực quan: Bên trong 1 Bộ Hồ sơ Đăng ký Thuốc chuẩn ACTD (4 Phần)</span>
            <span className="font-mono text-[11px] text-slate-500">TT 32/2026/TT-BYT</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="bg-white rounded-xl border-t-4 border-t-teal-700 border border-slate-200 p-3.5 space-y-1.5">
              <div className="font-mono font-bold text-teal-800 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" /> PHẦN I — HÀNH CHÍNH
              </div>
              <div className="text-[11px] text-slate-500">~28% lỗi bổ sung</div>
              <ul className="space-y-1 text-slate-700 pt-1">
                <li>• Đơn đăng ký (Mẫu TT 32/2026)</li>
                <li>• Giấy ủy quyền (LoA)</li>
                <li>• CPP (nhập khẩu) &amp; GMP</li>
                <li>• ĐĐKKDD / Giấy phép VPĐD</li>
                <li>• Nhãn thuốc &amp; Tờ HDSD</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl border-t-4 border-t-amber-600 border border-slate-200 p-3.5 space-y-1.5">
              <div className="font-mono font-bold text-amber-800 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" /> PHẦN II — CHẤT LƯỢNG
              </div>
              <div className="text-[11px] text-amber-700 font-medium">~60% lỗi bổ sung (Nặng nhất!)</div>
              <ul className="space-y-1 text-slate-700 pt-1">
                <li>• <strong>TQ DC &amp; TQ TP</strong> (QOS)</li>
                <li>• <strong>S1–S7:</strong> Dược chất API (CEP/DMF)</li>
                <li>• <strong>P1–P4:</strong> Công thức, QTSX, Tá dược</li>
                <li>• <strong>P5–P7:</strong> TCCS, PPPT, Bao bì</li>
                <li>• <strong>P8–P9:</strong> Độ ổn định IVb &amp; BE</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl border-t-4 border-t-sky-700 border border-slate-200 p-3.5 space-y-1.5">
              <div className="font-mono font-bold text-sky-800 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" /> PHẦN III — TIỀN LÂM SÀNG
              </div>
              <div className="text-[11px] text-slate-500">Miễn với Thuốc Generic</div>
              <ul className="space-y-1 text-slate-700 pt-1">
                <li>• Tổng quan Tiền lâm sàng</li>
                <li>• Dược lực học &amp; Dược động học</li>
                <li>• Độc tính cấp, bán trường diễn</li>
                <li>• Độc tính gen, sinh sản, ung thư</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl border-t-4 border-t-emerald-700 border border-slate-200 p-3.5 space-y-1.5">
              <div className="font-mono font-bold text-emerald-800 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" /> PHẦN IV — LÂM SÀNG / BE
              </div>
              <div className="text-[11px] text-slate-500">Generic thuộc DM: nộp BE</div>
              <ul className="space-y-1 text-slate-700 pt-1">
                <li>• Thuốc mới: Phase I, II, III</li>
                <li>• Kế hoạch quản lý nguy cơ (RMP)</li>
                <li>• Generic (TT 07/2022): Báo cáo BE</li>
                <li>• Miễn BE: BCS I/III + f2 ≥ 50</li>
              </ul>
            </div>
          </div>
        </div>
      );
  }
};
