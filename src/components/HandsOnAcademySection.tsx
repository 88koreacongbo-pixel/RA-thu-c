import React, { useEffect, useState } from 'react';
import {
  BookOpenCheck,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  GraduationCap,
  Image as ImageIcon,
  XCircle,
} from 'lucide-react';
import {
  DOSSIER_TEMPLATES,
  HANDS_ON_LESSONS,
  type DossierTemplateForm,
} from '../data/handsOnTemplatesAndLessons';
import { DossierVisual, type DossierVisualId } from './DossierVisuals';

const LESSON_STORAGE_KEY = 'sotay_ra_handson_lessons_v1';

type AcademyTab = 'lessons' | 'templates' | 'visuals';

const VISUAL_GALLERY: { id: DossierVisualId; title: string; subtitle: string }[] = [
  {
    id: 'actd-tree',
    title: '1. Sơ đồ 4 Phần Hồ sơ ACTD hoàn chỉnh',
    subtitle: 'Nhìn tổng quan toàn bộ tài liệu Phần I → Phần IV',
  },
  {
    id: 'admin-form',
    title: '2. Mặt trước Đơn đăng ký thuốc (TT 32/2026)',
    subtitle: 'Các trường bắt buộc khớp 100% giữa Đơn ĐK, GMP/CPP và Nhãn',
  },
  {
    id: 'cpp-who',
    title: '3. Giấy chứng nhận sản phẩm dược (CPP mẫu WHO)',
    subtitle: '5 điểm vàng phải soi trên CPP thuốc nhập khẩu',
  },
  {
    id: 'label-rx',
    title: '4. Mẫu Nhãn hộp thuốc kê đơn chuẩn (Rx)',
    subtitle: 'Ký hiệu Rx, nhiệt độ bảo quản cụ thể & quy tắc 31 ngày TT 32/2026',
  },
  {
    id: 'hplc-chromatogram',
    title: '5. Sắc ký đồ HPLC & Ngưỡng tạp chất ICH Q3B',
    subtitle: 'Cách đọc Mẫu trắng (Blank), Độ phân giải Rs & Peak tạp phân hủy',
  },
  {
    id: 'stability-ivb',
    title: '6. Bảng Độ ổn định Vùng IVb vs Vùng II Châu Âu',
    subtitle: 'Phân biệt điều kiện 30°C/75% RH đạt chuẩn VN với bẫy 25°C/60% RH',
  },
];

function downloadTextFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export const HandsOnAcademySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AcademyTab>('lessons');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    HANDS_ON_LESSONS[0].id
  );
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(
    DOSSIER_TEMPLATES[0].id
  );
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(LESSON_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [miniCheckAnswers, setMiniCheckAnswers] = useState<Record<string, number>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        LESSON_STORAGE_KEY,
        JSON.stringify(completedLessonIds)
      );
    } catch {
      // Ignore quota errors
    }
  }, [completedLessonIds]);

  const activeLesson =
    HANDS_ON_LESSONS.find((l) => l.id === selectedLessonId) ?? HANDS_ON_LESSONS[0];
  const activeTemplate: DossierTemplateForm =
    DOSSIER_TEMPLATES.find((t) => t.id === selectedTemplateId) ??
    DOSSIER_TEMPLATES[0];

  const lessonTemplate = activeLesson.templateId
    ? DOSSIER_TEMPLATES.find((t) => t.id === activeLesson.templateId)
    : undefined;

  const toggleLessonDone = (id: string) => {
    setCompletedLessonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyTemplate = async (tpl: DossierTemplateForm) => {
    try {
      await navigator.clipboard.writeText(tpl.content);
      setCopiedId(tpl.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard error
    }
  };

  const handleOpenTemplate = (tplId: string) => {
    setSelectedTemplateId(tplId);
    setActiveTab('templates');
  };

  const miniSelected = miniCheckAnswers[activeLesson.id];
  const miniAnswered = miniSelected !== undefined;

  return (
    <section
      id="cam-tay-chi-viec"
      className="py-14 lg:py-18 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-teal-800">
              Lớp học riêng 1-kèm-1 · Biểu mẫu chuẩn · Ví dụ hình ảnh trực quan
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Dạy học Cầm tay chỉ việc: Tự tay làm trọn 1 Bộ Hồ sơ Đăng ký Thuốc
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-2 leading-relaxed">
              Không lý thuyết suông — 7 bài học từng bước chỉ rõ mở file nào, điền ô nào, soi lỗi nào, đi kèm{' '}
              <strong>6 biểu mẫu chuẩn tải về ngay</strong> và <strong>6 hình ảnh minh họa có chú thích chuyên gia</strong>.
            </p>
          </div>

          <div className="text-xs text-slate-600 tabular-nums shrink-0 bg-teal-50 border border-teal-200 rounded-lg px-3.5 py-2">
            Tiến độ lớp cầm tay chỉ việc:{' '}
            <strong className="text-teal-900">
              {completedLessonIds.length}/{HANDS_ON_LESSONS.length} bài hoàn thành
            </strong>
          </div>
        </div>

        {/* Mode Switcher */}
        <div
          role="tablist"
          aria-label="Chọn chế độ lớp học cầm tay chỉ việc"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg mb-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'lessons'}
            onClick={() => setActiveTab('lessons')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'lessons'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GraduationCap className="w-4 h-4 text-teal-700" />
            7 Bài học Cầm tay chỉ việc
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'templates'}
            onClick={() => setActiveTab('templates')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'templates'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-4 h-4 text-teal-700" />
            Kho 6 Biểu mẫu chuẩn (Tải về / Copy)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'visuals'}
            onClick={() => setActiveTab('visuals')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'visuals'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ImageIcon className="w-4 h-4 text-teal-700" />
            6 Hình ảnh minh họa hồ sơ
          </button>
        </div>

        {/* TAB 1: 7 STEP-BY-STEP HANDS-ON LESSONS */}
        {activeTab === 'lessons' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Lesson Selector */}
            <div className="lg:col-span-4 space-y-2.5">
              {HANDS_ON_LESSONS.map((lesson) => {
                const isSelected = lesson.id === activeLesson.id;
                const isDone = completedLessonIds.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => setSelectedLessonId(lesson.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors ${
                      isSelected
                        ? 'bg-teal-50/70 border-teal-600 ring-1 ring-teal-600/20'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-bold text-teal-800">
                        {lesson.number} · {lesson.duration}
                      </span>
                      {isDone && (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Đã học
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-semibold text-slate-900 mt-1 leading-snug">
                      {lesson.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Active Lesson Tutor Panel */}
            <div className="lg:col-span-8 bg-slate-50 rounded-xl border border-slate-200 p-6 sm:p-7 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-200">
                <div>
                  <div className="font-mono text-xs font-semibold text-teal-800">
                    {activeLesson.number} · Thời lượng học: {activeLesson.duration}
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                    {activeLesson.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {activeLesson.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleLessonDone(activeLesson.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                    completedLessonIds.includes(activeLesson.id)
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <BookOpenCheck className="w-4 h-4" />
                  {completedLessonIds.includes(activeLesson.id)
                    ? 'Đã hoàn thành bài này'
                    : 'Đánh dấu đã học xong'}
                </button>
              </div>

              {/* Embedded Visual Illustration for This Lesson */}
              <DossierVisual visualId={activeLesson.visualId} />

              {/* Step-by-Step Hands-On Walkthrough */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-3">
                  Hướng dẫn từng bước (Cầm tay chỉ việc)
                </h4>
                <div className="space-y-3">
                  {activeLesson.steps.map((st, idx) => (
                    <div
                      key={st.stepTitle}
                      className="bg-white rounded-xl border border-slate-200 p-4"
                    >
                      <div className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-teal-700 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <div className="space-y-1.5">
                          <div className="text-sm font-semibold text-slate-900">
                            {st.stepTitle}
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                            {st.action}
                          </p>
                          <div className="text-xs text-teal-900 bg-teal-50/70 border border-teal-200 rounded-lg px-3 py-1.5">
                            <strong>Điểm kiểm tra:</strong> {st.checkNote}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Linked Downloadable Template Strip */}
              {lessonTemplate && (
                <div className="p-4 rounded-xl bg-teal-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-xs text-teal-200 font-mono">
                      Biểu mẫu thực hành đi kèm bài này ({lessonTemplate.code})
                    </div>
                    <div className="text-sm font-semibold mt-0.5">
                      {lessonTemplate.title}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleOpenTemplate(lessonTemplate.id)}
                      className="px-3 py-1.5 text-xs font-semibold bg-white text-teal-950 hover:bg-teal-50 rounded-lg transition-colors"
                    >
                      Mở xem mẫu
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        downloadTextFile(
                          lessonTemplate.fileName,
                          lessonTemplate.content
                        )
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-teal-800 hover:bg-teal-700 border border-teal-600 rounded-lg transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Tải về
                    </button>
                  </div>
                </div>
              )}

              {/* Do vs Don't */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200">
                  <div className="text-xs font-semibold text-emerald-900 mb-2">
                    Nên làm (Thói quen của RA giỏi)
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-950">
                    {activeLesson.doList.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-rose-50/60 border border-rose-200">
                  <div className="text-xs font-semibold text-rose-900 mb-2">
                    Tuyệt đối tránh (Dễ bị công văn bổ sung)
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-rose-950">
                    {activeLesson.dontList.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <XCircle className="w-3.5 h-3.5 text-rose-700 shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Interactive Mini-Check Right Inside the Lesson */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                <div className="text-xs font-semibold text-teal-800">
                  Bài kiểm tra nhỏ chốt kiến thức ({activeLesson.number})
                </div>
                <p className="text-sm font-semibold text-slate-900 leading-snug">
                  {activeLesson.miniCheck.question}
                </p>
                <div className="space-y-2">
                  {activeLesson.miniCheck.options.map((opt, idx) => {
                    const isPicked = miniSelected === idx;
                    const isCorrect = idx === activeLesson.miniCheck.correctIndex;
                    let cls =
                      'bg-slate-50 border-slate-200 hover:border-teal-500 text-slate-800';
                    if (miniAnswered) {
                      if (isCorrect) {
                        cls =
                          'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                      } else if (isPicked) {
                        cls = 'bg-rose-50 border-rose-400 text-rose-950';
                      } else {
                        cls = 'bg-slate-50 border-slate-200 text-slate-500';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setMiniCheckAnswers((prev) => ({
                            ...prev,
                            [activeLesson.id]: idx,
                          }))
                        }
                        className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {miniAnswered && (
                  <div className="p-3 rounded-lg bg-teal-50 border border-teal-200 text-xs sm:text-sm text-teal-950">
                    <strong>Giải thích: </strong>
                    {activeLesson.miniCheck.explanation}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DOWNLOADABLE & COPYABLE TEMPLATES */}
        {activeTab === 'templates' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 space-y-2.5">
              {DOSSIER_TEMPLATES.map((tpl) => {
                const active = tpl.id === activeTemplate.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setSelectedTemplateId(tpl.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors ${
                      active
                        ? 'bg-teal-50/70 border-teal-600 ring-1 ring-teal-600/20'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-bold text-teal-800">
                        {tpl.code}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {tpl.partRef}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-slate-900 mt-1 leading-snug">
                      {tpl.title}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 bg-slate-50 rounded-xl border border-slate-200 p-6 sm:p-7 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-200">
                <div>
                  <div className="font-mono text-xs font-semibold text-teal-800">
                    {activeTemplate.code} · {activeTemplate.partRef}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-slate-900 mt-1">
                    {activeTemplate.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    {activeTemplate.purpose}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopyTemplate(activeTemplate)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 rounded-lg transition-colors"
                  >
                    {copiedId === activeTemplate.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        Đã sao chép
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Sao chép mẫu
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      downloadTextFile(
                        activeTemplate.fileName,
                        activeTemplate.content
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-teal-700 hover:bg-teal-800 text-white rounded-lg transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Tải file về máy
                  </button>
                </div>
              </div>

              <div className="p-3.5 rounded-lg bg-amber-50/80 border border-amber-200 text-xs text-amber-950 space-y-1">
                <div className="font-semibold text-amber-900">Lưu ý khi điền biểu mẫu này:</div>
                {activeTemplate.tips.map((tip) => (
                  <div key={tip}>– {tip}</div>
                ))}
              </div>

              <pre className="p-4 sm:p-5 rounded-xl bg-white border border-slate-300 font-mono text-xs text-slate-800 overflow-x-auto whitespace-pre-wrap leading-relaxed">
                {activeTemplate.content}
              </pre>
            </div>
          </div>
        )}

        {/* TAB 3: FULL VISUAL EXAMPLES GALLERY */}
        {activeTab === 'visuals' && (
          <div className="space-y-6">
            {VISUAL_GALLERY.map((item) => (
              <div key={item.id} className="space-y-2">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600">{item.subtitle}</p>
                </div>
                <DossierVisual visualId={item.id} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
