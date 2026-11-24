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
    { path: '/teacher', labelEn: 'Teacher Studio', labelMl: 'അധ്യാപക വേദി', icon: GraduationCap },
    { path: '/classroom', labelEn: 'Smart Classroom', labelMl: 'സ്മാർട്ട് ക്ലാസ്സ്', icon: Presentation },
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
    <header className="sticky top-0 z-40 bg-[#0B1020]/95 backdrop-blur-md border-b border-white/10 text-[#F1F4FF] transition-colors shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Brand */}
          <Link 
            to="/" 
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-violet-500/50 rounded-xl p-1"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-violet-600 flex items-center justify-center text-white shadow-sm font-black border border-violet-400/30">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-white font-sans">
                  VAAYANA
                </span>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-violet-950/60 text-violet-200 font-malayalam border border-violet-500/30">
                  വായന
                </span>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#121630] text-cyan-200 border border-cyan-500/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  Class 4 • നാലാം ക്ലാസ്സ്
                </span>
              </div>
              <span className="text-[11px] sm:text-xs text-slate-400 hidden sm:inline font-medium">
                {language === 'ml' ? 'സ്മാർട്ട്ബോർഡ് അധ്യാപന സഹായി' : 'Smartboard Teaching Assistant'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-[#121630] p-1 rounded-xl border border-white/10 shadow-xs">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isCurrent(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-bold text-xs sm:text-sm transition-all ${
                    active
                      ? 'bg-violet-600 text-white shadow-sm'
                      : 'text-slate-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-slate-300'}`} />
                  <span className={language === 'ml' ? 'font-malayalam' : ''}>
                    {language === 'ml' ? link.labelMl : link.labelEn}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Desktop Version, Fullscreen, Language Toggle */}
          <div className="flex items-center gap-2">
            {/* Desktop App Version & Update Status Button */}
            {desktopVersion && (
              <button
                onClick={() => window.vaayanaDesktop?.checkForUpdates()}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#121630] hover:bg-[#1A2044] border border-white/10 text-[#F1F4FF] font-mono text-xs transition-all active:scale-95"
                title="Check for updates / അപ്‌ഡേറ്റ് പരിശോധിക്കുക"
                aria-label="Check for updates"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>v{desktopVersion}</span>
              </button>
            )}

            {/* Fullscreen Quick Button */}
            <button
              onClick={toggleFullscreen}
              title={t('fullscreen')}
              className="hidden lg:flex items-center justify-center w-10 h-10 rounded-lg bg-[#121630] border border-white/10 text-[#F1F4FF] hover:bg-[#1A2044] transition-all shadow-xs active:scale-95 cursor-pointer"
              aria-label="Toggle Fullscreen"
            >
              <Maximize2 className="w-4 h-4 text-slate-300" />
            </button>

            {/* Language Switcher Button */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#121630] hover:bg-[#1A2044] border border-white/10 text-[#F1F4FF] font-bold text-xs sm:text-sm transition-all active:scale-95 cursor-pointer"
              title="Toggle Language / ഭാഷ മാറ്റുക"
            >
              <Languages className="w-4 h-4 text-cyan-300" />
              <span className="font-malayalam font-bold">{language === 'ml' ? 'EN' : 'മലയാളം'}</span>
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-[#121630] border border-white/10 text-[#F1F4FF] cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-slate-300" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0B1020]/95 backdrop-blur-md px-4 pt-3 pb-5 space-y-1.5 animate-fadeIn shadow-xl">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isCurrent(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold text-sm transition-all ${
                  active
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-slate-300'}`} />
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
