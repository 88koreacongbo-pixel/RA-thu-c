import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  Compass,
  FileSearch,
  MessageSquare,
  RotateCcw,
  Search,
  Square,
  XCircle,
} from 'lucide-react';
import {
  BEGINNER_ROADMAP,
  QUIZ_QUESTIONS,
  RA_GLOSSARY,
} from '../data/learningAndQuiz';
import type { NavSectionId } from './Navbar';
import {
  DossierCoachSection,
  type SavedSampleDossier,
} from './DossierCoachSection';
import { RaQASection, type QaMessage } from './RaQASection';

export type StudioTab = 'analyzer' | 'qa' | 'classifier' | 'roadmap' | 'quiz';

interface PracticeStudioProps {
  activeTab: StudioTab;
  onChangeTab: (tab: StudioTab) => void;
  completedRoadmapIds: string[];
  onToggleRoadmapStep: (stepId: string) => void;
  bestQuizScore: number | null;
  onSaveQuizScore: (score: number) => void;
  onNavigate: (section: NavSectionId) => void;
  savedSamples: SavedSampleDossier[];
  onSaveSample: (sample: SavedSampleDossier) => void;
  onDeleteSample: (id: string) => void;
  activeSampleId: string | null;
  onSelectSampleId: (id: string | null) => void;
  qaMessages: QaMessage[];
  onAddQaMessages: (newMsgs: QaMessage[]) => void;
  onClearQaMessages: () => void;
  preferOfflineMode: boolean;
  onTogglePreferOffline: (val: boolean) => void;
  cooldownUntil: number;
  onSetCooldownUntil: (ts: number) => void;
}

type ProductChoice = 'tan-duoc-generic' | 'tan-duoc-moi' | 'co-truyen' | 'duoc-lieu' | 'sinh-pham';
type OriginChoice = 'trong-nuoc' | 'nhap-khau';
type ProcedureChoice = 'cap-moi' | 'gia-han' | 'mav' | 'miv-pa' | 'miv-n';

export const PracticeStudio: React.FC<PracticeStudioProps> = ({
  activeTab,
  onChangeTab,
  completedRoadmapIds,
  onToggleRoadmapStep,
  bestQuizScore,
  onSaveQuizScore,
  onNavigate,
  savedSamples,
  onSaveSample,
  onDeleteSample,
  activeSampleId,
  onSelectSampleId,
  qaMessages,
  onAddQaMessages,
  onClearQaMessages,
  preferOfflineMode,
  onTogglePreferOffline,
  cooldownUntil,
  onSetCooldownUntil,
}) => {
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);

  const activeSample =
    savedSamples.find((s) => s.id === activeSampleId) ?? null;

  const handleAskAboutSample = (question: string) => {
    setPendingQuestion(question);
    onChangeTab('qa');
  };

  // Interactive Classifier State
  const [productType, setProductType] = useState<ProductChoice>('tan-duoc-generic');
  const [origin, setOrigin] = useState<OriginChoice>('trong-nuoc');
  const [procedure, setProcedure] = useState<ProcedureChoice>('cap-moi');
  const [isBeList, setIsBeList] = useState<boolean>(false);
  const [usesPurchasedExtract, setUsesPurchasedExtract] = useState<boolean>(false);
  const [isClassicFormula, setIsClassicFormula] = useState<boolean>(true);

  // Glossary Search State
  const [glossarySearch, setGlossarySearch] = useState('');

  // Quiz State
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizFinished, setQuizFinished] = useState(false);

  // Classifier Engine Computation
  const classificationResult = useMemo(() => {
    const isTraditional = productType === 'co-truyen';
    const agency = isTraditional
      ? 'Cục Quản lý Y, Dược cổ truyền (TMM) — Bộ Y tế'
      : productType === 'sinh-pham'
        ? 'Cục Quản lý Dược (DAV) + Kiểm định mẫu tại Viện NICVB'
        : 'Cục Quản lý Dược (DAV) — Bộ Y tế';

    const circular = isTraditional
      ? 'Thông tư 29/2025/TT-BYT · Luật Dược 44/2024 · NĐ 163/2025 · TT 01/2018 & 23/2023 (Nhãn)'
      : 'Thông tư 12/2025/TT-BYT & Thông tư 32/2026/TT-BYT · Luật Dược 44/2024 · NĐ 163/2025 · TT 01/2018 & 23/2023';

    let regCode = '';
    if (isTraditional) {
      regCode = origin === 'trong-nuoc' ? 'TCT-XXXXX-XX' : 'VNCT-XXXXX-XX';
    } else if (productType === 'sinh-pham') {
      regCode = origin === 'trong-nuoc' ? 'QLSP / QLVX-XXXXX-XX' : 'SP / VX-XXXXX-XX';
    } else {
      regCode = origin === 'trong-nuoc' ? 'VD-XXXXX-XX (hoặc mã chuẩn 893...)' : 'VN-XXXXX-XX (hoặc mã nước)';
    }

    const timeline =
      procedure === 'cap-moi'
        ? 'Tối đa 12 tháng kể từ ngày nhận đủ hồ sơ hợp lệ'
        : procedure === 'miv-n'
          ? 'Thực hiện ngay sau khi nộp thông báo (không chờ thẩm định)'
          : 'Tối đa 03 tháng kể từ ngày nhận đủ hồ sơ hợp lệ';

    const dossierFormat = isTraditional
      ? 'Cấu trúc riêng TT 29/2025: Trang bìa/Mục lục → Phần Hành chính → Phần Kỹ thuật'
      : procedure === 'cap-moi'
        ? 'Chuẩn ACTD 4 Phần (hoặc ICH-CTD cho thuốc nhập khẩu)'
        : 'Hồ sơ Gia hạn / Thay đổi Phụ lục II (kèm bảng đối chiếu Cũ – Mới)';

    const requiredDocs: string[] = [
      'Đơn đăng ký theo biểu mẫu mới nhất + Mẫu nhãn & Tờ HDSD chuẩn TT 01/2018 & 23/2023/TT-BYT',
    ];

    if (origin === 'nhap-khau') {
      requiredDocs.push(
        'Giấy chứng nhận sản phẩm dược (CPP) mẫu WHO còn hiệu lực (xác nhận đang lưu hành thực tế) + Hợp pháp hóa lãnh sự / link xác thực điện tử',
        'Hồ sơ đánh giá đáp ứng GMP của cơ sở sản xuất nước ngoài theo Nghị định 163/2025/NĐ-CP'
      );
    } else {
      requiredDocs.push(
        'Viện dẫn thông tin Giấy chứng nhận GMP & Giấy chứng nhận ĐĐKKDD trên Cổng dữ liệu Bộ Y tế'
      );
    }

    if (procedure === 'cap-moi') {
      if (isTraditional) {
        requiredDocs.push(
          'Hồ sơ chứng minh nguồn gốc dược liệu đầu vào, phiếu kiểm nghiệm dược liệu (định tính, kim loại nặng, aflatoxin)',
          'Quy trình chiết xuất/bào chế, TCCS thành phẩm có ảnh sắc ký TLC đối chiếu mẫu trắng & Độ ổn định vùng IVb (≥ 2 lô)',
          isClassicFormula
            ? 'Trích lục y văn bài thuốc cổ phương (Hải Thượng Lãn Ông, Tuệ Tĩnh, Dược điển) chứng minh miễn thử lâm sàng'
            : 'Hồ sơ nghiên cứu độc tính cấp/bán trường diễn và dữ liệu thử nghiệm lâm sàng (không thuộc diện miễn)'
        );
        if (usesPurchasedExtract) {
          requiredDocs.push(
            'Hồ sơ pháp lý GMP, quy trình chiết xuất, tỷ lệ chiết và TCCS của nhà sản xuất Cao dược liệu bán thành phẩm'
          );
        }
      } else {
        requiredDocs.push(
          'Phần II ACTD: Hồ sơ dược chất API (DMF/CEP), công thức, quy trình SX, TCCS thành phẩm, thẩm định PPPT (kèm sắc ký đồ) & Độ ổn định vùng IVb (30°C/75% RH)'
        );
        if (productType === 'tan-duoc-generic') {
          requiredDocs.push(
            isBeList
              ? 'Báo cáo nghiên cứu Tương đương sinh học (BE) in vivo theo TT 07/2022/TT-BYT (hoặc hồ sơ miễn BE BCS I/III kèm độ hòa tan 3 pH đạt f2 ≥ 50)'
              : 'Miễn Phần III & IV (Thuốc Generic không thuộc danh mục bắt buộc thử BE)'
          );
        } else if (productType === 'tan-duoc-moi') {
          requiredDocs.push(
            'Đầy đủ Phần III (Tiền lâm sàng) và Phần IV (Lâm sàng Phase I–III); cân nhắc áp dụng cơ chế tham chiếu SRA nếu đã được FDA/EMA phê duyệt'
          );
        } else if (productType === 'duoc-lieu') {
          requiredDocs.push(
            'Hồ sơ chuẩn hóa cao chiết (tỷ lệ DER, dung môi chiết, hàm lượng hoạt chất đánh dấu) & Tài liệu y văn hiện đại (WHO Monographs / EMA HMPC)'
          );
        } else if (productType === 'sinh-pham') {
          requiredDocs.push(
            'Dữ liệu ngân hàng tế bào (MCB/WCB), an toàn virus, dây chuyền lạnh (2–8°C), nghiên cứu tương đồng/lâm sàng & Mẫu kiểm định tại Viện NICVB'
          );
        }
      }
    } else if (procedure === 'gia-han') {
      requiredDocs.push(
        'Báo cáo tình hình lưu hành thuốc và theo dõi an toàn/phản ứng có hại (ADR/PSUR) trong 5 năm qua',
        'Lưu ý: Nộp trước khi SĐK hết hạn (trong vòng 12 tháng) để được hưởng cơ chế tiếp tục sử dụng SĐK theo Luật Dược 44/2024/QH15'
      );
    } else {
      requiredDocs.push(
        'Bảng đối chiếu 2 cột chi tiết (Nội dung đã phê duyệt vs Nội dung đề nghị thay đổi)',
        procedure === 'miv-n'
          ? 'Văn bản thông báo theo đúng mã MiV-N tại Phụ lục II và tài liệu chứng minh tự lưu giữ phục vụ hậu kiểm'
          : 'Dữ liệu kỹ thuật chứng minh tính tương đương (CoA so sánh, độ hòa tan, độ ổn định) theo đúng cột C & D trong Phụ lục II'
      );
    }

    const topRisks: string[] = [];
    if (origin === 'nhap-khau') {
      topRisks.push(
        'Dữ liệu độ ổn định nhà máy nước ngoài chỉ có Vùng II (25°C/60% RH) thay vì Vùng IVb (30°C/75% RH) của Việt Nam.'
      );
      topRisks.push(
        'CPP thiếu xác nhận đang lưu hành thực tế hoặc hết hiệu lực 24 tháng.'
      );
    }
    if (productType === 'tan-duoc-generic' || productType === 'tan-duoc-moi') {
      topRisks.push(
        'Thiếu báo cáo đánh giá nguy cơ tạp chất Nitrosamine hoặc TCCS thấp hơn phiên bản Dược điển mới nhất.'
      );
    }
    if (isBeList && productType === 'tan-duoc-generic' && procedure === 'cap-moi') {
      topRisks.push(
        'Chọn sai thuốc đối chứng (Comparator) hoặc hồ sơ xin miễn BE không đạt hệ số tương đồng hòa tan f2 ≥ 50.'
      );
    }
    if (isTraditional) {
      topRisks.push(
        'Ghi nhầm chỉ định bệnh lý Tây y trên nhãn thuốc cổ truyền miễn thử lâm sàng thay vì công năng chủ trị YHCT.'
      );
      if (usesPurchasedExtract) {
        topRisks.push(
          'Thiếu giấy chứng nhận GMP và TCCS của nhà sản xuất cao bán thành phẩm.'
        );
      }
    }
    if (productType === 'duoc-lieu') {
      topRisks.push(
        'Thiếu tỷ lệ chiết DER, dung môi chiết và định lượng hoạt chất đánh dấu trong tiêu chuẩn cao chiết.'
      );
    }
    if (procedure === 'miv-n') {
      topRisks.push(
        'Phân loại nhầm thay đổi đáng lẽ là MiV-PA/MaV vào MiV-N sẽ bị Cục hậu kiểm yêu cầu thu hồi và nộp lại.'
      );
    }

    return {
      agency,
      circular,
      regCode,
      timeline,
      dossierFormat,
      requiredDocs,
      topRisks,
    };
  }, [
    productType,
    origin,
    procedure,
    isBeList,
    usesPurchasedExtract,
    isClassicFormula,
  ]);

  const filteredGlossary = useMemo(() => {
    const q = glossarySearch.trim().toLowerCase();
    if (!q) return RA_GLOSSARY;
    return RA_GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.fullName.toLowerCase().includes(q) ||
        g.meaning.toLowerCase().includes(q)
    );
  }, [glossarySearch]);

  // Quiz Helpers
  const currentQuestion = QUIZ_QUESTIONS[currentQIdx];
  const selectedAnswer = answers[currentQuestion.id];
  const hasAnsweredCurrent = selectedAnswer !== undefined;
  const answeredCount = Object.keys(answers).length;

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnsweredCurrent) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleFinishQuiz = () => {
    const score = QUIZ_QUESTIONS.reduce((acc, q) => {
      return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);
    setQuizFinished(true);
    onSaveQuizScore(score);
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setCurrentQIdx(0);
    setQuizFinished(false);
  };

  const currentTotalScore = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <section id="thuc-hanh" className="py-14 lg:py-18 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-teal-800">
              Phòng thực hành, Phân tích hồ sơ mẫu &amp; Hỏi đáp
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Học qua hồ sơ mẫu thực tế, Hỏi đáp chuyên gia &amp; Kiểm tra năng lực
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-2 leading-relaxed">
              Tải lên hoặc dán hồ sơ mẫu của bạn để hệ thống phân tích lỗi và giảng dạy trực tiếp, đặt câu hỏi mọi lúc trong mục Hỏi đáp, hoặc luyện phân loại hồ sơ và làm bài kiểm tra tình huống.
            </p>
          </div>
        </div>

        {/* Studio Mode Tabs */}
        <div
          role="tablist"
          aria-label="Chọn công cụ thực hành"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg mb-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'analyzer'}
            onClick={() => onChangeTab('analyzer')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'analyzer'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileSearch className="w-4 h-4 text-teal-700" />
            Phân tích hồ sơ mẫu
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'qa'}
            onClick={() => onChangeTab('qa')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'qa'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MessageSquare className="w-4 h-4 text-teal-700" />
            Hỏi đáp chuyên gia
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'classifier'}
            onClick={() => onChangeTab('classifier')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'classifier'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Compass className="w-4 h-4 text-teal-700" />
            Máy phân loại hồ sơ
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'roadmap'}
            onClick={() => onChangeTab('roadmap')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'roadmap'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4 text-teal-700" />
            Lộ trình &amp; Từ điển
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'quiz'}
            onClick={() => onChangeTab('quiz')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'quiz'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Award className="w-4 h-4 text-teal-700" />
            Trắc nghiệm ({QUIZ_QUESTIONS.length} câu)
          </button>
        </div>

        {/* TAB 0: SAMPLE DOSSIER COACH */}
        {activeTab === 'analyzer' && (
          <DossierCoachSection
            savedSamples={savedSamples}
            onSaveSample={onSaveSample}
            onDeleteSample={onDeleteSample}
            activeSampleId={activeSampleId}
            onSelectSampleId={onSelectSampleId}
            preferOfflineMode={preferOfflineMode}
            onTogglePreferOffline={onTogglePreferOffline}
            cooldownUntil={cooldownUntil}
            onSetCooldownUntil={onSetCooldownUntil}
            onAskAboutSample={handleAskAboutSample}
          />
        )}

        {/* TAB 0B: INTERACTIVE RA Q&A */}
        {activeTab === 'qa' && (
          <RaQASection
            messages={qaMessages}
            onAddMessages={onAddQaMessages}
            onClearMessages={onClearQaMessages}
            activeSample={activeSample}
            pendingQuestion={pendingQuestion}
            onClearPendingQuestion={() => setPendingQuestion(null)}
            preferOfflineMode={preferOfflineMode}
            onTogglePreferOffline={onTogglePreferOffline}
            cooldownUntil={cooldownUntil}
            onSetCooldownUntil={onSetCooldownUntil}
          />
        )}

        {/* TAB 1: INTERACTIVE DOSSIER CLASSIFIER */}
        {activeTab === 'classifier' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Control Panel */}
            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 space-y-5">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Khai báo đặc điểm sản phẩm dự kiến đăng ký
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Thay đổi các thông số bên dưới để xem ngay lộ trình pháp lý và hồ sơ cần chuẩn bị.
                </p>
              </div>

              <div>
                <label
                  htmlFor="sim-product"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  1. Nhóm bản chất thuốc
                </label>
                <select
                  id="sim-product"
                  value={productType}
                  onChange={(e) => setProductType(e.target.value as ProductChoice)}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                >
                  <option value="tan-duoc-generic">Thuốc Tân dược Generic (Hóa dược phổ biến)</option>
                  <option value="tan-duoc-moi">Thuốc Tân dược mới (NCE / Phối hợp mới)</option>
                  <option value="co-truyen">Thuốc Cổ truyền (Bài thuốc YHCT)</option>
                  <option value="duoc-lieu">Thuốc Dược liệu (Cao chiết chuẩn hóa, chỉ định Tây y)</option>
                  <option value="sinh-pham">Sinh phẩm / Biosimilar / Vắc-xin</option>
                </select>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                  2. Xuất xứ sản xuất
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'trong-nuoc', label: 'Sản xuất trong nước' },
                      { id: 'nhap-khau', label: 'Thuốc nhập khẩu' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setOrigin(opt.id)}
                      className={`py-2 px-3 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                        origin === opt.id
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="sim-procedure"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  3. Loại hình thủ tục đăng ký
                </label>
                <select
                  id="sim-procedure"
                  value={procedure}
                  onChange={(e) => setProcedure(e.target.value as ProcedureChoice)}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                >
                  <option value="cap-moi">Đăng ký cấp mới GĐKLH</option>
                  <option value="gia-han">Gia hạn GĐKLH sắp hết hạn</option>
                  <option value="mav">Thay đổi lớn (MaV — ảnh hưởng chất lượng/an toàn)</option>
                  <option value="miv-pa">Thay đổi nhỏ cần phê duyệt trước (MiV-PA)</option>
                  <option value="miv-n">Thay đổi nhỏ chỉ yêu cầu thông báo (MiV-N)</option>
                </select>
              </div>

              {/* Conditional Specific Toggles */}
              {productType === 'tan-duoc-generic' && procedure === 'cap-moi' && (
                <label className="flex items-start gap-2.5 p-3.5 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isBeList}
                    onChange={(e) => setIsBeList(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-teal-700 focus:ring-teal-700"
                  />
                  <span className="text-xs text-slate-700 leading-relaxed">
                    <strong className="text-slate-900 block">
                      Hoạt chất thuộc Danh mục bắt buộc thử BE (TT 07/2022)
                    </strong>
                    Ví dụ: Metformin, Amoxicillin/Clavulanate, Cefuroxime, Atorvastatin...
                  </span>
                </label>
              )}

              {productType === 'co-truyen' && procedure === 'cap-moi' && (
                <div className="space-y-2.5">
                  <label className="flex items-start gap-2.5 p-3.5 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isClassicFormula}
                      onChange={(e) => setIsClassicFormula(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300 text-teal-700 focus:ring-teal-700"
                    />
                    <span className="text-xs text-slate-700 leading-relaxed">
                      <strong className="text-slate-900 block">
                        Bài thuốc cổ phương / thuộc diện miễn thử lâm sàng
                      </strong>
                      Có trong y văn kinh điển (Hải Thượng Lãn Ông, Tuệ Tĩnh...) hoặc tương tự SĐK trước 01/01/2017.
                    </span>
                  </label>

                  <label className="flex items-start gap-2.5 p-3.5 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={usesPurchasedExtract}
                      onChange={(e) => setUsesPurchasedExtract(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300 text-teal-700 focus:ring-teal-700"
                    />
                    <span className="text-xs text-slate-700 leading-relaxed">
                      <strong className="text-slate-900 block">
                        Có mua cao dược liệu bán thành phẩm từ nhà máy khác
                      </strong>
                      Kích hoạt yêu cầu bổ sung hồ sơ GMP &amp; TCCS của cơ sở chiết xuất cao.
                    </span>
                  </label>
                </div>
              )}
            </div>

            {/* Live Classification Result Output */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-6">
              <div className="pb-4 border-b border-slate-200">
                <p className="text-xs font-medium text-teal-800">
                  Bản đồ pháp lý đề xuất tự động
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                  {classificationResult.agency}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5">
                  Căn cứ áp dụng: {classificationResult.circular}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500">Ký hiệu SĐK dự kiến</div>
                  <div className="font-mono text-sm font-semibold text-teal-800 mt-1">
                    {classificationResult.regCode}
                  </div>
                </div>
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500">Thời hạn giải quyết</div>
                  <div className="text-sm font-semibold text-slate-900 mt-1">
                    {classificationResult.timeline}
                  </div>
                </div>
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500">Định dạng hồ sơ</div>
                  <div className="text-xs font-semibold text-slate-900 mt-1 leading-snug">
                    {classificationResult.dossierFormat}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-900 mb-2.5">
                  Danh mục thành phần hồ sơ trọng tâm cần chuẩn bị
                </h4>
                <ul className="space-y-2.5">
                  {classificationResult.requiredDocs.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {classificationResult.topRisks.length > 0 && (
                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-900 mb-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                    Cảnh báo rủi ro dễ bị ra công văn bổ sung cho trường hợp này
                  </div>
                  <ul className="space-y-1.5 text-sm text-amber-950">
                    {classificationResult.topRisks.map((risk) => (
                      <li key={risk} className="flex items-start gap-2">
                        <span aria-hidden="true">–</span>
                        <span>{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: 21-DAY BEGINNER ROADMAP + RA GLOSSARY */}
        {activeTab === 'roadmap' && (
          <div className="space-y-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h3 className="font-serif text-xl font-bold text-slate-900">
                  Lộ trình tự học Đăng ký thuốc 21 ngày (6 chặng từ cơ bản đến thực chiến)
                </h3>
                <span className="text-xs text-slate-600 tabular-nums">
                  Đã hoàn thành:{' '}
                  <strong className="text-teal-800">
                    {completedRoadmapIds.length}/{BEGINNER_ROADMAP.length} chặng
                  </strong>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {BEGINNER_ROADMAP.map((step) => {
                  const done = completedRoadmapIds.includes(step.id);
                  return (
                    <div
                      key={step.id}
                      className={`rounded-xl border p-5 flex flex-col justify-between transition-colors ${
                        done
                          ? 'bg-teal-50/40 border-teal-300'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-mono font-semibold text-teal-800 tabular-nums">
                            Chặng {step.order} · {step.duration}
                          </span>
                          <button
                            type="button"
                            onClick={() => onToggleRoadmapStep(step.id)}
                            className="inline-flex items-center gap-1 text-slate-600 hover:text-teal-800 font-medium"
                          >
                            {done ? (
                              <>
                                <CheckSquare className="w-4 h-4 text-teal-700" />
                                Đã xong
                              </>
                            ) : (
                              <>
                                <Square className="w-4 h-4" />
                                Đánh dấu xong
                              </>
                            )}
                          </button>
                        </div>

                        <h4 className="text-base font-semibold text-slate-900 mt-2.5 leading-snug">
                          {step.title}
                        </h4>
                        <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                          {step.summary}
                        </p>

                        <ul className="mt-3.5 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-700">
                          {step.actionItems.map((act) => (
                            <li key={act} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                              <span>{act}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => onNavigate(step.targetSection)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:underline"
                        >
                          {step.targetLabel}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Glossary */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
                <div>
                  <h3 className="font-serif text-xl font-bold text-slate-900">
                    Từ điển thuật ngữ viết tắt bắt buộc biết trong nghề RA
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Giải nghĩa nhanh 12 thuật ngữ hay gặp nhất trong công văn, thông tư và hồ sơ quốc tế.
                  </p>
                </div>

                <div className="relative sm:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={glossarySearch}
                    onChange={(e) => setGlossarySearch(e.target.value)}
                    placeholder="Tra nhanh (ACTD, CPP, BE...)"
                    aria-label="Tìm kiếm thuật ngữ RA"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                  />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredGlossary.map((item) => (
                  <div
                    key={item.term}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200"
                  >
                    <div className="font-mono text-sm font-semibold text-teal-800">
                      {item.term}
                    </div>
                    <div className="text-xs font-medium text-slate-500 mt-0.5">
                      {item.fullName}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 mt-2 leading-relaxed">
                      {item.meaning}
                    </p>
                    <div className="text-xs text-slate-500 mt-2 pt-2 border-t border-slate-200/70">
                      Áp dụng: {item.context}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: INTERACTIVE SCENARIO QUIZ */}
        {activeTab === 'quiz' && (
          <div className="max-w-3xl mx-auto bg-white rounded-xl border border-slate-200 p-6 sm:p-8">
            {quizFinished ? (
              <div className="space-y-6">
                <div className="text-center pb-6 border-b border-slate-200">
                  <p className="text-xs font-medium text-teal-800">
                    Kết quả đánh giá tình huống thẩm định
                  </p>
                  <div className="font-mono text-4xl font-bold text-slate-900 mt-2 tabular-nums">
                    {currentTotalScore} / {QUIZ_QUESTIONS.length}
                  </div>
                  <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto">
                    {currentTotalScore >= Math.ceil(QUIZ_QUESTIONS.length * 0.8)
                      ? 'Rất tốt! Bạn đã nắm chắc các nguyên tắc cốt lõi về phân loại hồ sơ, ICH Q3A/Q3B/Q6A/Q6B, TT 32/2026 và xử lý bổ sung.'
                      : currentTotalScore >= Math.ceil(QUIZ_QUESTIONS.length * 0.5)
                        ? 'Khá ổn! Hãy xem lại các câu sai bên dưới để tránh những bẫy phân loại, ngưỡng tạp chất và thời hạn phổ biến.'
                        : 'Bạn mới làm quen với đăng ký thuốc — hãy ôn lại mục Phân loại, ICH & Pháp lý và Cẩm nang lỗi bổ sung rồi thử lại nhé.'}
                  </p>
                  <div className="mt-5 flex justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleResetQuiz}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Làm lại bài kiểm tra
                    </button>
                  </div>
                </div>

                {/* Review All Answers */}
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold text-slate-900">
                    Tổng kết đáp án &amp; căn cứ pháp lý
                  </h4>
                  {QUIZ_QUESTIONS.map((q, idx) => {
                    const userChoice = answers[q.id];
                    const isCorrect = userChoice === q.correctIndex;
                    return (
                      <div
                        key={q.id}
                        className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="font-semibold text-slate-900">
                            Câu {idx + 1}: {q.question}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                              isCorrect ? 'text-emerald-700' : 'text-rose-700'
                            }`}
                          >
                            {isCorrect ? (
                              <>
                                <CheckCircle2 className="w-4 h-4" />
                                Đúng
                              </>
                            ) : (
                              <>
                                <XCircle className="w-4 h-4" />
                                Sai
                              </>
                            )}
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 mt-2 leading-relaxed">
                          <strong className="text-slate-900">Đáp án đúng:</strong>{' '}
                          {q.options[q.correctIndex]}
                        </p>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {q.explanation} ({q.legalRef})
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 text-xs">
                  <span className="font-mono font-semibold text-teal-800 tabular-nums">
                    Tình huống {currentQIdx + 1} / {QUIZ_QUESTIONS.length}
                  </span>
                  <span className="text-slate-500 tabular-nums">
                    Đã trả lời: {answeredCount}/{QUIZ_QUESTIONS.length}
                    {bestQuizScore !== null ? ` · Điểm cao nhất: ${bestQuizScore}/10` : ''}
                  </span>
                </div>

                {/* Scenario Context */}
                <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-semibold text-slate-500 mb-1">
                    Tình huống thực tế
                  </p>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    {currentQuestion.scenario}
                  </p>
                </div>

                <h3 className="text-base sm:text-lg font-semibold text-slate-900 mt-5 leading-snug">
                  {currentQuestion.question}
                </h3>

                <div className="mt-4 space-y-2.5">
                  {currentQuestion.options.map((opt, idx) => {
                    const isPicked = selectedAnswer === idx;
                    const isCorrectOption = idx === currentQuestion.correctIndex;
                    let style =
                      'bg-white border-slate-200 hover:bg-slate-50 text-slate-800';
                    if (hasAnsweredCurrent) {
                      if (isCorrectOption) {
                        style =
                          'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium';
                      } else if (isPicked && !isCorrectOption) {
                        style =
                          'bg-rose-50 border-rose-400 text-rose-950';
                      } else {
                        style = 'bg-slate-50/50 border-slate-200 text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={hasAnsweredCurrent}
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full text-left p-4 rounded-xl border text-sm transition-colors flex items-start gap-3 ${style}`}
                      >
                        <span className="font-mono text-xs font-semibold mt-0.5 shrink-0">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span className="flex-1 leading-relaxed">{opt}</span>
                        {hasAnsweredCurrent && isCorrectOption && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        )}
                        {hasAnsweredCurrent && isPicked && !isCorrectOption && (
                          <XCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {hasAnsweredCurrent && (
                  <div className="mt-5 p-4 rounded-xl bg-teal-50/70 border border-teal-200">
                    <div className="text-xs font-semibold text-teal-900">
                      {selectedAnswer === currentQuestion.correctIndex
                        ? 'Chính xác!'
                        : 'Chưa chính xác — Xem giải thích pháp lý:'}
                    </div>
                    <p className="text-sm text-teal-950 mt-1.5 leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                    <p className="text-xs font-mono text-teal-800 mt-2">
                      Căn cứ: {currentQuestion.legalRef}
                    </p>
                  </div>
                )}

                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={currentQIdx === 0}
                    onClick={() => setCurrentQIdx((prev) => Math.max(0, prev - 1))}
                    className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Câu trước
                  </button>

                  {currentQIdx < QUIZ_QUESTIONS.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentQIdx((prev) => prev + 1)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
                    >
                      Câu tiếp theo
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleFinishQuiz}
                      disabled={answeredCount < QUIZ_QUESTIONS.length}
                      className="px-5 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Chấm điểm &amp; Tổng kết
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
