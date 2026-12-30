import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckSquare,
  Download,
  FileCheck2,
  GraduationCap,
  Info,
  Square,
} from 'lucide-react';
import {
  DOSSIER_TRACKS,
  type DossierItem,
  type DossierTrackId,
} from '../data/dossierStructure';
import { DOSSIER_TEMPLATES } from '../data/handsOnTemplatesAndLessons';
import { DossierVisual, type DossierVisualId } from './DossierVisuals';

const ITEM_VISUAL_MAP: Record<string, DossierVisualId> = {
  'p1-don-dk': 'admin-form',
  'p1-giay-uy-quyen': 'admin-form',
  'p1-cpp-gmp': 'cpp-who',
  'p1-nhan-hdsd': 'label-rx',
  'p2-s-api': 'hplc-chromatogram',
  'p2-p1-p2': 'actd-tree',
  'p2-p3': 'actd-tree',
  'p2-p5': 'hplc-chromatogram',
  'p2-p8': 'stability-ivb',
  'p3-preclinical': 'actd-tree',
  'p4-clinical-be': 'actd-tree',
  'ct-don-muc-luc': 'admin-form',
  'ct-gmp-phaply': 'cpp-who',
  'ct-nhan-hdsd': 'label-rx',
  'ct-nguon-goc-dl': 'hplc-chromatogram',
  'ct-qt-tccs': 'stability-ivb',
  'ct-an-toan-hieu-qua': 'actd-tree',
  'dl-cao-chiet': 'hplc-chromatogram',
  'dl-y-van': 'actd-tree',
  'tdbs-bang-so-sanh': 'admin-form',
  'tdbs-du-lieu-chung-minh': 'stability-ivb',
};

const ITEM_TEMPLATE_MAP: Record<string, string> = {
  'p1-don-dk': 'tpl-don-dk',
  'p1-giay-uy-quyen': 'tpl-loa',
  'p1-nhan-hdsd': 'tpl-hdsd-15',
  'p2-p5': 'tpl-tccs-p5',
  'p2-p8': 'tpl-cam-ket-p8',
  'ct-don-muc-luc': 'tpl-don-dk',
  'ct-nhan-hdsd': 'tpl-hdsd-15',
  'tdbs-bang-so-sanh': 'tpl-giai-trinh',
};

function downloadTemplate(filename: string, content: string) {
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

interface DossierExplorerProps {
  activeTrackId: DossierTrackId;
  onChangeTrack: (trackId: DossierTrackId) => void;
  checkedItemIds: string[];
  onToggleCheckedItem: (itemId: string) => void;
  onResetTrackChecklist: (itemIds: string[]) => void;
}

export const DossierExplorer: React.FC<DossierExplorerProps> = ({
  activeTrackId,
  onChangeTrack,
  checkedItemIds,
  onToggleCheckedItem,
  onResetTrackChecklist,
}) => {
  const activeTrack =
    DOSSIER_TRACKS.find((t) => t.id === activeTrackId) ?? DOSSIER_TRACKS[0];

  const allTrackItems: DossierItem[] = activeTrack.sections.flatMap(
    (s) => s.items
  );
  const [selectedItemId, setSelectedItemId] = useState<string>(
    allTrackItems[0]?.id ?? ''
  );

  // Sync selected item when track switches
  useEffect(() => {
    const exists = allTrackItems.some((item) => item.id === selectedItemId);
    if (!exists && allTrackItems[0]) {
      setSelectedItemId(allTrackItems[0].id);
    }
  }, [activeTrackId, allTrackItems, selectedItemId]);

  const selectedItem =
    allTrackItems.find((item) => item.id === selectedItemId) ??
    allTrackItems[0];

  const trackCheckedCount = allTrackItems.filter((item) =>
    checkedItemIds.includes(item.id)
  ).length;
  const trackProgressPercent =
    allTrackItems.length > 0
      ? Math.round((trackCheckedCount / allTrackItems.length) * 100)
      : 0;

  return (
    <section
      id="cau-truc"
      className="py-14 lg:py-18 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-teal-800">
              Giải phẫu cấu trúc hồ sơ &amp; Checklist thực hành
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Bên trong một bộ hồ sơ đăng ký thuốc gồm những tài liệu nào?
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-2 leading-relaxed">
              Chọn loại hồ sơ bên dưới, nhấp vào từng đầu mục để xem rõ mục đích, bộ phận cung cấp,
              yêu cầu pháp lý và lỗi thường gặp. Bạn có thể tích chọn các mục đã nắm vững để theo dõi tiến độ học.
            </p>
          </div>
        </div>

        {/* Interactive Track Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div
            role="tablist"
            aria-label="Chọn cấu trúc bộ hồ sơ"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
          >
            {DOSSIER_TRACKS.map((track) => {
              const isActive = track.id === activeTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeTrack(track.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {track.shortName}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-600 tabular-nums">
            <span>
              Tiến độ bộ hồ sơ này:{' '}
              <strong className="text-slate-900">
                {trackCheckedCount}/{allTrackItems.length} ({trackProgressPercent}%)
              </strong>
            </span>
            {trackCheckedCount > 0 && (
              <button
                type="button"
                onClick={() =>
                  onResetTrackChecklist(allTrackItems.map((i) => i.id))
                }
                className="text-slate-500 hover:text-slate-900 underline whitespace-nowrap"
              >
                Bỏ chọn bộ này
              </button>
            )}
          </div>
        </div>

        {/* Track Overview Strip */}
        <div className="mb-6 p-5 rounded-xl bg-white border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 max-w-3xl">
            <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-mono font-semibold text-teal-800">
                {activeTrack.circular}
              </span>
              <span aria-hidden="true">·</span>
              <span>Tiếp nhận: {activeTrack.agency}</span>
            </div>
            <h3 className="text-base font-semibold text-slate-900">
              {activeTrack.name}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {activeTrack.overview}
            </p>
          </div>

          {/* Slim Progress Bar */}
          <div className="w-full md:w-52 shrink-0">
            <div className="flex justify-between text-xs text-slate-600 mb-1.5 tabular-nums">
              <span>Đã nắm vững</span>
              <span className="font-semibold text-teal-800">
                {trackProgressPercent}%
              </span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-700 transition-transform origin-left duration-200"
                style={{ transform: `scaleX(${trackProgressPercent / 100})` }}
              />
            </div>
          </div>
        </div>

        {/* Two-Zone Interactive Sandbox: Left Dossier Tree + Right Deep-Dive Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Zone: Interactive Dossier Tree */}
          <div className="lg:col-span-5 space-y-4">
            {activeTrack.sections.map((section) => (
              <div
                key={section.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden"
              >
                <div className="px-4 py-3.5 bg-slate-50 border-b border-slate-200">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-teal-800">
                      {section.partLabel}
                    </span>
                    <span className="text-slate-500">{section.rejectionShare}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900 mt-0.5">
                    {section.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                    {section.subtitle}
                  </p>
                </div>

                <div className="divide-y divide-slate-100">
                  {section.items.map((item) => {
                    const isSelected = selectedItem?.id === item.id;
                    const isChecked = checkedItemIds.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        className={`flex items-start gap-2.5 px-3.5 py-3 transition-colors ${
                          isSelected ? 'bg-teal-50/70' : 'hover:bg-slate-50'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onToggleCheckedItem(item.id)}
                          aria-label={
                            isChecked
                              ? `Bỏ đánh dấu đã học ${item.title}`
                              : `Đánh dấu đã học ${item.title}`
                          }
                          className="mt-0.5 text-slate-400 hover:text-teal-700 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded"
                        >
                          {isChecked ? (
                            <CheckSquare className="w-4 h-4 text-teal-700" />
                          ) : (
                            <Square className="w-4 h-4" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => setSelectedItemId(item.id)}
                          className="text-left flex-1 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded"
                        >
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-mono font-semibold text-teal-800 shrink-0">
                              {item.code}
                            </span>
                            {isChecked && (
                              <span className="text-emerald-700 font-medium">
                                · Đã nắm vững
                              </span>
                            )}
                          </div>
                          <div
                            className={`text-sm mt-0.5 leading-snug ${
                              isSelected
                                ? 'font-semibold text-slate-900'
                                : 'font-medium text-slate-800'
                            }`}
                          >
                            {item.title}
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Right Zone: Deep-Dive Document Inspector */}
          {selectedItem && (
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-7 lg:sticky lg:top-20">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-mono font-semibold text-teal-800">
                    Mã mục: {selectedItem.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedItem.requiredFor}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleCheckedItem(selectedItem.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                    checkedItemIds.includes(selectedItem.id)
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {checkedItemIds.includes(selectedItem.id) ? (
                    <>
                      <CheckSquare className="w-3.5 h-3.5" />
                      Đã đánh dấu nắm vững
                    </>
                  ) : (
                    <>
                      <Square className="w-3.5 h-3.5" />
                      Đánh dấu đã hiểu mục này
                    </>
                  )}
                </button>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mt-4 leading-snug">
                {selectedItem.title}
              </h3>

              <div className="mt-5 space-y-5">
                <div>
                  <h4 className="text-xs font-semibold text-slate-900 mb-1.5">
                    Mục đích thẩm định của tài liệu này
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {selectedItem.purpose}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                      <Building2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                      Ai là người cung cấp tài liệu?
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 mt-1.5 leading-relaxed">
                      {selectedItem.provider}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                      <FileCheck2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                      Yêu cầu định dạng &amp; pháp lý
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 mt-1.5 leading-relaxed">
                      {selectedItem.legalFormat}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-900">
                    <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0" />
                    Lỗi dễ bị chuyên gia ra công văn bổ sung nhất
                  </div>
                  <p className="text-sm text-rose-950 mt-1.5 leading-relaxed">
                    {selectedItem.commonPitfall}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-900">
                    <Info className="w-4 h-4 text-teal-700 shrink-0" />
                    Kinh nghiệm thực tế cho người mới
                  </div>
                  <p className="text-sm text-teal-950 mt-1.5 leading-relaxed">
                    {selectedItem.beginnerTip}
                  </p>
                </div>

                {/* Embedded Visual Example for this Document */}
                <DossierVisual
                  visualId={ITEM_VISUAL_MAP[selectedItem.id] ?? 'actd-tree'}
                />

                {/* Matching Template Download + Jump to Hands-On Academy */}
                {(() => {
                  const matchedTplId = ITEM_TEMPLATE_MAP[selectedItem.id];
                  const matchedTpl = matchedTplId
                    ? DOSSIER_TEMPLATES.find((t) => t.id === matchedTplId)
                    : undefined;
                  return (
                    <div className="p-4 rounded-xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="text-xs">
                        <div className="font-semibold text-teal-300 flex items-center gap-1.5">
                          <GraduationCap className="w-4 h-4" />
                          {matchedTpl
                            ? `Biểu mẫu chuẩn đi kèm: ${matchedTpl.title}`
                            : 'Học chi tiết từng bước (Cầm tay chỉ việc)'}
                        </div>
                        <p className="text-slate-300 mt-0.5">
                          {matchedTpl
                            ? 'Tải mẫu về thực hành ngay hoặc học hướng dẫn điền từng ô ở lớp Cầm tay chỉ việc bên dưới.'
                            : 'Xem 7 bài học từng bước, 6 biểu mẫu tải về và 6 hình minh họa ngay bên dưới.'}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {matchedTpl && (
                          <button
                            type="button"
                            onClick={() =>
                              downloadTemplate(
                                matchedTpl.fileName,
                                matchedTpl.content
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white text-slate-900 hover:bg-teal-50 rounded-lg transition-colors"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Tải biểu mẫu
                          </button>
                        )}
                        <a
                          href="#cam-tay-chi-viec"
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-teal-700 hover:bg-teal-600 text-white rounded-lg transition-colors"
                        >
                          Vào lớp dạy chi tiết
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
