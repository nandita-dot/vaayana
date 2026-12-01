import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Slide, VocabularyItem } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { FractionPlayground } from './activities/FractionPlayground';
import { MultiplicationVisualizer } from './activities/MultiplicationVisualizer';
import { ShapeExplorer } from './activities/ShapeExplorer';
import { Geoboard } from './activities/Geoboard';
import { ThreeDShapeViewer } from './activities/ThreeDShapeViewer';
import { TangramPuzzle } from './activities/TangramPuzzle';
import { NumberPatternActivity } from './activities/NumberPatternActivity';
import { TotoCarIntro } from './activities/TotoCarIntro';
import { VehicleMatchingGame } from './activities/VehicleMatchingGame';
import { AbacusSimulator } from './activities/AbacusSimulator';
import { CarRaceActivity } from './activities/CarRaceActivity';
import { NumberNameExplorer } from './activities/NumberNameExplorer';
import { NumberWheel } from './activities/NumberWheel';
import { RomanNumeralExplorer } from './activities/RomanNumeralExplorer';
import { InteractiveClock } from './activities/InteractiveClock';
import { NumberPairExplorer } from './activities/NumberPairExplorer';
import { DwaniDoorChallenge } from './activities/DwaniDoorChallenge';
import { WaysToAddVisualizer } from './activities/WaysToAddVisualizer';
import { GirlsRaceActivity } from './activities/GirlsRaceActivity';
import { WaterLeakSimulation } from './activities/WaterLeakSimulation';
import { CalendarMathematics } from './activities/CalendarMathematics';
import { AbacusSubtraction } from './activities/AbacusSubtraction';
import { WrittenSubtractionBoard } from './activities/WrittenSubtractionBoard';
import { IndianCurrencyExplorer } from './activities/IndianCurrencyExplorer';
import { SolidLiquidGasClassifier } from './activities/SolidLiquidGasClassifier';
import { LiquidShapeExplorer } from './activities/LiquidShapeExplorer';
import { HeatingCoolingSimulator } from './activities/HeatingCoolingSimulator';
import { AirOccupiesSpaceDemo } from './activities/AirOccupiesSpaceDemo';
import { SolarSystemSimulator } from './activities/SolarSystemSimulator';
import { RotationRevolutionSimulator } from './activities/RotationRevolutionSimulator';
import { MoonPhasesSimulator } from './activities/MoonPhasesSimulator';
import { MoonExplorationViewer } from './activities/MoonExplorationViewer';
import { DirectionCompassActivity } from './activities/DirectionCompassActivity';
import { VillageNavigationMap } from './activities/VillageNavigationMap';
import { MagneticCompassDemo } from './activities/MagneticCompassDemo';
import { MapSymbolsExplorer } from './activities/MapSymbolsExplorer';
import { KeralaGeographyExplorer } from './activities/KeralaGeographyExplorer';
import { BackwatersExplorer } from './activities/BackwatersExplorer';
import { EducationalVideo } from './EducationalVideo';
import { EmphasisWordAnimator } from './animations/EmphasisWordAnimator';
import { ConceptAnimator } from './animations/ConceptAnimator';
import { ChapterIllustration2D } from './illustrations/ChapterIllustration2D';
import {
  CheckCircle2,
  Sparkles,
  Lightbulb,
  Eye,
  Layers,
  BookOpen,
  Volume2,
  Mic
} from 'lucide-react';

interface InteractiveSlideViewProps {
  slide: Slide;
  fontScale?: number;
  vocabulary?: VocabularyItem[];
  subject?: string;
  onOpenReadingStudio?: () => void;
}

export const InteractiveSlideView: React.FC<InteractiveSlideViewProps> = ({
  slide,
  fontScale = 1,
  vocabulary,
  subject,
  onOpenReadingStudio
}) => {
  const { language } = useLanguage();
  const [revealedItems, setRevealedItems] = useState<Record<number, boolean>>({});
  const [bilingualView, setBilingualView] = useState(false);
  const [activePronouncedWord, setActivePronouncedWord] = useState<string | null>(null);

  // Map of difficult words for lookup and pronunciation
  const difficultWordsMap = useMemo(() => {
    const map = new Map<string, { word: string; meaningMl?: string }>();
    (vocabulary || []).forEach(v => {
      if (v.word && v.word.trim()) {
        map.set(v.word.trim().toLowerCase(), { word: v.word.trim(), meaningMl: v.meaningMl });
      }
    });
    if (slide.emphasisWord?.word) {
      map.set(slide.emphasisWord.word.trim().toLowerCase(), {
        word: slide.emphasisWord.word.trim(),
        meaningMl: slide.emphasisWord.meaningMl
      });
    }
    return map;
  }, [vocabulary, slide.emphasisWord]);

  // Audio pronunciation for difficult words only
  const pronounceWord = (word: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const cleanWord = word.replace(/[^a-zA-Z]/g, '').trim();
    if (!cleanWord) return;
    const utterance = new SpeechSynthesisUtterance(cleanWord);
    utterance.lang = 'en-US';
    utterance.rate = 0.82;
    utterance.pitch = 1.05;
    window.speechSynthesis.speak(utterance);
    setActivePronouncedWord(cleanWord.toLowerCase());
    setTimeout(() => {
      setActivePronouncedWord(null);
    }, 2200);
  };

  // Render text where ONLY difficult words are clickable to pronounce
  const renderTextWithPronunciation = (textContent: string, isEnglish: boolean) => {
    if (!isEnglish || difficultWordsMap.size === 0) {
      return textContent;
    }

    const tokens = textContent.split(/(\s+)/);
    return tokens.map((token, idx) => {
      const cleanToken = token.toLowerCase().replace(/[^a-z]/g, '');
      const match = difficultWordsMap.get(cleanToken);

      if (match) {
        const isPronouncing = activePronouncedWord === cleanToken;
        return (
          <span
            key={idx}
            onClick={(e) => {
              e.stopPropagation();
              pronounceWord(match.word);
            }}
            className={`cursor-pointer inline-flex items-center gap-1 mx-0.5 px-1.5 py-0.5 rounded-lg border-b-2 font-black transition-all ${isPronouncing
              ? 'bg-amber-400 text-slate-950 border-amber-300 scale-105 shadow-md shadow-amber-500/50'
              : 'text-amber-300 hover:text-amber-100 border-amber-400/70 hover:bg-amber-400/20'
              }`}
            title={`Click to hear pronunciation of "${match.word}"${match.meaningMl ? ` (${match.meaningMl})` : ''}`}
          >
            <span>{token}</span>
            <Volume2 className="w-3.5 h-3.5 text-amber-300 inline opacity-90" />
          </span>
        );
      }
      return token;
    });
  };
  const toggleReveal = (index: number) => {
    setRevealedItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const title = (language === 'ml' ? slide.titleMl : slide.titleEn) || slide.titleEn || slide.titleMl || 'Concept';
  const content = (language === 'ml' ? slide.contentMl : slide.contentEn) || slide.contentEn || slide.contentMl || '';
  const keyPoints = (language === 'ml' ? slide.keyPointsMl : slide.keyPointsEn) || slide.keyPointsEn || slide.keyPointsMl || [];

  return (
    <div
      className="bg-[#18171D] rounded-2xl p-5 sm:p-8 border border-[#2E2A38] shadow-darkCard space-y-6 select-none"
      style={{ '--slide-font-scale': fontScale } as React.CSSProperties}
    >

      {/* Slide Header & Bilingual Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#2E2A38]">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-lg border ${(slide.slideType || '').includes('activity') || (slide.visualType || '').includes('activity') || (slide.interactiveModule || '') !== ''
              ? 'bg-[#FFE3DD] text-[#6B2416] border-[#FF8066]/60'
              : (slide.slideType || '').includes('grounding')
                ? 'bg-[#FFF3D1] text-[#5C4308] border-[#FFD166]/60'
                : 'bg-[#7950B8] text-white border-[#7950B8]'
              }`}>
              {slide.slideType ? slide.slideType.replace('_', ' ') : (slide.visualType || 'concept').replace('_', ' ')}
            </span>
            {slide.sourcePageRef && (
              <span className="text-xs font-bold text-[#BDB4CC] bg-[#211F28] px-2.5 py-1 rounded-lg border border-[#2E2A38] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#FFD166]" />
                <span>{slide.sourcePageRef}</span>
              </span>
            )}
          </div>
          <h2 className={`slide-scaled-title font-extrabold text-[#EDE5F7] mt-2.5 tracking-tight ${language === 'ml' ? 'font-malayalam' : ''}`}>
            {title}
          </h2>
          {bilingualView && (
            <h3 className="text-lg font-bold text-slate-300 mt-1 italic font-malayalam">
              {language === 'ml' ? slide.titleEn : slide.titleMl}
            </h3>
          )}
        </div>

        <button
          onClick={() => setBilingualView(!bilingualView)}
          className={`self-start sm:self-auto flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-all ${bilingualView
            ? 'bg-[#7950B8] text-white border-[#7950B8] shadow-sm'
            : 'bg-[#17151B] text-[#EDE5F7] hover:bg-[#1D1A24] border-[#2E263B]'
            }`}
          title="Toggle side-by-side English/Malayalam translations"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>{bilingualView ? 'Side-by-Side Active' : 'Dual Language'}</span>
        </button>
      </div>

      {/* Grounded Evidence Snippet Banner */}
      {slide.evidenceSnippet && (
        <div className="p-3.5 bg-amber-950/40 rounded-2xl border border-amber-600/40 text-xs text-amber-200 flex items-start gap-2.5 shadow-sm">
          <BookOpen className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-extrabold text-amber-300 block text-[11px]">
              {language === 'ml' ? 'പാഠപുസ്തക തെളിവ് (Textbook Grounding):' : 'Textbook Citation Quote:'}
              {slide.sourcePageRef && <span className="ml-1 text-[10px] font-normal text-amber-300/80">({slide.sourcePageRef})</span>}
            </span>
            <p className="italic text-amber-200 mt-0.5 leading-relaxed font-serif">"{slide.evidenceSnippet}"</p>
          </div>
        </div>
      )}

      {/* 1. Word Power Emphasis Animation (e.g. ENORMOUS, TINY, FAST, SLOW) */}
      {slide.emphasisWord && (
        <div className="py-2">
          <EmphasisWordAnimator emphasisWord={slide.emphasisWord} />
        </div>
      )}

      {/* 2. Step-by-Step Concept Animation */}
      {slide.conceptAnimation && (
        <div className="py-2">
          <ConceptAnimator conceptAnimation={slide.conceptAnimation} />
        </div>
      )}

      {/* 3. Embed Interactive Smartboard Manipulative if slide has one */}
      {(slide.interactiveModule || slide.activityType) && (
        <div className="py-2 space-y-4">
          {(slide.interactiveModule === 'shape_explorer' || slide.activityType === 'shape_explorer') && <ShapeExplorer />}
          {(slide.interactiveModule === 'geoboard' || slide.activityType === 'geoboard') && <Geoboard />}
          {(slide.interactiveModule === 'three_d_shapes' || slide.activityType === 'three_d_shapes') && <ThreeDShapeViewer />}
          {(slide.interactiveModule === 'tangram' || slide.activityType === 'tangram') && <TangramPuzzle />}
          {(slide.interactiveModule === 'number_pattern' || slide.activityType === 'number_pattern') && <NumberPatternActivity />}
          {(slide.interactiveModule === 'toto_intro' || slide.activityType === 'toto_intro') && <TotoCarIntro />}
          {(slide.interactiveModule === 'vehicle_matching' || slide.activityType === 'vehicle_matching') && <VehicleMatchingGame />}
          {(slide.interactiveModule === 'abacus' || slide.activityType === 'abacus') && <AbacusSimulator />}
          {(slide.interactiveModule === 'car_race' || slide.activityType === 'car_race') && <CarRaceActivity />}
          {(slide.interactiveModule === 'number_names' || slide.activityType === 'number_names') && <NumberNameExplorer />}
          {(slide.interactiveModule === 'number_wheel' || slide.activityType === 'number_wheel') && <NumberWheel />}
          {(slide.interactiveModule === 'roman_numerals' || slide.activityType === 'roman_numerals') && <RomanNumeralExplorer />}
          {(slide.interactiveModule === 'interactive_clock' || slide.interactiveModule === 'clock' || slide.activityType === 'interactive_clock' || slide.activityType === 'clock') && <InteractiveClock />}
          {(slide.interactiveModule === 'number_pairs' || slide.activityType === 'number_pairs') && <NumberPairExplorer />}
          {(slide.interactiveModule === 'dwani_door' || slide.activityType === 'dwani_door') && <DwaniDoorChallenge />}
          {(slide.interactiveModule === 'ways_to_add' || slide.activityType === 'ways_to_add') && <WaysToAddVisualizer />}
          {(slide.interactiveModule === 'girls_race' || slide.activityType === 'girls_race') && <GirlsRaceActivity />}
          {(slide.interactiveModule === 'water_leak' || slide.activityType === 'water_leak') && <WaterLeakSimulation />}
          {(slide.interactiveModule === 'calendar_math' || slide.activityType === 'calendar_math') && <CalendarMathematics />}
          {(slide.interactiveModule === 'abacus_subtraction' || slide.activityType === 'abacus_subtraction') && <AbacusSubtraction />}
          {(slide.interactiveModule === 'written_subtraction' || slide.activityType === 'written_subtraction') && <WrittenSubtractionBoard />}
          {(slide.interactiveModule === 'currency_explorer' || slide.activityType === 'currency_explorer') && <IndianCurrencyExplorer />}
          {(slide.interactiveModule === 'fraction_playground' || slide.activityType === 'fraction_playground') && <FractionPlayground />}
          {(slide.interactiveModule === 'multiplication_visualizer' || slide.activityType === 'multiplication_visualizer') && <MultiplicationVisualizer />}
          {(slide.interactiveModule === 'evs_states_classifier' || slide.activityType === 'evs_states_classifier') && <SolidLiquidGasClassifier />}
          {(slide.interactiveModule === 'evs_liquid_shape' || slide.activityType === 'evs_liquid_shape') && <LiquidShapeExplorer />}
          {(slide.interactiveModule === 'evs_thermal_transitions' || slide.activityType === 'evs_thermal_transitions') && <HeatingCoolingSimulator />}
          {(slide.interactiveModule === 'evs_air_occupies_space' || slide.activityType === 'evs_air_occupies_space') && <AirOccupiesSpaceDemo />}
          {(slide.interactiveModule === 'evs_solar_system' || slide.activityType === 'evs_solar_system') && <SolarSystemSimulator />}
          {(slide.interactiveModule === 'evs_rotation_revolution' || slide.activityType === 'evs_rotation_revolution') && <RotationRevolutionSimulator />}
          {(slide.interactiveModule === 'evs_moon_phases' || slide.activityType === 'evs_moon_phases') && <MoonPhasesSimulator />}
          {(slide.interactiveModule === 'evs_moon_exploration' || slide.activityType === 'evs_moon_exploration') && <MoonExplorationViewer />}
          {(slide.interactiveModule === 'evs_direction_compass' || slide.activityType === 'evs_direction_compass') && <DirectionCompassActivity />}
          {(slide.interactiveModule === 'evs_village_map' || slide.activityType === 'evs_village_map') && <VillageNavigationMap />}
          {(slide.interactiveModule === 'evs_magnetic_compass' || slide.activityType === 'evs_magnetic_compass') && <MagneticCompassDemo />}
          {(slide.interactiveModule === 'evs_map_symbols' || slide.activityType === 'evs_map_symbols') && <MapSymbolsExplorer />}
          {(slide.interactiveModule === 'evs_kerala_geography' || slide.activityType === 'evs_kerala_geography') && <KeralaGeographyExplorer />}
          {(slide.interactiveModule === 'evs_backwaters_explorer' || slide.activityType === 'evs_backwaters_explorer') && <BackwatersExplorer />}
          {(slide.interactiveModule === 'educational_video' || slide.activityType === 'educational_video') && <EducationalVideo />}

          {/* Accompanying narrative below manipulative */}
          {content && (
            <div className="p-6 bg-[#F5F0E6] text-[#1B1922] rounded-2xl border border-[#D8CBB5] shadow-paper space-y-2.5">
              <p className={`slide-scaled-body text-[#1B1922] font-medium ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {renderTextWithPronunciation(content, language === 'en' || subject === 'English')}
              </p>
              {keyPoints.length > 0 && (
                <div className="pt-2 flex flex-wrap gap-2">
                  {keyPoints.map((point, idx) => (
                    <span key={idx} className="slide-scaled-caption px-3 py-1.5 rounded-lg bg-[#EFE6D5] text-[#1B1922] font-bold border border-[#D8CBB5]">
                      ✓ {point}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 4. Main Narrative Grid: Concept Details + Smartboard Touch Points (When no full manipulative) */}
      {!slide.emphasisWord && !slide.interactiveModule && !slide.activityType && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

          {/* Left/Top: Interactive Visual Box */}
          <div className="lg:col-span-5 bg-[#17151B] p-6 sm:p-7 rounded-3xl border border-[#2E263B] flex flex-col justify-between shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Sparkles className="w-32 h-32 text-[#7950B8]" />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="p-2 rounded-xl bg-[#1D1A24] text-[#A881E6] shadow-xs">
                  <Eye className="w-5 h-5" />
                </span>
                <span className="font-bold text-xs uppercase tracking-wider text-slate-300 font-mono">
                  {language === 'ml' ? 'ദൃശ്യ സഹായി' : 'Smartboard Visual Concept'}
                </span>
              </div>

              <div className="space-y-3">
                <div className="w-full min-h-[190px] rounded-2xl bg-[#111114] border border-[#2E263B] p-4 flex flex-col items-center justify-center text-center shadow-inner relative overflow-hidden">
                  <div className="w-full h-32 mb-2 flex items-center justify-center">
                    <ChapterIllustration2D
                      topic={slide.slideType || ''}
                      chapterTitle={`${slide.titleEn || ''} ${slide.titleMl || ''}`}
                      className="w-full h-full"
                    />
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-white font-malayalam leading-relaxed">
                    {language === 'ml'
                      ? (slide.visualDescriptionMl || slide.visualDescriptionEn || 'ആശയത്തെ വ്യക്തമാക്കുന്ന ദൃശ്യം')
                      : (slide.visualDescriptionEn || slide.visualDescriptionMl || 'Diagram illustrating concept')}
                  </p>
                </div>
              </div>
            </div>

            {/* Teacher Notes Tip */}
            {slide.teacherNotesMl && (
              <div className="mt-4 p-3.5 bg-[#111114] text-[#EDE5F7] rounded-2xl border border-[#2E263B] text-xs">
                <span className="font-black text-[#A881E6] block mb-0.5">അധ്യാപക സഹായി (Teacher Note):</span>
                <span className="font-malayalam text-slate-200">
                  {language === 'ml' ? slide.teacherNotesMl : (slide.teacherNotesEn || slide.teacherNotesMl)}
                </span>
              </div>
            )}
          </div>

          {/* Right/Bottom: Story Narrative & Key Insights on Warm Paper */}
          <div className="lg:col-span-7 bg-[#F5F0E6] text-[#1B1922] p-6 sm:p-8 rounded-2xl border border-[#D8CBB5] shadow-paper flex flex-col justify-between space-y-6">

            <div className="space-y-4">
              <p className={`slide-scaled-body text-[#1B1922] font-medium ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {renderTextWithPronunciation(content, language === 'en' || subject === 'English')}
              </p>

              {bilingualView && (
                <p className="slide-scaled-caption text-[#524B63] italic border-t border-[#D8CBB5] pt-3">
                  {renderTextWithPronunciation(
                    language === 'ml' ? slide.contentEn : slide.contentMl,
                    language === 'ml' || subject === 'English'
                  )}
                </p>
              )}

              {/* Difficult Words Touch Pronunciation Bar (For English Lessons) */}
              {difficultWordsMap.size > 0 && (
                <div className="mt-4 p-4 rounded-2xl bg-[#0D1226] border border-amber-500/30 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-amber-300">
                    <span className="flex items-center gap-1.5">
                      <Volume2 className="w-4 h-4 text-amber-300" />
                      <span>{language === 'ml' ? 'പ്രയാസമുള്ള വാക്കുകൾ (ഉച്ചാരണം കേൾക്കാൻ തൊടുക):' : 'Difficult Words (Tap to Hear Pronunciation):'}</span>
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">{difficultWordsMap.size} words</span>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {Array.from(difficultWordsMap.values()).map((vocab, i) => {
                      const isPronouncing = activePronouncedWord === vocab.word.toLowerCase();
                      return (
                        <button
                          key={i}
                          onClick={(e) => {
                            e.stopPropagation();
                            pronounceWord(vocab.word);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${isPronouncing
                            ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md scale-105'
                            : 'bg-[#070A14] hover:bg-amber-950/60 text-amber-200 border-amber-500/40 hover:border-amber-400'
                            }`}
                          title={`Click to hear pronunciation of "${vocab.word}"`}
                        >
                          <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                          <span className="font-mono font-black">{vocab.word}</span>
                          {vocab.meaningMl && (
                            <span className="text-xs text-slate-300 font-malayalam border-l border-white/20 pl-2">
                              {vocab.meaningMl}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Smartboard Touch Reveal Points */}
            {(keyPoints || []).length > 0 && (
              <div className="space-y-3 pt-2 border-t border-[#D8CBB5]">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#524B63] block">
                  {language === 'ml' ? 'പ്രധാന വസ്തുതകൾ (തൊട്ട് തുറക്കാം):' : 'Key Classroom Takeaways (Tap to Reveal):'}
                </span>

                <div className="space-y-2.5">
                  {(keyPoints || []).map((point, idx) => {
                    const isRevealed = !!revealedItems[idx];
                    return (
                      <motion.div
                        key={idx}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => toggleReveal(idx)}
                        className={`p-3.5 rounded-xl border transition-colors cursor-pointer flex items-start gap-3.5 select-none ${isRevealed
                          ? 'bg-[#DFF7ED] border-[#72D6B0] text-[#124D37]'
                          : 'bg-[#EFE6D5] hover:bg-[#E7DBC5] border-[#D8CBB5] text-[#1B1922]'
                          }`}
                      >
                        <div className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${isRevealed ? 'bg-[#72D6B0] text-[#124D37] font-extrabold' : 'bg-[#F5F0E6] text-[#563580] border border-[#D8CBB5]'
                          }`}>
                          {isRevealed ? <CheckCircle2 className="w-4 h-4" /> : <span className="text-xs font-bold">{idx + 1}</span>}
                        </div>

                        <div className="flex-1">
                          <p className={`slide-scaled-caption font-bold ${isRevealed ? 'text-[#124D37]' : 'text-[#1B1922]'} ${language === 'ml' ? 'font-malayalam' : ''}`}>
                            {point}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

        </div>
      )}

      {/* Embedded Activity Prompt if present */}
      {slide.activity && (
        <div className="p-6 bg-vaayana-softSurface border border-vaayana-softBorder rounded-3xl space-y-4 shadow-soft">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-xl bg-vaayana-dark text-vaayana-lime font-bold">
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <h4 className="font-black text-vaayana-textDark text-base sm:text-lg font-malayalam">
                {language === 'ml' ? slide.activity.titleMl : slide.activity.titleEn}
              </h4>
              <p className="text-xs sm:text-sm text-vaayana-textDarkMuted font-malayalam">
                {language === 'ml' ? slide.activity.instructionMl : slide.activity.instructionEn}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {slide.activity.items.map((item, idx) => (
              <div
                key={idx}
                className="p-4 bg-vaayana-soft rounded-2xl border border-vaayana-softBorder shadow-sm hover:shadow-card transition-all"
              >
                <span className="font-extrabold text-sm text-vaayana-textDark block font-malayalam">
                  {language === 'ml' ? item.titleMl : item.titleEn}
                </span>
                <span className="text-xs text-vaayana-textDarkMuted mt-1 block">
                  {language === 'ml' ? item.instructionMl : item.instructionEn}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default InteractiveSlideView;
