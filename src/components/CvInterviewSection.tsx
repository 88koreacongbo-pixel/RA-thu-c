import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  FileText,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import {
  CV_BULLET_TEMPLATES,
  CV_SECTIONS_CHECKLIST,
  INTERVIEW_CATEGORIES,
  INTERVIEW_QUESTIONS,
  type InterviewQuestion,
} from '../data/cvAndInterview';

type CareerTab = 'cv' | 'interview';

export const CvInterviewSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CareerTab>('interview');
  const [categoryFilter, setCategoryFilter] = useState<
    'all' | InterviewQuestion['category']
  >('all');
  const [revealedIds, setRevealedIds] = useState<string[]>([
    INTERVIEW_QUESTIONS[0].id,
  ]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredQuestions = useMemo(() => {
    if (categoryFilter === 'all') return INTERVIEW_QUESTIONS;
    return INTERVIEW_QUESTIONS.filter((q) => q.category === categoryFilter);
  }, [categoryFilter]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <section
      id="cv-phong-van"
      className="py-14 lg:py-18 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mb-7">
          <p className="text-xs font-medium text-teal-800">
            Định vị năng lực nghề nghiệp RA
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Viết CV Chuyên viên RA &amp; Ngân hàng Câu hỏi Phỏng vấn Thực chiến
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-600 mt-2 leading-relaxed">
            Tổng hợp cách trình bày kinh nghiệm làm hồ sơ ấn tượng trong CV (kèm mẫu câu song ngữ Anh–Việt)
            và bộ câu hỏi phỏng vấn hay gặp nhất về kinh nghiệm cũ, ICH Q3A/Q3B/Q6A/Q6B, CTD/ACTD, giấy tờ pháp lý và TT 32/2026.
          </p>
        </div>

        {/* Mode Switcher */}
        <div
          role="tablist"
          aria-label="Chọn phần CV hoặc Phỏng vấn"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg mb-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'interview'}
            onClick={() => setActiveTab('interview')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'interview'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-teal-700" />
            Luyện Phỏng vấn RA ({INTERVIEW_QUESTIONS.length} câu tủ)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'cv'}
            onClick={() => setActiveTab('cv')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'cv'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Briefcase className="w-4 h-4 text-teal-700" />
            Cách viết CV nổi bật kinh nghiệm hồ sơ
          </button>
        </div>

        {/* TAB 1: INTERVIEW PREP */}
        {activeTab === 'interview' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-1.5">
              {INTERVIEW_CATEGORIES.map((cat) => {
                const active = categoryFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoryFilter(cat.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                      active
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="space-y-3.5">
              {filteredQuestions.map((q, idx) => {
                const isOpen = revealedIds.includes(q.id);
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleReveal(q.id)}
                      className="w-full text-left p-5 flex items-start justify-between gap-4 hover:bg-slate-100/70 transition-colors"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-mono font-bold text-teal-800">
                            Câu {idx + 1}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 font-medium text-[11px]">
                            {q.categoryLabel}
                          </span>
                        </div>
                        <h3 className="text-sm sm:text-base font-semibold text-slate-900 mt-1.5 leading-snug">
                          {q.question}
                        </h3>
                      </div>
                      <span className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 shrink-0">
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 space-y-3.5 border-t border-slate-200/80 bg-white">
                        <div className="mt-3 p-3.5 rounded-lg bg-sky-50/70 border border-sky-200 text-xs sm:text-sm text-sky-950">
                          <strong className="font-semibold text-sky-900">
                            Nhà tuyển dụng muốn nghe gì?{' '}
                          </strong>
                          {q.whatRecruiterLooksFor}
                        </div>

                        <div className="p-4 rounded-lg bg-teal-50/60 border border-teal-200 text-xs sm:text-sm text-teal-950 leading-relaxed">
                          <div className="font-semibold text-teal-900 mb-1 flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5" />
                            Gợi ý câu trả lời mẫu ghi điểm
                          </div>
                          {q.modelAnswer}
                        </div>

                        <div className="p-3 rounded-lg bg-rose-50/70 border border-rose-200 text-xs text-rose-950 flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                          <div>
                            <strong className="font-semibold">Lỗi trả lời cần tránh: </strong>
                            {q.redFlags}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: RA CV GUIDE */}
        {activeTab === 'cv' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CV_SECTIONS_CHECKLIST.map((item) => (
                <div
                  key={item.title}
                  className="p-5 rounded-xl bg-slate-50 border border-slate-200"
                >
                  <h3 className="text-sm font-semibold text-slate-900 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <h3 className="font-serif text-xl font-bold text-slate-900 mb-1">
                Mẫu mô tả kinh nghiệm làm hồ sơ chuẩn cho CV (Sao chép &amp; điền số liệu của bạn)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-4">
                Trình bày rõ từng mảng hồ sơ, dạng bào chế, tiêu chuẩn ICH và kết quả đạt được giúp CV vượt qua vòng lọc rất nhanh.
              </p>

              <div className="space-y-4">
                {CV_BULLET_TEMPLATES.map((tpl) => (
                  <div
                    key={tpl.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800">
                        <FileText className="w-3.5 h-3.5" />
                        {tpl.roleLevel}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-[11px] font-semibold text-slate-500">
                            Bản Tiếng Việt
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(tpl.viBullet, `${tpl.id}-vi`)}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-teal-800 hover:underline"
                          >
                            {copiedKey === `${tpl.id}-vi` ? (
                              <>
                                <Check className="w-3 h-3" /> Đã sao chép
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" /> Sao chép
                              </>
                            )}
                          </button>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                          {tpl.viBullet}
                        </p>
                      </div>

                      <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-[11px] font-semibold text-slate-500">
                            Bản Tiếng Anh (cho CV MNC / Công ty nhập khẩu)
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(tpl.enBullet, `${tpl.id}-en`)}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-teal-800 hover:underline"
                          >
                            {copiedKey === `${tpl.id}-en` ? (
                              <>
                                <Check className="w-3 h-3" /> Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" /> Copy
                              </>
                            )}
                          </button>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                          {tpl.enBullet}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-teal-900">
                      <strong>Vì sao cách viết này hiệu quả:</strong> {tpl.whyItWorks}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
