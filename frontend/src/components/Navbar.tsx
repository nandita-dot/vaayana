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
    <header className="sticky top-0 z-40 bg-[#20252C] border-b border-[#31544C] text-[#F4EEDC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[4.5rem] py-2.5 gap-3">

          {/* Editorial Brand Mark */}
          <Link
            to="/"
            className="flex items-center gap-3 group rounded-xl py-1 pr-2 shrink-0"
          >
            <div className="w-11 h-11 rounded-xl bg-[#203B35] flex items-center justify-center text-[#F4EEDC] border border-[#3D695F] relative shrink-0">
              <BookOpen className="w-5 h-5 text-[#EBCB78]" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#9BC9AE] border border-[#20252C]" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2.5">
                <span className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-[#F4EEDC]">
                  VAAYANA
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-[#F4EEDC] text-[#172D2A] font-malayalam">
                  വായന
                </span>
              </div>
              <span className="text-xs text-[#C5C9C3] hidden sm:inline font-medium">
                {language === 'ml' ? 'നാലാം ക്ലാസ്സ് • എ.എൽ.പി.എസ് കൂട്ടാല' : 'Class 4 • ALP School Koottala'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 bg-[#172D2A] p-1.5 rounded-xl border border-[#31544C]"
          >
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isCurrent(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 px-4 py-2 min-h-[42px] rounded-lg font-bold text-sm transition-colors ${
                    active
                      ? 'bg-[#B9A4E8] text-[#172D2A]'
                      : 'text-[#F4EEDC]/90 hover:text-[#F4EEDC] hover:bg-[#203B35]'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#172D2A]' : 'text-[#9BC9AE]'}`} />
                  <span className={`whitespace-nowrap ${language === 'ml' ? 'font-malayalam' : ''}`}>
                    {language === 'ml' ? link.labelMl : link.labelEn}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Version, Fullscreen, Language Switch */}
          <div className="flex items-center gap-2.5 shrink-0">
            {desktopVersion && (
              <button
                onClick={() => window.vaayanaDesktop?.checkForUpdates()}
                className="hidden lg:flex items-center gap-2 px-3 min-h-[42px] rounded-lg bg-[#2B323B] hover:bg-[#343C47] border border-[#3D4652] text-[#C5C9C3] hover:text-[#F4EEDC] font-mono text-xs transition-colors cursor-pointer"
                title="Check for updates / അപ്‌ഡേറ്റ് പരിശോധിക്കുക"
                aria-label="Check for updates"
              >
                <span className="w-2 h-2 rounded-full bg-[#9BC9AE]" />
                <span>v{desktopVersion}</span>
              </button>
            )}

            <button
              onClick={toggleFullscreen}
              title={t('fullscreen')}
              className="hidden md:flex items-center justify-center w-11 h-11 rounded-lg bg-[#2B323B] hover:bg-[#343C47] border border-[#3D4652] text-[#F4EEDC] transition-colors cursor-pointer"
              aria-label="Toggle Fullscreen"
            >
              <Maximize2 className="w-4 h-4 text-[#EBCB78]" />
            </button>

            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-4 min-h-[42px] rounded-lg bg-[#F4EEDC] hover:bg-[#EAE2CC] border border-[#CFC6B0] text-[#172D2A] font-bold text-sm transition-colors cursor-pointer"
              title="Toggle Language / ഭാഷ മാറ്റുക"
            >
              <Languages className="w-4 h-4 text-[#203B35]" />
              <span className="font-malayalam font-bold">{language === 'ml' ? 'English' : 'മലയാളം'}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center w-11 h-11 rounded-lg bg-[#2B323B] border border-[#3D4652] text-[#F4EEDC] cursor-pointer"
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
        <div className="md:hidden border-t border-[#31544C] bg-[#20252C] px-4 pt-3 pb-4 space-y-2 animate-fadeIn">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isCurrent(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 min-h-[46px] rounded-xl font-bold text-sm transition-colors ${
                  active
                    ? 'bg-[#B9A4E8] text-[#172D2A]'
                    : 'text-[#F4EEDC] hover:bg-[#2B323B]'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-[#172D2A]' : 'text-[#9BC9AE]'}`} />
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
