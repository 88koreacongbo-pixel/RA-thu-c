import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type NavSectionId =
  | 'tong-quan'
  | 'van-ban'
  | 'ich-phap-ly'
  | 'phan-loai'
  | 'ho-so-mau'
  | 'cau-truc'
  | 'cam-tay-chi-viec'
  | 'bo-sung'
  | 'cv-phong-van'
  | 'thuc-hanh';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'van-ban', label: 'Luật mới' },
  { id: 'ich-phap-ly', label: 'ICH & Pháp lý' },
  { id: 'ho-so-mau', label: 'Hồ sơ mẫu' },
  { id: 'cau-truc', label: 'Cấu trúc' },
  { id: 'cam-tay-chi-viec', label: 'Cầm tay chỉ việc' },
  { id: 'cv-phong-van', label: 'CV & PV' },
  { id: 'thuc-hanh', label: 'Bài tập & AI' },
];

interface ExtendedNavbarProps extends NavbarProps {
  onOpenDossierCoach?: () => void;
}

export const Navbar: React.FC<ExtendedNavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenDossierCoach,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleClick = (id: NavSectionId) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  const handleCta = () => {
    if (onOpenDossierCoach) {
      onOpenDossierCoach();
    } else {
      handleClick('thuc-hanh');
    }
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleClick('tong-quan')}
          className="font-serif text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-teal-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded"
        >
          Sổ Tay RA Dược
        </button>

        {/* Zone 2: concise single-line text nav links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleClick(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded ${
                  isActive
                    ? 'text-teal-800 font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 h-0.5 bg-teal-700"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCta}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
          >
            Phân tích hồ sơ
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-teal-50 text-teal-800 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={handleCta}
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
            >
              Phân tích hồ sơ mẫu
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
