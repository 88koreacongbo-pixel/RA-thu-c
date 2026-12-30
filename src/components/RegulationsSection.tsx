import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  FileText,
  Info,
  Search,
  X,
} from 'lucide-react';
import {
  REGULATIONS,
  REGULATION_SCOPE_FILTERS,
  type RegulationDoc,
  type RegulationScope,
} from '../data/regulations';

interface RegulationsSectionProps {
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
}

export const RegulationsSection: React.FC<RegulationsSectionProps> = ({
  bookmarkedIds,
  onToggleBookmark,
}) => {
  const [scopeFilter, setScopeFilter] = useState<'all' | RegulationScope>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<RegulationDoc | null>(null);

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

  return (
    <section id="van-ban" className="py-14 lg:py-18 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-teal-800">
              Hệ thống pháp quy &amp; Công văn hiện hành
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Văn bản, Thông tư &amp; Công văn cốt lõi cho đăng ký thuốc (2025–2026)
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-2 leading-relaxed">
              Khung pháp lý đăng ký thuốc tại Việt Nam đã thay đổi mạnh từ ngày 01/07/2025 theo Luật Dược sửa đổi
              (44/2024/QH15), Nghị định 163/2025/NĐ-CP, Thông tư 12/2025 &amp; 32/2026/TT-BYT (Tân dược, Dược liệu, Sinh phẩm)
              và Thông tư 29/2025/TT-BYT (Thuốc cổ truyền). Chọn từng văn bản để đọc tóm tắt thực hành.
            </p>
          </div>
          <div className="text-xs text-slate-500 tabular-nums shrink-0">
            Hiển thị <strong className="text-slate-900">{filteredDocs.length}</strong> / {REGULATIONS.length} văn bản
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-6">
          {/* Interactive Segmented Filter Controls */}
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
                placeholder="Tìm số hiệu (12/2025, 29/2025, CPP...)"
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

        {/* Documents List Grid */}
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
                  className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
                >
                  <div>
                    {/* Unboxed Clean Metadata Header (Zero-Pill Discipline) */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="font-mono font-semibold text-teal-800">
                          {doc.code}
                        </span>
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
                      {doc.statusLabel} · {doc.scopeLabel}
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
