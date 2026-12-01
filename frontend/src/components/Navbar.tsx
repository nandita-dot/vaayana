import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import {
  BookOpen,
  GraduationCap,
  Presentation,
  Library,
  Languages,
  Menu,
  X,
  Maximize2
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopVersion, setDesktopVersion] = useState<string | null>(null);

  useEffect(() => {
    if (window.vaayanaDesktop?.getAppVersion) {
      window.vaayanaDesktop.getAppVersion().then(setDesktopVersion).catch(() => {});
    }
  }, []);

  const navLinks = [
    { path: '/', labelEn: 'Home', labelMl: 'പ്രധാന പേജ്', icon: BookOpen },
    { path: '/classroom', labelEn: 'Classroom', labelMl: 'ക്ലാസ്സ്‌റൂം', icon: Presentation },
    { path: '/teacher', labelEn: 'Teacher Studio', labelMl: 'അധ്യാപക വേദി', icon: GraduationCap },
    { path: '/library', labelEn: 'Library', labelMl: 'ലൈബ്രറി', icon: Library },
  ];

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const isCurrent = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#18171D] border-b border-[#2E2A38] text-[#EDE5F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[4.25rem] py-2 gap-3">

          {/* Brand Emblem & Title */}
          <Link
            to="/"
            className="flex items-center gap-3 group rounded-xl py-1 pr-2 shrink-0"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#7950B8] flex items-center justify-center text-white border border-[#8B62CC]/50 relative shrink-0">
              <BookOpen className="w-5 h-5 text-[#F5F0E6]" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#FFD166] border border-[#18171D]" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-lg sm:text-xl font-extrabold tracking-tight text-[#EDE5F7] font-sans">
                  VAAYANA
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-[#F5F0E6] text-[#1B1922] font-malayalam">
                  വായന
                </span>
              </div>
              <span className="text-xs text-[#BDB4CC] hidden sm:inline font-medium">
                {language === 'ml' ? 'നാലാം ക്ലാസ്സ് • എ.എൽ.പി.എസ് കൂട്ടാല' : 'Class 4 • ALP School Koottala'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 bg-[#111114] p-1 rounded-xl border border-[#2E2A38]"
          >
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isCurrent(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-lg font-bold text-sm transition-colors ${
                    active
                      ? 'bg-[#7950B8] text-white'
                      : 'text-[#EDE5F7]/85 hover:text-white hover:bg-[#211F28]'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#FFD166]' : 'text-[#BDB4CC]'}`} />
                  <span className={`whitespace-nowrap ${language === 'ml' ? 'font-malayalam' : ''}`}>
                    {language === 'ml' ? link.labelMl : link.labelEn}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Desktop Version, Fullscreen, Language Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            {desktopVersion && (
              <button
                onClick={() => window.vaayanaDesktop?.checkForUpdates()}
                className="hidden lg:flex items-center gap-2 px-3 min-h-[40px] rounded-lg bg-[#211F28] hover:bg-[#2A2734] border border-[#2E2A38] text-[#EDE5F7] font-mono text-xs transition-colors cursor-pointer"
                title="Check for updates / അപ്‌ഡേറ്റ് പരിശോധിക്കുക"
                aria-label="Check for updates"
              >
                <span className="w-2 h-2 rounded-full bg-[#72D6B0]" />
                <span>v{desktopVersion}</span>
              </button>
            )}

            <button
              onClick={toggleFullscreen}
              title={t('fullscreen')}
              className="hidden md:flex items-center justify-center w-10 h-10 rounded-lg bg-[#211F28] hover:bg-[#2A2734] border border-[#2E2A38] text-[#EDE5F7] transition-colors cursor-pointer"
              aria-label="Toggle Fullscreen"
            >
              <Maximize2 className="w-4 h-4 text-[#65C7F7]" />
            </button>

            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3.5 min-h-[40px] rounded-lg bg-[#F5F0E6] hover:bg-[#EFE6D5] border border-[#D8CBB5] text-[#1B1922] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
              title="Toggle Language / ഭാഷ മാറ്റുക"
            >
              <Languages className="w-4 h-4 text-[#563580]" />
              <span className="font-malayalam font-bold">{language === 'ml' ? 'English' : 'മലയാളം'}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center w-11 h-11 rounded-lg bg-[#211F28] border border-[#2E2A38] text-[#EDE5F7] cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#2E2A38] bg-[#18171D] px-4 pt-3 pb-4 space-y-1.5 animate-fadeIn">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isCurrent(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 min-h-[44px] rounded-xl font-bold text-sm transition-colors ${
                  active
                    ? 'bg-[#7950B8] text-white'
                    : 'text-[#EDE5F7] hover:bg-[#211F28]'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-[#FFD166]' : 'text-[#BDB4CC]'}`} />
                <span className={language === 'ml' ? 'font-malayalam' : ''}>
                  {language === 'ml' ? link.labelMl : link.labelEn}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
};

export default Navbar;
