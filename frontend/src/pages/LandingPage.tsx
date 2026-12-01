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
  BookOpen,
  Calculator,
  TreePine,
  Feather,
  Gamepad2,
  Play,
  FileUp,
  Volume2,
  Sparkles,
  Tv
} from 'lucide-react';
import { UploadModal } from '../components/UploadModal';
import { SubjectIllustration2D } from '../components/illustrations/SubjectIllustration2D';
import { HomepageDoodleCanvas } from '../components/illustrations/HomepageDoodleCanvas';
import { CALM_EASE, cardHoverMotion, buttonMotion } from '../animations/motionPresets';

export const LandingPage: React.FC = () => {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Subject Chapters Configuration (Distinct Editorial Identities within Unified System)
  const realms = [
    {
      id: 'Mathematics',
      eyebrowEn: '6 SCERT Chapters',
      eyebrowMl: '6 ഗണിത അധ്യായങ്ങൾ',
      titleEn: 'Mathematics',
      titleMl: 'ഗണിതം',
      subtitleEn: 'Geometry, abacus, elapsed time & currency',
      subtitleMl: 'രൂപങ്ങൾ, അബാക്കസ്, സമയം & ഇന്ത്യൻ കറൻസി',
      descEn: 'Explore 2D & 3D shapes, 4-digit place values, Roman numerals, analogue clocks, subtraction regrouping, and rupee transactions.',
      descMl: 'ജ്യാമിതി, 4-അക്ക സംഖ്യകളുടെ സ്ഥാനവില, ക്ലോക്കുകളും സമയവും, അബാക്കസ് കുറയ്ക്കലും നാണയക്കണക്കുകളും.',
      accentColor: '#E99A83',
      badgeBg: 'bg-[#FBE6DF] text-[#592316] border-[#E99A83]',
      cardHover: 'hover:border-[#E99A83]',
      ctaClass: 'bg-[#E99A83] hover:bg-[#EEA995] text-[#172D2A]',
      btnTextEn: 'Open Maths Chapters',
      btnTextMl: 'ഗണിത പാഠങ്ങൾ തുറക്കുക',
      icon: Calculator,
      topics: ['Lines & Shapes', 'Find the Relation', 'Number Wheel', 'Pairs to 1000', "It's Time!", 'Decreasing Numbers']
    },
    {
      id: 'Environmental Studies',
      eyebrowEn: '3 Exploration Units',
      eyebrowMl: '3 പരിസരപഠന അധ്യായങ്ങൾ',
      titleEn: 'Environmental Studies',
      titleMl: 'പരിസരപഠനം',
      subtitleEn: 'States of matter, sky & Kerala geography',
      subtitleMl: 'പദാർത്ഥാവസ്ഥകൾ, ആകാശവിസ്മയങ്ങൾ & കേരള ഭൂപ്രകൃതി',
      descEn: 'Investigate solids, liquids and gases, orbit the solar system and Moon phases, and navigate Kerala’s 44 rivers and backwaters.',
      descMl: 'ഖരം, ദ്രാവകം, വാതകം, സൗരയൂഥവും ചന്ദ്രക്കലകളും, ദിശകളും കേരളത്തിലെ 44 നദികളും കായലുകളും.',
      accentColor: '#9BC9AE',
      badgeBg: 'bg-[#E2F1E8] text-[#143326] border-[#9BC9AE]',
      cardHover: 'hover:border-[#9BC9AE]',
      ctaClass: 'bg-[#9BC9AE] hover:bg-[#ACD3BC] text-[#172D2A]',
      btnTextEn: 'Open EVS Modules',
      btnTextMl: 'പരിസരപഠനം തുറക്കുക',
      icon: TreePine,
      topics: ['Around Us in Different Forms', 'Marvels of the Sky', 'Directions & Homeland']
    },
    {
      id: 'English',
      eyebrowEn: 'Kalari Reading Studio',
      eyebrowMl: 'കളരി വായനാ വേദി',
      titleEn: 'English Reader',
      titleMl: 'ഇംഗ്ലീഷ് വായന',
      subtitleEn: 'Stories, poetry, phonics & echo reading',
      subtitleMl: 'കഥകൾ, കവിതകൾ, ഉച്ചാരണം & വായനാഭ്യാസം',
      descEn: 'Read section-by-section with model audio, echo and shadow reading modes, syllable phonics, and illustrated vocabulary cards.',
      descMl: 'കഥകളും കവിതകളും ചെറുഭാഗങ്ങളായി വായിക്കാനും ഉച്ചാരണം കേൾക്കാനും പുതിയ വാക്കുകൾ ചിത്രങ്ങളിലൂടെ പഠിക്കാനും.',
      accentColor: '#EBCB78',
      badgeBg: 'bg-[#FAF1D6] text-[#4A3809] border-[#EBCB78]',
      cardHover: 'hover:border-[#EBCB78]',
      ctaClass: 'bg-[#EBCB78] hover:bg-[#F0D58D] text-[#172D2A]',
      btnTextEn: 'Enter Kalari Studio',
      btnTextMl: 'കളരി വായന തുറക്കുക',
      icon: Feather,
      topics: ['The Seed of Truth', 'The Stone Soup', 'Being Healthy', 'Journey of the Raindrop']
    }
  ];

  const pillars = [
    {
      num: '01',
      icon: Tv,
      accent: 'text-[#EBCB78]',
      titleEn: 'Projector-First Clarity',
      titleMl: 'പ്രൊജക്ടർ വ്യക്തത',
      descEn: 'Designed for students reading from the back row—large contrast headings, calm green & ivory surfaces, zero visual glare.',
      descMl: 'ക്ലാസ്സിലെ പിന്നിലെ ബെഞ്ചിലിരിക്കുന്ന കുട്ടികൾക്കും വ്യക്തമായി കാണാവുന്ന വലിയ അക്ഷരങ്ങളും ശാന്തമായ നിറങ്ങളും.'
    },
    {
      num: '02',
      icon: Languages,
      accent: 'text-[#9BC9AE]',
      titleEn: 'Malayalam & English Together',
      titleMl: 'മലയാളവും ഇംഗ്ലീഷും ഒരുമിച്ച്',
      descEn: 'Bundled Noto Sans Malayalam, Lora, and Plus Jakarta Sans render identically across Ubuntu classrooms and Windows.',
      descMl: 'ഉബുണ്ടുവിലും വിൻഡോസിലും ഒരുപോലെ മനോഹരമായി തെളിയുന്ന മലയാളം-ഇംഗ്ലീഷ് ലിപി വിന്യാസം.'
    },
    {
      num: '03',
      icon: Gamepad2,
      accent: 'text-[#E99A83]',
      titleEn: 'Hands-On Classroom Tools',
      titleMl: 'പ്രവർത്തനാധിഷ്ഠിത പഠനം',
      descEn: 'Interactive abacus, clocks, currency shop, compass, solar system, and Kalari voice studio built right into each lesson.',
      descMl: 'അബാക്കസ്, ക്ലോക്ക്, കറൻസി, കോമ്പസ്, സൗരയൂഥം, കളരി വായനാ സഹായി എന്നിവ പാഠങ്ങൾക്കൊപ്പം.'
    },
    {
      num: '04',
      icon: ShieldCheck,
      accent: 'text-[#B9A4E8]',
      titleEn: '100% Offline & Private',
      titleMl: 'പൂർണ്ണ ഓഫ്‌ലൈൻ സുരക്ഷ',
      descEn: 'Runs locally with SQLite and IndexedDB—no internet dependency, no cloud AI, and no student logins required.',
      descMl: 'ഇന്റർനെറ്റോ ക്ലൗഡ് സേവനങ്ങളോ ഇല്ലാതെ കമ്പ്യൂട്ടറിൽ പൂർണ്ണമായും ഓഫ്‌ലൈനായി പ്രവർത്തിക്കുന്നു.'
    }
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#172D2A] text-[#F4EEDC] overflow-hidden">
      {/* Subtle Storybook Margin Doodles */}
      <HomepageDoodleCanvas />

      {/* ===================================================================
          1. EDITORIAL HERO SECTION
         =================================================================== */}
      <section className="relative z-10 w-full border-b border-[#31544C]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-12 pb-16 lg:pt-20 lg:pb-24">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Heritage Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: CALM_EASE }}
              className="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-2 rounded-full bg-[#203B35] border border-[#31544C] text-xs sm:text-sm font-semibold text-[#F4EEDC]"
            >
              <span className="w-2 h-2 rounded-full bg-[#EBCB78]" />
              <span className="font-malayalam font-bold">
                {language === 'ml' ? 'എ.എൽ.പി. സ്കൂൾ കൂട്ടാല' : 'A.L.P. School Koottala'}
              </span>
              <span className="text-[#9BC9AE]">•</span>
              <span className="text-[#C5C9C3]">Palakkad, Kerala</span>
              <span className="text-[#9BC9AE] hidden sm:inline">•</span>
              <span className="text-[#EBCB78] hidden sm:inline font-bold">
                {language === 'ml' ? 'നാലാം ക്ലാസ്സ് പാഠശാല' : 'Class 4 Classroom Edition'}
              </span>
            </motion.div>

            {/* Editorial Serif + Italic Headline */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: CALM_EASE }}
              className="space-y-5"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold tracking-tight text-[#F4EEDC] leading-[1.14]">
                {language === 'ml' ? (
                  <>
                    നാലാം ക്ലാസ്സ് പാഠപുസ്തകങ്ങൾ{' '}
                    <span className="text-[#EBCB78] font-malayalam font-bold">
                      കണ്ണഞ്ചിപ്പിക്കുന്ന
                    </span>{' '}
                    <br className="hidden sm:inline" />
                    ക്ലാസ്സ്‌റൂം അനുഭവങ്ങളാകുന്നു.
                  </>
                ) : (
                  <>
                    Every textbook chapter,{' '}
                    <span className="italic font-normal text-[#EBCB78]">thoughtfully staged</span>
                    <br className="hidden sm:inline" /> for the classroom projector.
                  </>
                )}
              </h1>

              <p className={`text-base sm:text-xl text-[#C5C9C3] leading-relaxed max-w-2xl mx-auto ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {language === 'ml'
                  ? 'പ്രൊജക്ടറിലും ക്ലാസ്സ്‌റൂം സ്ക്രീനുകളിലും കുട്ടികൾക്ക് വ്യക്തമായി കാണാനും വായിക്കാനും സംവേദനാത്മക ഉപകരണങ്ങളിലൂടെ പഠിക്കാനും തയ്യാറാക്കിയ ഓഫ്‌ലൈൻ വേദി.'
                  : 'An offline classroom storybook and interactive manipulative suite built for Kerala government primary schools—clear on any projector, natural in Malayalam and English.'}
              </p>
            </motion.div>

            {/* Focused Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: CALM_EASE }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
            >
              <motion.div {...buttonMotion} className="w-full sm:w-auto">
                <Link
                  to="/classroom"
                  className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 min-h-[54px] rounded-xl bg-[#F4EEDC] hover:bg-[#EAE2CC] text-[#172D2A] font-extrabold text-base border border-[#CFC6B0] transition-colors group"
                >
                  <Presentation className="w-5 h-5 text-[#203B35]" />
                  <span className={language === 'ml' ? 'font-malayalam' : ''}>
                    {language === 'ml' ? 'ക്ലാസ്സ്‌റൂം തുറക്കുക' : 'Enter Classroom'}
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>

              <motion.div {...buttonMotion} className="w-full sm:w-auto">
                <Link
                  to="/teacher"
                  className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 min-h-[54px] rounded-xl bg-[#203B35] hover:bg-[#264740] text-[#F4EEDC] border border-[#3D695F] font-bold text-base transition-colors"
                >
                  <GraduationCap className="w-5 h-5 text-[#B9A4E8]" />
                  <span className={language === 'ml' ? 'font-malayalam' : ''}>
                    {language === 'ml' ? 'അധ്യാപക വേദി' : 'Teacher Studio'}
                  </span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Quick Chapter Bookmark Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.24, ease: CALM_EASE }}
              className="pt-2 flex flex-wrap items-center justify-center gap-3 text-sm"
            >
              <div className="inline-flex flex-wrap items-center justify-center gap-3 px-4 py-2.5 rounded-xl bg-[#20252C] border border-[#3D4652] text-[#C5C9C3]">
                <span className="flex items-center gap-1.5 text-[#EBCB78] font-bold">
                  <Sparkles className="w-4 h-4" />
                  <span>{language === 'ml' ? 'തുടങ്ങാൻ എളുപ്പം:' : 'Quick Launch:'}</span>
                </span>
                <button
                  onClick={() => navigate('/lesson/scert-std4-maths-ch1-lines-and-shapes')}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#2B323B] hover:bg-[#353D48] text-[#F4EEDC] font-semibold border border-[#3D4652] transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 text-[#E99A83]" />
                  <span>{language === 'ml' ? 'വരകളും രൂപങ്ങളും' : 'Lines & Shapes'}</span>
                </button>
                <button
                  onClick={() => navigate('/lesson/scert-std4-english-delightful-bites-the-stone-soup')}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#2B323B] hover:bg-[#353D48] text-[#F4EEDC] font-semibold border border-[#3D4652] transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#EBCB78]" />
                  <span>{language === 'ml' ? 'ദി സ്റ്റോൺ സൂപ്പ്' : 'The Stone Soup'}</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Editorial Warm Paper Feature Spread */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: CALM_EASE }}
            className="mt-12 lg:mt-16 bg-[#F4EEDC] text-[#172D2A] rounded-2xl border border-[#CFC6B0] shadow-paper overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EAE2CC] border border-[#CFC6B0] text-xs font-bold uppercase tracking-wider text-[#4A5954]">
                  <Volume2 className="w-3.5 h-3.5 text-[#203B35]" />
                  <span>{language === 'ml' ? 'വായന + ദൃശ്യപഠനം' : 'Storybook Page & Projector Board'}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#172D2A] leading-snug">
                  {language === 'ml'
                    ? 'വായിക്കുമ്പോൾ ശ്രദ്ധ തെറ്റാത്ത വൃത്തിയുള്ള ഇളംനിറത്തിലുള്ള പേജുകൾ.'
                    : 'Calm warm-paper reading sheets inside a restful forest-green classroom shell.'}
                </h2>
                <p className={`text-sm sm:text-base text-[#4A5954] leading-relaxed ${language === 'ml' ? 'font-malayalam' : ''}`}>
                  {language === 'ml'
                    ? 'ഇംഗ്ലീഷ് കഥകളും കവിതകളും വലിയ അക്ഷരങ്ങളിൽ, പ്രയാസമുള്ള വാക്കുകളുടെ ഉച്ചാരണവും മലയാളം അർത്ഥവും സഹിതം ഒറ്റ ക്ലിക്കിൽ.'
                    : 'Built for whole-class reading from the front projector: paragraph-by-paragraph focus, tap-to-pronounce difficult words, and instant Malayalam translations.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <span className="px-3.5 py-1.5 rounded-lg bg-[#FBE6DF] border border-[#E99A83] text-[#592316] text-xs sm:text-sm font-bold">
                  6 Maths Units
                </span>
                <span className="px-3.5 py-1.5 rounded-lg bg-[#E2F1E8] border border-[#9BC9AE] text-[#143326] text-xs sm:text-sm font-bold">
                  3 EVS Explorers
                </span>
                <span className="px-3.5 py-1.5 rounded-lg bg-[#FAF1D6] border border-[#EBCB78] text-[#4A3809] text-xs sm:text-sm font-bold">
                  4 Kalari Readers
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#EAE2CC] border-t lg:border-t-0 lg:border-l border-[#CFC6B0] p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div className="bg-[#203B35] rounded-xl border border-[#31544C] p-4 flex items-center justify-center h-44">
                <SubjectIllustration2D subject="English" className="w-full h-full" />
              </div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#4A5954]">
                    {language === 'ml' ? 'ഇന്നത്തെ വായന' : 'Kalari Spotlight'}
                  </p>
                  <p className="font-serif font-semibold text-lg text-[#172D2A]">
                    Journey of the Raindrop
                  </p>
                </div>
                <button
                  onClick={() => navigate('/lesson/scert-std4-english-melody-of-rain-journey-of-the-raindrop')}
                  className="px-4 min-h-[42px] rounded-lg bg-[#172D2A] hover:bg-[#203B35] text-[#F4EEDC] text-xs sm:text-sm font-bold transition-colors cursor-pointer shrink-0"
                >
                  Open Reader →
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================================================================
          2. SUBJECT DIRECTORY (3 DISTINCT EDITORIAL CARDS)
         =================================================================== */}
      <section className="relative z-10 w-full py-16 lg:py-24 border-b border-[#31544C]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#9BC9AE]">
              {language === 'ml' ? 'ക്ലാസ്സ് 4 വിഷയങ്ങൾ' : 'Kerala SCERT Class 4'}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-[#F4EEDC] tracking-tight">
              {language === 'ml' ? 'നിങ്ങളുടെ വിഷയം തിരഞ്ഞെടുക്കുക' : 'Three subjects, one calm classroom studio.'}
            </h2>
            <p className={`text-base sm:text-lg text-[#C5C9C3] leading-relaxed ${language === 'ml' ? 'font-malayalam' : ''}`}>
              {language === 'ml'
                ? 'ഓരോ വിഷയത്തിനും അനുയോജ്യമായ കളിക്കളങ്ങളും ദൃശ്യപാഠങ്ങളും വായനാ വേദിയും.'
                : 'Each subject keeps its own tactile personality while sharing clear projector legibility and offline reliability.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {realms.map((realm, idx) => {
              const Icon = realm.icon;
              return (
                <motion.div
                  key={realm.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08, ease: CALM_EASE }}
                  {...cardHoverMotion}
                  className={`bg-[#203B35] rounded-2xl border border-[#31544C] ${realm.cardHover} shadow-darkCard flex flex-col justify-between p-6 sm:p-7 transition-colors`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className={`text-xs font-bold px-3 py-1 rounded-md border ${realm.badgeBg}`}>
                        {language === 'ml' ? realm.eyebrowMl : realm.eyebrowEn}
                      </span>
                      <div className="w-11 h-11 rounded-xl bg-[#172D2A] border border-[#31544C] flex items-center justify-center">
                        <Icon className="w-5 h-5" style={{ color: realm.accentColor }} />
                      </div>
                    </div>

                    <div>
                      <h3 className={`text-2xl sm:text-3xl font-serif font-semibold text-[#F4EEDC] ${language === 'ml' ? 'font-malayalam' : ''}`}>
                        {language === 'ml' ? realm.titleMl : realm.titleEn}
                      </h3>
                      <p className="text-sm font-medium text-[#C5C9C3] mt-1">
                        {language === 'ml' ? realm.subtitleMl : realm.subtitleEn}
                      </p>
                    </div>

                    <div className="w-full h-44 rounded-xl bg-[#F4EEDC] border border-[#CFC6B0] p-3 flex items-center justify-center overflow-hidden">
                      <SubjectIllustration2D subject={realm.id} className="w-full h-full" />
                    </div>

                    <p className={`text-sm sm:text-base text-[#C5C9C3] leading-relaxed ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {language === 'ml' ? realm.descMl : realm.descEn}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {realm.topics.map((topic, tidx) => (
                        <span
                          key={tidx}
                          className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#172D2A] text-[#F4EEDC] border border-[#31544C]"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#31544C]">
                    <button
                      onClick={() => navigate(`/classroom?subject=${encodeURIComponent(realm.id)}`)}
                      className={`w-full flex items-center justify-center gap-2 px-5 min-h-[48px] rounded-xl font-extrabold text-sm sm:text-base transition-colors cursor-pointer ${realm.ctaClass}`}
                    >
                      <span className={language === 'ml' ? 'font-malayalam' : ''}>
                        {language === 'ml' ? realm.btnTextMl : realm.btnTextEn}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================
          3. EDITORIAL PEDAGOGICAL PILLARS
         =================================================================== */}
      <section className="relative z-10 w-full py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#B9A4E8]">
                {language === 'ml' ? 'പ്രത്യേകതകൾ' : 'Crafted for School Realities'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#F4EEDC] leading-tight">
                {language === 'ml'
                  ? 'കേരളത്തിലെ പൊതുവിദ്യാലയങ്ങൾക്കായി.'
                  : 'Designed around real classrooms, projectors, and Ubuntu desktops.'}
              </h2>
              <p className={`text-base text-[#C5C9C3] leading-relaxed ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {language === 'ml'
                  ? 'സങ്കീർണ്ണതകളില്ലാതെ അധ്യാപകർക്കും കുട്ടികൾക്കും ഒരുപോലെ ഉപയോഗിക്കാൻ കഴിയുന്ന വിധം ക്രമീകരിച്ചിരിക്കുന്നു.'
                  : 'No internet accounts, no cloud latency, and no visual clutter—just clear chapters teachers can open in seconds.'}
              </p>

              <div className="pt-3 flex flex-wrap gap-3">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 min-h-[48px] rounded-xl bg-[#B9A4E8] hover:bg-[#C8B6F0] text-[#172D2A] font-extrabold text-sm sm:text-base transition-colors cursor-pointer"
                >
                  <FileUp className="w-4 h-4" />
                  <span>{t('createLesson')}</span>
                </button>
                <Link
                  to="/library"
                  className="inline-flex items-center gap-2 px-6 min-h-[48px] rounded-xl bg-[#20252C] hover:bg-[#2B323B] text-[#F4EEDC] border border-[#3D4652] font-bold text-sm sm:text-base transition-colors"
                >
                  <span>{language === 'ml' ? 'ലൈബ്രറി കാണുക' : 'Browse Library'}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {pillars.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.num}
                    className="bg-[#20252C] border border-[#3D4652] rounded-2xl p-6 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#C5C9C3]">{item.num}</span>
                      <Icon className={`w-5 h-5 ${item.accent}`} />
                    </div>
                    <h3 className={`text-lg sm:text-xl font-serif font-semibold text-[#F4EEDC] ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {language === 'ml' ? item.titleMl : item.titleEn}
                    </h3>
                    <p className={`text-sm text-[#C5C9C3] leading-relaxed ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {language === 'ml' ? item.descMl : item.descEn}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <UploadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onLessonCreated={(lesson) => navigate(`/lesson/${lesson.id}`)}
      />
    </div>
  );
};

export default LandingPage;
