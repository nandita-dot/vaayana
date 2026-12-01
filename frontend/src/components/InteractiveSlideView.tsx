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
      className="bg-[#203B35] rounded-2xl p-5 sm:p-8 border border-[#31544C] shadow-editorial space-y-6 select-none"
      style={{ '--slide-font-scale': fontScale } as React.CSSProperties}
    >

      {/* Slide Header & Bilingual Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#31544C]">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-lg border ${(slide.slideType || '').includes('activity') || (slide.visualType || '').includes('activity') || (slide.interactiveModule || '') !== ''
              ? 'bg-[#E99A83] text-[#172D2A] border-[#D98268]'
              : (slide.slideType || '').includes('grounding')
                ? 'bg-[#EBCB78] text-[#172D2A] border-[#D6B45B]'
                : 'bg-[#B9A4E8] text-[#172D2A] border-[#9F86D8]'
              }`}>
              {slide.slideType ? slide.slideType.replace('_', ' ') : (slide.visualType || 'concept').replace('_', ' ')}
            </span>
            {slide.sourcePageRef && (
              <span className="text-xs font-bold text-[#C5C9C3] bg-[#172D2A] px-2.5 py-1 rounded-lg border border-[#31544C] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#EBCB78]" />
                <span>{slide.sourcePageRef}</span>
              </span>
            )}
          </div>
          <h2 className={`slide-scaled-title font-serif font-semibold text-[#F4EEDC] mt-2.5 tracking-tight ${language === 'ml' ? 'font-malayalam' : ''}`}>
            {title}
          </h2>
          {bilingualView && (
            <h3 className="text-lg font-semibold text-[#C5C9C3] mt-1 italic font-malayalam">
              {language === 'ml' ? slide.titleEn : slide.titleMl}
            </h3>
          )}
        </div>

        <button
          onClick={() => setBilingualView(!bilingualView)}
          className={`self-start sm:self-auto flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${bilingualView
            ? 'bg-[#B9A4E8] text-[#172D2A] border-[#9F86D8]'
            : 'bg-[#20252C] text-[#F4EEDC] hover:bg-[#2B323B] border-[#3D4652]'
            }`}
          title="Toggle side-by-side English/Malayalam translations"
        >
          <Layers className="w-4 h-4" />
          <span>{bilingualView ? 'Side-by-Side Active' : 'Dual Language'}</span>
        </button>
      </div>

      {/* Grounded Evidence Snippet Banner */}
      {slide.evidenceSnippet && (
        <div className="p-4 bg-[#172D2A] rounded-2xl border border-[#EBCB78]/40 text-xs sm:text-sm text-[#F4EEDC] flex items-start gap-3">
          <BookOpen className="w-4 h-4 text-[#EBCB78] shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-[#EBCB78] block text-xs">
              {language === 'ml' ? 'പാഠപുസ്തക തെളിവ് (Textbook Grounding):' : 'Textbook Citation Quote:'}
              {slide.sourcePageRef && <span className="ml-1.5 text-xs font-normal text-[#C5C9C3]">({slide.sourcePageRef})</span>}
            </span>
            <p className="italic text-[#F4EEDC] mt-0.5 leading-relaxed font-serif">"{slide.evidenceSnippet}"</p>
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
          <div className="lg:col-span-5 bg-[#20252C] p-6 sm:p-7 rounded-2xl border border-[#3D4652] flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="p-2 rounded-xl bg-[#172D2A] text-[#9BC9AE] border border-[#31544C]">
                  <Eye className="w-5 h-5" />
                </span>
                <span className="font-bold text-xs uppercase tracking-wider text-[#C5C9C3] font-mono">
                  {language === 'ml' ? 'ദൃശ്യ സഹായി' : 'Smartboard Visual Concept'}
                </span>
              </div>

              <div className="space-y-3">
                <div className="w-full min-h-[190px] rounded-xl bg-[#172D2A] border border-[#31544C] p-4 flex flex-col items-center justify-center text-center relative overflow-hidden">
                  <div className="w-full h-32 mb-2 flex items-center justify-center">
                    <ChapterIllustration2D
                      topic={slide.slideType || ''}
                      chapterTitle={`${slide.titleEn || ''} ${slide.titleMl || ''}`}
                      className="w-full h-full"
                    />
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-[#F4EEDC] font-malayalam leading-relaxed">
                    {language === 'ml'
                      ? (slide.visualDescriptionMl || slide.visualDescriptionEn || 'ആശയത്തെ വ്യക്തമാക്കുന്ന ദൃശ്യം')
                      : (slide.visualDescriptionEn || slide.visualDescriptionMl || 'Diagram illustrating concept')}
                  </p>
                </div>
              </div>
            </div>

            {/* Teacher Notes Tip */}
            {slide.teacherNotesMl && (
              <div className="mt-4 p-3.5 bg-[#172D2A] text-[#F4EEDC] rounded-xl border border-[#31544C] text-xs sm:text-sm">
                <span className="font-bold text-[#EBCB78] block mb-0.5">അധ്യാപക സഹായി (Teacher Note):</span>
                <span className="font-malayalam text-[#C5C9C3]">
                  {language === 'ml' ? slide.teacherNotesMl : (slide.teacherNotesEn || slide.teacherNotesMl)}
                </span>
              </div>
            )}
          </div>

          {/* Right/Bottom: Story Narrative & Key Insights on Warm Paper */}
          <div className="lg:col-span-7 surface-paper text-[#172D2A] p-6 sm:p-8 rounded-2xl border border-[#CFC6B0] shadow-paper flex flex-col justify-between space-y-6">

            <div className="space-y-4">
              <p className={`slide-scaled-body text-[#172D2A] font-medium ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {renderTextWithPronunciation(content, language === 'en' || subject === 'English')}
              </p>

              {bilingualView && (
                <p className="slide-scaled-caption text-[#4A5954] italic border-t border-[#CFC6B0] pt-3">
                  {renderTextWithPronunciation(
                    language === 'ml' ? slide.contentEn : slide.contentMl,
                    language === 'ml' || subject === 'English'
                  )}
                </p>
              )}

              {/* Difficult Words Touch Pronunciation Bar (For English Lessons) */}
              {difficultWordsMap.size > 0 && (
                <div className="mt-4 p-4 rounded-xl bg-[#EAE2CC] border border-[#CFC6B0] space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#172D2A]">
                    <span className="flex items-center gap-1.5">
                      <Volume2 className="w-4 h-4 text-[#172D2A]" />
                      <span>{language === 'ml' ? 'പ്രയാസമുള്ള വാക്കുകൾ (ഉച്ചാരണം കേൾക്കാൻ തൊടുക):' : 'Difficult Words (Tap to Hear Pronunciation):'}</span>
                    </span>
                    <span className="text-xs text-[#4A5954] font-mono">{difficultWordsMap.size} words</span>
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
                          className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-colors cursor-pointer border ${isPronouncing
                            ? 'bg-[#EBCB78] text-[#172D2A] border-[#D6B45B]'
                            : 'bg-[#172D2A] hover:bg-[#203B35] text-[#F4EEDC] border-[#31544C]'
                            }`}
                          title={`Click to hear pronunciation of "${vocab.word}"`}
                        >
                          <Volume2 className={`w-3.5 h-3.5 ${isPronouncing ? 'text-[#172D2A]' : 'text-[#9BC9AE]'}`} />
                          <span className="font-mono font-bold">{vocab.word}</span>
                          {vocab.meaningMl && (
                            <span className={`text-xs font-malayalam border-l pl-2 ${isPronouncing ? 'text-[#172D2A] border-[#172D2A]/30' : 'text-[#C5C9C3] border-[#31544C]'}`}>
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
              <div className="space-y-3 pt-2 border-t border-[#CFC6B0]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#4A5954] block">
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
                          ? 'bg-[#E2F1E8] border-[#9BC9AE] text-[#172D2A]'
                          : 'bg-[#EAE2CC] hover:bg-[#DFD5BA] border-[#CFC6B0] text-[#172D2A]'
                          }`}
                      >
                        <div className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${isRevealed ? 'bg-[#9BC9AE] text-[#172D2A] font-bold' : 'bg-[#F4EEDC] text-[#172D2A] border border-[#CFC6B0]'
                          }`}>
                          {isRevealed ? <CheckCircle2 className="w-4 h-4" /> : <span className="text-xs font-bold">{idx + 1}</span>}
                        </div>

                        <div className="flex-1">
                          <p className={`slide-scaled-caption font-bold text-[#172D2A] ${language === 'ml' ? 'font-malayalam' : ''}`}>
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
        <div className="p-6 surface-paper border border-[#CFC6B0] rounded-2xl space-y-4 shadow-paper">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-xl bg-[#172D2A] text-[#9BC9AE] font-bold">
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <h4 className="font-serif font-semibold text-[#172D2A] text-base sm:text-lg font-malayalam">
                {language === 'ml' ? slide.activity.titleMl : slide.activity.titleEn}
              </h4>
              <p className="text-xs sm:text-sm text-[#4A5954] font-malayalam">
                {language === 'ml' ? slide.activity.instructionMl : slide.activity.instructionEn}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {slide.activity.items.map((item, idx) => (
              <div
                key={idx}
                className="p-4 bg-[#EAE2CC] rounded-xl border border-[#CFC6B0]"
              >
                <span className="font-bold text-sm text-[#172D2A] block font-malayalam">
                  {language === 'ml' ? item.titleMl : item.titleEn}
                </span>
                <span className="text-xs text-[#4A5954] mt-1 block">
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
