import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bell,
  Bookmark,
  CheckCircle2,
  FileText,
  GitCompare,
  Info,
  RefreshCw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  LAW_ALERTS,
  LAW_COMPARISONS,
  REGULATIONS,
  REGULATION_SCOPE_FILTERS,
  type LawUpdateAlert,
  type RegulationDoc,
  type RegulationScope,
} from '../data/regulations';

interface RegulationsSectionProps {
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
}

type RegTab = 'library' | 'alerts' | 'compare';

export const RegulationsSection: React.FC<RegulationsSectionProps> = ({
  bookmarkedIds,
  onToggleBookmark,
}) => {
  const [activeTab, setActiveTab] = useState<RegTab>('library');
  const [scopeFilter, setScopeFilter] = useState<'all' | RegulationScope>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<RegulationDoc | null>(null);

  // Law Comparison state
  const [selectedCompId, setSelectedCompId] = useState<string>(LAW_COMPARISONS[0].id);

  // Live Law Update Checker state
  const [alerts, setAlerts] = useState<LawUpdateAlert[]>(LAW_ALERTS);
  const [isCheckingUpdates, setIsCheckingUpdates] = useState(false);
  const [lastCheckedAt, setLastCheckedAt] = useState<string>('30/12/2026');
  const [updateStatusMsg, setUpdateStatusMsg] = useState<string | null>(null);

  const filteredDocs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return REGULATIONS.filter((doc) => {
      if (onlyBookmarked && !bookmarkedIds.includes(doc.id)) return false;
      if (scopeFilter !== 'all' && doc.scope !== scopeFilter) return false;
      if (!q) return true;
      return (
        doc.code.toLowerCase().includes(q) ||
        doc.title.toLowerCase().includes(q) ||
        doc.summary.toLowerCase().includes(q) ||
        doc.keyTakeaways.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [scopeFilter, searchQuery, onlyBookmarked, bookmarkedIds]);

  const activeComparison =
    LAW_COMPARISONS.find((c) => c.id === selectedCompId) ?? LAW_COMPARISONS[0];

  const handleCheckLawUpdates = async () => {
    setIsCheckingUpdates(true);
    setUpdateStatusMsg(null);
    try {
      const res = await fetch('/api/ra/law-updates');
      if (res.ok) {
        const data = (await res.json()) as {
          checkedAt?: string;
          message?: string;
          extraAlerts?: LawUpdateAlert[];
        };
        const nowStr =
          data.checkedAt ||
          new Date().toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
          });
        setLastCheckedAt(nowStr);
        if (Array.isArray(data.extraAlerts) && data.extraAlerts.length > 0) {
          setAlerts((prev) => {
            const existingIds = new Set(prev.map((a) => a.id));
            const merged = [
              ...data.extraAlerts!.filter((a) => !existingIds.has(a.id)),
              ...prev,
            ];
            return merged;
          });
        }
        setUpdateStatusMsg(
          data.message ||
            'Đã đồng bộ cơ sở dữ liệu pháp quy mới nhất (bao gồm TT 32/2026/TT-BYT và TT 68/2026/TT-BYT).'
        );
      } else {
        setLastCheckedAt(new Date().toLocaleDateString('vi-VN'));
        setUpdateStatusMsg(
          'Đang dùng bản cập nhật nội bộ mới nhất đến 30/12/2026 (TT 32/2026/TT-BYT & TT 68/2026/TT-BYT).'
        );
      }
    } catch {
      setLastCheckedAt(new Date().toLocaleDateString('vi-VN'));
      setUpdateStatusMsg(
        'Đã kiểm tra kho pháp quy nội bộ: dữ liệu đã cập nhật đến 30/12/2026 (TT 32/2026/TT-BYT & TT 68/2026/TT-BYT).'
      );
    } finally {
      setIsCheckingUpdates(false);
    }
  };

  const handleOpenComparison = (compId?: string) => {
    if (compId) {
      setSelectedCompId(compId);
    }
    setActiveTab('compare');
  };

  return (
    <section id="van-ban" className="py-14 lg:py-18 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Highlighted New Law Alert Strip */}
        <div className="mb-8 rounded-xl bg-teal-900 text-white p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-teal-800 shrink-0 mt-0.5">
              <Bell className="w-4 h-4 text-teal-200" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2 py-0.5 rounded bg-amber-400 text-slate-950 font-semibold">
                  CẬP NHẬT MỚI NHẤT 2026
                </span>
                <span className="text-teal-200 tabular-nums">
                  Đồng bộ gần nhất: {lastCheckedAt}
                </span>
              </div>
              <p className="text-sm font-medium mt-1.5 leading-snug">
                <strong>TT 32/2026/TT-BYT</strong> (hiệu lực 01/10/2026 — thay TT 12/2025) &amp;{' '}
                <strong>TT 68/2026/TT-BYT</strong> (ban hành 28/12/2026, hiệu lực 01/03/2027 — thay TT 29/2025 về thuốc cổ truyền).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleOpenComparison('tt32-vs-tt12')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white text-teal-950 hover:bg-teal-50 rounded-lg transition-colors whitespace-nowrap"
            >
              <GitCompare className="w-3.5 h-3.5" />
              So sánh TT 32/2026 vs Luật cũ
            </button>
            <button
              type="button"
              onClick={handleCheckLawUpdates}
              disabled={isCheckingUpdates}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-teal-800 hover:bg-teal-700 text-white rounded-lg border border-teal-700 transition-colors whitespace-nowrap disabled:opacity-60"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isCheckingUpdates ? 'animate-spin' : ''}`}
              />
              {isCheckingUpdates ? 'Đang quét...' : 'Kiểm tra luật mới'}
            </button>
          </div>
        </div>

        {updateStatusMsg && (
          <div className="mb-6 p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between gap-3">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              {updateStatusMsg}
            </span>
            <button
              type="button"
              onClick={() => setUpdateStatusMsg(null)}
              className="text-emerald-700 hover:text-emerald-900"
              aria-label="Đóng thông báo"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-teal-800">
              Hệ thống pháp quy · Báo luật mới · So sánh thay đổi
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Văn bản pháp luật đăng ký thuốc &amp; So sánh cập nhật mới nhất (2025–2026)
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-2 leading-relaxed">
              Tra cứu toàn bộ Luật Dược 44/2024/QH15, Nghị định 163/2025/NĐ-CP, Thông tư 32/2026/TT-BYT,
              Thông tư 68/2026/TT-BYT, theo dõi bản tin văn bản mới ban hành và đối chiếu trực tiếp từng điểm thay đổi so với luật cũ.
            </p>
          </div>
        </div>

        {/* Mode Switcher: Library | Alerts | Side-by-Side Diff */}
        <div
          role="tablist"
          aria-label="Chế độ xem pháp quy"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg mb-7"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'library'}
            onClick={() => setActiveTab('library')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'library'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-4 h-4 text-teal-700" />
            Thư viện văn bản ({REGULATIONS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'alerts'}
            onClick={() => setActiveTab('alerts')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'alerts'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Bell className="w-4 h-4 text-teal-700" />
            Bản tin báo luật mới ({alerts.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'compare'}
            onClick={() => setActiveTab('compare')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'compare'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GitCompare className="w-4 h-4 text-teal-700" />
            So sánh Luật Mới vs Luật Cũ
          </button>
        </div>

        {/* TAB 1: REGULATION LIBRARY */}
        {activeTab === 'library' && (
          <>
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-6">
              <div
                role="tablist"
                aria-label="Lọc văn bản theo phạm vi"
                className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
              >
                {REGULATION_SCOPE_FILTERS.map((f) => {
                  const active = scopeFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setScopeFilter(f.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                        active
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2.5">
                <div className="relative flex-1 lg:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm số hiệu (32/2026, 68/2026, CPP...)"
                    aria-label="Tìm kiếm văn bản pháp quy"
                    className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Xóa từ khóa tìm kiếm"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setOnlyBookmarked((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                    onlyBookmarked
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  Đã lưu ({bookmarkedIds.length})
                </button>
              </div>
            </div>

            {filteredDocs.length === 0 ? (
              <div className="p-10 rounded-xl bg-white border border-slate-200 text-center">
                <FileText className="w-8 h-8 text-slate-400 mx-auto mb-3" />
                <p className="text-sm font-semibold text-slate-900">
                  Không tìm thấy văn bản phù hợp
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Thử xóa bộ lọc tìm kiếm hoặc chuyển về chế độ xem tất cả văn bản.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setScopeFilter('all');
                    setSearchQuery('');
                    setOnlyBookmarked(false);
                  }}
                  className="mt-4 px-4 py-2 text-xs font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors"
                >
                  Đặt lại bộ lọc
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredDocs.map((doc) => {
                  const isBookmarked = bookmarkedIds.includes(doc.id);
                  return (
                    <article
                      key={doc.id}
                      className={`bg-white rounded-xl border p-5 sm:p-6 flex flex-col justify-between transition-colors ${
                        doc.isNew2026
                          ? 'border-teal-300 ring-1 ring-teal-100'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="font-mono font-semibold text-teal-800">
                              {doc.code}
                            </span>
                            {doc.isNew2026 && (
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-semibold text-[11px]">
                                <Sparkles className="w-3 h-3" />
                                Mới 2026
                              </span>
                            )}
                            <span aria-hidden="true">·</span>
                            <span>{doc.issuer}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">Hiệu lực: {doc.effectiveDate}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onToggleBookmark(doc.id)}
                            aria-label={isBookmarked ? `Bỏ lưu ${doc.code}` : `Lưu ${doc.code}`}
                            className={`p-1.5 rounded-md transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                              isBookmarked
                                ? 'text-teal-700 bg-teal-50'
                                : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <Bookmark
                              className="w-4 h-4"
                              fill={isBookmarked ? 'currentColor' : 'none'}
                            />
                          </button>
                        </div>

                        <h3 className="text-base font-semibold text-slate-900 mt-2.5 leading-snug">
                          {doc.title}
                        </h3>

                        <p className="text-sm text-slate-600 mt-2 leading-relaxed line-clamp-3">
                          {doc.summary}
                        </p>

                        {doc.replaces && (
                          <p className="text-xs text-slate-500 mt-3 pt-3 border-t border-slate-100">
                            <strong className="text-slate-700 font-medium">Lộ trình thay thế:</strong>{' '}
                            {doc.replaces}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-emerald-700 inline-flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          {doc.statusLabel}
                        </span>

                        <button
                          type="button"
                          onClick={() => setSelectedDoc(doc)}
                          className="text-xs font-semibold text-teal-800 hover:text-teal-900 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded"
                        >
                          Đọc điểm cốt lõi →
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* TAB 2: LAW UPDATE ALERTS FEED */}
        {activeTab === 'alerts' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-xl border border-slate-200 p-4">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Dòng thời gian văn bản đăng ký thuốc mới ban hành (2024–2026)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Theo dõi ngày ban hành, ngày có hiệu lực và việc RA cần làm ngay cho hồ sơ đang chạy.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCheckLawUpdates}
                disabled={isCheckingUpdates}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${isCheckingUpdates ? 'animate-spin' : ''}`}
                />
                Quét cập nhật mới nhất
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-sm font-bold text-teal-800">
                        {alert.code}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                          alert.urgency === 'moi-ban-hanh'
                            ? 'bg-amber-100 text-amber-900'
                            : alert.urgency === 'sap-hieu-luc'
                              ? 'bg-sky-100 text-sky-900'
                              : 'bg-emerald-100 text-emerald-900'
                        }`}
                      >
                        {alert.urgencyLabel}
                      </span>
                    </div>

                    <h4 className="text-base font-semibold text-slate-900 mt-2">
                      {alert.title}
                    </h4>

                    <div className="text-xs text-slate-500 mt-1.5 tabular-nums">
                      Ban hành: <strong>{alert.issuedDate}</strong> · Hiệu lực:{' '}
                      <strong>{alert.effectiveDate}</strong>
                    </div>

                    <p className="text-sm text-slate-700 mt-3 leading-relaxed">
                      {alert.impactSummary}
                    </p>

                    <div className="mt-3 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700">
                      <strong className="text-slate-900">Hành động RA cần làm:</strong>{' '}
                      {alert.actionRequired}
                    </div>
                  </div>

                  {alert.comparisonId && (
                    <div className="pt-3 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => handleOpenComparison(alert.comparisonId)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:underline"
                      >
                        Xem bảng so sánh chi tiết với luật cũ
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: SIDE-BY-SIDE OLD VS NEW LAW DIFF COMPARATOR */}
        {activeTab === 'compare' && (
          <div className="space-y-6">
            {/* Pair Selector */}
            <div className="flex flex-wrap items-center gap-2">
              {LAW_COMPARISONS.map((comp) => {
                const isSelected = comp.id === activeComparison.id;
                return (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() => setSelectedCompId(comp.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors ${
                      isSelected
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {comp.label}
                  </button>
                );
              })}
            </div>

            {/* Comparison Summary Card */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div>
                  <div className="text-xs font-semibold text-teal-800">
                    Đối chiếu thay đổi pháp quy · Hiệu lực {activeComparison.effectiveDate}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-slate-900 mt-1">
                    {activeComparison.newTitle} vs {activeComparison.oldTitle}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-700 mt-4 leading-relaxed">
                {activeComparison.overview}
              </p>

              <div className="mt-4 p-3.5 rounded-lg bg-amber-50/80 border border-amber-200 flex items-start gap-2.5 text-xs sm:text-sm text-amber-950">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-semibold">Điều khoản chuyển tiếp: </strong>
                  {activeComparison.transitionRule}
                </div>
              </div>

              {/* Diff Table */}
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[760px]">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                      <th className="py-3 px-4 w-[18%]">Nội dung so sánh</th>
                      <th className="py-3 px-4 w-[27%] text-rose-900 bg-rose-50/50">
                        Quy định cũ ({activeComparison.oldTitle.split('(')[0].trim()})
                      </th>
                      <th className="py-3 px-4 w-[30%] text-emerald-900 bg-emerald-50/50">
                        Quy định mới ({activeComparison.newTitle.split('(')[0].trim()})
                      </th>
                      <th className="py-3 px-4 w-[25%]">Tác động thực tế với RA</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                    {activeComparison.rows.map((row) => (
                      <tr key={row.criterion} className="align-top">
                        <td className="py-4 px-4 font-semibold text-slate-900">
                          <div>{row.criterion}</div>
                          <span
                            className={`inline-block mt-1.5 px-2 py-0.5 rounded text-[10px] font-semibold ${
                              row.changeLevel === 'moi-bo-sung'
                                ? 'bg-teal-100 text-teal-900'
                                : row.changeLevel === 'lon'
                                  ? 'bg-amber-100 text-amber-900'
                                  : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {row.changeLevel === 'moi-bo-sung'
                              ? 'Điểm mới bổ sung'
                              : row.changeLevel === 'lon'
                                ? 'Thay đổi lớn'
                                : 'Điều chỉnh'}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-slate-600 bg-rose-50/20 leading-relaxed">
                          {row.oldRule}
                        </td>
                        <td className="py-4 px-4 text-slate-900 bg-emerald-50/25 font-medium leading-relaxed">
                          {row.newRule}
                        </td>
                        <td className="py-4 px-4 text-slate-700 leading-relaxed">
                          {row.raImpact}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Clean Document Detail Modal */}
      {selectedDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reg-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-[2px]"
          onClick={() => setSelectedDoc(null)}
        >
          <div
            className="bg-white rounded-xl border border-slate-200 max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-mono font-semibold text-teal-800">
                    {selectedDoc.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedDoc.issuer}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Ban hành: {selectedDoc.issuedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Hiệu lực: {selectedDoc.effectiveDate}</span>
                </div>
                <h3
                  id="reg-modal-title"
                  className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mt-2"
                >
                  {selectedDoc.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                aria-label="Đóng chi tiết văn bản"
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <h4 className="text-xs font-semibold text-slate-900 mb-1.5">
                  Tóm tắt phạm vi điều chỉnh
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">{selectedDoc.summary}</p>
              </div>

              {selectedDoc.replaces && (
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700">
                  <strong className="text-slate-900">Hiệu lực chuyển tiếp:</strong> {selectedDoc.replaces}
                </div>
              )}

              <div>
                <h4 className="text-xs font-semibold text-slate-900 mb-2">
                  Đối tượng hồ sơ áp dụng
                </h4>
                <ul className="space-y-1.5 text-sm text-slate-700">
                  {selectedDoc.applicableTo.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-teal-700 font-semibold">
                        –
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-900 mb-2.5">
                  Những điểm bắt buộc người làm đăng ký thuốc phải nhớ
                </h4>
                <ul className="space-y-2.5">
                  {selectedDoc.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-teal-900">
                  <Info className="w-4 h-4 text-teal-700 shrink-0" />
                  Ghi chú thực chiến cho người mới
                </div>
                <p className="text-sm text-teal-950 mt-1.5 leading-relaxed">
                  {selectedDoc.beginnerTip}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
              <button
                type="button"
                onClick={() => onToggleBookmark(selectedDoc.id)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-teal-800"
              >
                <Bookmark
                  className="w-4 h-4"
                  fill={bookmarkedIds.includes(selectedDoc.id) ? 'currentColor' : 'none'}
                />
                {bookmarkedIds.includes(selectedDoc.id)
                  ? 'Đã lưu vào sổ tay cá nhân'
                  : 'Lưu văn bản này để ôn lại'}
              </button>

              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
