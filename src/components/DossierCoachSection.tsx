import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  FileText,
  FileUp,
  Info,
  Loader2,
  MessageSquare,
  Plus,
  RefreshCw,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {
  analyzeDossierLocally,
  SAMPLE_DOSSIER_PRESETS,
  type DossierAnalysisResult,
} from '../utils/offlineRaFallback';

export interface SavedSampleDossier {
  id: string;
  title: string;
  textContent: string;
  userNote: string;
  fileName?: string;
  fileMimeType?: string;
  fileBase64?: string;
  createdAt: string;
  analysis?: DossierAnalysisResult;
  analysisSource?: 'ai' | 'offline';
  modelUsed?: string;
}

interface DossierCoachSectionProps {
  savedSamples: SavedSampleDossier[];
  onSaveSample: (sample: SavedSampleDossier) => void;
  onDeleteSample: (id: string) => void;
  activeSampleId: string | null;
  onSelectSampleId: (id: string | null) => void;
  preferOfflineMode: boolean;
  onTogglePreferOffline: (val: boolean) => void;
  cooldownUntil: number;
  onSetCooldownUntil: (ts: number) => void;
  onAskAboutSample: (question: string) => void;
}

const MAX_UPLOAD_BYTES = 6 * 1024 * 1024;

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Không đọc được tệp đã chọn.'));
    reader.readAsDataURL(file);
  });
}

export const DossierCoachSection: React.FC<DossierCoachSectionProps> = ({
  savedSamples,
  onSaveSample,
  onDeleteSample,
  activeSampleId,
  onSelectSampleId,
  preferOfflineMode,
  onTogglePreferOffline,
  cooldownUntil,
  onSetCooldownUntil,
  onAskAboutSample,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [title, setTitle] = useState('');
  const [textContent, setTextContent] = useState('');
  const [userNote, setUserNote] = useState('');
  const [uploadedFile, setUploadedFile] = useState<{
    name: string;
    mimeType: string;
    base64?: string;
  } | null>(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [apiNotice, setApiNotice] = useState<{
    type: 'quota' | 'auth' | 'error' | 'info';
    message: string;
  } | null>(null);
  const [nowTick, setNowTick] = useState(() => Date.now());

  const activeSample =
    savedSamples.find((s) => s.id === activeSampleId) ?? null;

  const remainingCooldownSec = Math.max(
    0,
    Math.ceil((cooldownUntil - nowTick) / 1000)
  );

  useEffect(() => {
    if (cooldownUntil <= Date.now()) return;
    const timer = window.setInterval(() => {
      const current = Date.now();
      setNowTick(current);
      if (current >= cooldownUntil) {
        window.clearInterval(timer);
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownUntil]);

  const handleLoadPreset = (presetId: string) => {
    const preset = SAMPLE_DOSSIER_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setTitle(preset.title);
    setTextContent(preset.content);
    setUserNote(preset.userNote);
    setUploadedFile(null);
    setApiNotice(null);
  };

  const handleSelectSavedSample = (sample: SavedSampleDossier) => {
    onSelectSampleId(sample.id);
    setTitle(sample.title);
    setTextContent(sample.textContent);
    setUserNote(sample.userNote);
    setUploadedFile(
      sample.fileName
        ? {
            name: sample.fileName,
            mimeType: sample.fileMimeType ?? 'application/octet-stream',
            base64: sample.fileBase64,
          }
        : null
    );
    setApiNotice(null);
  };

  const handleStartBlank = () => {
    onSelectSampleId(null);
    setTitle('');
    setTextContent('');
    setUserNote('');
    setUploadedFile(null);
    setApiNotice(null);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_UPLOAD_BYTES) {
      setApiNotice({
        type: 'error',
        message:
          'Tệp vượt quá giới hạn 6 MB. Vui lòng chọn tệp nhỏ hơn hoặc copy đoạn nội dung cần phân tích dán vào ô văn bản.',
      });
      return;
    }

    setApiNotice(null);
    if (!title.trim()) {
      setTitle(file.name.replace(/\.[^.]+$/, ''));
    }

    const isTextLike =
      file.type.startsWith('text/') ||
      /\.(txt|md|csv|json)$/i.test(file.name);

    if (isTextLike) {
      const txt = await file.text();
      setTextContent(txt.slice(0, 30000));
      setUploadedFile({ name: file.name, mimeType: file.type || 'text/plain' });
    } else if (
      file.type === 'application/pdf' ||
      file.type.startsWith('image/')
    ) {
      const base64 = await readFileAsBase64(file);
      setUploadedFile({
        name: file.name,
        mimeType: file.type,
        base64,
      });
    } else {
      setApiNotice({
        type: 'info',
        message:
          'Định dạng tệp này chưa hỗ trợ đọc trực tiếp (với file Word .docx, bạn hãy mở file rồi copy & dán nội dung vào ô văn bản để phân tích chính xác nhất).',
      });
    }

    e.target.value = '';
  };

  const runAnalysis = async (forceOffline = false) => {
    const cleanTitle = title.trim() || uploadedFile?.name || 'Hồ sơ mẫu chưa đặt tên';
    const cleanText = textContent.trim();
    const cleanNote = userNote.trim();

    if (!cleanText && !uploadedFile?.base64 && !cleanNote) {
      setApiNotice({
        type: 'error',
        message:
          'Vui lòng tải file hồ sơ (PDF, ảnh, txt), dán nội dung hoặc chọn 1 hồ sơ mẫu có sẵn để bắt đầu phân tích.',
      });
      return;
    }

    const sampleId = activeSample?.id ?? `sample-${Date.now()}`;
    const shouldUseOffline = forceOffline || preferOfflineMode || remainingCooldownSec > 0;

    if (shouldUseOffline) {
      const offlineResult = analyzeDossierLocally({
        title: cleanTitle,
        textContent: cleanText,
        userNote: cleanNote,
        hasBinaryFile: Boolean(uploadedFile?.base64),
      });

      const saved: SavedSampleDossier = {
        id: sampleId,
        title: cleanTitle,
        textContent: cleanText,
        userNote: cleanNote,
        fileName: uploadedFile?.name,
        fileMimeType: uploadedFile?.mimeType,
        createdAt: activeSample?.createdAt ?? new Date().toLocaleDateString('vi-VN'),
        analysis: offlineResult,
        analysisSource: 'offline',
      };

      onSaveSample(saved);
      onSelectSampleId(saved.id);

      if (remainingCooldownSec > 0 && !forceOffline && !preferOfflineMode) {
        setApiNotice({
          type: 'quota',
          message: `API AI đang trong thời gian chờ hồi phục (${remainingCooldownSec}s). Hệ thống đã tự động dùng Bộ phân tích đối chiếu nội bộ để bạn học ngay không bị gián đoạn.`,
        });
      }
      return;
    }

    setIsAnalyzing(true);
    setApiNotice(null);

    try {
      const resp = await fetch('/api/ra/analyze-dossier', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: cleanTitle,
          textContent: cleanText,
          userNote: cleanNote,
          fileData: uploadedFile?.base64
            ? {
                name: uploadedFile.name,
                mimeType: uploadedFile.mimeType,
                base64: uploadedFile.base64,
              }
            : undefined,
        }),
      });

      const data = await resp.json();

      if (!resp.ok) {
        if (resp.status === 429 || data?.errorCode === 'QUOTA_EXHAUSTED') {
          const wait = Number(data?.retryAfterSec) || 45;
          onSetCooldownUntil(Date.now() + wait * 1000);
        }

        // Automatically provide the transparent offline backup analysis so user isn't blocked
        const fallbackResult = analyzeDossierLocally({
          title: cleanTitle,
          textContent: cleanText,
          userNote: cleanNote,
          hasBinaryFile: Boolean(uploadedFile?.base64),
        });

        const saved: SavedSampleDossier = {
          id: sampleId,
          title: cleanTitle,
          textContent: cleanText,
          userNote: cleanNote,
          fileName: uploadedFile?.name,
          fileMimeType: uploadedFile?.mimeType,
          createdAt: activeSample?.createdAt ?? new Date().toLocaleDateString('vi-VN'),
          analysis: fallbackResult,
          analysisSource: 'offline',
        };
        onSaveSample(saved);
        onSelectSampleId(saved.id);

        setApiNotice({
          type: resp.status === 429 ? 'quota' : 'auth',
          message:
            (data?.message || 'Không thể kết nối AI.') +
            ' Đã tự động chạy Bộ phân tích đối chiếu nội bộ bên dưới để bạn không bị gián đoạn.',
        });
        return;
      }

      const saved: SavedSampleDossier = {
        id: sampleId,
        title: cleanTitle,
        textContent: cleanText,
        userNote: cleanNote,
        fileName: uploadedFile?.name,
        fileMimeType: uploadedFile?.mimeType,
        createdAt: activeSample?.createdAt ?? new Date().toLocaleDateString('vi-VN'),
        analysis: data.analysis as DossierAnalysisResult,
        analysisSource: 'ai',
        modelUsed: data.cached ? `${data.modelUsed} (bộ nhớ đệm)` : data.modelUsed,
      };
      onSaveSample(saved);
      onSelectSampleId(saved.id);
    } catch {
      const fallbackResult = analyzeDossierLocally({
        title: cleanTitle,
        textContent: cleanText,
        userNote: cleanNote,
        hasBinaryFile: Boolean(uploadedFile?.base64),
      });

      const saved: SavedSampleDossier = {
        id: sampleId,
        title: cleanTitle,
        textContent: cleanText,
        userNote: cleanNote,
        fileName: uploadedFile?.name,
        fileMimeType: uploadedFile?.mimeType,
        createdAt: activeSample?.createdAt ?? new Date().toLocaleDateString('vi-VN'),
        analysis: fallbackResult,
        analysisSource: 'offline',
      };
      onSaveSample(saved);
      onSelectSampleId(saved.id);

      setApiNotice({
        type: 'error',
        message:
          'Mất kết nối tới máy chủ AI. Hệ thống đã chuyển sang Bộ phân tích đối chiếu nội bộ để bạn tiếp tục học.',
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const currentAnalysis = activeSample?.analysis ?? null;

  return (
    <div className="space-y-6">
      {/* API Quota Protection & Mode Toolbar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Kho Hồ sơ mẫu &amp; Giảng viên phân tích chuyên sâu
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Tải file PDF/ảnh/văn bản hoặc dán nội dung hồ sơ để AI phân loại, bắt lỗi dễ bị bổ sung và dạy bạn từng bước. Có sẵn bộ dự phòng nội bộ khi hết hạn mức API.
          </p>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer shrink-0 select-none">
          <input
            type="checkbox"
            checked={preferOfflineMode}
            onChange={(e) => onTogglePreferOffline(e.target.checked)}
            className="rounded border-slate-300 text-teal-700 focus:ring-teal-700"
          />
          <span className="whitespace-nowrap">Chế độ tiết kiệm API (chỉ tra cứu nội bộ)</span>
        </label>
      </div>

      {/* Honest API Status / Quota Recovery Banner */}
      {apiNotice && (
        <div
          role="status"
          className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            apiNotice.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-950'
              : 'bg-amber-50 border-amber-200 text-amber-950'
          }`}
        >
          <div className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
            <span>{apiNotice.message}</span>
          </div>

          {!preferOfflineMode && (
            <button
              type="button"
              disabled={isAnalyzing || remainingCooldownSec > 0}
              onClick={() => runAnalysis(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-amber-300 text-amber-900 hover:bg-amber-100 disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {remainingCooldownSec > 0
                ? `Thử lại AI (${remainingCooldownSec}s)`
                : 'Thử lại bằng AI'}
            </button>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Input Form + Saved Personal Library */}
        <div className="lg:col-span-5 space-y-5">
          {/* Upload / Paste Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-semibold text-slate-900">
                Bổ sung hồ sơ mẫu mới
              </h4>
              <button
                type="button"
                onClick={handleStartBlank}
                className="inline-flex items-center gap-1 text-xs font-medium text-teal-800 hover:underline whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                Tạo mẫu mới
              </button>
            </div>

            {/* Quick Presets */}
            <div>
              <span className="block text-xs text-slate-500 mb-1.5">
                Hoặc nạp nhanh 1 hồ sơ mẫu có sẵn để học thử:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {SAMPLE_DOSSIER_PRESETS.map((preset, index) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleLoadPreset(preset.id)}
                    className="px-2.5 py-1.5 text-xs font-medium rounded-lg bg-slate-100 hover:bg-teal-50 hover:text-teal-800 text-slate-700 transition-colors whitespace-nowrap"
                  >
                    Mẫu {index + 1}: {preset.tag.split('·')[0].trim()}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="sample-title"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Tên hồ sơ / Sản phẩm
              </label>
              <input
                id="sample-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="VD: Hồ sơ Viên nén Paracetamol 500mg hoặc Nhãn thuốc cổ truyền..."
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>

            {/* File Picker */}
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.txt,.md,.csv,.json,image/png,image/jpeg,image/webp"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full p-3.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 hover:bg-teal-50/40 hover:border-teal-600 transition-colors flex items-center justify-center gap-2 text-xs font-medium text-slate-700"
              >
                <FileUp className="w-4 h-4 text-teal-700 shrink-0" />
                <span>
                  {uploadedFile
                    ? `Đã chọn: ${uploadedFile.name} (Bấm để đổi tệp)`
                    : 'Tải lên file hồ sơ (PDF, Ảnh nhãn/CPP, TXT, MD — tối đa 6 MB)'}
                </span>
              </button>
            </div>

            <div>
              <label
                htmlFor="sample-content"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Nội dung hồ sơ / Công văn / Thành phần &amp; Nhãn
              </label>
              <textarea
                id="sample-content"
                rows={7}
                value={textContent}
                onChange={(e) => setTextContent(e.target.value)}
                placeholder="Dán nội dung hồ sơ (công thức, điều kiện độ ổn định, nội dung nhãn, TCCS, CPP hoặc công văn yêu cầu bổ sung của Cục)..."
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>

            <div>
              <label
                htmlFor="sample-note"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Điều bạn muốn được giảng dạy / kiểm tra kỹ (tùy chọn)
              </label>
              <input
                id="sample-note"
                type="text"
                value={userNote}
                onChange={(e) => setUserNote(e.target.value)}
                placeholder="VD: Kiểm tra giúp em nhãn này có thiếu gì không và nộp Cục nào?"
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                disabled={isAnalyzing}
                onClick={() => runAnalysis(false)}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors disabled:opacity-50 whitespace-nowrap"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Đang phân tích hồ sơ...
                  </>
                ) : (
                  'Phân tích & Dạy từ hồ sơ này'
                )}
              </button>

              <button
                type="button"
                disabled={isAnalyzing}
                onClick={() => runAnalysis(true)}
                className="py-2.5 px-3 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
              >
                Kiểm tra nội bộ (0 API)
              </button>
            </div>
          </div>

          {/* Saved Personal Sample Repository */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <h4 className="text-sm font-semibold text-slate-900">
                Kho hồ sơ mẫu đã lưu ({savedSamples.length})
              </h4>
              <span className="text-xs text-slate-500">Lưu trên trình duyệt</span>
            </div>

            {savedSamples.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 leading-relaxed">
                Chưa có hồ sơ nào được lưu. Khi bạn bấm “Phân tích &amp; Dạy từ hồ sơ này”, hồ sơ và bài giảng sẽ tự động lưu tại đây để bạn mở lại ôn tập.
              </p>
            ) : (
              <div className="mt-3 space-y-2 max-h-64 overflow-y-auto">
                {savedSamples.map((item) => {
                  const isSelected = item.id === activeSampleId;
                  return (
                    <div
                      key={item.id}
                      className={`p-3 rounded-lg border flex items-start justify-between gap-2 transition-colors ${
                        isSelected
                          ? 'bg-teal-50/70 border-teal-500'
                          : 'bg-slate-50 border-slate-200 hover:bg-white'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectSavedSample(item)}
                        className="text-left flex-1 min-w-0"
                      >
                        <div className="text-xs font-semibold text-slate-900 truncate">
                          {item.title}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {item.createdAt} ·{' '}
                          {item.analysisSource === 'ai'
                            ? 'Phân tích AI'
                            : 'Kiểm tra nội bộ'}
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteSample(item.id)}
                        aria-label={`Xóa hồ sơ ${item.title}`}
                        className="p-1 text-slate-400 hover:text-rose-700 rounded shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Structured Teaching & Analysis Output */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-7">
          {!currentAnalysis ? (
            <div className="py-16 text-center max-w-md mx-auto">
              <FileText className="w-10 h-10 text-teal-700 mx-auto mb-3" />
              <h4 className="font-serif text-xl font-bold text-slate-900">
                Sẵn sàng phân tích &amp; giảng dạy hồ sơ mẫu của bạn
              </h4>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Hãy tải lên file hồ sơ, dán nội dung hoặc chọn nhanh 1 trong 3 hồ sơ mẫu ở cột bên trái,
                sau đó bấm <strong className="text-slate-900">“Phân tích &amp; Dạy từ hồ sơ này”</strong>.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Header Metadata (Unboxed, Zero-Pill) */}
              <div className="pb-4 border-b border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-teal-800">
                    {activeSample?.analysisSource === 'ai'
                      ? `Kết quả phân tích bởi AI${activeSample.modelUsed ? ` · ${activeSample.modelUsed}` : ''}`
                      : 'Kết quả đối chiếu từ Bộ quy tắc nội bộ (Không dùng API)'}
                  </span>
                  <span
                    className={`font-semibold ${
                      currentAnalysis.readinessLevel.includes('cao') &&
                      currentAnalysis.readinessLevel.includes('Nguy cơ')
                        ? 'text-rose-700'
                        : currentAnalysis.readinessLevel.includes('hoàn thiện')
                          ? 'text-amber-700'
                          : 'text-emerald-700'
                    }`}
                  >
                    Đánh giá: {currentAnalysis.readinessLevel}
                  </span>
                </div>

                <h4 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mt-2">
                  {activeSample?.title}
                </h4>
                <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                  {currentAnalysis.summary}
                </p>
              </div>

              {/* 4-Box Classification Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500">Nhóm hồ sơ</div>
                  <div className="text-sm font-semibold text-slate-900 mt-1">
                    {currentAnalysis.classification.drugGroup}
                  </div>
                </div>
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500">Cơ quan tiếp nhận</div>
                  <div className="text-sm font-semibold text-teal-800 mt-1">
                    {currentAnalysis.classification.receivingAgency}
                  </div>
                </div>
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500">Văn bản áp dụng</div>
                  <div className="text-xs font-medium text-slate-800 mt-1 leading-relaxed">
                    {currentAnalysis.classification.applicableCirculars}
                  </div>
                </div>
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500">Cấu trúc hồ sơ chuẩn</div>
                  <div className="text-xs font-medium text-slate-800 mt-1 leading-relaxed">
                    {currentAnalysis.classification.dossierStructure}
                  </div>
                </div>
              </div>

              {/* Detailed Findings & Explanations */}
              <div>
                <h5 className="text-xs font-semibold text-slate-900 mb-3">
                  Phân tích từng điểm &amp; Nguy cơ bị công văn bổ sung ({currentAnalysis.findings.length})
                </h5>
                <div className="space-y-3">
                  {currentAnalysis.findings.map((finding, idx) => {
                    const isHigh = finding.severity === 'nguy-co-cao';
                    const isWarn = finding.severity === 'can-luu-y';
                    return (
                      <div
                        key={`${finding.section}-${idx}`}
                        className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-mono font-semibold text-slate-700">
                            {finding.section}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 font-semibold ${
                              isHigh
                                ? 'text-rose-700'
                                : isWarn
                                  ? 'text-amber-700'
                                  : 'text-emerald-700'
                            }`}
                          >
                            {isHigh ? (
                              <>
                                <AlertTriangle className="w-3.5 h-3.5" />
                                Nguy cơ bổ sung cao
                              </>
                            ) : isWarn ? (
                              <>
                                <AlertCircle className="w-3.5 h-3.5" />
                                Cần lưu ý chỉnh sửa
                              </>
                            ) : (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Đạt yêu cầu
                              </>
                            )}
                          </span>
                        </div>

                        <p className="text-sm font-semibold text-slate-900">
                          {finding.issue}
                        </p>

                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          <strong className="text-slate-900">Vì sao chuyên gia soi điểm này:</strong>{' '}
                          {finding.whyItMatters}
                        </p>

                        <p className="text-xs sm:text-sm text-teal-900 bg-teal-50/70 border border-teal-200 rounded-lg p-3 leading-relaxed">
                          <strong>Cách khắc phục:</strong> {finding.howToFix}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Teaching Lesson Takeaways */}
              <div className="p-4 sm:p-5 rounded-xl bg-teal-50/60 border border-teal-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-teal-900 mb-2.5">
                  <BookOpen className="w-4 h-4 text-teal-700 shrink-0" />
                  Bài học cốt lõi rút ra từ hồ sơ này
                </div>
                <ul className="space-y-2">
                  {currentAnalysis.teachingLesson.map((lesson) => (
                    <li
                      key={lesson}
                      className="flex items-start gap-2 text-sm text-teal-950 leading-relaxed"
                    >
                      <Info className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                      <span>{lesson}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Handoff to Q&A Tutor */}
              {currentAnalysis.suggestedQuestions.length > 0 && (
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-xs font-semibold text-slate-700 mb-2">
                    Hỏi tiếp giảng viên về chính hồ sơ này:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {currentAnalysis.suggestedQuestions.map((sq) => (
                      <button
                        key={sq}
                        type="button"
                        onClick={() => onAskAboutSample(sq)}
                        className="inline-flex items-center gap-1.5 text-left px-3 py-2 text-xs font-medium text-teal-900 bg-white border border-slate-300 hover:border-teal-600 hover:bg-teal-50/40 rounded-lg transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                        <span>{sq}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
