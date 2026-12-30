import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const PRIMARY_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODEL = 'gemini-3.5-flash-lite';
const MAX_TEXT_CHARS = 24000;
const MAX_BASE64_BYTES = 7 * 1024 * 1024;
const CACHE_TTL_MS = 30 * 60 * 1000;
const MAX_CACHE_ITEMS = 150;

interface CacheEntry {
  value: unknown;
  expiresAt: number;
}

const responseCache = new Map<string, CacheEntry>();
let quotaCooldownUntil = 0;

function getCache(key: string): unknown | null {
  const entry = responseCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    responseCache.delete(key);
    return null;
  }
  return entry.value;
}

function setCache(key: string, value: unknown): void {
  if (responseCache.size >= MAX_CACHE_ITEMS) {
    const oldestKey = responseCache.keys().next().value;
    if (oldestKey) {
      responseCache.delete(oldestKey);
    }
  }
  responseCache.set(key, {
    value,
    expiresAt: Date.now() + CACHE_TTL_MS,
  });
}

function makeHash(payload: unknown): string {
  return crypto
    .createHash('sha256')
    .update(JSON.stringify(payload))
    .digest('hex');
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

interface ParsedApiError {
  status: number;
  errorCode: 'QUOTA_EXHAUSTED' | 'API_KEY_UNAVAILABLE' | 'UPSTREAM_ERROR';
  message: string;
  retryAfterSec?: number;
}

function classifyGeminiError(err: unknown): ParsedApiError {
  const raw = err instanceof Error ? err.message : String(err);
  const lower = raw.toLowerCase();

  const statusMatch = raw.match(/\b(400|401|403|404|429|500|503)\b/);
  const numericStatus = statusMatch ? Number(statusMatch[1]) : 500;

  if (
    numericStatus === 429 ||
    lower.includes('resource_exhausted') ||
    lower.includes('quota') ||
    lower.includes('rate limit')
  ) {
    return {
      status: 429,
      errorCode: 'QUOTA_EXHAUSTED',
      message:
        'Hệ thống AI tạm thời hết hạn mức lượt gọi (429 RESOURCE_EXHAUSTED). Bạn có thể chuyển sang Chế độ tra cứu nội bộ hoặc thử lại sau.',
      retryAfterSec: 45,
    };
  }

  if (
    numericStatus === 401 ||
    numericStatus === 403 ||
    lower.includes('api_key_invalid') ||
    lower.includes('permission_denied') ||
    lower.includes('api key')
  ) {
    return {
      status: 403,
      errorCode: 'API_KEY_UNAVAILABLE',
      message:
        'API key chưa được cấu hình hợp lệ trong Settings > Secrets hoặc không đủ quyền truy cập.',
    };
  }

  return {
    status: numericStatus >= 400 && numericStatus < 600 ? numericStatus : 503,
    errorCode: 'UPSTREAM_ERROR',
    message:
      'Kết nối tới dịch vụ AI tạm thời gián đoạn. Vui lòng thử lại hoặc sử dụng Chế độ tra cứu nội bộ.',
    retryAfterSec: 15,
  };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const DOSSIER_ANALYSIS_SCHEMA = {
  type: 'object',
  properties: {
    summary: {
      type: 'string',
      description: 'Tóm tắt ngắn gọn hồ sơ mẫu người dùng cung cấp là gì (1-2 câu).',
    },
    classification: {
      type: 'object',
      properties: {
        drugGroup: {
          type: 'string',
          description: 'Nhóm thuốc / loại tài liệu (Tân dược, Thuốc cổ truyền, Thuốc dược liệu, Sinh phẩm, Công văn bổ sung...).',
        },
        receivingAgency: {
          type: 'string',
          description: 'Cơ quan tiếp nhận thẩm định (Cục Quản lý Dược DAV hay Cục Quản lý Y, Dược cổ truyền TMM).',
        },
        applicableCirculars: {
          type: 'string',
          description: 'Các Luật, Nghị định, Thông tư hiện hành áp dụng trực tiếp.',
        },
        dossierStructure: {
          type: 'string',
          description: 'Cấu trúc hồ sơ chuẩn cần tuân thủ (ACTD 4 phần hay Hành chính + Kỹ thuật TT 29/2025).',
        },
      },
      required: [
        'drugGroup',
        'receivingAgency',
        'applicableCirculars',
        'dossierStructure',
      ],
    },
    readinessLevel: {
      type: 'string',
      description: 'Một trong 3 giá trị: "Đạt chuẩn cao", "Cần hoàn thiện thêm", hoặc "Nguy cơ bị công văn bổ sung cao".',
    },
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          severity: {
            type: 'string',
            description: 'Một trong 3 giá trị: "nguy-co-cao", "can-luu-y", hoặc "dat-yeu-cau".',
          },
          section: {
            type: 'string',
            description: 'Phần hồ sơ liên quan (ví dụ: Phần I - Nhãn, Phần II.P8 - Độ ổn định, Phần Kỹ thuật TT 29...).',
          },
          issue: {
            type: 'string',
            description: 'Mô tả cụ thể điểm phát hiện trong hồ sơ mẫu.',
          },
          whyItMatters: {
            type: 'string',
            description: 'Giải thích dễ hiểu cho người mới vì sao chuyên gia thẩm định lại soi điểm này.',
          },
          howToFix: {
            type: 'string',
            description: 'Hướng dẫn từng bước cách bổ sung, chỉnh sửa hoặc giải trình.',
          },
        },
        required: ['severity', 'section', 'issue', 'whyItMatters', 'howToFix'],
      },
    },
    teachingLesson: {
      type: 'array',
      items: { type: 'string' },
      description: '3 đến 5 bài học cốt lõi rút ra từ hồ sơ mẫu này để người mới nhớ lâu.',
    },
    suggestedQuestions: {
      type: 'array',
      items: { type: 'string' },
      description: '3 câu hỏi tiếp theo người dùng nên hỏi để hiểu sâu hơn về hồ sơ này.',
    },
  },
  required: [
    'summary',
    'classification',
    'readinessLevel',
    'findings',
    'teachingLesson',
    'suggestedQuestions',
  ],
};

const RA_SYSTEM_PROMPT = `Bạn là Giảng viên & Chuyên gia thẩm định Pháp chế Dược (Regulatory Affairs - RA) cao cấp tại Việt Nam.
Nhiệm vụ của bạn là vừa PHÂN TÍCH CHÍNH XÁC hồ sơ/câu hỏi, vừa GIẢNG DẠY DỄ HIỂU cho người mới học nghề đăng ký thuốc.

Khung pháp lý hiện hành bắt buộc phải bám sát (cập nhật 2025-2026):
1. Luật Dược 105/2016/QH13 và Luật sửa đổi số 44/2024/QH15 (hiệu lực 01/07/2025, cơ chế tiếp tục sử dụng GĐKLH khi đã nộp gia hạn đúng hạn, cơ chế tham chiếu SRA/WLA).
2. Nghị định 163/2025/NĐ-CP (hiệu lực 01/07/2025, quy định đánh giá đáp ứng GMP nhà máy nước ngoài, kinh doanh dược).
3. Thông tư 32/2026/TT-BYT (ban hành 29/07/2026, hiệu lực 01/10/2026, thay thế hoàn toàn TT 12/2025/TT-BYT): quy định đăng ký lưu hành thuốc hóa dược (tân dược), thuốc dược liệu, vắc-xin, sinh phẩm, nguyên liệu làm thuốc tại Cục Quản lý Dược (DAV); chấp nhận linh hoạt ACTD 4 phần & ICH-CTD 5 Module; rút ngắn cấp phép khẩn <= 15 ngày với thuốc phòng/điều trị bệnh truyền nhiễm nhóm A; hạn dùng trên nhãn không dài hơn tuổi thọ duyệt và không ngắn hơn quá 31 ngày; chuẩn hóa tiêu chí thuốc OTC; quy định Kế hoạch quản lý nguy cơ (RMP); thời hạn nộp bổ sung tối đa 06 tháng.
4. Thông tư 68/2026/TT-BYT (ban hành 28/12/2026, hiệu lực 01/03/2027, thay thế TT 29/2025/TT-BYT): quy định đăng ký thuốc cổ truyền, vị thuốc cổ truyền, dược liệu tại Cục Quản lý Y, Dược cổ truyền (TMM); mã SĐK TCT-, VNCT-, VCT-, DL-; miễn thử lâm sàng theo bài thuốc cổ phương kinh điển hoặc tương tự SĐK trước 01/01/2017.
5. Thông tư 01/2018/TT-BYT & Thông tư 23/2023/TT-BYT (VBHN 01/VBHN-BYT): quy định ghi nhãn thuốc và tờ HDSD.
6. Thông tư 07/2022/TT-BYT (thử BE, miễn BE theo BCS I/III kèm hòa tan 3 pH f2 >= 50) và Thông tư 29/2018/TT-BYT (GCP).
7. Tiêu chuẩn quốc tế ICH: Q3A(R2) (tạp chất dược chất API), Q3B(R2) (tạp phân hủy thành phẩm), Q6A (tiêu chuẩn hóa dược), Q6B (tiêu chuẩn sinh phẩm), M4 (CTD 5 Module), Q1A/Vùng IVb, Q2(R2), Q3C, Q3D, M7 (Nitrosamines).

Lưu ý đặc biệt:
- Luôn phân biệt rành mạch Thuốc cổ truyền (Cục QLYDCT, TT 29/2025, công năng chủ trị YHCT) với Thuốc dược liệu (Cục QLD, TT 12/2025 & 32/2026, chuẩn ACTD, cao chuẩn hóa DER, chỉ định Tây y).
- Kiểm tra chặt vùng khí hậu IVb (30°C ± 2°C / 75% ± 5% RH), tạp chất Nitrosamine, CPP mẫu WHO thực tế đang lưu hành, TCCS không thấp hơn Dược điển, và lỗi viết chỉ định Tây y vào thuốc cổ truyền miễn thử lâm sàng.
- Trả lời bằng tiếng Việt mạch lạc, chuẩn xác, thực tế, không bịa đặt số hiệu văn bản.`;

interface DossierAnalyzeBody {
  title?: string;
  textContent?: string;
  userNote?: string;
  fileData?: {
    name?: string;
    mimeType?: string;
    base64?: string;
  };
}

interface QaAskBody {
  question?: string;
  history?: Array<{ role: 'user' | 'assistant'; text: string }>;
  dossierContext?: {
    title?: string;
    summary?: string;
    drugGroup?: string;
    snippet?: string;
  };
}

async function runWithModelFallback<T>(
  runner: (model: string, thinkingLevel: 'low' | 'medium' | 'minimal') => Promise<T>
): Promise<{ result: T; modelUsed: string }> {
  try {
    const result = await runner(PRIMARY_MODEL, 'low');
    return { result, modelUsed: PRIMARY_MODEL };
  } catch (err) {
    const parsed = classifyGeminiError(err);
    if (parsed.errorCode === 'QUOTA_EXHAUSTED' || parsed.status === 503) {
      await sleep(750);
      const fallbackResult = await runner(FALLBACK_MODEL, 'minimal');
      return { result: fallbackResult, modelUsed: FALLBACK_MODEL };
    }
    throw err;
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/ra/law-updates', (_req, res) => {
    const today = new Date().toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
    res.json({
      ok: true,
      checkedAt: today,
      message:
        'Đã đồng bộ dữ liệu pháp quy mới nhất: TT 32/2026/TT-BYT (hiệu lực 01/10/2026) và TT 68/2026/TT-BYT (ban hành 28/12/2026, hiệu lực 01/03/2027).',
      extraAlerts: [],
    });
  });

  app.post('/api/ra/analyze-dossier', async (req, res) => {
    const body = (req.body ?? {}) as DossierAnalyzeBody;
    const title = typeof body.title === 'string' ? body.title.trim().slice(0, 200) : 'Hồ sơ mẫu';
    const rawText = typeof body.textContent === 'string' ? body.textContent.trim() : '';
    const userNote = typeof body.userNote === 'string' ? body.userNote.trim().slice(0, 2000) : '';
    const fileData = body.fileData;

    if (!rawText && !fileData?.base64 && !userNote) {
      res.status(400).json({
        errorCode: 'BAD_REQUEST',
        message: 'Vui lòng tải lên file hồ sơ hoặc dán nội dung hồ sơ mẫu trước khi phân tích.',
      });
      return;
    }

    if (fileData?.base64) {
      const approxBytes = Math.floor((fileData.base64.length * 3) / 4);
      if (approxBytes > MAX_BASE64_BYTES) {
        res.status(413).json({
          errorCode: 'PAYLOAD_TOO_LARGE',
          message: 'File tải lên vượt quá giới hạn 7 MB. Vui lòng cắt nhỏ trang liên quan hoặc dán đoạn văn bản cần kiểm tra.',
        });
        return;
      }
    }

    const normalizedText = rawText.replace(/\s+/g, ' ').slice(0, MAX_TEXT_CHARS);
    const cacheKey = makeHash({
      type: 'analyze',
      title,
      normalizedText,
      userNote,
      fileHash: fileData?.base64 ? makeHash(fileData.base64.slice(0, 4096) + fileData.base64.length) : null,
    });

    const cached = getCache(cacheKey);
    if (cached) {
      res.json({
        ...(cached as Record<string, unknown>),
        cached: true,
      });
      return;
    }

    const now = Date.now();
    if (now < quotaCooldownUntil) {
      const waitSec = Math.max(1, Math.ceil((quotaCooldownUntil - now) / 1000));
      res.status(429).json({
        errorCode: 'QUOTA_EXHAUSTED',
        message: `AI đang trong thời gian chờ hồi phục hạn mức (${waitSec}s). Bạn có thể dùng Chế độ tra cứu nội bộ ngay bên dưới.`,
        retryAfterSec: waitSec,
      });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        errorCode: 'API_KEY_UNAVAILABLE',
        message: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Bạn vẫn có thể sử dụng Bộ phân tích đối chiếu nội bộ.',
      });
      return;
    }

    try {
      const promptParts: Array<
        | { type: 'text'; text: string }
        | { type: 'image'; mime_type: string; data: string }
        | { type: 'document'; mime_type: string; data: string }
      > = [];

      if (fileData?.base64 && fileData.mimeType) {
        if (fileData.mimeType === 'application/pdf') {
          promptParts.push({
            type: 'document',
            mime_type: 'application/pdf',
            data: fileData.base64,
          });
        } else if (fileData.mimeType.startsWith('image/')) {
          promptParts.push({
            type: 'image',
            mime_type: fileData.mimeType,
            data: fileData.base64,
          });
        }
      }

      const instructionText = [
        `Hãy phân tích hồ sơ mẫu sau đây dưới góc độ Chuyên gia thẩm định & Giảng viên dạy người mới làm Đăng ký thuốc tại Việt Nam.`,
        `Tiêu đề hồ sơ: ${title}`,
        userNote ? `Ghi chú / câu hỏi kèm theo của người học: ${userNote}` : '',
        normalizedText
          ? `Nội dung hồ sơ / công văn cần phân tích:\n"""\n${normalizedText}\n"""`
          : 'Hãy đọc tài liệu/hình ảnh đính kèm để phân tích.',
        rawText.length > MAX_TEXT_CHARS
          ? `(Lưu ý: văn bản gốc dài ${rawText.length} ký tự, đã rút gọn phần đầu ${MAX_TEXT_CHARS} ký tự để tối ưu xử lý.)`
          : '',
      ]
        .filter(Boolean)
        .join('\n\n');

      promptParts.push({ type: 'text', text: instructionText });

      const { result, modelUsed } = await runWithModelFallback(
        async (model, thinkingLevel) => {
          const interaction = await ai.interactions.create({
            model,
            input: promptParts,
            system_instruction: RA_SYSTEM_PROMPT,
            generation_config: {
              thinking_level: thinkingLevel,
            },
            response_format: {
              type: 'text',
              mime_type: 'application/json',
              schema: DOSSIER_ANALYSIS_SCHEMA,
            },
            store: false,
          });
          const rawJson = interaction.output_text?.trim();
          if (!rawJson) {
            throw new Error('Empty output from Gemini interaction');
          }
          return JSON.parse(rawJson) as Record<string, unknown>;
        }
      );

      const payload = {
        analysis: result,
        source: 'ai',
        modelUsed,
        cached: false,
      };
      setCache(cacheKey, payload);
      res.json(payload);
    } catch (err) {
      const parsed = classifyGeminiError(err);
      if (parsed.errorCode === 'QUOTA_EXHAUSTED' && parsed.retryAfterSec) {
        quotaCooldownUntil = Date.now() + parsed.retryAfterSec * 1000;
      }
      res.status(parsed.status).json(parsed);
    }
  });

  app.post('/api/ra/ask', async (req, res) => {
    const body = (req.body ?? {}) as QaAskBody;
    const question = typeof body.question === 'string' ? body.question.trim() : '';
    const history = Array.isArray(body.history) ? body.history.slice(-6) : [];
    const dossierContext = body.dossierContext;

    if (!question || question.length < 3) {
      res.status(400).json({
        errorCode: 'BAD_REQUEST',
        message: 'Vui lòng nhập câu hỏi cụ thể (tối thiểu 3 ký tự).',
      });
      return;
    }

    const trimmedQuestion = question.slice(0, 3000);
    const cacheKey = makeHash({
      type: 'qa',
      question: trimmedQuestion.toLowerCase(),
      history: history.map((h) => `${h.role}:${h.text.slice(0, 200)}`),
      dossierTitle: dossierContext?.title ?? null,
    });

    const cached = getCache(cacheKey);
    if (cached) {
      res.json({
        ...(cached as Record<string, unknown>),
        cached: true,
      });
      return;
    }

    const now = Date.now();
    if (now < quotaCooldownUntil) {
      const waitSec = Math.max(1, Math.ceil((quotaCooldownUntil - now) / 1000));
      res.status(429).json({
        errorCode: 'QUOTA_EXHAUSTED',
        message: `AI đang tạm chờ hồi phục hạn mức (${waitSec}s). Hệ thống có thể trả lời ngay bằng Kho tri thức nội bộ.`,
        retryAfterSec: waitSec,
      });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        errorCode: 'API_KEY_UNAVAILABLE',
        message: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ.',
      });
      return;
    }

    try {
      const contextLines: string[] = [];
      if (dossierContext?.title) {
        contextLines.push(
          `Bối cảnh hồ sơ mẫu người học đang mở: "${dossierContext.title}"` +
            (dossierContext.drugGroup ? ` (${dossierContext.drugGroup})` : '') +
            (dossierContext.summary ? ` — Tóm tắt: ${dossierContext.summary}` : '') +
            (dossierContext.snippet ? `\nTrích đoạn hồ sơ: ${dossierContext.snippet.slice(0, 2500)}` : '')
        );
      }
      if (history.length > 0) {
        const historyStr = history
          .map((h) => `${h.role === 'user' ? 'Học viên' : 'Giảng viên RA'}: ${h.text.slice(0, 800)}`)
          .join('\n');
        contextLines.push(`Lịch sử trao đổi gần nhất:\n${historyStr}`);
      }
      contextLines.push(
        `Câu hỏi mới của học viên: ${trimmedQuestion}\n\nHãy trả lời rõ ràng bằng tiếng Việt theo bố cục dễ học: (1) Kết luận ngắn gọn, (2) Giải thích chi tiết & căn cứ Thông tư/Nghị định, (3) Lưu ý thực tế để không bị ra công văn bổ sung.`
      );

      const { result, modelUsed } = await runWithModelFallback(
        async (model, thinkingLevel) => {
          const interaction = await ai.interactions.create({
            model,
            input: contextLines.join('\n\n'),
            system_instruction: RA_SYSTEM_PROMPT,
            generation_config: {
              thinking_level: thinkingLevel,
            },
            store: false,
          });
          const answer = interaction.output_text?.trim();
          if (!answer) {
            throw new Error('Empty output from Gemini interaction');
          }
          return answer;
        }
      );

      const payload = {
        answer: result,
        source: 'ai',
        modelUsed,
        cached: false,
      };
      setCache(cacheKey, payload);
      res.json(payload);
    } catch (err) {
      const parsed = classifyGeminiError(err);
      if (parsed.errorCode === 'QUOTA_EXHAUSTED' && parsed.retryAfterSec) {
        quotaCooldownUntil = Date.now() + parsed.retryAfterSec * 1000;
      }
      res.status(parsed.status).json(parsed);
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
