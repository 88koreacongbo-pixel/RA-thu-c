import React, { useEffect, useState } from 'react';
import { Navbar, type NavSectionId } from './components/Navbar';
import { HeroOverview } from './components/HeroOverview';
import { RegulationsSection } from './components/RegulationsSection';
import { IchLegalSection } from './components/IchLegalSection';
import { ClassificationLab } from './components/ClassificationLab';
import { DossierExamplesAndFormsSection } from './components/DossierExamplesAndFormsSection';
import { DossierExplorer } from './components/DossierExplorer';
import { HandsOnAcademySection } from './components/HandsOnAcademySection';
import { SupplementationGuide } from './components/SupplementationGuide';
import { CvInterviewSection } from './components/CvInterviewSection';
import { PracticeStudio, type StudioTab } from './components/PracticeStudio';
import type { SavedSampleDossier } from './components/DossierCoachSection';
import type { QaMessage } from './components/RaQASection';
import { DOSSIER_TRACKS, type DossierTrackId } from './data/dossierStructure';
import type { DrugCategoryId } from './data/drugCategories';
import { BEGINNER_ROADMAP } from './data/learningAndQuiz';

const STORAGE_KEYS = {
  bookmarks: 'sotay_ra_bookmarks_v1',
  checklist: 'sotay_ra_dossier_checklist_v1',
  roadmap: 'sotay_ra_roadmap_v1',
  bestQuiz: 'sotay_ra_best_quiz_v1',
  samples: 'sotay_ra_saved_samples_v1',
  qaHistory: 'sotay_ra_qa_history_v1',
  preferOffline: 'sotay_ra_prefer_offline_v1',
};

function readStorageJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function readStorageArray(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readStorageNumber(key: string): number | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return null;
    const num = Number(raw);
    return Number.isFinite(num) ? num : null;
  } catch {
    return null;
  }
}

const TOTAL_CHECKLIST_ITEMS = DOSSIER_TRACKS.reduce(
  (sum, track) =>
    sum + track.sections.reduce((secSum, sec) => secSum + sec.items.length, 0),
  0
);

export function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('tong-quan');
  const [activeDossierTrack, setActiveDossierTrack] =
    useState<DossierTrackId>('actd-tan-duoc');

  const [activeStudioTab, setActiveStudioTab] = useState<StudioTab>('analyzer');
  const [savedSamples, setSavedSamples] = useState<SavedSampleDossier[]>(() =>
    readStorageJson<SavedSampleDossier[]>(STORAGE_KEYS.samples, [])
  );
  const [activeSampleId, setActiveSampleId] = useState<string | null>(null);
  const [qaMessages, setQaMessages] = useState<QaMessage[]>(() =>
    readStorageJson<QaMessage[]>(STORAGE_KEYS.qaHistory, [])
  );
  const [preferOfflineMode, setPreferOfflineMode] = useState<boolean>(() =>
    readStorageJson<boolean>(STORAGE_KEYS.preferOffline, false)
  );
  const [cooldownUntil, setCooldownUntil] = useState<number>(0);

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    readStorageArray(STORAGE_KEYS.bookmarks)
  );
  const [checkedItemIds, setCheckedItemIds] = useState<string[]>(() =>
    readStorageArray(STORAGE_KEYS.checklist)
  );
  const [completedRoadmapIds, setCompletedRoadmapIds] = useState<string[]>(() =>
    readStorageArray(STORAGE_KEYS.roadmap)
  );
  const [bestQuizScore, setBestQuizScore] = useState<number | null>(() =>
    readStorageNumber(STORAGE_KEYS.bestQuiz)
  );

  // Persist study progress in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.bookmarks,
        JSON.stringify(bookmarkedIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.checklist,
        JSON.stringify(checkedItemIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedItemIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.roadmap,
        JSON.stringify(completedRoadmapIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [completedRoadmapIds]);

  useEffect(() => {
    try {
      const compactSamples = savedSamples.map((s) => ({
        ...s,
        fileBase64: undefined,
      }));
      window.localStorage.setItem(
        STORAGE_KEYS.samples,
        JSON.stringify(compactSamples.slice(0, 20))
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [savedSamples]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.qaHistory,
        JSON.stringify(qaMessages.slice(-40))
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [qaMessages]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.preferOffline,
        JSON.stringify(preferOfflineMode)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [preferOfflineMode]);

  // Track active section smoothly while scrolling
  useEffect(() => {
    const sectionIds: NavSectionId[] = [
      'van-ban',
      'ich-phap-ly',
      'phan-loai',
      'ho-so-mau',
      'cau-truc',
      'cam-tay-chi-viec',
      'bo-sung',
      'cv-phong-van',
      'thuc-hanh',
    ];

    const handleScroll = () => {
      if (window.scrollY < 260) {
        setActiveSection('tong-quan');
        return;
      }
      for (const id of [...sectionIds].reverse()) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveSection(id);
            return;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (section: NavSectionId) => {
    setActiveSection(section);
    if (section === 'tong-quan') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(section);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectDossierFromCategory = (categoryId: DrugCategoryId) => {
    const trackMap: Record<DrugCategoryId, DossierTrackId> = {
      'tan-duoc': 'actd-tan-duoc',
      'co-truyen': 'tt29-co-truyen',
      'duoc-lieu': 'duoc-lieu',
      'sinh-pham': 'actd-tan-duoc',
    };
    setActiveDossierTrack(trackMap[categoryId]);
    handleNavigate('cau-truc');
  };

  const handleToggleBookmark = (docId: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(docId) ? prev.filter((id) => id !== docId) : [...prev, docId]
    );
  };

  const handleToggleCheckedItem = (itemId: string) => {
    setCheckedItemIds((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleResetTrackChecklist = (trackItemIds: string[]) => {
    setCheckedItemIds((prev) =>
      prev.filter((id) => !trackItemIds.includes(id))
    );
  };

  const handleToggleRoadmapStep = (stepId: string) => {
    setCompletedRoadmapIds((prev) =>
      prev.includes(stepId)
        ? prev.filter((id) => id !== stepId)
        : [...prev, stepId]
    );
  };

  const handleSaveQuizScore = (score: number) => {
    setBestQuizScore((prev) => {
      const nextBest = prev === null ? score : Math.max(prev, score);
      try {
        window.localStorage.setItem(STORAGE_KEYS.bestQuiz, String(nextBest));
      } catch {
        // Ignore storage quota errors
      }
      return nextBest;
    });
  };

  const handleOpenDossierCoach = () => {
    setActiveStudioTab('analyzer');
    handleNavigate('thuc-hanh');
  };

  const handleSaveSample = (sample: SavedSampleDossier) => {
    setSavedSamples((prev) => {
      const idx = prev.findIndex((item) => item.id === sample.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = sample;
        return next;
      }
      return [sample, ...prev];
    });
  };

  const handleDeleteSample = (id: string) => {
    setSavedSamples((prev) => prev.filter((item) => item.id !== id));
    if (activeSampleId === id) {
      setActiveSampleId(null);
    }
  };

  const handleAddQaMessages = (newMsgs: QaMessage[]) => {
    setQaMessages((prev) => [...prev, ...newMsgs]);
  };

  const handleClearQaMessages = () => {
    setQaMessages([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenDossierCoach={handleOpenDossierCoach}
      />

      <main className="flex-1">
        <HeroOverview
          onNavigate={handleNavigate}
          completedChecklistCount={checkedItemIds.length}
          totalChecklistCount={TOTAL_CHECKLIST_ITEMS}
          completedRoadmapCount={completedRoadmapIds.length}
          totalRoadmapCount={BEGINNER_ROADMAP.length}
          bestQuizScore={bestQuizScore}
        />

        <RegulationsSection
          bookmarkedIds={bookmarkedIds}
          onToggleBookmark={handleToggleBookmark}
        />

        <IchLegalSection />

        <ClassificationLab
          onSelectDossierTrack={handleSelectDossierFromCategory}
        />

        <DossierExamplesAndFormsSection />

        <DossierExplorer
          activeTrackId={activeDossierTrack}
          onChangeTrack={setActiveDossierTrack}
          checkedItemIds={checkedItemIds}
          onToggleCheckedItem={handleToggleCheckedItem}
          onResetTrackChecklist={handleResetTrackChecklist}
        />

        <HandsOnAcademySection />

        <SupplementationGuide />

        <CvInterviewSection />

        <PracticeStudio
          activeTab={activeStudioTab}
          onChangeTab={setActiveStudioTab}
          completedRoadmapIds={completedRoadmapIds}
          onToggleRoadmapStep={handleToggleRoadmapStep}
          bestQuizScore={bestQuizScore}
          onSaveQuizScore={handleSaveQuizScore}
          onNavigate={handleNavigate}
          savedSamples={savedSamples}
          onSaveSample={handleSaveSample}
          onDeleteSample={handleDeleteSample}
          activeSampleId={activeSampleId}
          onSelectSampleId={setActiveSampleId}
          qaMessages={qaMessages}
          onAddQaMessages={handleAddQaMessages}
          onClearQaMessages={handleClearQaMessages}
          preferOfflineMode={preferOfflineMode}
          onTogglePreferOffline={setPreferOfflineMode}
          cooldownUntil={cooldownUntil}
          onSetCooldownUntil={setCooldownUntil}
        />
      </main>

      {/* Clean Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="font-serif text-lg font-bold text-slate-900">
              Sổ Tay RA Dược
            </div>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Tài liệu học tập và hệ thống hóa kiến thức thực hành đăng ký lưu hành thuốc tại Việt Nam
              (Luật Dược 44/2024/QH15, NĐ 163/2025/NĐ-CP, TT 32/2026/TT-BYT, TT 68/2026/TT-BYT, ICH Q3A/Q3B/Q6A/Q6B/CTD).
              Khi nộp hồ sơ thực tế, luôn đối chiếu biểu mẫu gốc mới nhất trên Cổng Dịch vụ công Bộ Y tế.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
            <button
              type="button"
              onClick={() => handleNavigate('van-ban')}
              className="hover:text-teal-800 whitespace-nowrap"
            >
              Văn bản hiện hành
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('phan-loai')}
              className="hover:text-teal-800 whitespace-nowrap"
            >
              So sánh 4 nhóm thuốc
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('cau-truc')}
              className="hover:text-teal-800 whitespace-nowrap"
            >
              Cấu trúc hồ sơ
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('bo-sung')}
              className="hover:text-teal-800 whitespace-nowrap"
            >
              Lỗi bổ sung
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('thuc-hanh')}
              className="hover:text-teal-800 whitespace-nowrap"
            >
              Phòng thực hành
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
