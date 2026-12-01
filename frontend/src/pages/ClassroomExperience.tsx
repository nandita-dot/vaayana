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
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const subjectPills = [
    { 
      id: 'all', 
      titleEn: 'All Subjects', 
      titleMl: 'എല്ലാ വിഷയങ്ങളും', 
      icon: Layers,
      activeClass: 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md border-violet-400/40'
    },
    { 
      id: 'Mathematics', 
      titleEn: 'Mathematics', 
      titleMl: 'ഗണിതം (ക്ലാസ്സ് 4)', 
      icon: Calculator,
      activeClass: 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md border-cyan-400/40'
    },
    { 
      id: 'Environmental Studies', 
      titleEn: 'Environmental Studies (EVS)', 
      titleMl: 'പരിസരപഠനം (ക്ലാസ്സ് 4)', 
      icon: TreePine,
      activeClass: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md border-emerald-400/40'
    },
    { 
      id: 'English', 
      titleEn: 'English', 
      titleMl: 'ഇംഗ്ലീഷ് (ക്ലാസ്സ് 4)', 
      icon: BookOpen,
      activeClass: 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-md border-amber-400/40'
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
        <div className="flex items-center gap-2.5 px-1">
          <div className="w-8 h-8 rounded-xl bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 flex items-center justify-center font-bold">
            <Calculator className="w-4 h-4" />
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-white">
            {language === 'ml' ? 'ഗണിത സംവേദനാത്മക കളിക്കളങ്ങൾ' : 'Mathematics Playgrounds & Manipulatives'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Activity 1: Lines, Shapes & Geoboard */}
          <div 
            onClick={() => setActiveModalActivity('shapes')}
            className="p-5 rounded-2xl bg-[#0F1424] border border-cyan-500/30 hover:border-cyan-400 shadow-md hover:shadow-lg cursor-pointer flex flex-col justify-between group active:scale-[0.99] transition-all"
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition-transform">
                <PieChart className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-200 bg-cyan-950/90 border border-cyan-500/40 px-2.5 py-0.5 rounded-full">
                  Maths • Ch 1
                </span>
                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors mt-2 font-malayalam">
                  {language === 'ml' ? 'വരകളും രൂപങ്ങളും' : 'Lines & Shapes Explorer'}
                </h3>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed line-clamp-2">
                  {language === 'ml' ? 'വൃത്തം, ത്രികോണം, ചതുരം, ജിയോബോർഡ്, 3D രൂപങ്ങൾ.' : 'Circles, triangles, rectangles, digital geoboard & 3D solids.'}
                </p>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between text-xs font-bold text-cyan-300 border-t border-cyan-500/20 mt-4">
              <span>{language === 'ml' ? 'തുടങ്ങുക' : 'Play Activity'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-cyan-300" />
            </div>
          </div>

          {/* Activity 2: Toto 9999 & Abacus */}
          <div 
            onClick={() => setActiveModalActivity('abacus')}
            className="p-5 rounded-2xl bg-[#0F1424] border border-cyan-500/30 hover:border-cyan-400 shadow-md hover:shadow-lg cursor-pointer flex flex-col justify-between group active:scale-[0.99] transition-all"
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition-transform">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-200 bg-cyan-950/90 border border-cyan-500/40 px-2.5 py-0.5 rounded-full">
                  Maths • Ch 2
                </span>
                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors mt-2 font-malayalam">
                  {language === 'ml' ? 'അബാക്കസ് സിമുലേറ്റർ (Open Abacus)' : 'Open Abacus (Simulator)'}
                </h3>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed line-clamp-2">
                  {language === 'ml' ? 'ആയിരങ്ങൾ, നൂറുകൾ, പത്തുകൾ, ഒന്നുകൾ മണികൾ നിരത്തി 1000 വരെയുള്ള സ്ഥാനവില.' : 'Interactive 4-column abacus with movable beads up to 1000.'}
                </p>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between text-xs font-bold text-cyan-300 border-t border-cyan-500/20 mt-4">
              <span>{language === 'ml' ? 'അബാക്കസ് തുറക്കുക ➔' : 'Open Abacus ➔'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-cyan-300" />
            </div>
          </div>

          {/* Activity 3: Interactive Clock */}
          <div 
            onClick={() => setActiveModalActivity('clock')}
            className="p-5 rounded-2xl bg-[#0F1424] border border-cyan-500/30 hover:border-cyan-400 shadow-md hover:shadow-lg cursor-pointer flex flex-col justify-between group active:scale-[0.99] transition-all"
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition-transform">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-200 bg-cyan-950/90 border border-cyan-500/40 px-2.5 py-0.5 rounded-full">
                  Maths • Ch 3
                </span>
                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors mt-2 font-malayalam">
                  {language === 'ml' ? 'ഘടികാരം (Open Interactive Clock)' : 'Open Interactive Clock'}
                </h3>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed line-clamp-2">
                  {language === 'ml' ? 'മണിക്കൂർ, മിനിറ്റ് സൂചികൾ തിരിച്ച് ഡിജിറ്റൽ സമയവും മലയാള സമയ പ്രയോഗങ്ങളും.' : 'Drag clock hands 1-12 with live synchronized digital time.'}
                </p>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between text-xs font-bold text-cyan-300 border-t border-cyan-500/20 mt-4">
              <span>{language === 'ml' ? 'ക്ലോക്ക് തുറക്കുക ➔' : 'Open Interactive Clock ➔'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-cyan-300" />
            </div>
          </div>

          {/* Activity 4: Dwani's Magical Door */}
          <div 
            onClick={() => setActiveModalActivity('dwani_door')}
            className="p-5 rounded-2xl bg-[#0F1424] border border-cyan-500/30 hover:border-cyan-400 shadow-md hover:shadow-lg cursor-pointer flex flex-col justify-between group active:scale-[0.99] transition-all"
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition-transform">
                <CloudRain className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-200 bg-cyan-950/90 border border-cyan-500/40 px-2.5 py-0.5 rounded-full">
                  Maths • Ch 4
                </span>
                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors mt-2 font-malayalam">
                  {language === 'ml' ? 'ധ്വനിയുടെ മാന്ത്രിക വാതിൽ' : "Dwani's Magic Door"}
                </h3>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed line-clamp-2">
                  {language === 'ml' ? 'കൂട്ടുമ്പോൾ 1000 ആകുന്ന സംഖ്യാ ജോടികൾ കൊണ്ട് വാതിൽ തുറക്കാം.' : 'Unlock the magical temple door with pairs summing to 1000.'}
                </p>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between text-xs font-bold text-cyan-300 border-t border-cyan-500/20 mt-4">
              <span>{language === 'ml' ? 'തുടങ്ങുക' : 'Play Activity'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-cyan-300" />
            </div>
          </div>

        </div>
      </div>

      {/* Section B: Environmental Studies (EVS) Playgrounds */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center gap-2.5 px-1">
          <div className="w-8 h-8 rounded-xl bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 flex items-center justify-center font-bold">
            <TreePine className="w-4 h-4" />
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-white">
            {language === 'ml' ? 'പരിസരപഠന ശാസ്ത്ര പരീക്ഷണശാല' : 'Environmental Studies (EVS) Explorers'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          
          {/* Activity 5: EVS Ch 1 - Solid, Liquid or Gas? */}
          <div 
            onClick={() => setActiveModalActivity('evs_states_classifier')}
            className="p-5 rounded-2xl bg-[#0F1424] border border-emerald-500/30 hover:border-emerald-400 shadow-md hover:shadow-lg cursor-pointer flex flex-col justify-between group active:scale-[0.99] transition-all"
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 flex items-center justify-center font-bold shadow-xs text-xl group-hover:scale-105 transition-transform">
                🧊
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-200 bg-emerald-950/90 border border-emerald-500/40 px-2.5 py-0.5 rounded-full">
                  EVS • Ch 1
                </span>
                <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors mt-2 font-malayalam">
                  {language === 'ml' ? 'ഖരമോ, ദ്രാവകമോ, വാതകമോ?' : 'Solid, Liquid or Gas?'}
                </h3>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed line-clamp-2">
                  {language === 'ml' ? 'നിത്യജീവിതത്തിലെ വസ്തുക്കളെ അവസ്ഥ അനുസരിച്ച് തരംതിരിക്കാം.' : 'Interactive drag-and-drop states of matter classifier for Grade 4.'}
                </p>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between text-xs font-bold text-emerald-300 border-t border-emerald-500/20 mt-4">
              <span>{language === 'ml' ? 'തുടങ്ങുക' : 'Play Activity'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-emerald-300" />
            </div>
          </div>

          {/* Activity 6: EVS Ch 2 - Solar System */}
          <div 
            onClick={() => setActiveModalActivity('evs_solar_system')}
            className="p-5 rounded-2xl bg-[#0F1424] border border-emerald-500/30 hover:border-emerald-400 shadow-md hover:shadow-lg cursor-pointer flex flex-col justify-between group active:scale-[0.99] transition-all"
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 flex items-center justify-center font-bold shadow-xs text-xl group-hover:scale-105 transition-transform">
                🪐
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-200 bg-emerald-950/90 border border-emerald-500/40 px-2.5 py-0.5 rounded-full">
                  EVS • Ch 2
                </span>
                <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors mt-2 font-malayalam">
                  {language === 'ml' ? 'സൗരയൂഥ പര്യവേക്ഷണം' : 'Solar System 3D Explorer'}
                </h3>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed line-clamp-2">
                  {language === 'ml' ? 'സൂര്യനും 8 ഗ്രഹങ്ങളും ഉപഗ്രഹങ്ങളും അവയുടെ ഭ്രമണപഥങ്ങളും.' : 'Orbiting planets, comparative sizes, and distance from the Sun.'}
                </p>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between text-xs font-bold text-emerald-300 border-t border-emerald-500/20 mt-4">
              <span>{language === 'ml' ? 'സൗരയൂഥം തുറക്കുക ➔' : 'Explore Planets ➔'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-emerald-300" />
            </div>
          </div>

          {/* Activity 7: EVS Ch 3 - Kerala Rivers & Directions */}
          <div 
            onClick={() => setActiveModalActivity('evs_kerala_geography')}
            className="p-5 rounded-2xl bg-[#0F1424] border border-emerald-500/30 hover:border-emerald-400 shadow-md hover:shadow-lg cursor-pointer flex flex-col justify-between group active:scale-[0.99] transition-all"
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 flex items-center justify-center font-bold shadow-xs text-xl group-hover:scale-105 transition-transform">
                🗺️
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-200 bg-emerald-950/90 border border-emerald-500/40 px-2.5 py-0.5 rounded-full">
                  EVS • Ch 3
                </span>
                <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors mt-2 font-malayalam">
                  {language === 'ml' ? 'കേരളത്തിലെ നദികളും കായലുകളും' : 'Kerala Rivers & Waters'}
                </h3>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed line-clamp-2">
                  {language === 'ml' ? 'പെരിയാർ, ഭാരതപ്പുഴ തുടങ്ങിയ 44 നദികളും കായലുകളും.' : 'Interactive geography exploration of 44 rivers and backwaters.'}
                </p>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between text-xs font-bold text-emerald-300 border-t border-emerald-500/20 mt-4">
              <span>{language === 'ml' ? 'ഭൂപടം തുറക്കുക ➔' : 'Explore Rivers ➔'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-emerald-300" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 py-4 sm:py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Top Smartboard Command Deck */}
      <div className="bg-[#0D1224] border border-white/10 p-4 sm:p-5 rounded-2xl shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-violet-600/30 text-violet-300 border border-violet-500/30 flex items-center justify-center font-black shrink-0">
            <Orbit className="w-6 h-6 text-cyan-300" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-black text-white tracking-tight flex items-center gap-2">
              <span>{language === 'ml' ? 'സ്മാർട്ട് ക്ലാസ്സ്‌റൂം ഹബ്ബ്' : 'Smartboard Classroom Hub'}</span>
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
            </h1>
            <p className="text-xs text-slate-300 font-medium">
              {language === 'ml' ? 'കേരള സിലബസ് ക്ലാസ്സ് 4 സ്മാർട്ട്ബോർഡ് അധ്യാപന സഹായി' : 'Kerala SCERT Class 4 Smartboard Teaching Assistant'}
            </p>
          </div>
        </div>

        {/* Audio Controls, Airplane Preview and Fullscreen */}
        <div className="flex items-center gap-2.5 self-end sm:self-auto">
          {/* Chapter Completion Flight Preview Button */}
          <button
            onClick={() => setIsChapterPreviewOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#141A30] hover:bg-[#1C2546] text-[#F1F4FF] border border-white/10 font-bold text-xs transition-all active:scale-95 cursor-pointer"
            title="Preview Chapter Completion Airplane Animation"
          >
            <Plane className="w-4 h-4 text-amber-300" />
            <span className="hidden md:inline">
              {language === 'ml' ? 'വിമാനം കാണുക (Preview)' : 'Preview Flight'}
            </span>
          </button>

          <SoundControl />
          
          <button
            onClick={toggleFullscreen}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#141A30] hover:bg-[#1C2546] border border-white/10 text-[#F1F4FF] font-bold text-xs transition-all active:scale-95 cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4 text-cyan-300" /> : <Maximize2 className="w-4 h-4 text-cyan-300" />}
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
        <div className="grid grid-cols-2 gap-2 p-1.5 bg-[#0B0F1E] border border-white/10 rounded-2xl shadow-sm">
          <button
            onClick={() => setActiveTab('subjects')}
            className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl font-bold text-sm sm:text-base transition-all cursor-pointer ${
              activeTab === 'subjects'
                ? 'bg-violet-600 text-white shadow-md border border-violet-400/40'
                : 'text-slate-300 hover:text-white hover:bg-white/05'
            }`}
          >
            <BookOpen className="w-5 h-5 text-cyan-300" />
            <span className={language === 'ml' ? 'font-malayalam' : ''}>
              {language === 'ml' ? '1. പാഠപുസ്തക വിഷയങ്ങൾ (Subjects)' : '1. Subjects & Chapters'}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('playgrounds')}
            className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl font-bold text-sm sm:text-base transition-all cursor-pointer ${
              activeTab === 'playgrounds'
                ? 'bg-violet-600 text-white shadow-md border border-violet-400/40'
                : 'text-slate-300 hover:text-white hover:bg-white/05'
            }`}
          >
            <Gamepad2 className="w-5 h-5 text-emerald-300" />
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
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all active:scale-95 cursor-pointer border ${
                    isActive
                      ? subj.activeClass
                      : 'bg-[#0F1424] border-white/10 text-slate-200 hover:text-white hover:bg-white/05'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className={language === 'ml' ? 'font-malayalam' : ''}>
                    {language === 'ml' ? subj.titleMl : subj.titleEn}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Classroom Lesson Cards Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg sm:text-xl font-black text-white">
                {language === 'ml' ? 'ക്ലാസ്സുകൾ അവതരിപ്പിക്കാൻ തയ്യാറായ പാഠങ്ങൾ' : 'Approved Lessons Ready for Smartboard'}
              </h2>
              <span className="text-xs text-indigo-300 font-semibold px-3 py-1 rounded-full bg-[#0F1424] border border-white/10">
                {filteredLessons.length} {language === 'ml' ? 'പാഠങ്ങൾ' : 'lessons'}
              </span>
            </div>

            {filteredLessons.length === 0 ? (
              <div className="bg-[#0F1424] p-12 rounded-2xl border border-dashed border-white/15 text-center space-y-4">
                <Tv className="w-12 h-12 text-indigo-400 mx-auto" />
                <p className="text-indigo-200 font-medium">{t('noLessonsFound')}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredLessons.map((lesson) => {
                  const title = language === 'ml' ? lesson.titleMl : lesson.titleEn;
                  const desc = language === 'ml' ? lesson.descriptionMl : lesson.descriptionEn;
                  const isMath = lesson.subject.toLowerCase().includes('math');
                  const isEVS = lesson.subject.toLowerCase().includes('env') || lesson.subject.toLowerCase().includes('evs');

                  const themeBorder = isMath ? 'border-cyan-500/30 hover:border-cyan-400' : isEVS ? 'border-emerald-500/30 hover:border-emerald-400' : 'border-amber-500/30 hover:border-amber-400';
                  const badgeColor = isMath ? 'bg-cyan-950/80 text-cyan-200 border-cyan-500/40' : isEVS ? 'bg-emerald-950/80 text-emerald-200 border-emerald-500/40' : 'bg-amber-950/80 text-amber-200 border-amber-500/40';
                  const btnGradient = isMath ? 'bg-cyan-600 hover:bg-cyan-500' : isEVS ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-amber-600 hover:bg-amber-500';

                  return (
                    <div
                      key={lesson.id}
                      className={`bg-[#0F1424] rounded-2xl border ${themeBorder} shadow-md hover:shadow-lg flex flex-col justify-between p-5 group transition-all overflow-hidden`}
                    >
                      <div className="space-y-4">
                        {/* Chapter 2D Vector Vignette with Topic-Specific Illustration */}
                        <div className="w-full h-32 rounded-xl bg-[#070A14] border border-white/08 p-2 flex items-center justify-center overflow-hidden relative shadow-inner">
                          <ChapterIllustration2D
                            topic={lesson.subject}
                            chapterTitle={`${lesson.titleEn} ${lesson.chapter}`}
                            className="w-full h-full"
                          />
                        </div>

                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between text-xs gap-2">
                            <span className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] border ${badgeColor}`}>
                              {lesson.subject}
                            </span>
                            <span className="font-bold text-slate-300 text-xs truncate">
                              {lesson.unit ? `Unit: ${lesson.unit}` : (lesson.grade || 'Class 4')}
                            </span>
                          </div>

                          {lesson.unit && (
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-amber-300">
                              <span>{lesson.unit}</span>
                              {lesson.lessonNumber && <span>• Lesson {lesson.lessonNumber}</span>}
                              {lesson.lessonType && <span>• {lesson.lessonType}</span>}
                              {lesson.author && <span className="text-emerald-300">• by {lesson.author}</span>}
                            </div>
                          )}

                          <h3 className={`text-base sm:text-lg font-bold text-white group-hover:text-white transition-colors line-clamp-2 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                            {title}
                          </h3>

                          <p className={`text-xs text-slate-200 leading-relaxed line-clamp-2 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                            {desc}
                          </p>
                        </div>
                      </div>

                      <div className="pt-5">
                        <button
                          onClick={() => navigate(`/lesson/${lesson.id}`)}
                          className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl ${btnGradient} text-white font-bold text-sm shadow-md transition-all active:scale-[0.99] cursor-pointer`}
                        >
                          <Play className="w-4 h-4 fill-white text-white" />
                          <span>
                            {lesson.subject === 'English'
                              ? (language === 'ml' ? 'കളരി വായന ആരംഭിക്കുക' : 'Launch Kalari Reading Studio')
                              : (language === 'ml' ? 'സ്മാർട്ട് ക്ലാസ്സ് ആരംഭിക്കുക' : 'Launch Classroom Mode')}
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
            <div className="pt-8 border-t border-white/10 space-y-6">
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Gamepad2 className="w-6 h-6 text-emerald-300" />
                      <h2 className="text-xl sm:text-2xl font-black text-white">
                        {language === 'ml' ? 'സംവേദനാത്മക കളിക്കളങ്ങൾ' : 'Interactive Learning Playgrounds'}
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1">
                      {language === 'ml' 
                        ? 'സ്മാർട്ട്ബോർഡിൽ നേരിട്ട് തൊട്ടുപഠിക്കാൻ രൂപകൽപ്പന ചെയ്ത ഉപകരണങ്ങൾ' 
                        : 'Hands-on digital manipulatives and simulators for classroom demonstration'}
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveTab('playgrounds')}
                    className="px-4 py-2 rounded-xl bg-violet-600/30 hover:bg-violet-600/50 border border-violet-400/30 text-white font-bold text-xs cursor-pointer transition-all shrink-0"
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
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                <Gamepad2 className="w-6 h-6 text-emerald-300" />
                <span>{language === 'ml' ? 'എല്ലാ സംവേദനാത്മക കളിക്കളങ്ങളും' : 'All Interactive Playgrounds'}</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                {language === 'ml' ? 'ടച്ച് സ്ക്രീനിനായി രൂപകൽപ്പന ചെയ്ത ഡിജിറ്റൽ പഠനോപകരണങ്ങൾ' : 'Direct interactive manipulatives engineered for smartboards'}
              </p>
            </div>

            <button
              onClick={() => setActiveTab('subjects')}
              className="px-4 py-2 rounded-xl bg-[#0F1424] hover:bg-[#1A2044] border border-white/10 text-white font-bold text-xs cursor-pointer transition-all"
            >
              {language === 'ml' ? 'പാഠങ്ങളിലേക്ക് മടങ്ങുക ➔' : 'Back to Subjects ➔'}
            </button>
          </div>

          {renderPlaygroundsSection()}
        </motion.div>
      )}

      {/* =========================================================================
          STRUCTURAL FIX: PORTAL-RENDERED IMMERSIVE MODAL VIEW FOR PLAYGROUNDS
          Mounted directly to document.body with z-[9999] so no application header
          or transformed parent can ever obscure the playground window or controls.
         ========================================================================= */}
      {activeModalActivity && typeof document !== 'undefined' && createPortal(
        <div 
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-md p-3 sm:p-6"
          onClick={() => setActiveModalActivity(null)}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0B1020] rounded-2xl sm:rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-hidden p-5 sm:p-7 relative shadow-2xl border border-white/20 text-[#F1F4FF] flex flex-col"
          >
            {/* Dedicated In-Modal Activity Header (Always on top inside modal) */}
            <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-white/15 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-violet-600/30 text-cyan-300 border border-cyan-500/30 flex items-center justify-center font-bold shrink-0">
                  <Gamepad2 className="w-5 h-5 text-cyan-300" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-950/80 text-cyan-200 border border-cyan-500/30">
                      {getActivityMeta(activeModalActivity).tag}
                    </span>
                    <h2 className="text-base sm:text-lg font-black text-white font-malayalam line-clamp-1">
                      {language === 'ml' ? getActivityMeta(activeModalActivity).titleMl : getActivityMeta(activeModalActivity).titleEn}
                    </h2>
                  </div>
                  <span className="text-xs text-slate-300 font-medium hidden sm:inline">
                    {language === 'ml' ? 'സ്മാർട്ട്ബോർഡ് സംവേദനാത്മക കളിക്കളം' : 'Interactive Learning Playground'}
                  </span>
                </div>
              </div>

              {/* Prominent, Unobscured Close Button */}
              <button
                onClick={() => setActiveModalActivity(null)}
                className="w-10 h-10 rounded-xl bg-[#141A30] hover:bg-rose-900/60 hover:border-rose-500/50 text-[#F1F4FF] flex items-center justify-center transition-all border border-white/20 cursor-pointer shadow-md group shrink-0"
                aria-label="Close activity"
                title={language === 'ml' ? 'അടയ്ക്കുക (Close)' : 'Close Playground'}
              >
                <X className="w-5 h-5 text-slate-200 group-hover:text-white" />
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
