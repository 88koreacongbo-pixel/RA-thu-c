import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import {
  DRUG_CATEGORIES,
  PROCEDURE_TYPES,
  type DrugCategory,
  type DrugCategoryId,
} from '../data/drugCategories';

interface ClassificationLabProps {
  onSelectDossierTrack: (categoryId: DrugCategoryId) => void;
}

const COMPARISON_ROWS: {
  key: keyof DrugCategory['comparison'];
  label: string;
}[] = [
  { key: 'agency', label: 'Cơ quan tiếp nhận & thẩm định' },
  { key: 'legalBasis', label: 'Văn bản pháp quy điều chỉnh' },
  { key: 'structure', label: 'Cấu trúc bộ hồ sơ' },
  { key: 'regNumberFormat', label: 'Ký hiệu Số đăng ký (SĐK)' },
  { key: 'beRequirement', label: 'Tương đương sinh học (BE)' },
  { key: 'clinicalRequirement', label: 'Thử nghiệm lâm sàng / Miễn thử' },
  { key: 'qualityFocus', label: 'Trọng tâm thẩm định Chất lượng' },
  { key: 'stabilityRequirement', label: 'Yêu cầu Độ ổn định' },
  { key: 'difficultyLevel', label: 'Độ khó & Điểm nghẽn thực tế' },
];

export const ClassificationLab: React.FC<ClassificationLabProps> = ({
  onSelectDossierTrack,
}) => {
  const [leftId, setLeftId] = useState<DrugCategoryId>('tan-duoc');
  const [rightId, setRightId] = useState<DrugCategoryId>('co-truyen');
  const [viewMode, setViewMode] = useState<'pair' | 'all'>('pair');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeProcedureId, setActiveProcedureId] = useState<string>('cap-moi');

  const leftCat =
    DRUG_CATEGORIES.find((c) => c.id === leftId) ?? DRUG_CATEGORIES[0];
  const rightCat =
    DRUG_CATEGORIES.find((c) => c.id === rightId) ?? DRUG_CATEGORIES[1];
  const activeProcedure =
    PROCEDURE_TYPES.find((p) => p.id === activeProcedureId) ?? PROCEDURE_TYPES[0];

  const handleImgError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="phan-loai" className="py-14 lg:py-18 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium text-teal-800">
            Phân loại hồ sơ đăng ký thuốc
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Sự khác nhau cốt lõi giữa 4 nhóm hồ sơ thuốc tại Việt Nam
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-600 mt-2 leading-relaxed">
            Sai lầm phổ biến nhất của người mới là tưởng thuốc nào cũng nộp cùng một chỗ và dùng chung một mẫu hồ sơ.
            Thực tế, 4 nhóm thuốc dưới đây có cơ quan thẩm định, thông tư điều chỉnh, cấu trúc kỹ thuật và hàng rào lâm sàng khác biệt hoàn toàn.
          </p>
        </div>

        {/* 4 Drug Category Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {DRUG_CATEGORIES.map((cat) => {
            const hasPhoto = Boolean(cat.imageUrl) && !failedImages[cat.id];
            return (
              <div
                key={cat.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] bg-slate-100 border-b border-slate-200 overflow-hidden relative">
                    {hasPhoto ? (
                      <img
                        src={cat.imageUrl}
                        alt={cat.name}
                        referrerPolicy="no-referrer"
                        onError={() => handleImgError(cat.id)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      /* Custom Scientific Botanical Extraction SVG Showcase for Thuốc Dược liệu */
                      <div className="w-full h-full bg-slate-50 flex flex-col items-center justify-center p-5 text-center">
                        <svg
                          viewBox="0 0 180 120"
                          className="w-40 h-28 text-teal-800"
                          aria-hidden="true"
                        >
                          <rect
                            x="12"
                            y="14"
                            width="156"
                            height="92"
                            rx="8"
                            fill="#FFFFFF"
                            stroke="#CBD5E1"
                            strokeWidth="1.2"
                          />
                          <path
                            d="M28 84 L48 84 L56 42 L64 84 L82 84 L92 30 L102 84 L118 84 L126 56 L134 84 L154 84"
                            fill="none"
                            stroke="#0F766E"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <circle cx="92" cy="30" r="3.5" fill="#0F766E" />
                          <line
                            x1="24"
                            y1="92"
                            x2="156"
                            y2="92"
                            stroke="#94A3B8"
                            strokeWidth="1"
                          />
                          <text
                            x="92"
                            y="22"
                            textAnchor="middle"
                            fontSize="8"
                            fontFamily="IBM Plex Mono, monospace"
                            fill="#0F766E"
                          >
                            Marker 24% · DER 50:1
                          </text>
                        </svg>
                        <p className="text-xs font-medium text-slate-600 mt-1">
                          Chiết xuất chuẩn hóa · HPLC định lượng hoạt chất
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="text-xs text-slate-500">
                      {cat.authorityShort} · {cat.englishName}
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 mt-1.5 leading-snug">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      {cat.tagline}
                    </p>

                    <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">Thông tư:</span>
                        <span className="font-mono font-medium text-slate-900 text-right">
                          {cat.mainCircular.split('(')[0].trim()}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">Cấu trúc:</span>
                        <span className="text-slate-800 font-medium text-right">
                          {cat.id === 'co-truyen' ? 'Hành chính + Kỹ thuật' : 'Chuẩn ACTD'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => onSelectDossierTrack(cat.id)}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                  >
                    Xem cấu trúc hồ sơ chi tiết
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Side-by-Side Comparison Lab */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900">
                Bảng đối chiếu chuyên sâu theo 9 tiêu chí pháp lý &amp; kỹ thuật
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Chọn 2 nhóm thuốc bất kỳ để so sánh trực diện (ví dụ: Tân dược vs Thuốc cổ truyền, hoặc Thuốc cổ truyền vs Thuốc dược liệu).
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('pair')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  viewMode === 'pair'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                So sánh 2 nhóm
              </button>
              <button
                type="button"
                onClick={() => setViewMode('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  viewMode === 'all'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Xem cả 4 nhóm
              </button>
            </div>
          </div>

          {viewMode === 'pair' ? (
            <div className="mt-5">
              {/* Pair Selectors */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <label
                    htmlFor="compare-left"
                    className="block text-xs font-medium text-slate-500 mb-1.5"
                  >
                    Nhóm hồ sơ A
                  </label>
                  <select
                    id="compare-left"
                    value={leftId}
                    onChange={(e) => setLeftId(e.target.value as DrugCategoryId)}
                    className="w-full px-3 py-2 text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                  >
                    {DRUG_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {leftCat.definition}
                  </p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <label
                    htmlFor="compare-right"
                    className="block text-xs font-medium text-slate-500 mb-1.5"
                  >
                    Nhóm hồ sơ B
                  </label>
                  <select
                    id="compare-right"
                    value={rightId}
                    onChange={(e) => setRightId(e.target.value as DrugCategoryId)}
                    className="w-full px-3 py-2 text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                  >
                    {DRUG_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {rightCat.definition}
                  </p>
                </div>
              </div>

              {/* Quick Preset Comparison Buttons */}
              <div className="flex flex-wrap items-center gap-2 mb-5 text-xs">
                <span className="text-slate-500">Cặp hay nhầm nhất:</span>
                <button
                  type="button"
                  onClick={() => {
                    setLeftId('co-truyen');
                    setRightId('duoc-lieu');
                  }}
                  className="px-2.5 py-1 rounded-md bg-white border border-slate-300 text-slate-700 hover:border-teal-700 hover:text-teal-800 transition-colors whitespace-nowrap"
                >
                  Thuốc cổ truyền vs Thuốc dược liệu
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLeftId('tan-duoc');
                    setRightId('co-truyen');
                  }}
                  className="px-2.5 py-1 rounded-md bg-white border border-slate-300 text-slate-700 hover:border-teal-700 hover:text-teal-800 transition-colors whitespace-nowrap"
                >
                  Tân dược vs Thuốc cổ truyền
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLeftId('tan-duoc');
                    setRightId('sinh-pham');
                  }}
                  className="px-2.5 py-1 rounded-md bg-white border border-slate-300 text-slate-700 hover:border-teal-700 hover:text-teal-800 transition-colors whitespace-nowrap"
                >
                  Tân dược Generic vs Sinh phẩm (Biosimilar)
                </button>
              </div>

              {/* 2-Column Comparison Table */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/80">
                      <th className="py-3.5 px-4 text-xs font-semibold text-slate-600 w-1/4">
                        Tiêu chí so sánh
                      </th>
                      <th className="py-3.5 px-4 text-xs font-semibold text-teal-900 w-[37.5%]">
                        {leftCat.shortName}
                      </th>
                      <th className="py-3.5 px-4 text-xs font-semibold text-slate-900 w-[37.5%]">
                        {rightCat.shortName}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.key} className="align-top">
                        <td className="py-3.5 px-4 font-medium text-slate-800 bg-slate-50/40 text-xs sm:text-sm">
                          {row.label}
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 leading-relaxed text-xs sm:text-sm">
                          {leftCat.comparison[row.key]}
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 leading-relaxed text-xs sm:text-sm">
                          {rightCat.comparison[row.key]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            /* Full 4-Category Matrix */
            <div className="mt-5 bg-white rounded-xl border border-slate-200 overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[920px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="py-3.5 px-4 text-xs font-semibold text-slate-600 w-44">
                      Tiêu chí
                    </th>
                    {DRUG_CATEGORIES.map((c) => (
                      <th
                        key={c.id}
                        className="py-3.5 px-4 text-xs font-semibold text-slate-900"
                      >
                        {c.shortName}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.key} className="align-top">
                      <td className="py-3 px-4 font-medium text-slate-800 bg-slate-50/40">
                        {row.label}
                      </td>
                      {DRUG_CATEGORIES.map((c) => (
                        <td
                          key={c.id}
                          className="py-3 px-4 text-slate-700 leading-relaxed"
                        >
                          {c.comparison[row.key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* 5 Procedure Types Breakdown */}
        <div className="mt-14">
          <div className="max-w-3xl mb-6">
            <p className="text-xs font-medium text-teal-800">
              Phân loại theo hình thức thủ tục
            </p>
            <h3 className="font-serif text-2xl font-bold text-slate-900 mt-1">
              Phân biệt 5 loại hồ sơ: Cấp mới, Gia hạn, MaV, MiV-PA và MiV-N
            </h3>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
              Không phải lúc nào làm đăng ký thuốc cũng là xin cấp số mới. Hơn một nửa công việc hàng ngày của phòng RA là duy trì vòng đời sản phẩm thông qua Gia hạn và Thay đổi, bổ sung sau cấp phép (Phụ lục II).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 space-y-2">
              {PROCEDURE_TYPES.map((proc) => {
                const isSelected = proc.id === activeProcedureId;
                return (
                  <button
                    key={proc.id}
                    type="button"
                    onClick={() => setActiveProcedureId(proc.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                      isSelected
                        ? 'bg-teal-50/70 border-teal-600'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-teal-800">
                        {proc.code}
                      </span>
                      <span className="text-xs text-slate-500 tabular-nums">
                        {proc.timeline}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-slate-900 mt-1">
                      {proc.name}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 p-6 sm:p-7 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 text-xs">
                <span className="font-mono font-semibold text-teal-800">
                  Mã thủ tục: {activeProcedure.code} · {activeProcedure.timeline}
                </span>
                <span className="font-medium text-slate-600">
                  {activeProcedure.riskTag}
                </span>
              </div>

              <h4 className="font-serif text-xl font-bold text-slate-900 mt-4">
                {activeProcedure.name}
              </h4>
              <p className="text-xs font-medium text-slate-500 mt-1">
                Cơ chế xử lý: {activeProcedure.reviewType}
              </p>

              <p className="text-sm text-slate-700 leading-relaxed mt-3">
                {activeProcedure.description}
              </p>

              <div className="mt-5">
                <h5 className="text-xs font-semibold text-slate-900 mb-2.5 inline-flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-teal-700" />
                  Ví dụ thực tế áp dụng
                </h5>
                <ul className="space-y-2">
                  {activeProcedure.examples.map((ex) => (
                    <li
                      key={ex}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 p-4 rounded-lg bg-white border border-slate-200">
                <p className="text-xs font-semibold text-amber-800">
                  Nguyên tắc sống còn cần ghi nhớ
                </p>
                <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                  {activeProcedure.criticalRule}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
