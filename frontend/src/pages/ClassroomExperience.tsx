import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { getAllLessons, isUnwantedChapter } from '../services/storage';
import { Lesson } from '../types';
import { ChapterIllustration2D } from '../components/illustrations/ChapterIllustration2D';
import { CALM_EASE } from '../animations/motionPresets';
import { FractionPlayground } from '../components/activities/FractionPlayground';
import { MultiplicationVisualizer } from '../components/activities/MultiplicationVisualizer';
import { ShapeExplorer } from '../components/activities/ShapeExplorer';
import { Geoboard } from '../components/activities/Geoboard';
import { ThreeDShapeViewer } from '../components/activities/ThreeDShapeViewer';
import { TangramPuzzle } from '../components/activities/TangramPuzzle';
import { AbacusSimulator } from '../components/activities/AbacusSimulator';
import { TotoCarIntro } from '../components/activities/TotoCarIntro';
import { VehicleMatchingGame } from '../components/activities/VehicleMatchingGame';
import { InteractiveClock } from '../components/activities/InteractiveClock';
import { DwaniDoorChallenge } from '../components/activities/DwaniDoorChallenge';
import { WaysToAddVisualizer } from '../components/activities/WaysToAddVisualizer';
import { GirlsRaceActivity } from '../components/activities/GirlsRaceActivity';
import { WaterLeakSimulation } from '../components/activities/WaterLeakSimulation';
import { CalendarMathematics } from '../components/activities/CalendarMathematics';
import { AbacusSubtraction } from '../components/activities/AbacusSubtraction';
import { WrittenSubtractionBoard } from '../components/activities/WrittenSubtractionBoard';
import { IndianCurrencyExplorer } from '../components/activities/IndianCurrencyExplorer';
import { SolidLiquidGasClassifier } from '../components/activities/SolidLiquidGasClassifier';
import { LiquidShapeExplorer } from '../components/activities/LiquidShapeExplorer';
import { HeatingCoolingSimulator } from '../components/activities/HeatingCoolingSimulator';
import { AirOccupiesSpaceDemo } from '../components/activities/AirOccupiesSpaceDemo';
import { SolarSystemSimulator } from '../components/activities/SolarSystemSimulator';
import { RotationRevolutionSimulator } from '../components/activities/RotationRevolutionSimulator';
import { MoonPhasesSimulator } from '../components/activities/MoonPhasesSimulator';
import { MoonExplorationViewer } from '../components/activities/MoonExplorationViewer';
import { DirectionCompassActivity } from '../components/activities/DirectionCompassActivity';
import { VillageNavigationMap } from '../components/activities/VillageNavigationMap';
import { MagneticCompassDemo } from '../components/activities/MagneticCompassDemo';
import { MapSymbolsExplorer } from '../components/activities/MapSymbolsExplorer';
import { KeralaGeographyExplorer } from '../components/activities/KeralaGeographyExplorer';
import { BackwatersExplorer } from '../components/activities/BackwatersExplorer';
import { EducationalVideo } from '../components/EducationalVideo';
import { ChapterTransition } from '../components/animations/ChapterTransition';
import { SoundControl } from '../components/SoundControl';
import {
  Sparkles,
  Tv,
  BookOpen,
  Maximize2,
  Minimize2,
  TreePine,
  Compass,
  Calculator,
  ArrowRight,
  PieChart,
  Gamepad2,
  CloudRain,
  X,
  Play,
  Clock,
  Plane,
  Layers,
  Orbit,
  Sun,
  Droplet,
  GraduationCap,
  Mic
} from 'lucide-react';

export const ClassroomExperience: React.FC = () => {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  // Primary section defaults to 'subjects'
  const [activeTab, setActiveTab] = useState<'subjects' | 'playgrounds'>('subjects');
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [activeSubject, setActiveSubject] = useState<string>('all');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeModalActivity, setActiveModalActivity] = useState<string | null>(null);
  const [isChapterPreviewOpen, setIsChapterPreviewOpen] = useState(false);

  useEffect(() => {
    getAllLessons().then((loaded) => {
      setLessons(loaded.filter(l => !isUnwantedChapter(l)));
    });
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const subj = params.get('subject');
    const tab = params.get('tab');
    if (tab === 'playgrounds' || tab === 'subjects') {
      setActiveTab(tab);
    } else if (subj) {
      setActiveSubject(subj);
      setActiveTab('subjects');
    }
  }, [location.search]);

  useEffect(() => {
    if (activeModalActivity || isChapterPreviewOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [activeModalActivity, isChapterPreviewOpen]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => { });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => { });
      setIsFullscreen(false);
    }
  };

  const subjectPills = [
    {
      id: 'all',
      titleEn: 'All Subjects',
      titleMl: 'എല്ലാ വിഷയങ്ങളും',
      icon: Layers,
      activeClass: 'bg-[#F4EEDC] text-[#172D2A] border-[#CFC6B0]'
    },
    {
      id: 'Mathematics',
      titleEn: 'Mathematics',
      titleMl: 'ഗണിതം (ക്ലാസ്സ് 4)',
      icon: Calculator,
      activeClass: 'bg-[#E99A83] text-[#172D2A] border-[#E99A83]'
    },
    {
      id: 'Environmental Studies',
      titleEn: 'Environmental Studies (EVS)',
      titleMl: 'പരിസരപഠനം (ക്ലാസ്സ് 4)',
      icon: TreePine,
      activeClass: 'bg-[#9BC9AE] text-[#172D2A] border-[#9BC9AE]'
    },
    {
      id: 'English',
      titleEn: 'English',
      titleMl: 'ഇംഗ്ലീഷ് (ക്ലാസ്സ് 4)',
      icon: BookOpen,
      activeClass: 'bg-[#EBCB78] text-[#172D2A] border-[#EBCB78]'
    },
  ];

  const filteredLessons = lessons.filter(l =>
    !isUnwantedChapter(l) &&
    l.approvalStatus !== 'draft' &&
    (activeSubject === 'all' || l.subject === activeSubject)
  );

  /**
   * Title and metadata helper for playground activities
   */
  const getActivityMeta = (id: string | null) => {
    switch (id) {
      case 'shapes':
        return { titleEn: 'Lines, Shapes & 3D Solids', titleMl: 'വരകളും രൂപങ്ങളും (ദ്വിമാന-ത്രിമാന രൂപങ്ങൾ)', tag: 'Maths • Ch 1' };
      case 'geoboard':
        return { titleEn: 'Digital Geoboard Simulation', titleMl: 'ജിയോബോർഡ് കളിക്കളം', tag: 'Maths • Ch 1' };
      case 'abacus':
        return { titleEn: 'Abacus Simulator (Place Values to 1000)', titleMl: 'അബാക്കസ് സിമുലേറ്റർ (സ്ഥാനവില)', tag: 'Maths • Ch 2' };
      case 'clock':
        return { titleEn: 'Interactive Clock (Hands & Digital Time)', titleMl: 'സംവേദനാത്മക ഘടികാരം', tag: 'Maths • Ch 3' };
      case 'dwani_door':
        return { titleEn: "Dwani's Magic Door (Pairs to 1000)", titleMl: 'ധ്വനിയുടെ മാന്ത്രിക വാതിൽ (1000 കൂട്ടുകൾ)', tag: 'Maths • Ch 4' };
      case 'fraction':
        return { titleEn: 'Fraction Playground (Equal Parts)', titleMl: 'ഭിന്നസംഖ്യ കളിക്കളം', tag: 'Maths' };
      case 'multiplication':
        return { titleEn: 'Multiplication Visualizer (Arrays & Groups)', titleMl: 'ഗുണന സഹായി (പട്ടിക)', tag: 'Maths' };
      case 'evs_states_classifier':
        return { titleEn: 'States of Matter Classifier', titleMl: 'ഖരമോ, ദ്രാവകമോ, വാതകമോ?', tag: 'EVS • Ch 1' };
      case 'evs_solar_system':
        return { titleEn: 'Solar System 3D Explorer', titleMl: 'സൗരയൂഥ പര്യവേക്ഷണം', tag: 'EVS • Ch 2' };
      case 'evs_kerala_geography':
        return { titleEn: 'Kerala Rivers & Waters', titleMl: 'കേരളത്തിലെ നദികളും കായലുകളും', tag: 'EVS • Ch 3' };
      case 'evs_direction_compass':
        return { titleEn: 'Direction Compass Rose Challenge', titleMl: 'ദിശാ കോമ്പസ് പര്യവേക്ഷണം', tag: 'EVS • Ch 3' };
      default:
        return { titleEn: 'Interactive Learning Playground', titleMl: 'സംവേദനാത്മക പഠന കളിക്കളം', tag: 'Smartboard' };
    }
  };

  /**
   * Reusable Interactive Playgrounds Section
   */
  const renderPlaygroundsSection = () => (
    <div className="space-y-10">
      {/* Section A: Mathematics Playgrounds */}
      <div className="space-y-4">
        <div className="flex items-center gap-3 px-1">
          <div className="w-9 h-9 rounded-xl bg-[#FBE6DF] text-[#592316] border border-[#E99A83] flex items-center justify-center font-bold">
            <Calculator className="w-5 h-5" />
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-semibold text-[#F4EEDC]">
            {language === 'ml' ? 'ഗണിത സംവേദനാത്മക കളിക്കളങ്ങൾ' : 'Mathematics Playgrounds & Manipulatives'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              id: 'shapes',
              icon: PieChart,
              tag: 'Maths • Ch 1',
              titleMl: 'വരകളും രൂപങ്ങളും',
              titleEn: 'Lines & Shapes Explorer',
              descMl: 'വൃത്തം, ത്രികോണം, ചതുരം, ജിയോബോർഡ്, 3D രൂപങ്ങൾ.',
              descEn: 'Circles, triangles, rectangles, digital geoboard & 3D solids.',
              ctaMl: 'തുടങ്ങുക ➔',
              ctaEn: 'Play Activity ➔'
            },
            {
              id: 'abacus',
              icon: Calculator,
              tag: 'Maths • Ch 2',
              titleMl: 'അബാക്കസ് സിമുലേറ്റർ (Open Abacus)',
              titleEn: 'Open Abacus (Simulator)',
              descMl: 'ആയിരങ്ങൾ, നൂറുകൾ, പത്തുകൾ, ഒന്നുകൾ മണികൾ നിരത്തി 1000 വരെയുള്ള സ്ഥാനവില.',
              descEn: 'Interactive 4-column abacus with movable beads up to 1000.',
              ctaMl: 'അബാക്കസ് തുറക്കുക ➔',
              ctaEn: 'Open Abacus ➔'
            },
            {
              id: 'clock',
              icon: Clock,
              tag: 'Maths • Ch 3',
              titleMl: 'ഘടികാരം (Open Interactive Clock)',
              titleEn: 'Open Interactive Clock',
              descMl: 'മണിക്കൂർ, മിനിറ്റ് സൂചികൾ തിരിച്ച് ഡിജിറ്റൽ സമയവും മലയാള സമയ പ്രയോഗങ്ങളും.',
              descEn: 'Drag clock hands 1-12 with live synchronized digital time.',
              ctaMl: 'ക്ലോക്ക് തുറക്കുക ➔',
              ctaEn: 'Open Interactive Clock ➔'
            },
            {
              id: 'dwani_door',
              icon: CloudRain,
              tag: 'Maths • Ch 4',
              titleMl: 'ധ്വനിയുടെ മാന്ത്രിക വാതിൽ',
              titleEn: "Dwani's Magic Door",
              descMl: 'കൂട്ടുമ്പോൾ 1000 ആകുന്ന സംഖ്യാ ജോടികൾ കൊണ്ട് വാതിൽ തുറക്കാം.',
              descEn: 'Unlock the magical temple door with pairs summing to 1000.',
              ctaMl: 'തുടങ്ങുക ➔',
              ctaEn: 'Play Activity ➔'
            }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => setActiveModalActivity(item.id)}
                className="text-left p-5 rounded-2xl bg-[#20252C] border border-[#3D4652] hover:border-[#E99A83] cursor-pointer flex flex-col justify-between group transition-colors"
              >
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#2B323B] text-[#E99A83] border border-[#3D4652] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#592316] bg-[#FBE6DF] border border-[#E99A83] px-2.5 py-0.5 rounded-md inline-block">
                      {item.tag}
                    </span>
                    <h3 className={`text-lg font-bold text-[#F4EEDC] group-hover:text-[#E99A83] transition-colors mt-2 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {language === 'ml' ? item.titleMl : item.titleEn}
                    </h3>
                    <p className="text-sm text-[#C5C9C3] mt-1 leading-relaxed line-clamp-2">
                      {language === 'ml' ? item.descMl : item.descEn}
                    </p>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between text-xs sm:text-sm font-bold text-[#E99A83] border-t border-[#3D4652] mt-4">
                  <span>{language === 'ml' ? item.ctaMl : item.ctaEn}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section B: Environmental Studies (EVS) Playgrounds */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center gap-3 px-1">
          <div className="w-9 h-9 rounded-xl bg-[#E2F1E8] text-[#143326] border border-[#9BC9AE] flex items-center justify-center font-bold">
            <TreePine className="w-5 h-5" />
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-semibold text-[#F4EEDC]">
            {language === 'ml' ? 'പരിസരപഠന ശാസ്ത്ര പരീക്ഷണശാല' : 'Environmental Studies (EVS) Explorers'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              id: 'evs_states_classifier',
              emoji: '🧊',
              tag: 'EVS • Ch 1',
              titleMl: 'ഖരമോ, ദ്രാവകമോ, വാതകമോ?',
              titleEn: 'Solid, Liquid or Gas?',
              descMl: 'നിത്യജീവിതത്തിലെ വസ്തുക്കളെ അവസ്ഥ അനുസരിച്ച് തരംതിരിക്കാം.',
              descEn: 'Interactive drag-and-drop states of matter classifier for Grade 4.',
              ctaMl: 'തുടങ്ങുക ➔',
              ctaEn: 'Play Activity ➔'
            },
            {
              id: 'evs_solar_system',
              emoji: '🪐',
              tag: 'EVS • Ch 2',
              titleMl: 'സൗരയൂഥ പര്യവേക്ഷണം',
              titleEn: 'Solar System 3D Explorer',
              descMl: 'സൂര്യനും 8 ഗ്രഹങ്ങളും ഉപഗ്രഹങ്ങളും അവയുടെ ഭ്രമണപഥങ്ങളും.',
              descEn: 'Orbiting planets, comparative sizes, and distance from the Sun.',
              ctaMl: 'സൗരയൂഥം തുറക്കുക ➔',
              ctaEn: 'Explore Planets ➔'
            },
            {
              id: 'evs_kerala_geography',
              emoji: '🗺️',
              tag: 'EVS • Ch 3',
              titleMl: 'കേരളത്തിലെ നദികളും കായലുകളും',
              titleEn: 'Kerala Rivers & Waters',
              descMl: 'പെരിയാർ, ഭാരതപ്പുഴ തുടങ്ങിയ 44 നദികളും കായലുകളും.',
              descEn: 'Interactive geography exploration of 44 rivers and backwaters.',
              ctaMl: 'ഭൂപടം തുറക്കുക ➔',
              ctaEn: 'Explore Rivers ➔'
            }
          ].map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setActiveModalActivity(item.id)}
              className="text-left p-5 rounded-2xl bg-[#20252C] border border-[#3D4652] hover:border-[#9BC9AE] cursor-pointer flex flex-col justify-between group transition-colors"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-[#2B323B] border border-[#3D4652] flex items-center justify-center text-xl">
                  {item.emoji}
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#143326] bg-[#E2F1E8] border border-[#9BC9AE] px-2.5 py-0.5 rounded-md inline-block">
                    {item.tag}
                  </span>
                  <h3 className={`text-lg font-bold text-[#F4EEDC] group-hover:text-[#9BC9AE] transition-colors mt-2 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                    {language === 'ml' ? item.titleMl : item.titleEn}
                  </h3>
                  <p className="text-sm text-[#C5C9C3] mt-1 leading-relaxed line-clamp-2">
                    {language === 'ml' ? item.descMl : item.descEn}
                  </p>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between text-xs sm:text-sm font-bold text-[#9BC9AE] border-t border-[#3D4652] mt-4">
                <span>{language === 'ml' ? item.ctaMl : item.ctaEn}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 py-4 sm:py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Top Classroom Command Header */}
      <div className="bg-[#20252C] border border-[#3D4652] p-5 sm:p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#203B35] text-[#EBCB78] border border-[#31544C] flex items-center justify-center shrink-0">
            <Orbit className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-serif font-semibold text-[#F4EEDC] tracking-tight flex items-center gap-2.5">
              <span className={language === 'ml' ? 'font-malayalam font-bold' : ''}>
                {language === 'ml' ? 'ക്ലാസ്സ്‌റൂം ഹബ്ബ്' : 'Classroom Hub'}
              </span>
              <span className="w-2 h-2 rounded-full bg-[#9BC9AE]" />
            </h1>
            <p className="text-sm text-[#C5C9C3] font-medium">
              {language === 'ml' ? 'കേരള സിലബസ് നാലാം ക്ലാസ്സ് പാഠങ്ങൾ' : 'Kerala SCERT Class 4 Subjects & Interactive Activities'}
            </p>
          </div>
        </div>

        {/* Audio Controls, Celebration Preview & Fullscreen */}
        <div className="flex flex-wrap items-center gap-2.5 self-end sm:self-auto">
          <button
            onClick={() => setIsChapterPreviewOpen(true)}
            className="flex items-center gap-2 px-4 min-h-[44px] rounded-xl bg-[#2B323B] hover:bg-[#353D48] text-[#F4EEDC] border border-[#3D4652] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
            title="Preview Chapter Completion Airplane Animation"
          >
            <Plane className="w-4 h-4 text-[#EBCB78]" />
            <span className="hidden md:inline">
              {language === 'ml' ? 'വിമാനം കാണുക' : 'Flight Preview'}
            </span>
          </button>

          <SoundControl />

          <button
            onClick={toggleFullscreen}
            className="flex items-center gap-2 px-4 min-h-[44px] rounded-xl bg-[#2B323B] hover:bg-[#353D48] border border-[#3D4652] text-[#F4EEDC] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4 text-[#9BC9AE]" /> : <Maximize2 className="w-4 h-4 text-[#9BC9AE]" />}
            <span className="hidden sm:inline">
              {isFullscreen ? t('exitFullscreen') : t('fullscreen')}
            </span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          THE DUAL SECTION SELECTOR (Subjects is Primary & First) - Hidden on English
         ========================================================================= */}
      {activeSubject !== 'English' && (
        <div className="grid grid-cols-2 gap-2 p-1.5 bg-[#20252C] border border-[#3D4652] rounded-xl">
          <button
            onClick={() => setActiveTab('subjects')}
            className={`flex items-center justify-center gap-2.5 min-h-[48px] px-4 rounded-lg font-bold text-sm sm:text-base transition-colors cursor-pointer ${activeTab === 'subjects'
              ? 'bg-[#B9A4E8] text-[#172D2A]'
              : 'text-[#C5C9C3] hover:text-[#F4EEDC] hover:bg-[#2B323B]'
              }`}
          >
            <BookOpen className={`w-5 h-5 ${activeTab === 'subjects' ? 'text-[#172D2A]' : 'text-[#EBCB78]'}`} />
            <span className={language === 'ml' ? 'font-malayalam' : ''}>
              {language === 'ml' ? '1. പാഠപുസ്തക വിഷയങ്ങൾ (Subjects)' : '1. Subjects & Chapters'}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('playgrounds')}
            className={`flex items-center justify-center gap-2.5 min-h-[48px] px-4 rounded-lg font-bold text-sm sm:text-base transition-colors cursor-pointer ${activeTab === 'playgrounds'
              ? 'bg-[#B9A4E8] text-[#172D2A]'
              : 'text-[#C5C9C3] hover:text-[#F4EEDC] hover:bg-[#2B323B]'
              }`}
          >
            <Gamepad2 className={`w-5 h-5 ${activeTab === 'playgrounds' ? 'text-[#172D2A]' : 'text-[#9BC9AE]'}`} />
            <span className={language === 'ml' ? 'font-malayalam' : ''}>
              {language === 'ml' ? '2. കളിക്കളങ്ങൾ (Playgrounds)' : '2. Interactive Playgrounds'}
            </span>
          </button>
        </div>
      )}

      {/* =========================================================================
          PRIMARY SECTION: SUBJECTS & CHAPTER LESSONS
         ========================================================================= */}
      {activeTab === 'subjects' && (
        <motion.div
          key="tab-subjects"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: CALM_EASE }}
          className="space-y-12"
        >
          {/* Subject Filter Command Pills */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {subjectPills.map((subj) => {
              const Icon = subj.icon;
              const isActive = activeSubject === subj.id;
              return (
                <button
                  key={subj.id}
                  onClick={() => {
                    setActiveSubject(subj.id);
                    if (subj.id === 'English') {
                      setActiveTab('subjects');
                    }
                  }}
                  className={`flex items-center gap-2.5 px-4 min-h-[44px] rounded-xl font-bold text-sm transition-colors cursor-pointer border ${isActive
                    ? subj.activeClass
                    : 'bg-[#20252C] border-[#3D4652] text-[#C5C9C3] hover:text-[#F4EEDC] hover:bg-[#2B323B]'
                    }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className={language === 'ml' ? 'font-malayalam' : ''}>
                    {language === 'ml' ? subj.titleMl : subj.titleEn}
                  </span>
                </button>
              );
            })}
          </div>

          {/* English Kalari Studio Catalogue Banner */}
          {activeSubject === 'English' && (
            <div className="bg-[#F4EEDC] text-[#172D2A] rounded-2xl border border-[#CFC6B0] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-[#FAF1D6] text-[#4A3809] border border-[#EBCB78] inline-block">
                  Kalari Reading Studio
                </span>
                <h2 className="text-xl sm:text-2xl font-serif font-semibold text-[#172D2A]">
                  {language === 'ml' ? 'ഇംഗ്ലീഷ് കഥകളും കവിതകളും' : 'Class 4 English Readers — Stories & Poems'}
                </h2>
                <p className="text-sm text-[#4A5954]">
                  {language === 'ml'
                    ? 'ഓരോ പാഠവും തുറക്കുമ്പോൾ വായന, ഉച്ചാരണം, ചിത്രങ്ങളുള്ള പദകോശം എന്നിവ നേരിട്ട് ലഭിക്കും.'
                    : 'Every chapter opens directly in Kalari with section-by-section reading, pronunciation, and illustrated vocabulary.'}
                </p>
              </div>
              <span className="text-sm font-bold text-[#172D2A] bg-[#EAE2CC] border border-[#CFC6B0] px-4 py-2 rounded-xl shrink-0">
                {filteredLessons.length} {language === 'ml' ? 'പാഠങ്ങൾ' : 'Chapters'}
              </span>
            </div>
          )}

          {/* Classroom Lesson Cards Grid */}
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-serif font-semibold text-[#F4EEDC]">
                {activeSubject === 'English'
                  ? (language === 'ml' ? 'ഇംഗ്ലീഷ് യൂണിറ്റുകൾ' : 'English Reading Catalogue')
                  : (language === 'ml' ? 'ക്ലാസ്സുകൾ അവതരിപ്പിക്കാൻ തയ്യാറായ പാഠങ്ങൾ' : 'Approved Lessons Ready for Classroom')}
              </h2>
              <span className="text-xs sm:text-sm text-[#172D2A] font-bold px-3.5 py-1 rounded-lg bg-[#F4EEDC] border border-[#CFC6B0] shrink-0">
                {filteredLessons.length} {language === 'ml' ? 'പാഠങ്ങൾ' : 'lessons'}
              </span>
            </div>

            {filteredLessons.length === 0 ? (
              <div className="bg-[#203B35] p-12 rounded-2xl border border-dashed border-[#31544C] text-center space-y-4">
                <Tv className="w-12 h-12 text-[#9BC9AE] mx-auto" />
                <p className="text-[#F4EEDC] text-base font-medium">{t('noLessonsFound')}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredLessons.map((lesson) => {
                  const title = language === 'ml' ? lesson.titleMl : lesson.titleEn;
                  const desc = language === 'ml' ? lesson.descriptionMl : lesson.descriptionEn;
                  const isMath = lesson.subject.toLowerCase().includes('math');
                  const isEVS = lesson.subject.toLowerCase().includes('env') || lesson.subject.toLowerCase().includes('evs');

                  const themeBorder = isMath
                    ? 'border-[#31544C] hover:border-[#E99A83]'
                    : isEVS
                      ? 'border-[#31544C] hover:border-[#9BC9AE]'
                      : 'border-[#31544C] hover:border-[#EBCB78]';
                  const badgeColor = isMath
                    ? 'bg-[#FBE6DF] text-[#592316] border-[#E99A83]'
                    : isEVS
                      ? 'bg-[#E2F1E8] text-[#143326] border-[#9BC9AE]'
                      : 'bg-[#FAF1D6] text-[#4A3809] border-[#EBCB78]';
                  const btnColor = isMath
                    ? 'bg-[#E99A83] hover:bg-[#EEA995] text-[#172D2A]'
                    : isEVS
                      ? 'bg-[#9BC9AE] hover:bg-[#ACD3BC] text-[#172D2A]'
                      : 'bg-[#EBCB78] hover:bg-[#F0D58D] text-[#172D2A]';

                  return (
                    <div
                      key={lesson.id}
                      className={`bg-[#203B35] rounded-2xl border ${themeBorder} shadow-darkCard flex flex-col justify-between p-5 sm:p-6 group transition-colors overflow-hidden`}
                    >
                      <div className="space-y-4">
                        {/* Chapter 2D Vector Vignette */}
                        <div className="w-full h-36 rounded-xl bg-[#172D2A] border border-[#31544C] p-2.5 flex items-center justify-center overflow-hidden relative">
                          <ChapterIllustration2D
                            topic={lesson.subject}
                            chapterTitle={`${lesson.titleEn} ${lesson.chapter}`}
                            className="w-full h-full"
                          />
                        </div>

                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between text-xs gap-2">
                            <span className={`px-2.5 py-0.5 rounded-md font-bold text-xs border ${badgeColor}`}>
                              {lesson.subject === 'Environmental Studies' ? 'EVS' : lesson.subject}
                            </span>
                            <span className="font-semibold text-[#C5C9C3] text-xs sm:text-sm truncate">
                              {lesson.unit ? lesson.unit : (lesson.grade || 'Class 4')}
                            </span>
                          </div>

                          {lesson.unit && (
                            <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-[#EBCB78]">
                              {lesson.lessonNumber && <span>Lesson {lesson.lessonNumber}</span>}
                              {lesson.lessonType && <span>• {lesson.lessonType}</span>}
                              {lesson.author && <span className="text-[#9BC9AE]">• {lesson.author}</span>}
                            </div>
                          )}

                          <h3 className={`text-lg sm:text-xl font-bold text-[#F4EEDC] leading-snug line-clamp-2 ${language === 'ml' ? 'font-malayalam' : 'font-serif'}`}>
                            {title}
                          </h3>

                          <p className={`text-sm text-[#C5C9C3] leading-relaxed line-clamp-2 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                            {desc}
                          </p>
                        </div>
                      </div>

                      <div className="pt-5">
                        <button
                          onClick={() => navigate(`/lesson/${lesson.id}`)}
                          className={`w-full flex items-center justify-center gap-2 px-4 min-h-[46px] rounded-xl ${btnColor} font-extrabold text-sm sm:text-base transition-colors cursor-pointer`}
                        >
                          <Play className="w-4 h-4 fill-current" />
                          <span>
                            {lesson.subject === 'English'
                              ? (language === 'ml' ? 'കളരി വായന ആരംഭിക്കുക' : 'Open Kalari Studio')
                              : (language === 'ml' ? 'പാഠം ആരംഭിക്കുക' : 'Open Lesson')}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* =========================================================================
              DISTINCT VISUAL SEPARATION: INTERACTIVE PLAYGROUNDS BELOW SUBJECTS
              - For Math / EVS / All: displays corresponding interactive playgrounds
              - Hidden on English: English uses the direct Seed of Truth -> Kalari flow
             ========================================================================= */}
          {activeSubject !== 'English' && (
            <div className="pt-10 border-t border-[#31544C] space-y-6">
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <Gamepad2 className="w-6 h-6 text-[#9BC9AE]" />
                      <h2 className="text-xl sm:text-2xl font-serif font-semibold text-[#F4EEDC]">
                        {language === 'ml' ? 'സംവേദനാത്മക കളിക്കളങ്ങൾ' : 'Interactive Learning Playgrounds'}
                      </h2>
                    </div>
                    <p className="text-sm text-[#C5C9C3] mt-1">
                      {language === 'ml'
                        ? 'ക്ലാസ്സിൽ നേരിട്ട് ഉപയോഗിക്കാവുന്ന ഡിജിറ്റൽ പഠനോപകരണങ്ങൾ'
                        : 'Hands-on digital manipulatives and simulators for classroom demonstration'}
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveTab('playgrounds')}
                    className="px-4 min-h-[42px] rounded-xl bg-[#20252C] hover:bg-[#2B323B] border border-[#3D4652] text-[#F4EEDC] font-bold text-xs sm:text-sm cursor-pointer transition-colors shrink-0"
                  >
                    {language === 'ml' ? 'എല്ലാ കളിക്കളങ്ങളും കാണുക ➔' : 'View All Playgrounds ➔'}
                  </button>
                </div>

                {/* Embedded Playgrounds Content below Subjects */}
                {renderPlaygroundsSection()}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* =========================================================================
          TAB 2: DEDICATED PLAYGROUNDS VIEW
         ========================================================================= */}
      {activeTab === 'playgrounds' && (
        <motion.div
          key="tab-playgrounds"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: CALM_EASE }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-semibold text-[#F4EEDC] flex items-center gap-2.5">
                <Gamepad2 className="w-6 h-6 text-[#9BC9AE]" />
                <span>{language === 'ml' ? 'എല്ലാ സംവേദനാത്മക കളിക്കളങ്ങളും' : 'All Interactive Playgrounds'}</span>
              </h2>
              <p className="text-sm text-[#C5C9C3] mt-1">
                {language === 'ml' ? 'ക്ലാസ്സ്‌റൂം പ്രൊജക്ടറിനായി രൂപകൽപ്പന ചെയ്ത പഠനോപകരണങ്ങൾ' : 'Interactive manipulatives built for classroom projection'}
              </p>
            </div>

            <button
              onClick={() => setActiveTab('subjects')}
              className="px-4 min-h-[42px] rounded-xl bg-[#20252C] hover:bg-[#2B323B] border border-[#3D4652] text-[#F4EEDC] font-bold text-xs sm:text-sm cursor-pointer transition-colors shrink-0"
            >
              {language === 'ml' ? 'പാഠങ്ങളിലേക്ക് മടങ്ങുക ➔' : 'Back to Subjects ➔'}
            </button>
          </div>

          {renderPlaygroundsSection()}
        </motion.div>
      )}

      {/* =========================================================================
          PORTAL MODAL VIEW FOR PLAYGROUNDS
         ========================================================================= */}
      {activeModalActivity && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0F1E1C]/85 p-3 sm:p-6"
          onClick={() => setActiveModalActivity(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#20252C] rounded-2xl max-w-5xl w-full max-h-[92vh] overflow-hidden p-5 sm:p-7 relative shadow-paper border border-[#3D4652] text-[#F4EEDC] flex flex-col"
          >
            {/* Dedicated In-Modal Activity Header */}
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#3D4652] shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#203B35] text-[#9BC9AE] border border-[#31544C] flex items-center justify-center font-bold shrink-0">
                  <Gamepad2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-[#203B35] text-[#EBCB78] border border-[#31544C]">
                      {getActivityMeta(activeModalActivity).tag}
                    </span>
                    <h2 className="text-lg sm:text-xl font-serif font-semibold text-[#F4EEDC] line-clamp-1">
                      {language === 'ml' ? getActivityMeta(activeModalActivity).titleMl : getActivityMeta(activeModalActivity).titleEn}
                    </h2>
                  </div>
                  <span className="text-xs sm:text-sm text-[#C5C9C3] font-medium hidden sm:inline">
                    {language === 'ml' ? 'ക്ലാസ്സ്‌റൂം സംവേദനാത്മക കളിക്കളം' : 'Interactive Learning Playground'}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setActiveModalActivity(null)}
                className="w-11 h-11 rounded-xl bg-[#2B323B] hover:bg-[#E99A83] hover:text-[#172D2A] text-[#F4EEDC] flex items-center justify-center transition-colors border border-[#3D4652] cursor-pointer shrink-0"
                aria-label="Close activity"
                title={language === 'ml' ? 'അടയ്ക്കുക (Close)' : 'Close Playground'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Playground Activity Content Body */}
            <div className="flex-1 overflow-y-auto pr-1">
              {activeModalActivity === 'shapes' && <ShapeExplorer />}
              {activeModalActivity === 'geoboard' && <Geoboard />}
              {activeModalActivity === '3d_shapes' && <ThreeDShapeViewer />}
              {activeModalActivity === 'tangram' && <TangramPuzzle />}
              {activeModalActivity === 'abacus' && <AbacusSimulator />}
              {activeModalActivity === 'clock' && <InteractiveClock />}
              {activeModalActivity === 'dwani_door' && <DwaniDoorChallenge />}
              {activeModalActivity === 'ways_to_add' && <WaysToAddVisualizer />}
              {activeModalActivity === 'girls_race' && <GirlsRaceActivity />}
              {activeModalActivity === 'water_leak' && <WaterLeakSimulation />}
              {activeModalActivity === 'calendar_math' && <CalendarMathematics />}
              {activeModalActivity === 'abacus_subtraction' && <AbacusSubtraction />}
              {activeModalActivity === 'written_subtraction' && <WrittenSubtractionBoard />}
              {activeModalActivity === 'currency_explorer' && <IndianCurrencyExplorer />}
              {activeModalActivity === 'fraction' && <FractionPlayground />}
              {activeModalActivity === 'multiplication' && <MultiplicationVisualizer />}
              {activeModalActivity === 'evs_states_classifier' && <SolidLiquidGasClassifier />}
              {activeModalActivity === 'evs_liquid_shape' && <LiquidShapeExplorer />}
              {activeModalActivity === 'evs_thermal_transitions' && <HeatingCoolingSimulator />}
              {activeModalActivity === 'evs_air_occupies_space' && <AirOccupiesSpaceDemo />}
              {activeModalActivity === 'evs_solar_system' && <SolarSystemSimulator />}
              {activeModalActivity === 'evs_rotation_revolution' && <RotationRevolutionSimulator />}
              {activeModalActivity === 'evs_moon_phases' && <MoonPhasesSimulator />}
              {activeModalActivity === 'evs_moon_exploration' && <MoonExplorationViewer />}
              {activeModalActivity === 'evs_direction_compass' && <DirectionCompassActivity />}
              {activeModalActivity === 'evs_village_map' && <VillageNavigationMap />}
              {activeModalActivity === 'evs_magnetic_compass' && <MagneticCompassDemo />}
              {activeModalActivity === 'evs_map_symbols' && <MapSymbolsExplorer />}
              {activeModalActivity === 'evs_kerala_geography' && <KeralaGeographyExplorer />}
              {activeModalActivity === 'evs_backwaters_explorer' && <BackwatersExplorer />}
              {activeModalActivity === 'educational_video' && <EducationalVideo />}
            </div>
          </motion.div>
        </div>,
        document.body
      )}

      {/* Chapter Completion Transition Modal (Preview & Testing) */}
      <ChapterTransition
        isOpen={isChapterPreviewOpen}
        chapterTitleEn="Mathematics — Grade 4 SCERT"
        chapterTitleMl="ഗണിതം — നാലാം ക്ലാസ്സ് (SCERT)"
        nextChapterTitleEn="Increasing Numbers & Advanced Addition"
        nextChapterTitleMl="സംഖ്യകൾ വളരുന്നു: സങ്കലന രീതികൾ"
        onProceed={() => setIsChapterPreviewOpen(false)}
        onClose={() => setIsChapterPreviewOpen(false)}
      />

    </div>
  );
};

export default ClassroomExperience;
