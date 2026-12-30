import React, { useState } from 'react';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  FolderOpen,
  Globe2,
  Layers,
  Pill,
  ShieldCheck,
} from 'lucide-react';
import {
  DOMESTIC_VS_IMPORT_ROWS,
  DOSAGE_FORM_LESSONS,
  DRIVE_RA_FOLDER_URL,
  REAL_DOSSIER_EXAMPLES,
  type RealDossierExample,
} from '../data/realDossiersAndForms';

type ModuleTab = 'examples' | 'dosage-forms' | 'domestic-import';

export const DossierExamplesAndFormsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ModuleTab>('examples');
  const [selectedExampleId, setSelectedExampleId] = useState<string>(
    REAL_DOSSIER_EXAMPLES[0].id
  );
  const [selectedFormId, setSelectedFormId] = useState<string>(
    DOSAGE_FORM_LESSONS[0].id
  );

  const activeExample: RealDossierExample =
    REAL_DOSSIER_EXAMPLES.find((e) => e.id === selectedExampleId) ??
    REAL_DOSSIER_EXAMPLES[0];

  const activeForm =
    DOSAGE_FORM_LESSONS.find((f) => f.id === selectedFormId) ??
    DOSAGE_FORM_LESSONS[0];

  return (
    <section
      id="ho-so-mau"
      className="py-14 lg:py-18 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-teal-800">
              Học từ Hồ sơ Thật · Dạng Bào Chế · Nội Địa vs Nhập Khẩu
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Ví dụ Hồ sơ Thuốc Thực tế, Giảng dạy Các Dạng Thuốc &amp; Trong Nước vs Nhập Khẩu
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-2 leading-relaxed">
              Phân tích chi tiết cấu trúc từ 3 bộ hồ sơ thật trong thư mục Drive RA của bạn (Aboxal, Hylafore 0,1%, ACENAC)
              cùng các bộ mẫu bổ sung (Generic BE, Thuốc nhập khẩu EU), giúp bạn hiểu sâu từng dạng bào chế và sự khác biệt giữa thuốc nội địa với thuốc nhập khẩu.
            </p>
          </div>

          <a
            href={DRIVE_RA_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-teal-900 bg-white border border-teal-300 hover:bg-teal-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <FolderOpen className="w-4 h-4 text-teal-700" />
            Mở thư mục Drive RA gốc
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mode Switcher */}
        <div
          role="tablist"
          aria-label="Chọn bài học hồ sơ mẫu và dạng thuốc"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg mb-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'examples'}
            onClick={() => setActiveTab('examples')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'examples'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4 text-teal-700" />
            Kho Hồ sơ Mẫu thực tế ({REAL_DOSSIER_EXAMPLES.length} bộ)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'dosage-forms'}
            onClick={() => setActiveTab('dosage-forms')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'dosage-forms'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Pill className="w-4 h-4 text-teal-700" />
            Giảng dạy 5 Dạng Bào Chế
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'domestic-import'}
            onClick={() => setActiveTab('domestic-import')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'domestic-import'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Globe2 className="w-4 h-4 text-teal-700" />
            Thuốc Trong Nước vs Thuốc Nhập Khẩu
          </button>
        </div>

        {/* TAB 1: REAL DOSSIER EXAMPLES */}
        {activeTab === 'examples' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Selector Cards */}
            <div className="lg:col-span-4 space-y-2.5">
              {REAL_DOSSIER_EXAMPLES.map((ex) => {
                const isSelected = ex.id === activeExample.id;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => setSelectedExampleId(ex.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors ${
                      isSelected
                        ? 'bg-white border-teal-600 ring-1 ring-teal-600/20 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1.5">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                          ex.sourceBadge === 'Từ Drive RA của bạn'
                            ? 'bg-teal-100 text-teal-900'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {ex.sourceBadge}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500">
                        {ex.origin}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-slate-900 leading-snug">
                      {ex.name}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">{ex.dosageForm}</div>
                  </button>
                );
              })}
            </div>

            {/* Detailed Dossier Inspector */}
            <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-6">
              <div className="pb-4 border-b border-slate-200">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2 py-0.5 rounded bg-teal-50 text-teal-900 font-semibold border border-teal-200">
                    {activeExample.sourceBadge}
                  </span>
                  <span className="text-slate-500">·</span>
                  <span className="font-medium text-slate-700">{activeExample.origin}</span>
                  <span className="text-slate-500">·</span>
                  <span className="font-mono text-teal-800">{activeExample.dosageForm}</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mt-2">
                  {activeExample.name}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5">
                  <strong>Hoạt chất:</strong> {activeExample.activeIngredient} ·{' '}
                  <strong>Chuẩn hồ sơ:</strong> {activeExample.format}
                </p>
                <p className="text-sm text-slate-700 mt-3 leading-relaxed">
                  {activeExample.highlightSummary}
                </p>
              </div>

              {/* Annotated Real Folder Tree */}
              <div>
                <h4 className="text-xs font-semibold text-slate-900 mb-3 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-teal-700" />
                  Cấu trúc thư mục &amp; Giải thích từng thành phần hồ sơ
                </h4>
                <div className="space-y-3">
                  {activeExample.tree.map((node) => (
                    <div
                      key={node.folder}
                      className="rounded-xl bg-slate-50 border border-slate-200 p-4"
                    >
                      <div className="font-mono text-xs font-bold text-teal-900">
                        {node.folder}
                      </div>
                      <ul className="mt-2 space-y-1 font-mono text-[11px] sm:text-xs text-slate-700">
                        {node.files.map((f) => (
                          <li key={f} className="pl-3 border-l-2 border-teal-200">
                            {f}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-2.5 pt-2.5 border-t border-slate-200/80 text-xs text-slate-700 leading-relaxed">
                        <strong className="text-teal-900">Ghi chú giảng dạy: </strong>
                        {node.teachingNote}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Lessons & Auditor Checkpoints */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-200">
                  <h4 className="text-xs font-semibold text-teal-950 mb-2 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-teal-700" />
                    Bài học rút ra từ bộ hồ sơ này
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-teal-950">
                    {activeExample.keyLessons.map((lesson) => (
                      <li key={lesson} className="flex items-start gap-2 leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
                  <h4 className="text-xs font-semibold text-amber-950 mb-2 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-700" />
                    Điểm chuyên gia thẩm định sẽ soi kỹ
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-amber-950">
                    {activeExample.auditorCheckpoints.map((cp) => (
                      <li key={cp} className="flex items-start gap-2 leading-relaxed">
                        <span aria-hidden="true" className="font-bold">
                          –
                        </span>
                        <span>{cp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DOSAGE FORMS DEEP-DIVE */}
        {activeTab === 'dosage-forms' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 space-y-2.5">
              {DOSAGE_FORM_LESSONS.map((form) => {
                const active = form.id === activeForm.id;
                return (
                  <button
                    key={form.id}
                    type="button"
                    onClick={() => setSelectedFormId(form.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors ${
                      active
                        ? 'bg-white border-teal-600 ring-1 ring-teal-600/20 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                          form.sterility.startsWith('Vô khuẩn')
                            ? 'bg-rose-100 text-rose-900'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {form.sterility}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-slate-900">
                      {form.name}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">{form.exampleRef}</div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-5">
              <div className="pb-4 border-b border-slate-200">
                <span
                  className={`inline-block px-2.5 py-0.5 rounded text-xs font-semibold ${
                    activeForm.sterility.startsWith('Vô khuẩn')
                      ? 'bg-rose-100 text-rose-900'
                      : 'bg-teal-100 text-teal-900'
                  }`}
                >
                  {activeForm.sterility}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mt-2">
                  {activeForm.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1">{activeForm.exampleRef}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-900 mb-2">
                  Chỉ tiêu chất lượng trọng yếu (CQAs — TCCS P5.1 theo ICH Q6A)
                </h4>
                <ul className="space-y-2 text-sm text-slate-700">
                  {activeForm.criticalQualityAttributes.map((cqa) => (
                    <li key={cqa} className="flex items-start gap-2.5 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                      <span>{cqa}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h4 className="text-xs font-semibold text-slate-900 mb-1.5">
                    Trọng tâm Quy trình &amp; Thẩm định (P3)
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {activeForm.processValidationFocus}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h4 className="text-xs font-semibold text-slate-900 mb-1.5">
                    Bao bì (P7) &amp; Độ ổn định (P8)
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {activeForm.stabilityAndPackaging}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-200 text-xs sm:text-sm text-teal-950 leading-relaxed">
                <strong className="font-semibold">Quy định Tương đương sinh học (BE / P9): </strong>
                {activeForm.beRequirement}
              </div>

              <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200">
                <h4 className="text-xs font-semibold text-rose-900 mb-2 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  Lỗi bổ sung hay gặp nhất ở dạng bào chế này
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-rose-950">
                  {activeForm.topRejectionReasons.map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <span aria-hidden="true">–</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DOMESTIC VS IMPORTED DRUGS DEEP-DIVE */}
        {activeTab === 'domestic-import' && (
          <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-200 flex items-start gap-3">
                <Building2 className="w-5 h-5 text-teal-800 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-teal-950">
                    Thuốc Sản xuất Trong nước (Nội địa — VD / TCT)
                  </h3>
                  <p className="text-xs text-teal-900 mt-1 leading-relaxed">
                    RA phối hợp trực tiếp nội bộ với R&amp;D, QA, QC, Sản xuất tại nhà máy Việt Nam. Không cần CPP, chủ động chạy độ ổn định vùng IVb và tự xây dựng toàn bộ P1–P9 bằng tiếng Việt.
                  </p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-sky-50/60 border border-sky-200 flex items-start gap-3">
                <Globe2 className="w-5 h-5 text-sky-800 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-sky-950">
                    Thuốc Nhập khẩu (Nước ngoài — VN / VNCT)
                  </h3>
                  <p className="text-xs text-sky-900 mt-1 leading-relaxed">
                    RA làm việc trực tiếp với nhà máy/đối tác nước ngoài (EU, Ấn Độ, Hàn Quốc, Mỹ...). Trọng tâm là kiểm tra CPP, đánh giá GMP nước ngoài (NĐ 163/2025), đọc hiểu ICH-CTD/ACTD tiếng Anh và gỡ bẫy Vùng II vs IVb.
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-xs font-semibold text-slate-800">
                    <th className="py-3 px-4 w-[18%]">Tiêu chí so sánh</th>
                    <th className="py-3 px-4 w-[31%] text-teal-900 bg-teal-50/50">
                      Thuốc Trong Nước (Nội địa)
                    </th>
                    <th className="py-3 px-4 w-[31%] text-sky-900 bg-sky-50/50">
                      Thuốc Nhập Khẩu (Nước ngoài)
                    </th>
                    <th className="py-3 px-4 w-[20%]">Lưu ý thực chiến RA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                  {DOMESTIC_VS_IMPORT_ROWS.map((row) => (
                    <tr key={row.criterion} className="align-top">
                      <td className="py-3.5 px-4 font-semibold text-slate-900">
                        {row.criterion}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 bg-teal-50/20 leading-relaxed">
                        {row.domestic}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 bg-sky-50/20 leading-relaxed">
                        {row.imported}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 leading-relaxed">
                        {row.raKeyNote}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
