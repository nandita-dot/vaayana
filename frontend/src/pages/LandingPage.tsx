import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { 
  Presentation, 
  GraduationCap, 
  Languages, 
  ShieldCheck, 
  ArrowRight,
  Tv,
  Brain,
  Sparkles,
  BookOpen,
  Compass,
  Calculator,
  TreePine,
  Feather,
  Gamepad2,
  Play,
  Volume2,
  Shapes,
  FileUp,
  Star,
  Orbit,
  Globe2
} from 'lucide-react';
import { UploadModal } from '../components/UploadModal';
import { SubjectIllustration2D } from '../components/illustrations/SubjectIllustration2D';
import { HomepageDoodleCanvas } from '../components/illustrations/HomepageDoodleCanvas';
import { CALM_EASE, cardHoverMotion, buttonMotion } from '../animations/motionPresets';

export const LandingPage: React.FC = () => {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Planetary Realms Configuration (Cyan Math, Emerald EVS, Amber English)
  const realms = [
    {
      id: 'Mathematics',
      titleEn: 'Mathematics Realm',
      titleMl: 'ഗണിത പ്രപഞ്ചം',
      subtitleEn: 'Geometry, abacus, clocks & arithmetic',
      subtitleMl: 'ജ്യാമിതി, അബാക്കസ്, ഘടികാരം & ക്രിയകൾ',
      descEn: 'Master lines, shapes, 4-digit place values, analog clocks, tangrams, and arithmetic through tactile smartboard manipulatives.',
      descMl: 'വരകളും രൂപങ്ങളും, അബാക്കസ് സ്ഥാനവില, സമയവും ഘടികാരവും, ടാൻഗ്രാം മാതൃകകളും സ്മാർട്ട്ബോർഡിൽ തൊട്ടുപഠിക്കാം.',
      accentColor: '#00F2FE',
      glowShadow: 'hover:shadow-[0_0_35px_-4px_rgba(0,242,254,0.45)]',
      borderClass: 'border-cyan-500/30 hover:border-cyan-400/80',
      bgGlow: 'from-[#00F2FE]/18 via-[#0D1B36] to-[#070D1D]',
      badgeBg: 'bg-cyan-950/70 text-cyan-200 border border-cyan-500/40',
      tagColor: 'bg-cyan-500/10 text-cyan-200 border border-cyan-500/30',
      btnBg: 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-lg shadow-cyan-950/60 border border-cyan-400/30',
      btnTextEn: 'Enter Math Universe',
      btnTextMl: 'ഗണിതം ആരംഭിക്കാം',
      icon: Calculator,
      unitsCountEn: '6 Complete Units',
      unitsCountMl: '6 അധ്യായങ്ങൾ',
      topics: ['Lines & Shapes', 'Abacus', 'Clocks & Time', 'Subtraction', 'Currency']
    },
    {
      id: 'Environmental Studies',
      titleEn: 'Environmental Biosphere',
      titleMl: 'പരിസരപഠന ലോകം',
      subtitleEn: 'Matter, solar system, directions & nature',
      subtitleMl: 'പ്രകൃതി, ശാസ്ത്രം, സൗരയൂഥം & ദിശകൾ',
      descEn: 'Explore states of matter, the solar system, Moon phases, 8 compass directions, and Kerala’s living backwaters and rivers.',
      descMl: 'ഖരം, ദ്രാവകം, വാതകം, സൗരയൂഥം, 8 ദിശകളും കോമ്പസും, കേരളത്തിലെ പ്രകൃതിവിഭവങ്ങളും കണ്ടെത്താം.',
      accentColor: '#10B981',
      glowShadow: 'hover:shadow-[0_0_35px_-4px_rgba(16,185,129,0.45)]',
      borderClass: 'border-emerald-500/30 hover:border-emerald-400/80',
      bgGlow: 'from-[#10B981]/18 via-[#0A261D] to-[#051410]',
      badgeBg: 'bg-emerald-950/70 text-emerald-200 border border-emerald-500/40',
      tagColor: 'bg-emerald-500/10 text-emerald-200 border border-emerald-500/30',
      btnBg: 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-950/60 border border-emerald-400/30',
      btnTextEn: 'Enter EVS Biosphere',
      btnTextMl: 'പരിസരപഠനം തുറക്കാം',
      icon: TreePine,
      unitsCountEn: '3 Science Modules',
      unitsCountMl: '3 ശാസ്ത്ര പാഠങ്ങൾ',
      topics: ['Matter & Liquids', 'Solar System', 'Moon Phases', 'Directions & Kerala']
    },
    {
      id: 'English',
      titleEn: 'English Storyland',
      titleMl: 'ഇംഗ്ലീഷ് സാഹിത്യ ലോകം',
      subtitleEn: 'Stories, bilingual words & read-aloud',
      subtitleMl: 'കഥകൾ, വായന & പുതിയ വാക്കുകൾ',
      descEn: 'Experience rich storytelling, comprehension challenges, moral reflection, and bilingual vocabulary building with read-aloud narration.',
      descMl: 'സത്യസന്ധതയുടെ വിത്ത്, രസകരമായ കഥകൾ, വായനാനുഭവങ്ങൾ, പുതിയ ഇംഗ്ലീഷ് വാക്കുകൾ എന്നിവ ആസ്വദിക്കാം.',
      accentColor: '#F59E0B',
      glowShadow: 'hover:shadow-[0_0_35px_-4px_rgba(245,158,11,0.45)]',
      borderClass: 'border-amber-500/30 hover:border-amber-400/80',
      bgGlow: 'from-[#F59E0B]/18 via-[#261B0A] to-[#120D04]',
      badgeBg: 'bg-amber-950/70 text-amber-200 border border-amber-500/40',
      tagColor: 'bg-amber-500/10 text-amber-200 border border-amber-500/30',
      btnBg: 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white shadow-lg shadow-amber-950/60 border border-amber-400/30',
      btnTextEn: 'Enter Storyland',
      btnTextMl: 'ഇംഗ്ലീഷ് വായിക്കാം',
      icon: Feather,
      unitsCountEn: 'Interactive Story Units',
      unitsCountMl: 'കഥാപാഠങ്ങൾ',
      topics: ['The Seed of Truth', 'Story Reading', 'New Words', 'Audio Narration']
    }
  ];

  // Pedagogical Strengths / Key discovery indicators
  const discoveryCapsules = [
    {
      icon: Gamepad2,
      labelEn: 'Touch Playgrounds',
      labelMl: 'സ്പർശന കളിക്കളങ്ങൾ',
      descEn: 'Hands-on smartboard manipulatives',
      descMl: 'സ്പർശന മാതൃകകൾ',
      color: 'text-cyan-300',
      border: 'border-cyan-500/30 bg-cyan-950/30 hover:border-cyan-400',
      link: '/classroom'
    },
    {
      icon: Languages,
      labelEn: 'Bilingual Narration',
      labelMl: 'ദ്വിഭാഷാ വിവരണം',
      descEn: 'Malayalam & English audio',
      descMl: 'മലയാളം & ഇംഗ്ലീഷ് ശബ്ദം',
      color: 'text-violet-300',
      border: 'border-violet-500/30 bg-violet-950/30 hover:border-violet-400',
      link: '/classroom'
    },
    {
      icon: Sparkles,
      labelEn: 'Kerala SCERT Class 4',
      labelMl: 'നാലാം ക്ലാസ്സ് SCERT',
      descEn: 'Tailored for state schools',
      descMl: 'പൊതുവിദ്യാലയ പാഠ്യപദ്ധതി',
      color: 'text-amber-300',
      border: 'border-amber-500/30 bg-amber-950/30 hover:border-amber-400',
      link: '/classroom'
    },
    {
      icon: ShieldCheck,
      labelEn: '100% Offline & Private',
      labelMl: 'പൂർണ്ണ ഓഫ്‌ലൈൻ',
      descEn: 'Zero cloud tracking',
      descMl: 'സുരക്ഷിത ലോക്കൽ ശേഖരം',
      color: 'text-emerald-300',
      border: 'border-emerald-500/30 bg-emerald-950/30 hover:border-emerald-400',
      link: '/library'
    }
  ];

  // Core Educational Innovations
  const features = [
    {
      icon: Presentation,
      accentColor: 'text-cyan-300',
      accentBg: 'bg-cyan-950/40 border-cyan-500/40',
      titleEn: 'Smartboard Interactive Pedagogy',
      titleMl: 'സ്മാർട്ട്ബോർഡ് സംവേദനാത്മക പഠനം',
      descEn: 'Engineered with massive touch targets, responsive manipulatives, and visual flip cards tailored for classroom projectors and smartboards.',
      descMl: 'സ്കൂളുകളിലെ സ്മാർട്ട്ബോർഡുകൾക്ക് അനുയോജ്യമായ വലിയ ടച്ച് കൺട്രോളുകളും ആകർഷകമായ ചിത്രീകരണങ്ങളും.'
    },
    {
      icon: Languages,
      accentColor: 'text-violet-300',
      accentBg: 'bg-violet-950/40 border-violet-500/40',
      titleEn: 'Bilingual Malayalam & English',
      titleMl: 'പൂർണ്ണ മലയാളം & ഇംഗ്ലീഷ് പിന്തുണ',
      descEn: 'Dual-language audio narration and Malayalam typography crafted specifically for Kerala SCERT curriculum.',
      descMl: 'കേരളത്തിലെ അധ്യാപകർക്കും കുട്ടികൾക്കുമായി പ്രകൃതിദത്തമായ മലയാളം ലിപി രൂപകൽപ്പനയും ഓഡിയോ വിവരണവും.'
    },
    {
      icon: Brain,
      accentColor: 'text-amber-300',
      accentBg: 'bg-amber-950/40 border-amber-500/40',
      titleEn: 'Hierarchical Textbook Understanding',
      titleMl: 'പാഠപുസ്തക വിശകലനം',
      descEn: 'PyMuPDF and offline SCERT parser analyze multi-page chapters, extracting grounded concepts, vocabulary, and interactive activities.',
      descMl: 'സാധാരണ പാഠപുസ്തക ഭാഗങ്ങളെ നിമിഷങ്ങൾക്കകം സംവേദനാത്മക ദൃശ്യപാഠങ്ങളാക്കി മാറ്റുന്നു.'
    },
    {
      icon: ShieldCheck,
      accentColor: 'text-emerald-300',
      accentBg: 'bg-emerald-950/40 border-emerald-500/40',
      titleEn: 'Zero Cloud Database & 100% Private',
      titleMl: 'സമ്പൂർണ്ണ സ്വകാര്യത, ക്ലൗഡ് ഡാറ്റാബേസ് ഇല്ല',
      descEn: 'All lessons reside locally in SQLite and browser IndexedDB. No student tracking, no logins, works offline.',
      descMl: 'വിദ്യാർത്ഥികളുടെ വിവരങ്ങൾ ശേഖരിക്കാതെ, എല്ലാ പാഠങ്ങളും നിങ്ങളുടെ സ്വന്തം കമ്പ്യൂട്ടറിൽ സുരക്ഷിതമായി സൂക്ഷിക്കുന്നു.'
    }
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#070A14] text-[#F1F4FF] selection:bg-violet-500/30 overflow-hidden">
      
      {/* Educational Doodle Layer in outer margins */}
      <HomepageDoodleCanvas />

      {/* ===================================================================
          1. HERO STAGE: CELESTIAL GATEWAY TO LEARNING
         =================================================================== */}
      <section className="relative z-10 w-full overflow-hidden border-b border-violet-500/15">
        
        {/* Ambient atmospheric glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-b from-violet-600/15 via-indigo-600/08 to-transparent rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute top-1/3 left-6 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-1/4 right-6 w-[400px] h-[400px] bg-amber-500/08 rounded-full blur-[150px] pointer-events-none" />

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-24 text-center space-y-8">
          
          {/* School & State Curriculum Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: CALM_EASE }}
            className="inline-flex items-center gap-2.5 sm:gap-3 px-4 py-2 rounded-full bg-[#121630]/90 border border-violet-500/30 shadow-lg backdrop-blur-xl text-xs sm:text-sm font-semibold"
          >
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400 shadow-[0_0_8px_#00F2FE]" />
            </span>
            <span className="font-malayalam text-white font-black tracking-wide">
              {language === 'ml' ? 'എ.എൽ.പി സ്കൂൾ കൂട്ടാല' : 'A.L.P. School Koottala'}
            </span>
            <span className="text-violet-500/50">•</span>
            <span className="text-indigo-200 font-bold">Palakkad, Kerala</span>
            <span className="text-violet-500/50 hidden md:inline">•</span>
            <span className="text-cyan-300 hidden md:inline text-[11px] font-bold uppercase tracking-wider">
              {language === 'ml' ? 'നാലാം ക്ലാസ്സ് സ്മാർട്ട് ലേണിംഗ്' : 'Class 4 Smart Learning Universe'}
            </span>
          </motion.div>

          {/* Welcoming Bilingual Headline */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: CALM_EASE }}
            className="space-y-4 max-w-4xl mx-auto"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.14]">
              {language === 'ml' ? (
                <>
                  പാഠപുസ്തകങ്ങൾ ഇനി <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-indigo-200 to-amber-300 font-malayalam drop-shadow-[0_0_25px_rgba(0,242,254,0.3)]">
                    കണ്ണഞ്ചിപ്പിക്കുന്ന ദൃശ്യാനുഭവങ്ങൾ!
                  </span>
                </>
              ) : (
                <>
                  Transform Class 4 Textbooks <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-indigo-200 to-amber-300 drop-shadow-[0_0_25px_rgba(0,242,254,0.3)]">
                    into an Immersive Universe
                  </span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-xl text-indigo-100/80 leading-relaxed font-normal max-w-2xl mx-auto">
              {language === 'ml' 
                ? 'ഓരോ പാഠവും ഒരു പുതിയ കണ്ടെത്തൽ! സ്കൂളുകളിലെ സ്മാർട്ട്ബോർഡുകൾക്കായി വലിയ ടച്ച് ബട്ടണുകളും ദ്വിഭാഷാ ശബ്ദ വിവരണവും സഹിതം ഒരുക്കിയ ഡിജിറ്റൽ പഠന പ്രപഞ്ചം.'
                : 'Every lesson is a voyage of discovery! Empowering Kerala primary school classrooms with touch-first manipulatives, dual-language audio, and visual learning.'}
            </p>
          </motion.div>

          {/* Primary Action Suite */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: CALM_EASE }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
          >
            {/* Main CTA: Enter Smartboard Classroom */}
            <motion.div {...buttonMotion} className="w-full sm:w-auto">
              <Link
                to="/classroom"
                className="w-full sm:w-auto flex items-center justify-center gap-3.5 px-8 sm:px-10 py-4 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white font-black text-base shadow-xl shadow-violet-950/80 border border-violet-400/40 transition-all group active:scale-95"
              >
                <Presentation className="w-5 h-5 text-white" />
                <span>{language === 'ml' ? 'സ്മാർട്ട് ക്ലാസ്സ്‌റൂം തുറക്കുക' : 'Enter Smart Classroom'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform text-white" />
              </Link>
            </motion.div>

            {/* Secondary CTA: Prepare Lessons */}
            <motion.div {...buttonMotion} className="w-full sm:w-auto">
              <Link
                to="/teacher"
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 sm:px-10 py-4 rounded-2xl bg-[#121630] hover:bg-[#1A2044] text-[#F1F4FF] border border-violet-500/30 hover:border-violet-400/60 font-bold text-base shadow-lg transition-all active:scale-95"
              >
                <GraduationCap className="w-5 h-5 text-violet-300" />
                <span>{language === 'ml' ? 'പാഠങ്ങൾ തയ്യാറാക്കുക' : 'Teacher Studio'}</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Quick Demo Lesson Launch Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.28, ease: CALM_EASE }}
            className="pt-2 flex items-center justify-center"
          >
            <div className="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-2 rounded-2xl bg-[#121630]/90 border border-violet-500/25 text-xs text-indigo-200 backdrop-blur-md shadow-md">
              <span className="flex items-center gap-1.5 text-amber-300 font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-300" />
                {language === 'ml' ? 'മാതൃകാ പാഠം:' : 'Featured Chapter:'}
              </span>
              <span className="font-semibold text-white">
                {language === 'ml' ? 'വരകളും രൂപങ്ങളും (ഗണിതം)' : 'Lines and Shapes (Mathematics)'}
              </span>
              <button
                onClick={() => navigate('/lesson/scert-std4-maths-ch1-lines-and-shapes')}
                className="ml-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-violet-600/40 hover:bg-violet-600 text-white font-bold transition-all border border-violet-400/40 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current text-cyan-300" />
                <span>{language === 'ml' ? 'തുടങ്ങുക' : 'Launch'}</span>
              </button>
            </div>
          </motion.div>

          {/* 4 Feature Discovery Pills */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35, ease: CALM_EASE }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3.5 pt-6 max-w-4xl mx-auto"
          >
            {discoveryCapsules.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={idx}
                  to={item.link}
                  className={`p-4 rounded-2xl border ${item.border} flex items-center gap-3 transition-all hover:scale-[1.03] active:scale-95 group text-left backdrop-blur-md shadow-sm`}
                >
                  <div className={`p-2.5 rounded-xl bg-[#070A14]/80 shrink-0 ${item.color} border border-white/05`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className={`text-xs font-black truncate text-white group-hover:text-cyan-300 transition-colors`}>
                      {language === 'ml' ? item.labelMl : item.labelEn}
                    </p>
                    <p className="text-[11px] text-indigo-300/70 truncate font-medium">
                      {language === 'ml' ? item.descMl : item.descEn}
                    </p>
                  </div>
                </Link>
              );
            })}
          </motion.div>

        </div>
      </section>

      {/* ===================================================================
          2. THE PLANETARY REALMS (MATHEMATICS, EVS, ENGLISH)
         =================================================================== */}
      <section className="relative z-10 w-full py-16 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121630] border border-violet-500/30 text-xs font-black tracking-wider text-violet-300 uppercase shadow-xs">
              <Orbit className="w-3.5 h-3.5 text-cyan-300 animate-spin" style={{ animationDuration: '20s' }} />
              <span>{language === 'ml' ? 'വിഷയ പ്രപഞ്ചങ്ങൾ' : 'Planetary Learning Realms'}</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              {language === 'ml' ? 'നാലാം ക്ലാസ്സ് പാഠ്യപദ്ധതി' : 'Explore the Class 4 Universe'}
            </h2>
            
            <p className="text-indigo-200/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              {language === 'ml'
                ? 'സ്മാർട്ട്ബോർഡിൽ തൊട്ട് അനുഭവിക്കാൻ വിഷയങ്ങൾ തിരഞ്ഞെടുക്കുക. ഓരോ വിഷയത്തിലും ഇന്ററാക്ടീവ് ചിത്രീകരണങ്ങളും കളിക്കളങ്ങളും ഉൾപ്പെടുത്തിയിരിക്കുന്നു.'
                : 'Select a subject world to launch touch-first visual lessons, interactive manipulatives, and bilingual audio.'}
            </p>
          </div>

          {/* 3 Immersive Subject Realm Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch perspective-1000">
            {realms.map((realm, idx) => {
              const Icon = realm.icon;
              return (
                <motion.div
                  key={realm.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.12, ease: CALM_EASE }}
                  {...cardHoverMotion}
                  className={`bg-gradient-to-b ${realm.bgGlow} rounded-4xl p-6 sm:p-8 border ${realm.borderClass} ${realm.glowShadow} shadow-2xl flex flex-col justify-between group transition-all relative overflow-hidden backdrop-blur-xl`}
                >
                  {/* Atmospheric Realm Glow */}
                  <div 
                    className="absolute -top-24 -right-24 w-52 h-52 rounded-full blur-3xl pointer-events-none opacity-25 group-hover:opacity-40 transition-opacity"
                    style={{ backgroundColor: realm.accentColor }}
                  />

                  {/* Card Top: Header & Badges */}
                  <div className="space-y-5 relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[11px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full ${realm.badgeBg}`}>
                        {language === 'ml' ? realm.unitsCountMl : realm.unitsCountEn}
                      </span>
                      
                      <div 
                        className="w-12 h-12 rounded-2xl bg-[#070A14]/80 border border-white/10 flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-md"
                        style={{ boxShadow: `0 0 15px -3px ${realm.accentColor}40` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: realm.accentColor }} />
                      </div>
                    </div>

                    {/* Titles */}
                    <div>
                      <h3 className={`text-2xl sm:text-3xl font-black text-white group-hover:text-white transition-colors ${language === 'ml' ? 'font-malayalam' : ''}`}>
                        {language === 'ml' ? realm.titleMl : realm.titleEn}
                      </h3>
                      <p className="text-xs font-semibold text-indigo-300/80 mt-1">
                        {language === 'ml' ? realm.subtitleMl : realm.subtitleEn}
                      </p>
                    </div>

                    {/* Illustration Frame */}
                    <div className="w-full h-44 rounded-2xl bg-[#070A14]/90 border border-white/08 p-3 flex items-center justify-center overflow-hidden relative group-hover:border-white/20 transition-all shadow-inner">
                      <div className="w-full h-full flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300">
                        <SubjectIllustration2D subject={realm.id} className="w-full h-full" />
                      </div>
                    </div>

                    {/* Description */}
                    <p className={`text-xs sm:text-sm text-indigo-100/80 leading-relaxed ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {language === 'ml' ? realm.descMl : realm.descEn}
                    </p>

                    {/* Topic Tags */}
                    <div className="pt-1">
                      <span className="text-[10px] font-black uppercase tracking-wider text-indigo-300/60 block mb-2">
                        {language === 'ml' ? 'പ്രധാന അധ്യായങ്ങൾ:' : 'Core Chapters & Concepts:'}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {realm.topics.map((t, tidx) => (
                          <span 
                            key={tidx} 
                            className={`text-[10px] font-bold px-2.5 py-1 rounded-lg ${realm.tagColor}`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom CTA Button */}
                  <div className="pt-6 mt-6 border-t border-white/10 relative z-10">
                    <button
                      onClick={() => navigate(`/classroom?subject=${encodeURIComponent(realm.id)}`)}
                      className={`w-full flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl ${realm.btnBg} font-black text-sm transition-all group-hover:scale-[1.02] active:scale-95 cursor-pointer`}
                    >
                      <span>{language === 'ml' ? realm.btnTextMl : realm.btnTextEn}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ===================================================================
          3. SMARTBOARD LIVE INTERACTIVE CONSOLE PREVIEW
         =================================================================== */}
      <section className="relative z-10 w-full py-16 sm:py-20 border-t border-b border-violet-500/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: CALM_EASE }}
            className="bg-gradient-to-b from-[#121630] to-[#0B1020] rounded-4xl p-6 sm:p-10 lg:p-12 border border-violet-500/25 shadow-2xl relative overflow-hidden backdrop-blur-xl"
          >
            {/* Ambient Watermark */}
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
              <Compass className="w-80 h-80 text-cyan-400" />
            </div>

            {/* Console Header Bar */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-violet-500/20 relative z-10">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/40 text-xs font-black text-cyan-300 uppercase tracking-wider">
                  <Tv className="w-3.5 h-3.5" />
                  <span>{language === 'ml' ? 'സ്മാർട്ട്ബോർഡ് മാതൃക' : 'Smartboard Live Preview'}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white font-malayalam">
                  {language === 'ml' ? 'വരകളും രൂപങ്ങളും: കോണുകളും വൃത്തങ്ങളും' : 'Lines and Shapes: Corners & Curves'}
                </h3>
                <p className="text-sm font-semibold text-indigo-200/80">
                  Class 4 Mathematics • Unit 1 • SCERT Kerala Curriculum
                </p>
              </div>

              <div className="shrink-0">
                <button
                  onClick={() => navigate('/lesson/scert-std4-maths-ch1-lines-and-shapes')}
                  className="flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white font-black text-sm shadow-xl shadow-violet-950/80 transition-all hover:scale-105 active:scale-95 border border-cyan-400/40 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>{language === 'ml' ? 'ഈ പാഠം തുറക്കുക' : 'Launch Demo Lesson'}</span>
                </button>
              </div>
            </div>

            {/* 3 Interactive Progression Steps */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 relative z-10">
              
              {/* Step 1 */}
              <motion.div
                whileHover={{ y: -4 }}
                className="p-6 rounded-3xl bg-[#070A14]/70 border border-cyan-500/25 hover:border-cyan-400/60 shadow-sm space-y-3 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 rounded-2xl bg-cyan-950/80 text-cyan-300 flex items-center justify-center font-black border border-cyan-500/50 text-sm">
                    1
                  </span>
                  <Shapes className="w-4 h-4 text-cyan-300" />
                </div>
                <h4 className="font-extrabold text-white text-lg">
                  {language === 'ml' ? 'നിരീക്ഷണ ദൃശ്യങ്ങൾ' : 'Visual Manipulatives'}
                </h4>
                <p className="text-sm text-indigo-200/80 leading-relaxed">
                  {language === 'ml' 
                    ? 'കോണുകൾ, വൃത്തങ്ങൾ, സമചതുരങ്ങൾ എന്നിവ സ്പർശനത്തിലൂടെ പഠിക്കാവുന്ന ആകർഷകമായ 2D രൂപങ്ങൾ.'
                    : 'Interactive vector diagrams illustrating geometric corners, curves, and angles on smartboards.'}
                </p>
              </motion.div>

              {/* Step 2 */}
              <motion.div
                whileHover={{ y: -4 }}
                className="p-6 rounded-3xl bg-[#070A14]/70 border border-emerald-500/25 hover:border-emerald-400/60 shadow-sm space-y-3 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 rounded-2xl bg-emerald-950/80 text-emerald-300 flex items-center justify-center font-black border border-emerald-500/50 text-sm">
                    2
                  </span>
                  <Volume2 className="w-4 h-4 text-emerald-300" />
                </div>
                <h4 className="font-extrabold text-white text-lg">
                  {language === 'ml' ? 'ദ്വിഭാഷാ വിവരണം' : 'Dual Language Audio'}
                </h4>
                <p className="text-sm text-indigo-200/80 leading-relaxed">
                  {language === 'ml'
                    ? 'മലയാളത്തിലും ഇംഗ്ലീഷിലുമുള്ള വ്യക്തമായ ശബ്ദ വിവരണം ക്ലാസ്സിലെ എല്ലാ കുട്ടികൾക്കും ഒരുപോലെ മനസ്സിലാകുന്നു.'
                    : 'Clear spoken narration in English and Malayalam ensures effortless comprehension for all students.'}
                </p>
              </motion.div>

              {/* Step 3 */}
              <motion.div
                whileHover={{ y: -4 }}
                className="p-6 rounded-3xl bg-[#070A14]/70 border border-amber-500/25 hover:border-amber-400/60 shadow-sm space-y-3 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 rounded-2xl bg-amber-950/80 text-amber-300 flex items-center justify-center font-black border border-amber-500/50 text-sm">
                    3
                  </span>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                </div>
                <h4 className="font-extrabold text-white text-lg">
                  {language === 'ml' ? 'സ്മാർട്ട്ബോർഡ് ക്വിസ്' : 'Smartboard Quizzes'}
                </h4>
                <p className="text-sm text-indigo-200/80 leading-relaxed">
                  {language === 'ml'
                    ? 'കുട്ടികൾക്ക് സ്മാർട്ട്ബോർഡിൽ നേരിട്ടെത്തി ഉത്തരം തൊടാവുന്ന രസകരമായ ചോദ്യോത്തരങ്ങൾ.'
                    : 'Interactive multiple choice touch quizzes with instant celebratory confetti and positive audio.'}
                </p>
              </motion.div>

            </div>

          </motion.div>
        </div>
      </section>

      {/* ===================================================================
          4. CORE PEDAGOGICAL INNOVATIONS (WHY VAAYANA)
         =================================================================== */}
      <section className="relative z-10 w-full py-16 sm:py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-black uppercase tracking-wider text-violet-300 bg-[#121630] px-3.5 py-1.5 rounded-full border border-violet-500/30">
              {language === 'ml' ? 'പ്രത്യേകതകൾ' : 'Core Innovations'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              {language === 'ml' ? 'എന്തുകൊണ്ട് വായന (VAAYANA)?' : 'Why Vaayana in the Classroom?'}
            </h2>
            <p className="text-indigo-200/80 text-sm sm:text-base">
              {language === 'ml'
                ? 'കേരള സർക്കാർ സ്കൂളുകളിലെ നാലാം ക്ലാസ്സ് കുട്ടികൾക്കായി പ്രത്യേകം തയ്യാറാക്കിയ ദൃശ്യ സ്മാർട്ട്ബോർഡ് മാധ്യമം.'
                : 'Designed specifically with the physical reality of Kerala government primary classrooms in mind.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2, ease: CALM_EASE }}
                  className="bg-[#121630]/80 p-8 rounded-3xl border border-violet-500/20 shadow-xl hover:border-violet-400/50 transition-all flex flex-col justify-between backdrop-blur-md"
                >
                  <div className="space-y-4">
                    <div className={`w-14 h-14 rounded-2xl ${feat.accentBg} ${feat.accentColor} flex items-center justify-center shadow-md border`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className={`text-xl font-bold text-white ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {language === 'ml' ? feat.titleMl : feat.titleEn}
                    </h3>
                    <p className={`text-indigo-200/80 text-sm sm:text-base leading-relaxed ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {language === 'ml' ? feat.descMl : feat.descEn}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ===================================================================
          5. READY TO BEGIN BANNER & UPLOAD GATEWAY
         =================================================================== */}
      <section className="relative z-10 w-full py-16 pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-[#121630] via-[#171B38] to-[#121630] border border-violet-500/30 rounded-4xl p-8 sm:p-14 text-center space-y-6 shadow-2xl relative overflow-hidden backdrop-blur-xl"
          >
            <div className="max-w-2xl mx-auto space-y-4 relative z-10">
              <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                {language === 'ml' 
                  ? 'നിങ്ങളുടെ ക്ലാസ്സ് റൂം സ്മാർട്ട് ആക്കാൻ തയ്യാറാണോ?' 
                  : 'Ready to bring wonder into your classroom?'}
              </h3>
              <p className="text-indigo-200/80 text-base sm:text-lg">
                {language === 'ml'
                  ? 'പാഠപുസ്തകങ്ങൾ അപ്‌ലോഡ് ചെയ്ത് നിങ്ങളുടെ സ്വന്തം ഇന്ററാക്ടീവ് പാഠങ്ങൾ നിർമ്മിക്കാൻ ആരംഭിക്കുക.'
                  : 'Prepare interactive visual slides from your textbooks in minutes or launch pre-curated SCERT lessons.'}
              </p>
              
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white font-black text-base shadow-xl shadow-violet-950/80 transition-all hover:scale-105 active:scale-95 border border-cyan-400/40 cursor-pointer"
                >
                  <FileUp className="w-5 h-5 text-white" />
                  <span>{t('createLesson')}</span>
                </button>
                
                <Link
                  to="/classroom"
                  className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#070A14] hover:bg-[#121630] text-[#F1F4FF] font-bold text-base transition-all border border-violet-500/30 active:scale-95"
                >
                  <Presentation className="w-5 h-5 text-violet-300" />
                  <span>{language === 'ml' ? 'ക്ലാസ്സ് റൂം കാണുക' : 'Explore Classroom'}</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Upload Modal for Creating New Lessons */}
      <UploadModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onLessonCreated={(lesson) => navigate(`/lesson/${lesson.id}`)}
      />

    </div>
  );
};

export default LandingPage;
