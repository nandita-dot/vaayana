import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { getLessonById } from '../services/storage';
import { Lesson } from '../types';
import { SmartboardControls } from '../components/SmartboardControls';
import { InteractiveSlideView } from '../components/InteractiveSlideView';
import { QuizActivity } from '../components/QuizActivity';
import { 
  ChevronLeft, 
  ChevronRight, 
  Tv, 
  Sparkles,
  Gamepad2,
  LogOut,
  Calculator,
  Clock,
  Plane,
  Mic
} from 'lucide-react';
import { FractionPlayground } from '../components/activities/FractionPlayground';
import { MultiplicationVisualizer } from '../components/activities/MultiplicationVisualizer';
import { ShapeExplorer } from '../components/activities/ShapeExplorer';
import { Geoboard } from '../components/activities/Geoboard';
import { ThreeDShapeViewer } from '../components/activities/ThreeDShapeViewer';
import { TangramPuzzle } from '../components/activities/TangramPuzzle';
import { NumberPatternActivity } from '../components/activities/NumberPatternActivity';
import { TotoCarIntro } from '../components/activities/TotoCarIntro';
import { VehicleMatchingGame } from '../components/activities/VehicleMatchingGame';
import { AbacusSimulator } from '../components/activities/AbacusSimulator';
import { CarRaceActivity } from '../components/activities/CarRaceActivity';
import { NumberNameExplorer } from '../components/activities/NumberNameExplorer';
import { NumberWheel } from '../components/activities/NumberWheel';
import { RomanNumeralExplorer } from '../components/activities/RomanNumeralExplorer';
import { InteractiveClock } from '../components/activities/InteractiveClock';
import { NumberPairExplorer } from '../components/activities/NumberPairExplorer';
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
import { VaayanaKalariStudio } from '../components/activities/VaayanaKalariStudio';
import { EducationalVideo } from '../components/EducationalVideo';
import { ChapterTransition } from '../components/animations/ChapterTransition';
import { SoundControl } from '../components/SoundControl';
import { INITIAL_LESSONS } from '../data/sampleLessons';

export const LessonView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language, t } = useLanguage();

  const [lesson, setLesson] = useState<Lesson | null>(() => {
    if (id) {
      return INITIAL_LESSONS.find(l => l.id === id) || null;
    }
    return null;
  });
  const [loading, setLoading] = useState(() => !INITIAL_LESSONS.some(l => l.id === id));
  
  // Restore slide progress from sessionStorage if available
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(() => {
    if (typeof window !== 'undefined' && id) {
      const saved = sessionStorage.getItem(`vaayana_progress_${id}`);
      if (saved) {
        const parsed = parseInt(saved, 10);
        if (!isNaN(parsed) && parsed >= 0) return parsed;
      }
    }
    return 0;
  });

  const [viewMode, setViewMode] = useState<'slides' | 'quiz' | 'activity'>('slides');
  const [fontScale, setFontScale] = useState(1);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isChapterCompleteOpen, setIsChapterCompleteOpen] = useState(false);
  const [selectedActivityOverride, setSelectedActivityOverride] = useState<string | null>(null);

  const nextChapterMap: Record<string, { id: string; titleEn: string; titleMl: string }> = {
    'scert-std4-maths-ch1-lines-and-shapes': {
      id: 'scert-std4-maths-ch2-find-relation',
      titleEn: 'Chapter 2 — Find the Relation',
      titleMl: 'അധ്യായം 2 — ബന്ധം കണ്ടെത്താം'
    },
    'scert-std4-maths-ch1-lines-and-shapes-v1': {
      id: 'scert-std4-maths-ch2-find-relation',
      titleEn: 'Chapter 2 — Find the Relation',
      titleMl: 'അധ്യായം 2 — ബന്ധം കണ്ടെത്താം'
    },
    'scert-std4-maths-ch2-find-relation': {
      id: 'scert-std4-maths-ch3-how-many-numbers',
      titleEn: 'Chapter 3 — How Many Numbers?',
      titleMl: 'അധ്യായം 3 — എത്രയെത്ര സംഖ്യകൾ?'
    },
    'scert-std4-maths-ch2-find-relation-v1': {
      id: 'scert-std4-maths-ch3-how-many-numbers',
      titleEn: 'Chapter 3 — How Many Numbers?',
      titleMl: 'അധ്യായം 3 — എത്രയെത്ര സംഖ്യകൾ?'
    },
    'scert-std4-maths-ch3-how-many-numbers': {
      id: 'scert-std4-maths-ch4-increasing-numbers',
      titleEn: 'Chapter 4 — Increasing Numbers',
      titleMl: 'അധ്യായം 4 — സംഖ്യകൾ വളരുന്നു'
    },
    'scert-std4-maths-ch3-how-many-numbers-v1': {
      id: 'scert-std4-maths-ch4-increasing-numbers',
      titleEn: 'Chapter 4 — Increasing Numbers',
      titleMl: 'അധ്യായം 4 — സംഖ്യകൾ വളരുന്നു'
    },
    'scert-std4-maths-ch4-increasing-numbers': {
      id: 'scert-std4-maths-ch5-its-time',
      titleEn: "Chapter 5 — It's Time!",
      titleMl: 'അധ്യായം 5 — സമയം എത്രയായി?'
    },
    'scert-std4-maths-ch4-increasing-numbers-v1': {
      id: 'scert-std4-maths-ch5-its-time',
      titleEn: "Chapter 5 — It's Time!",
      titleMl: 'അധ്യായം 5 — സമയം എത്രയായി?'
    },
    'scert-std4-maths-ch5-its-time': {
      id: 'scert-std4-maths-ch6-decreasing-numbers',
      titleEn: 'Chapter 6 — Decreasing Numbers',
      titleMl: 'അധ്യായം 6 — സംഖ്യകൾ കുറയുന്നു'
    },
    'scert-std4-maths-ch5-its-time-v1': {
      id: 'scert-std4-maths-ch6-decreasing-numbers',
      titleEn: 'Chapter 6 — Decreasing Numbers',
      titleMl: 'അധ്യായം 6 — സംഖ്യകൾ കുറയുന്നു'
    },
    'scert-std4-maths-ch6-decreasing-numbers': {
      id: 'scert-std4-maths-ch1-lines-and-shapes',
      titleEn: 'Chapter 1 — Lines and Shapes',
      titleMl: 'അധ്യായം 1 — വരകളും രൂപങ്ങളും'
    },
    'scert-std4-evs-around-us-different-forms': {
      id: 'scert-std4-evs-marvels-of-the-sky',
      titleEn: 'Chapter 2 — Marvels of the Sky',
      titleMl: 'അധ്യായം 2 — ആകാശവിസ്മയങ്ങൾ'
    },
    'scert-std4-evs-marvels-of-the-sky': {
      id: 'scert-std4-evs-directions-homeland',
      titleEn: 'Chapter 3 — Know the Directions and Know Our Homeland',
      titleMl: 'അധ്യായം 3 — ദിശകൾ അറിയാം, നാടറിയാം'
    },
    'scert-std4-evs-directions-homeland': {
      id: 'scert-std4-evs-around-us-different-forms',
      titleEn: 'Chapter 1 — Around Us in Different Forms',
      titleMl: 'അധ്യായം 1 — നമുക്ക് ചുറ്റും പല രൂപങ്ങളിൽ'
    },
    'scert-std4-english-ch1-the-seed-of-truth': {
      id: 'scert-std4-english-ch1-the-seed-of-truth',
      titleEn: 'Unit 1 — The Seed of Truth',
      titleMl: 'യൂണിറ്റ് 1 — സത്യത്തിന്റെ വിത്ത്'
    }
  };

  // Canvas drawing reference for smartboard annotation
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isPaintingRef = useRef(false);

  // Synchronize canvas internal buffer size to bounding box for 1:1 pixel coordinate accuracy
  useEffect(() => {
    if (isDrawing && canvasRef.current) {
      const canvas = canvasRef.current;
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        canvas.width = rect.width;
        canvas.height = rect.height;
      }
    }
  }, [isDrawing]);

  useEffect(() => {
    if (id) {
      setLoading(true);
      getLessonById(id).then((data) => {
        if (data) {
          setLesson(data);
          if (currentSlideIndex >= data.slides.length) {
            setCurrentSlideIndex(0);
          }
        }
        setLoading(false);
      });
    }
  }, [id]);

  useEffect(() => {
    if (id && lesson) {
      sessionStorage.setItem(`vaayana_progress_${id}`, currentSlideIndex.toString());
    }
  }, [id, currentSlideIndex, lesson]);

  useEffect(() => {
    const handleFullscreen = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreen);
    return () => document.removeEventListener('fullscreenchange', handleFullscreen);
  }, []);

  // Keyboard navigation for smartboard clickers (Left/Right arrows, Spacebar)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        if (viewMode === 'slides' && lesson) {
          if (currentSlideIndex < lesson.slides.length - 1) {
            setCurrentSlideIndex(i => i + 1);
          } else {
            setViewMode('quiz');
          }
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        if (viewMode === 'slides') {
          setCurrentSlideIndex(i => Math.max(0, i - 1));
        } else if (viewMode === 'quiz' && lesson) {
          setViewMode('slides');
          setCurrentSlideIndex(lesson.slides.length - 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, currentSlideIndex, lesson]);

  // Canvas drawing handlers
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    isPaintingRef.current = true;
    draw(e);
  };

  const stopDrawing = () => {
    isPaintingRef.current = false;
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.beginPath();
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isPaintingRef.current || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#00F2FE'; // Celestial cyan highlighter

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin shadow-lg shadow-cyan-500/30" />
        <p className="text-indigo-200 font-bold font-malayalam">
          {language === 'ml' ? 'പാഠം ലോഡ് ചെയ്യുന്നു...' : 'Loading classroom universe...'}
        </p>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="max-w-md mx-auto my-12 p-8 bg-[#121630] rounded-3xl border border-violet-500/20 text-center space-y-4 text-white">
        <p className="text-lg font-bold font-malayalam">{t('noLessonsFound')}</p>
        <Link
          to="/classroom"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold rounded-2xl shadow-lg"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>{language === 'ml' ? 'ക്ലാസ്സിലേക്ക് മടങ്ങുക' : 'Return to Classroom'}</span>
        </Link>
      </div>
    );
  }

  // =========================================================================
  // DEDICATED ENGLISH LEARNING EXPERIENCE: KALARI READING STUDIO
  // Directly launches Kalari for English chapters without math tools or slides
  // =========================================================================
  if (lesson.subject === 'English') {
    return (
      <div className="space-y-4 sm:space-y-6 max-w-7xl mx-auto pb-12 select-none px-2 sm:px-4">
        {/* Top Navigation & Chapter Header for English Kalari */}
        <div className="bg-[#121630]/90 p-4 sm:p-5 rounded-3xl border border-violet-500/25 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Left: Exit/Back to Classroom & Chapter Info */}
          <div className="flex items-center gap-3">
            <Link
              to="/classroom"
              className="p-3 bg-[#070A14] hover:bg-[#1A2044] rounded-2xl border border-violet-500/20 text-violet-300 transition-all hover:scale-105 active:scale-95 shadow-sm shrink-0"
              title="Exit to Classroom Hub"
            >
              <ChevronLeft className="w-6 h-6" />
            </Link>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-violet-950/90 text-violet-300 border border-violet-500/40">
                  {lesson.subject}
                </span>
                <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-950/70 text-cyan-300 border border-cyan-500/30">
                  {language === 'ml' ? 'കളരി വായനാ സ്റ്റുഡിയോ' : 'Kalari Reading Studio'}
                </span>
                <span className="text-xs text-indigo-300/80 font-bold truncate hidden sm:inline">
                  {lesson.grade} • {lesson.unit ? `Unit: ${lesson.unit}` : lesson.chapter}
                  {lesson.lessonNumber ? ` • Lesson ${lesson.lessonNumber}` : ''}
                  {lesson.lessonType ? ` (${lesson.lessonType})` : ''}
                </span>
              </div>
              <h1 className={`text-base sm:text-xl font-black text-white truncate mt-0.5 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {language === 'ml' ? lesson.titleMl : lesson.titleEn}
                {lesson.author && (
                  <span className="text-xs sm:text-sm font-bold text-emerald-300 ml-2">
                    by {lesson.author}
                  </span>
                )}
              </h1>
            </div>
          </div>

          {/* Right: Sound Control & Exit to Classroom button */}
          <div className="flex items-center gap-3 self-end md:self-auto">
            <SoundControl />
            <Link
              to="/classroom"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#070A14] hover:bg-[#1A2044] text-slate-300 hover:text-white border border-violet-500/20 font-bold text-xs transition-all active:scale-95 shadow-sm"
            >
              <LogOut className="w-4 h-4 text-violet-400" />
              <span>{language === 'ml' ? 'ക്ലാസ്സിലേക്ക് മടങ്ങുക' : 'Back to Classroom'}</span>
            </Link>
          </div>
        </div>

        {/* Dedicated Kalari Reading Studio */}
        <VaayanaKalariStudio lesson={lesson} />
      </div>
    );
  }

  const currentSlide = lesson.slides[currentSlideIndex];
  const activeInteractiveModule = currentSlide?.interactiveModule;
  const displayedActivity = selectedActivityOverride || activeInteractiveModule || 'abacus';
  const progressPercentage = Math.round(((currentSlideIndex + 1) / lesson.slides.length) * 100);

  return (
    <div className="space-y-4 sm:space-y-6 max-w-7xl mx-auto pb-12 select-none px-2 sm:px-4">
      
      {/* Top Smartboard Control Hub */}
      <div className="bg-[#121630]/90 p-4 sm:p-5 rounded-3xl border border-violet-500/25 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        
        {/* Left: Back Link & Chapter Title */}
        <div className="flex items-center gap-3">
          <Link
            to="/classroom"
            className="p-3 bg-[#070A14] hover:bg-[#1A2044] rounded-2xl border border-violet-500/20 text-cyan-300 transition-all hover:scale-105 active:scale-95 shadow-sm shrink-0"
            title="Exit to Classroom Hub"
          >
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-950/70 text-cyan-300 border border-cyan-500/30">
                {lesson.subject}
              </span>
              <span className="text-xs text-indigo-300/80 font-bold truncate">
                {lesson.grade} • {lesson.chapter}
              </span>
            </div>
            <h1 className={`text-base sm:text-xl font-black text-white truncate mt-0.5 ${language === 'ml' ? 'font-malayalam' : ''}`}>
              {language === 'ml' ? lesson.titleMl : lesson.titleEn}
            </h1>
          </div>
        </div>

        {/* Right: Audio Narration & Smartboard Utilities */}
        <div className="flex items-center gap-2.5 self-end md:self-auto">
          <SoundControl />
          <SmartboardControls
            onFontSizeChange={setFontScale}
            audioTextEn={currentSlide?.audioNarrationEn || currentSlide?.contentEn}
            audioTextMl={currentSlide?.audioNarrationMl || currentSlide?.contentMl}
            onToggleDrawing={() => setIsDrawing(!isDrawing)}
            isDrawingEnabled={isDrawing}
          />
        </div>
      </div>

      {/* Mode Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-[#121630]/90 rounded-2xl border border-violet-500/20 shadow-md backdrop-blur-xl">
        <div className="flex flex-wrap items-center gap-2">
          
          {/* Interactive Slides Mode */}
          <button
            onClick={() => setViewMode('slides')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-black text-xs sm:text-sm transition-all active:scale-95 cursor-pointer ${
              viewMode === 'slides'
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-900/50 border border-violet-400/40'
                : 'bg-[#070A14] text-[#9BA3C7] hover:text-white border border-violet-500/20'
            }`}
          >
            <Tv className={`w-4 h-4 ${viewMode === 'slides' ? 'text-cyan-300' : 'text-violet-400'}`} />
            <span>{language === 'ml' ? 'ദൃശ്യപാഠം' : 'Interactive Slides'}</span>
            <span className={`text-[11px] px-2 py-0.5 rounded-full font-mono ${viewMode === 'slides' ? 'bg-white/20 text-white font-black' : 'bg-[#121630] text-cyan-300'}`}>
              {currentSlideIndex + 1}/{lesson.slides.length}
            </span>
          </button>

          {/* Smartboard Manipulative Mode (Mathematics & EVS) */}
          {(activeInteractiveModule || lesson.subject === 'Mathematics' || lesson.subject === 'Environmental Studies' || (lesson.activities && lesson.activities.length > 0)) && (
            <button
              onClick={() => setViewMode('activity')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-black text-xs sm:text-sm transition-all active:scale-95 cursor-pointer ${
                viewMode === 'activity'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-950/60 border border-cyan-400/40'
                  : 'bg-[#070A14] text-slate-200 hover:text-white border border-violet-500/30'
              }`}
            >
              <Gamepad2 className={`w-4 h-4 ${viewMode === 'activity' ? 'text-white' : 'text-cyan-300'}`} />
              <span>{language === 'ml' ? 'സ്മാർട്ട്ബോർഡ് കളിസ്ഥലം' : 'Smartboard Manipulative'}</span>
            </button>
          )}

          {/* Chapter / Smartboard Quiz Mode */}
          <button
            onClick={() => setViewMode('quiz')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-black text-xs sm:text-sm transition-all active:scale-95 cursor-pointer ${
              viewMode === 'quiz'
                ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg shadow-amber-950/60 border border-amber-400/40'
                : 'bg-[#070A14] text-slate-200 hover:text-white border border-violet-500/30'
            }`}
          >
            <Sparkles className={`w-4 h-4 ${viewMode === 'quiz' ? 'text-white' : 'text-amber-300'}`} />
            <span>{language === 'ml' ? 'ക്ലാസ്സ് ക്വിസ്' : 'Smartboard Quiz'}</span>
            <span className={`text-[11px] px-2 py-0.5 rounded-full font-mono ${viewMode === 'quiz' ? 'bg-white/20 text-white font-black' : 'bg-amber-950/70 text-amber-200 border border-amber-500/30 font-black'}`}>
              {lesson.quiz.length}
            </span>
          </button>

          {/* Chapter Completion Flight Preview Button */}
          <button
            onClick={() => setIsChapterCompleteOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl font-black text-xs sm:text-sm bg-[#070A14] hover:bg-[#1A2044] text-white border border-white/20 transition-all active:scale-95 shadow-xs cursor-pointer"
            title="Preview Chapter Completion Celebration & Airplane Animation"
          >
            <Plane className="w-4 h-4 text-amber-300" />
            <span>{language === 'ml' ? 'വിമാനം കാണുക (Preview)' : 'Preview Chapter Flight'}</span>
          </button>
        </div>

        {/* Clear Highlighter Button when active */}
        {isDrawing && (
          <button
            onClick={clearCanvas}
            className="text-xs font-bold text-rose-300 hover:text-rose-100 bg-rose-950/80 px-3.5 py-1.5 rounded-xl border border-rose-600 transition-all cursor-pointer"
          >
            Clear Highlighter
          </button>
        )}

        {/* Lesson Progress Indicator with Radiant Gradient */}
        <div className="hidden md:flex items-center gap-2 text-xs font-bold text-slate-200">
          <span>Progress:</span>
          <div className="w-28 h-2.5 bg-[#070A14] rounded-full overflow-hidden border border-violet-500/25">
            <div 
              className="h-full bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400 transition-all duration-300 rounded-full"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <span className="font-mono text-cyan-300 font-bold">{progressPercentage}%</span>
        </div>
      </div>

      {/* Main Experience Container with Drawing Canvas Overlay */}
      <div className="relative min-h-[500px]">
        {isDrawing && (
          <canvas
            ref={canvasRef}
            width={1200}
            height={650}
            onMouseDown={startDrawing}
            onMouseUp={stopDrawing}
            onMouseMove={draw}
            onTouchStart={startDrawing}
            onTouchEnd={stopDrawing}
            onTouchMove={draw}
            className="absolute inset-0 z-30 w-full h-full cursor-crosshair touch-none"
          />
        )}

        <AnimatePresence mode="wait">
          {viewMode === 'activity' ? (
            <motion.div
              key="activity"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-[#0B1020]/95 rounded-4xl p-6 sm:p-8 border border-cyan-500/30 shadow-2xl space-y-6 backdrop-blur-xl"
            >
              {/* Manipulatives Quick Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-[#070A14] rounded-2xl border border-violet-500/20 shadow-inner">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-indigo-300 px-2">
                    {language === 'ml' ? 'കളിക്കളങ്ങൾ:' : 'Manipulatives:'}
                  </span>

                  {/* Open Abacus Button */}
                  <button
                    onClick={() => setSelectedActivityOverride('abacus')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all active:scale-95 cursor-pointer ${
                      displayedActivity === 'abacus'
                        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md'
                        : 'bg-[#121630] text-[#F1F4FF] hover:bg-[#1A2044] border border-violet-500/20'
                    }`}
                  >
                    <Calculator className="w-4 h-4 text-cyan-300" />
                    <span>{language === 'ml' ? 'അബാക്കസ് (Open Abacus)' : 'Open Abacus'}</span>
                  </button>

                  {/* Open Interactive Clock Button */}
                  <button
                    onClick={() => setSelectedActivityOverride('interactive_clock')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all active:scale-95 cursor-pointer ${
                      displayedActivity === 'interactive_clock' || displayedActivity === 'clock'
                        ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-md'
                        : 'bg-[#121630] text-[#F1F4FF] hover:bg-[#1A2044] border border-violet-500/20'
                    }`}
                  >
                    <Clock className="w-4 h-4 text-amber-300" />
                    <span>{language === 'ml' ? 'ഘടികാരം (Open Interactive Clock)' : 'Open Interactive Clock'}</span>
                  </button>

                  {/* Reset to Slide Default Activity */}
                  {selectedActivityOverride && (
                    <button
                      onClick={() => setSelectedActivityOverride(null)}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold text-indigo-300 hover:text-white bg-[#121630] hover:bg-[#1A2044] border border-violet-500/20 cursor-pointer"
                    >
                      {language === 'ml' ? 'പാഠത്തിലെ കളിക്കളം' : 'Slide Default'}
                    </button>
                  )}
                </div>

                {/* Preview Chapter Completion Button */}
                <button
                  onClick={() => setIsChapterCompleteOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black bg-[#121630] hover:bg-[#1A2044] text-[#F1F4FF] border border-violet-500/25 transition-all active:scale-95 shadow-xs cursor-pointer"
                >
                  <Plane className="w-4 h-4 text-amber-300" />
                  <span>{language === 'ml' ? 'വിമാനം കാണുക (Preview)' : 'Preview Chapter Flight'}</span>
                </button>
              </div>

              {/* Render the Active Manipulative */}
              {displayedActivity === 'shape_explorer' && <ShapeExplorer />}
              {displayedActivity === 'geoboard' && <Geoboard />}
              {displayedActivity === 'three_d_shapes' && <ThreeDShapeViewer />}
              {displayedActivity === 'tangram' && <TangramPuzzle />}
              {displayedActivity === 'number_pattern' && <NumberPatternActivity />}
              {displayedActivity === 'toto_intro' && <TotoCarIntro />}
              {displayedActivity === 'vehicle_matching' && <VehicleMatchingGame />}
              {displayedActivity === 'abacus' && <AbacusSimulator />}
              {displayedActivity === 'car_race' && <CarRaceActivity />}
              {displayedActivity === 'number_names' && <NumberNameExplorer />}
              {displayedActivity === 'number_wheel' && <NumberWheel />}
              {displayedActivity === 'roman_numerals' && <RomanNumeralExplorer />}
              {(displayedActivity === 'interactive_clock' || displayedActivity === 'clock') && <InteractiveClock />}
              {displayedActivity === 'number_pairs' && <NumberPairExplorer />}
              {displayedActivity === 'dwani_door' && <DwaniDoorChallenge />}
              {displayedActivity === 'ways_to_add' && <WaysToAddVisualizer />}
              {displayedActivity === 'girls_race' && <GirlsRaceActivity />}
              {displayedActivity === 'water_leak' && <WaterLeakSimulation />}
              {displayedActivity === 'calendar_math' && <CalendarMathematics />}
              {displayedActivity === 'abacus_subtraction' && <AbacusSubtraction />}
              {displayedActivity === 'written_subtraction' && <WrittenSubtractionBoard />}
              {displayedActivity === 'currency_explorer' && <IndianCurrencyExplorer />}
              {displayedActivity === 'fraction_playground' && <FractionPlayground />}
              {displayedActivity === 'multiplication_visualizer' && <MultiplicationVisualizer />}
              {displayedActivity === 'evs_states_classifier' && <SolidLiquidGasClassifier />}
              {displayedActivity === 'evs_liquid_shape' && <LiquidShapeExplorer />}
              {displayedActivity === 'evs_thermal_transitions' && <HeatingCoolingSimulator />}
              {displayedActivity === 'evs_air_occupies_space' && <AirOccupiesSpaceDemo />}
              {displayedActivity === 'evs_solar_system' && <SolarSystemSimulator />}
              {displayedActivity === 'evs_rotation_revolution' && <RotationRevolutionSimulator />}
              {displayedActivity === 'evs_moon_phases' && <MoonPhasesSimulator />}
              {displayedActivity === 'evs_moon_exploration' && <MoonExplorationViewer />}
              {displayedActivity === 'evs_direction_compass' && <DirectionCompassActivity />}
              {displayedActivity === 'evs_village_map' && <VillageNavigationMap />}
              {displayedActivity === 'evs_magnetic_compass' && <MagneticCompassDemo />}
              {displayedActivity === 'evs_map_symbols' && <MapSymbolsExplorer />}
              {displayedActivity === 'evs_kerala_geography' && <KeralaGeographyExplorer />}
              {displayedActivity === 'evs_backwaters_explorer' && <BackwatersExplorer />}
              {displayedActivity === 'educational_video' && <EducationalVideo />}
            </motion.div>
          ) : viewMode === 'slides' && currentSlide ? (
            <motion.div
              key={`slide-${currentSlideIndex}`}
              initial={{ opacity: 0.85, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0.85, x: -6 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              <InteractiveSlideView
                slide={currentSlide}
                fontScale={fontScale}
                vocabulary={lesson.vocabulary}
                subject={lesson.subject}
                onOpenReadingStudio={() => setViewMode('activity')}
              />
            </motion.div>
          ) : (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
            >
              <QuizActivity
                questions={lesson.quiz}
                onFinish={() => setIsChapterCompleteOpen(true)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Chapter Completion Transition Modal */}
      <ChapterTransition
        isOpen={isChapterCompleteOpen}
        chapterTitleEn={lesson?.titleEn || ''}
        chapterTitleMl={lesson?.titleMl || ''}
        nextChapterTitleEn={lesson && nextChapterMap[lesson.id]?.titleEn}
        nextChapterTitleMl={lesson && nextChapterMap[lesson.id]?.titleMl}
        onProceed={() => {
          setIsChapterCompleteOpen(false);
          if (lesson && nextChapterMap[lesson.id]) {
            navigate(`/lesson/${nextChapterMap[lesson.id].id}`);
          } else {
            navigate('/classroom');
          }
        }}
        onClose={() => {
          setIsChapterCompleteOpen(false);
          setViewMode('slides');
        }}
      />

      {/* Bottom Smartboard Touch Navigation Bar */}
      {viewMode === 'slides' && (
        <div className="bg-[#121630]/90 p-4 sm:p-5 rounded-3xl border border-violet-500/25 shadow-2xl backdrop-blur-xl flex items-center justify-between gap-4">
          <button
            onClick={() => setCurrentSlideIndex(i => Math.max(0, i - 1))}
            disabled={currentSlideIndex === 0}
            className="flex items-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-[#070A14] hover:bg-[#1A2044] disabled:opacity-30 text-[#F1F4FF] font-extrabold text-base sm:text-lg transition-all active:scale-95 min-h-[56px] border border-violet-500/25 shadow-md cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6 text-cyan-300" />
            <span>{t('previous')}</span>
          </button>

          {/* Interactive Slide Progress Dots */}
          <div className="flex items-center gap-2 overflow-x-auto px-2">
            {lesson.slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`transition-all cursor-pointer ${
                  idx === currentSlideIndex 
                    ? 'w-10 h-4 bg-gradient-to-r from-violet-600 to-cyan-500 rounded-full shadow-lg shadow-cyan-500/40' 
                    : 'w-4 h-4 bg-[#070A14] hover:bg-[#1A2044] border border-violet-500/25 rounded-full'
                }`}
                title={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {currentSlideIndex < lesson.slides.length - 1 ? (
            <button
              onClick={() => setCurrentSlideIndex(i => Math.min(lesson.slides.length - 1, i + 1))}
              className="flex items-center gap-3 px-8 sm:px-10 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white font-black text-base sm:text-lg shadow-xl shadow-violet-950/80 transition-all active:scale-95 min-h-[56px] border border-cyan-400/30 cursor-pointer"
            >
              <span>{t('next')}</span>
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          ) : (
            <button
              onClick={() => setViewMode('quiz')}
              className="flex items-center gap-3 px-8 sm:px-10 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-black text-base sm:text-lg shadow-xl shadow-amber-950/80 transition-all active:scale-95 min-h-[56px] border border-amber-400/40 cursor-pointer"
            >
              <span>{t('takeQuiz')}</span>
              <Sparkles className="w-6 h-6 text-white" />
            </button>
          )}
        </div>
      )}

    </div>
  );
};

export default LessonView;
