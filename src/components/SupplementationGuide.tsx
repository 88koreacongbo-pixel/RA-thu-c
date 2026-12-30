import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  FileWarning,
  Search,
  X,
} from 'lucide-react';
import {
  SUPPLEMENTATION_CASES,
  SUPPLEMENTATION_FILTERS,
  SUPPLEMENTATION_RULES,
  type SupplementationCase,
  type SupplementationCategory,
} from '../data/supplementationCases';

export const SupplementationGuide: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<
    'all' | SupplementationCategory
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCaseId, setSelectedCaseId] = useState<string>(
    SUPPLEMENTATION_CASES[0].id
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredCases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SUPPLEMENTATION_CASES.filter((c) => {
      if (activeCategory !== 'all' && c.category !== activeCategory)
        return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.examinerQuote.toLowerCase().includes(q) ||
        c.rootCause.toLowerCase().includes(q) ||
        c.appliesTo.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const activeCase: SupplementationCase | undefined =
    filteredCases.find((c) => c.id === selectedCaseId) ?? filteredCases[0];

  const handleCopySample = async (item: SupplementationCase) => {
    try {
      await navigator.clipboard.writeText(item.sampleResponse);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="bo-sung"
      className="py-14 lg:py-18 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-medium text-teal-800">
            Cẩm nang Công văn yêu cầu sửa đổi, bổ sung
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Những trường hợp hồ sơ bị yêu cầu bổ sung &amp; Cách giải trình đạt chuẩn
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-600 mt-2 leading-relaxed">
            Trong thực tế, hơn 80% hồ sơ đăng ký thuốc cấp mới nhận ít nhất một công văn yêu cầu sửa đổi, bổ sung từ Cục Quản lý Dược hoặc Cục Quản lý Y, Dược cổ truyền.
            Nắm trước 15 kịch bản phổ biến nhất dưới đây giúp bạn chủ động phòng tránh ngay từ khi soạn hồ sơ và trả lời đúng trọng tâm nếu gặp phải.
          </p>
        </div>

        {/* 4 Statutory Rules for Supplementation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {SUPPLEMENTATION_RULES.map((rule) => (
            <div
              key={rule.label}
              className="p-5 rounded-xl bg-slate-50 border border-slate-200"
            >
              <div className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                {rule.value}
              </div>
              <div className="text-xs font-semibold text-teal-800 mt-1">
                {rule.label}
              </div>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                {rule.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Filter & Search Toolbar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-6">
          <div
            role="tablist"
            aria-label="Lọc lỗi bổ sung theo nhóm"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
          >
            {SUPPLEMENTATION_FILTERS.map((f) => {
              const isActive = activeCategory === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(f.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="relative lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm lỗi (IVb, Nitrosamine, CPP, BE, TLC...)"
              aria-label="Tìm kiếm trường hợp bị bổ sung"
              className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-700"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Xóa từ khóa"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Two-Pane Interactive Case Explorer */}
        {filteredCases.length === 0 ? (
          <div className="p-10 rounded-xl bg-slate-50 border border-slate-200 text-center">
            <FileWarning className="w-8 h-8 text-slate-400 mx-auto mb-2.5" />
            <p className="text-sm font-semibold text-slate-900">
              Không tìm thấy trường hợp phù hợp
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-3 px-4 py-2 text-xs font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg"
            >
              Xem tất cả 15 trường hợp
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Case List */}
            <div className="lg:col-span-5 space-y-2 max-h-[680px] overflow-y-auto pr-1">
              {filteredCases.map((item) => {
                const isSelected = activeCase?.id === item.id;
                const isHigh = item.severity === 'cao';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedCaseId(item.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                      isSelected
                        ? 'bg-teal-50/70 border-teal-600'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-slate-500">
                        {item.code} · {item.categoryLabel}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-medium shrink-0 ${
                          isHigh ? 'text-rose-700' : 'text-amber-700'
                        }`}
                      >
                        {isHigh ? (
                          <AlertTriangle className="w-3.5 h-3.5" />
                        ) : (
                          <AlertCircle className="w-3.5 h-3.5" />
                        )}
                        {item.severityLabel}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-slate-900 mt-1.5 leading-snug">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      Áp dụng: {item.appliesTo}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Case Detailed Resolution Pane */}
            {activeCase && (
              <div className="lg:col-span-7 bg-slate-50 rounded-xl border border-slate-200 p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 text-xs">
                  <div className="text-slate-600 flex flex-wrap items-center gap-x-2">
                    <span className="font-mono font-semibold text-teal-800">
                      {activeCase.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeCase.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeCase.appliesTo}</span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      activeCase.severity === 'cao'
                        ? 'text-rose-700'
                        : 'text-amber-700'
                    }`}
                  >
                    {activeCase.severity === 'cao' ? (
                      <AlertTriangle className="w-3.5 h-3.5" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5" />
                    )}
                    {activeCase.severityLabel}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mt-4 leading-snug">
                  {activeCase.title}
                </h3>

                {/* Authentic Examiner Quote Box (Hairline border, no thick left bar) */}
                <div className="mt-5 p-4 rounded-xl bg-white border border-slate-200">
                  <p className="text-xs font-semibold text-slate-500 mb-1.5">
                    Trích đoạn văn phong thực tế trong công văn thẩm định
                  </p>
                  <p className="text-sm italic text-slate-800 leading-relaxed">
                    {activeCase.examinerQuote}
                  </p>
                </div>

                <div className="mt-5 space-y-5">
                  <div>
                    <h4 className="text-xs font-semibold text-slate-900 mb-1.5">
                      Vì sao hồ sơ bị vướng lỗi này?
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {activeCase.rootCause}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-slate-900 mb-2.5">
                      Quy trình khắc phục từng bước
                    </h4>
                    <ul className="space-y-2.5">
                      {activeCase.howToFix.map((step, idx) => (
                        <li
                          key={step}
                          className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                          <span>
                            <strong className="font-semibold text-slate-900">
                              Bước {idx + 1}:
                            </strong>{' '}
                            {step}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Copyable Sample Response Letter */}
                  <div className="p-4 sm:p-5 rounded-xl bg-white border border-teal-200">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h4 className="text-xs font-semibold text-teal-900">
                        Mẫu văn phong trả lời trong Công văn giải trình
                      </h4>
                      <button
                        type="button"
                        onClick={() => handleCopySample(activeCase)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-md transition-colors whitespace-nowrap"
                      >
                        {copiedId === activeCase.id ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Đã sao chép
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Sao chép mẫu
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed font-normal">
                      {activeCase.sampleResponse}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
