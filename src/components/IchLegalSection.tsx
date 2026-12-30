import React, { useState } from 'react';
import {
  BookOpen,
  Calculator,
  CheckCircle2,
  FileCheck2,
  GitCompare,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import {
  CTD_VS_ACTD_MAPPING,
  ICH_GUIDELINES,
  LEGAL_DOCUMENT_RULES,
  type IchGuideline,
} from '../data/ichAndLegal';

type IchTab = 'ich' | 'ctd-actd' | 'legal';

interface DoseThresholdResult {
  q3a: { reporting: string; id: string; qual: string };
  q3b: { reporting: string; id: string; qual: string };
}

function calculateIchThresholds(mddMg: number): DoseThresholdResult {
  // ICH Q3A(R2)
  const q3a =
    mddMg <= 2000
      ? {
          reporting: '0,05%',
          id: '0,10% hoặc 1,0 mg/ngày (chọn mức thấp hơn)',
          qual: '0,15% hoặc 1,0 mg/ngày (chọn mức thấp hơn)',
        }
      : {
          reporting: '0,03%',
          id: '0,05%',
          qual: '0,05%',
        };

  // ICH Q3B(R2)
  let q3b: { reporting: string; id: string; qual: string };
  if (mddMg < 1) {
    q3b = {
      reporting: '0,1%',
      id: '1,0% hoặc 5 µg TDI (chọn mức thấp hơn)',
      qual: '1,0% hoặc 50 µg TDI (chọn mức thấp hơn)',
    };
  } else if (mddMg <= 10) {
    q3b = {
      reporting: '0,1%',
      id: '0,5% hoặc 20 µg TDI (chọn mức thấp hơn)',
      qual: '1,0% hoặc 50 µg TDI (chọn mức thấp hơn)',
    };
  } else if (mddMg <= 100) {
    q3b = {
      reporting: '0,1%',
      id: '0,2% hoặc 2 mg TDI (chọn mức thấp hơn)',
      qual: '0,5% hoặc 200 µg TDI (chọn mức thấp hơn)',
    };
  } else if (mddMg <= 1000) {
    q3b = {
      reporting: '0,1%',
      id: '0,2% hoặc 2 mg TDI (chọn mức thấp hơn)',
      qual: '0,2% hoặc 3 mg TDI (chọn mức thấp hơn)',
    };
  } else if (mddMg <= 2000) {
    q3b = {
      reporting: '0,05%',
      id: '0,2% hoặc 2 mg TDI (chọn mức thấp hơn)',
      qual: '0,2% hoặc 3 mg TDI (chọn mức thấp hơn)',
    };
  } else {
    q3b = {
      reporting: '0,05%',
      id: '0,10%',
      qual: '0,15%',
    };
  }

  return { q3a, q3b };
}

export const IchLegalSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<IchTab>('ich');
  const [selectedIchId, setSelectedIchId] = useState<string>(ICH_GUIDELINES[0].id);
  const [mddInput, setMddInput] = useState<number>(500);

  const selectedIch: IchGuideline =
    ICH_GUIDELINES.find((g) => g.id === selectedIchId) ?? ICH_GUIDELINES[0];

  const thresholdResult = calculateIchThresholds(
    Number.isFinite(mddInput) && mddInput > 0 ? mddInput : 500
  );

  return (
    <section id="ich-phap-ly" className="py-14 lg:py-18 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mb-7">
          <p className="text-xs font-medium text-teal-800">
            Tiêu chuẩn Quốc tế &amp; Hành lang Pháp lý Hồ sơ
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            ICH Guidelines (Q3A, Q3B, Q6A, Q6B, CTD), Đối chiếu ACTD &amp; Giấy tờ Pháp lý
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-600 mt-2 leading-relaxed">
            Đây là nhóm kiến thức cốt lõi vừa dùng hằng ngày khi thẩm định Phần I &amp; Phần II hồ sơ, vừa là trọng tâm
            được hỏi nhiều nhất trong các buổi phỏng vấn vị trí Chuyên viên Đăng ký thuốc (RA).
          </p>
        </div>

        {/* Sub-navigation Tabs */}
        <div
          role="tablist"
          aria-label="Chọn chủ đề ICH và Pháp lý"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg mb-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'ich'}
            onClick={() => setActiveTab('ich')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'ich'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4 text-teal-700" />
            ICH Guidelines (Q3A · Q3B · Q6A · Q6B · M4)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'ctd-actd'}
            onClick={() => setActiveTab('ctd-actd')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'ctd-actd'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GitCompare className="w-4 h-4 text-teal-700" />
            Đối chiếu ICH-CTD vs ACTD
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'legal'}
            onClick={() => setActiveTab('legal')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'legal'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileCheck2 className="w-4 h-4 text-teal-700" />
            Quy định Giấy tờ Pháp lý (CPP · GMP · LoA)
          </button>
        </div>

        {/* TAB 1: ICH GUIDELINES + INTERACTIVE Q3A/Q3B CALCULATOR */}
        {activeTab === 'ich' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Selector List */}
              <div className="lg:col-span-4 space-y-2.5">
                {ICH_GUIDELINES.map((g) => {
                  const active = g.id === selectedIch.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setSelectedIchId(g.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors ${
                        active
                          ? 'bg-teal-50/70 border-teal-600 ring-1 ring-teal-600/20'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-sm font-bold text-teal-800">
                          {g.code}
                        </span>
                        {g.isInterviewHot && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-semibold">
                            <Sparkles className="w-2.5 h-2.5" />
                            Hay hỏi PV
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-medium text-slate-500 mt-0.5">
                        {g.title}
                      </div>
                      <div className="text-xs text-slate-800 font-medium mt-1.5 leading-snug">
                        {g.viTitle}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Detail Panel */}
              <div className="lg:col-span-8 bg-slate-50 rounded-xl border border-slate-200 p-6 sm:p-7 space-y-5">
                <div className="pb-4 border-b border-slate-200">
                  <div className="font-mono text-xs font-semibold text-teal-800">
                    {selectedIch.code} · {selectedIch.title}
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                    {selectedIch.viTitle}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5">
                    <strong>Phạm vi áp dụng:</strong> {selectedIch.appliesTo}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-slate-900 mb-1.5">
                    Bản chất &amp; Nguyên tắc cốt lõi
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {selectedIch.coreConcept}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-slate-900 mb-2.5">
                    Các quy tắc bắt buộc phải nắm vững
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedIch.keyRules.map((rule) => (
                      <li
                        key={rule}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedIch.thresholdsTable && (
                  <div className="overflow-x-auto bg-white rounded-lg border border-slate-200">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[540px]">
                      <thead>
                        <tr className="bg-slate-100 border-b border-slate-200 text-slate-800 font-semibold">
                          {selectedIch.thresholdsTable.headers.map((h) => (
                            <th key={h} className="py-2.5 px-3.5">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {selectedIch.thresholdsTable.rows.map((row, idx) => (
                          <tr key={idx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-2.5 px-3.5 ${
                                  cIdx === 0
                                    ? 'font-mono font-semibold text-teal-900'
                                    : 'text-slate-700'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200">
                  <div className="text-xs font-semibold text-amber-900">
                    Mẹo ghi điểm khi đi phỏng vấn RA
                  </div>
                  <p className="text-sm text-amber-950 mt-1 leading-relaxed">
                    {selectedIch.interviewTip}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive ICH Q3A / Q3B Threshold Calculator */}
            <div className="bg-teal-950 text-white rounded-xl p-6 sm:p-7">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-teal-800">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-teal-900 shrink-0">
                    <Calculator className="w-5 h-5 text-teal-200" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl font-bold">
                      Công cụ tra nhanh ngưỡng tạp chất ICH Q3A(R2) &amp; ICH Q3B(R2)
                    </h3>
                    <p className="text-xs text-teal-200 mt-1">
                      Nhập Liều dùng tối đa mỗi ngày (Maximum Daily Dose — mg/ngày) để tính ngay 3 ngưỡng kiểm soát tạp chất.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <label htmlFor="mdd-input" className="text-xs font-medium text-teal-100">
                    MDD (mg/ngày):
                  </label>
                  <input
                    id="mdd-input"
                    type="number"
                    min={0.1}
                    step="any"
                    value={mddInput}
                    onChange={(e) => setMddInput(Number(e.target.value))}
                    className="w-28 px-3 py-2 rounded-lg bg-white text-slate-900 font-mono text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                  <div className="hidden sm:flex items-center gap-1">
                    {[0.5, 5, 50, 500, 3000].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setMddInput(preset)}
                        className={`px-2 py-1.5 text-[11px] font-mono rounded border transition-colors ${
                          mddInput === preset
                            ? 'bg-amber-400 text-slate-950 border-amber-400 font-bold'
                            : 'bg-teal-900 text-teal-100 border-teal-700 hover:bg-teal-800'
                        }`}
                      >
                        {preset >= 1000 ? `${preset / 1000}g` : `${preset}mg`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                <div className="p-4 rounded-lg bg-teal-900/70 border border-teal-800">
                  <div className="font-mono text-xs font-semibold text-amber-300">
                    ICH Q3A(R2) — Dược chất (API)
                  </div>
                  <dl className="mt-3 space-y-2 text-xs sm:text-sm">
                    <div className="flex justify-between gap-2">
                      <dt className="text-teal-200">Reporting (Báo cáo):</dt>
                      <dd className="font-mono font-semibold text-white">{thresholdResult.q3a.reporting}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-teal-200">Identification (Định danh):</dt>
                      <dd className="font-mono font-semibold text-white text-right">{thresholdResult.q3a.id}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-teal-200">Qualification (Độc tính):</dt>
                      <dd className="font-mono font-semibold text-white text-right">{thresholdResult.q3a.qual}</dd>
                    </div>
                  </dl>
                </div>

                <div className="p-4 rounded-lg bg-teal-900/70 border border-teal-800">
                  <div className="font-mono text-xs font-semibold text-amber-300">
                    ICH Q3B(R2) — Thành phẩm (Tạp phân hủy)
                  </div>
                  <dl className="mt-3 space-y-2 text-xs sm:text-sm">
                    <div className="flex justify-between gap-2">
                      <dt className="text-teal-200">Reporting (Báo cáo):</dt>
                      <dd className="font-mono font-semibold text-white">{thresholdResult.q3b.reporting}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-teal-200">Identification (Định danh):</dt>
                      <dd className="font-mono font-semibold text-white text-right">{thresholdResult.q3b.id}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-teal-200">Qualification (Độc tính):</dt>
                      <dd className="font-mono font-semibold text-white text-right">{thresholdResult.q3b.qual}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ICH-CTD VS ACTD MAPPING */}
        {activeTab === 'ctd-actd' && (
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 sm:p-7 space-y-5">
            <div>
              <h3 className="font-serif text-xl font-bold text-slate-900">
                Bảng đối chiếu cấu trúc ICH-CTD (5 Module) ↔ ACTD (4 Phần)
              </h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Thông tư 32/2026/TT-BYT chấp nhận cả 2 định dạng ACTD và ICH-CTD. Nắm vững bảng mapping này giúp bạn
                chuyển đổi hồ sơ nhập khẩu từ Mỹ/EU/Nhật sang chuẩn Việt Nam không bị thiếu tài liệu.
              </p>
            </div>

            <div className="overflow-x-auto bg-white rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse min-w-[740px]">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-xs font-semibold text-slate-800">
                    <th className="py-3 px-4 w-[16%]">ICH-CTD</th>
                    <th className="py-3 px-4 w-[24%]">Nội dung CTD</th>
                    <th className="py-3 px-4 w-[16%]">ACTD (ASEAN/VN)</th>
                    <th className="py-3 px-4 w-[22%]">Nội dung ACTD</th>
                    <th className="py-3 px-4 w-[22%]">Điểm khác biệt cần nhớ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                  {CTD_VS_ACTD_MAPPING.map((row) => (
                    <tr key={row.ichModule} className="align-top">
                      <td className="py-3.5 px-4 font-mono font-semibold text-teal-800">
                        {row.ichModule}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 leading-relaxed">
                        {row.ichContent}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-semibold text-slate-900">
                        {row.actdPart}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 leading-relaxed">
                        {row.actdContent}
                      </td>
                      <td className="py-3.5 px-4 text-amber-950 bg-amber-50/40 leading-relaxed">
                        {row.keyDifference}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: LEGAL DOCUMENTS DEEP DIVE */}
        {activeTab === 'legal' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {LEGAL_DOCUMENT_RULES.map((doc) => (
              <div
                key={doc.id}
                className="bg-slate-50 rounded-xl border border-slate-200 p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-teal-800">
                      {doc.code}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[11px] font-medium text-slate-700">
                      {doc.applicableTo}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-slate-900 mt-2">
                    {doc.name}
                  </h3>

                  <div className="text-xs text-slate-500 mt-1">
                    <strong>Căn cứ:</strong> {doc.legalBasis} · <strong>Hiệu lực:</strong> {doc.validity}
                  </div>

                  <div className="mt-4">
                    <h4 className="text-xs font-semibold text-slate-900 mb-2">
                      Yêu cầu bắt buộc khi kiểm tra giấy tờ
                    </h4>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                      {doc.mandatoryElements.map((el) => (
                        <li key={el} className="flex items-start gap-2 leading-relaxed">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                          <span>{el}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-3 p-3 rounded-lg bg-white border border-slate-200 text-xs text-slate-700">
                    <strong className="text-slate-900">Hợp pháp hóa lãnh sự / Xác thực:</strong>{' '}
                    {doc.legalizationRule}
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-rose-50/70 border border-rose-200 text-xs text-rose-950">
                  <div className="flex items-center gap-1.5 font-semibold text-rose-900 mb-1">
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                    Lỗi thực tế hay bị công văn bổ sung
                  </div>
                  <ul className="space-y-1">
                    {doc.commonTraps.map((trap) => (
                      <li key={trap} className="flex items-start gap-1.5">
                        <span aria-hidden="true">–</span>
                        <span>{trap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
