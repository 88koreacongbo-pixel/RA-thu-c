import React, { useEffect, useState } from 'react';
import {
  Loader2,
  MessageSquare,
  RefreshCw,
  RotateCcw,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { answerRaQuestionLocally } from '../utils/offlineRaFallback';
import type { SavedSampleDossier } from './DossierCoachSection';

export interface QaMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source: 'ai' | 'offline';
  modelUsed?: string;
  timestamp: string;
}

interface RaQASectionProps {
  messages: QaMessage[];
  onAddMessages: (newMsgs: QaMessage[]) => void;
  onClearMessages: () => void;
  activeSample: SavedSampleDossier | null;
  pendingQuestion: string | null;
  onClearPendingQuestion: () => void;
  preferOfflineMode: boolean;
  onTogglePreferOffline: (val: boolean) => void;
  cooldownUntil: number;
  onSetCooldownUntil: (ts: number) => void;
}

const STARTER_QUESTIONS = [
  'Phân biệt giúp tôi sự khác nhau giữa Thuốc cổ truyền và Thuốc dược liệu khi nộp hồ sơ?',
  'Hồ sơ độ ổn định vùng II (25°C/60% RH) của Châu Âu có nộp được tại Việt Nam không?',
  'Khi nhận công văn yêu cầu sửa đổi, bổ sung thì thời hạn tối đa và cách viết trả lời như thế nào?',
  'Khi nào thuốc Generic được miễn thử Tương đương sinh học (BE)?',
  'Thay đổi màu sắc hộp thuốc nhưng giữ nguyên nội dung chữ thuộc MaV, MiV-PA hay MiV-N?',
];

export const RaQASection: React.FC<RaQASectionProps> = ({
  messages,
  onAddMessages,
  onClearMessages,
  activeSample,
  pendingQuestion,
  onClearPendingQuestion,
  preferOfflineMode,
  onTogglePreferOffline,
  cooldownUntil,
  onSetCooldownUntil,
}) => {
  const [input, setInput] = useState('');
  const [attachSampleContext, setAttachSampleContext] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [lastFailedQuestion, setLastFailedQuestion] = useState<string | null>(
    null
  );
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [nowTick, setNowTick] = useState(() => Date.now());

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

  const sendQuestion = async (rawQuestion: string, forceOffline = false) => {
    const cleanQ = rawQuestion.trim();
    if (!cleanQ || isLoading) return;

    const nowTime = new Date().toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const userMsg: QaMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: cleanQ,
      source: 'ai',
      timestamp: nowTime,
    };

    const shouldUseOffline =
      forceOffline || preferOfflineMode || remainingCooldownSec > 0;

    if (shouldUseOffline) {
      const localAnswer = answerRaQuestionLocally(cleanQ);
      const botMsg: QaMessage = {
        id: `a-${Date.now() + 1}`,
        role: 'assistant',
        text: localAnswer,
        source: 'offline',
        timestamp: nowTime,
      };
      onAddMessages([userMsg, botMsg]);
      setInput('');
      if (remainingCooldownSec > 0 && !forceOffline && !preferOfflineMode) {
        setStatusBanner(
          `API AI đang tạm nghỉ (${remainingCooldownSec}s) để tránh lỗi vượt hạn mức. Câu trả lời được tra xuất từ Kho tri thức pháp quy nội bộ.`
        );
        setLastFailedQuestion(cleanQ);
      }
      return;
    }

    setIsLoading(true);
    setStatusBanner(null);
    setInput('');

    try {
      const historyPayload = messages.slice(-6).map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const dossierContext =
        attachSampleContext && activeSample
          ? {
              title: activeSample.title,
              summary: activeSample.analysis?.summary,
              drugGroup: activeSample.analysis?.classification.drugGroup,
              snippet: activeSample.textContent.slice(0, 2000),
            }
          : undefined;

      const resp = await fetch('/api/ra/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: cleanQ,
          history: historyPayload,
          dossierContext,
        }),
      });

      const data = await resp.json();

      if (!resp.ok) {
        if (resp.status === 429 || data?.errorCode === 'QUOTA_EXHAUSTED') {
          const wait = Number(data?.retryAfterSec) || 45;
          onSetCooldownUntil(Date.now() + wait * 1000);
        }

        const localAnswer = answerRaQuestionLocally(cleanQ);
        const botMsg: QaMessage = {
          id: `a-${Date.now() + 1}`,
          role: 'assistant',
          text: localAnswer,
          source: 'offline',
          timestamp: nowTime,
        };
        onAddMessages([userMsg, botMsg]);
        setLastFailedQuestion(cleanQ);
        setStatusBanner(
          (data?.message || 'Không thể kết nối AI.') +
            ' Đã tự động tra cứu từ Kho tri thức nội bộ để trả lời bạn ngay.'
        );
        return;
      }

      const botMsg: QaMessage = {
        id: `a-${Date.now() + 1}`,
        role: 'assistant',
        text: String(data.answer || ''),
        source: 'ai',
        modelUsed: data.cached ? `${data.modelUsed} (bộ nhớ đệm)` : data.modelUsed,
        timestamp: nowTime,
      };
      onAddMessages([userMsg, botMsg]);
      setLastFailedQuestion(null);
    } catch {
      const localAnswer = answerRaQuestionLocally(cleanQ);
      const botMsg: QaMessage = {
        id: `a-${Date.now() + 1}`,
        role: 'assistant',
        text: localAnswer,
        source: 'offline',
        timestamp: nowTime,
      };
      onAddMessages([userMsg, botMsg]);
      setLastFailedQuestion(cleanQ);
      setStatusBanner(
        'Mất kết nối tạm thời tới dịch vụ AI. Hệ thống đã trả lời từ Kho tri thức pháp quy nội bộ.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (pendingQuestion) {
      const q = pendingQuestion;
      onClearPendingQuestion();
      void sendQuestion(q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingQuestion]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  return (
    <div className="space-y-5">
      {/* Header Controls */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Hỏi đáp chuyên sâu về Đăng ký thuốc &amp; Xử lý hồ sơ (RA Tutor)
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Đặt bất kỳ câu hỏi nào về Thông tư 12/2025, 32/2026, 29/2025, nhãn thuốc, thử BE hay cách trả lời công văn bổ sung.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={preferOfflineMode}
              onChange={(e) => onTogglePreferOffline(e.target.checked)}
              className="rounded border-slate-300 text-teal-700 focus:ring-teal-700"
            />
            <span className="whitespace-nowrap">Chế độ tiết kiệm API</span>
          </label>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={onClearMessages}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Xóa lịch sử hỏi đáp
            </button>
          )}
        </div>
      </div>

      {/* Quota / Fallback Status Banner */}
      {statusBanner && (
        <div
          role="status"
          className="rounded-xl border border-amber-200 bg-amber-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-amber-950">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>{statusBanner}</span>
          </div>
          {lastFailedQuestion && !preferOfflineMode && (
            <button
              type="button"
              disabled={isLoading || remainingCooldownSec > 0}
              onClick={() => void sendQuestion(lastFailedQuestion, false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-amber-300 text-amber-900 hover:bg-amber-100 disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {remainingCooldownSec > 0
                ? `Hỏi lại AI (${remainingCooldownSec}s)`
                : 'Hỏi lại bằng AI'}
            </button>
          )}
        </div>
      )}

      {/* Main Chat Container */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {/* Attached Sample Dossier Context Bar */}
        {activeSample && (
          <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-slate-700">
              Hồ sơ mẫu đang mở:{' '}
              <strong className="text-slate-900">{activeSample.title}</strong>
            </span>
            <label className="inline-flex items-center gap-2 text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={attachSampleContext}
                onChange={(e) => setAttachSampleContext(e.target.checked)}
                className="rounded border-slate-300 text-teal-700 focus:ring-teal-700"
              />
              <span>Đính kèm ngữ cảnh hồ sơ này khi hỏi</span>
            </label>
          </div>
        )}

        {/* Messages Thread */}
        <div className="p-5 sm:p-6 space-y-5 max-h-[540px] overflow-y-auto">
          {messages.length === 0 ? (
            <div className="py-6 space-y-5">
              <div className="text-center max-w-lg mx-auto">
                <MessageSquare className="w-8 h-8 text-teal-700 mx-auto mb-2.5" />
                <h4 className="font-serif text-lg font-bold text-slate-900">
                  Bạn đang vướng mắc điểm nào trong hồ sơ?
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  Chọn nhanh một câu hỏi mẫu bên dưới hoặc nhập thắc mắc của riêng bạn vào ô phía dưới.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {STARTER_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void sendQuestion(q)}
                    className="text-left p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-600 hover:bg-teal-50/40 text-xs sm:text-sm text-slate-800 transition-colors leading-relaxed"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div className="text-[11px] text-slate-500 mb-1">
                  {msg.role === 'user'
                    ? `Bạn · ${msg.timestamp}`
                    : msg.source === 'ai'
                      ? `Giảng viên RA (AI${msg.modelUsed ? ` · ${msg.modelUsed}` : ''}) · ${msg.timestamp}`
                      : `Kho tri thức nội bộ (Không dùng API) · ${msg.timestamp}`}
                </div>

                <div
                  className={`max-w-[92%] sm:max-w-[82%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-teal-700 text-white'
                      : 'bg-slate-50 border border-slate-200 text-slate-800'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))
          )}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-teal-700" />
              <span>Đang tra cứu văn bản và soạn câu trả lời...</span>
            </div>
          )}
        </div>

        {/* Input Composer */}
        <form
          onSubmit={handleSubmit}
          className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row gap-2.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Nhập câu hỏi về đăng ký thuốc (VD: Cách viết công văn trả lời lỗi độ ổn định IVb?)..."
            aria-label="Nhập câu hỏi cho giảng viên RA"
            className="flex-1 px-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-700"
          />

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors disabled:opacity-50 whitespace-nowrap"
            >
              <Send className="w-4 h-4" />
              Gửi câu hỏi
            </button>

            <button
              type="button"
              disabled={isLoading || !input.trim()}
              onClick={() => void sendQuestion(input, true)}
              className="px-3 py-2.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors disabled:opacity-50 whitespace-nowrap"
            >
              Tra nội bộ (0 API)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
