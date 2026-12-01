import React, { useState, useEffect } from 'react';
import { QuizQuestion } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { soundService } from '../services/soundService';
import { triggerSuccessCelebration, CelebrationBanner } from './common/CelebrationFeedback';
import { 
  CheckCircle, 
  XCircle, 
  Trophy, 
  RotateCcw, 
  Sparkles,
  ArrowRight,
  Clock,
  Eye,
  Pause,
  Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface QuizActivityProps {
  questions: QuizQuestion[];
  onFinish?: () => void;
}

const QUIZ_TILE_SCHEMES = [
  { shape: '▲', label: 'A', color: 'text-[#172D2A]', bg: 'bg-[#E99A83] border-[#D98268]' },
  { shape: '◆', label: 'B', color: 'text-[#172D2A]', bg: 'bg-[#B9A4E8] border-[#9F86D8]' },
  { shape: '●', label: 'C', color: 'text-[#172D2A]', bg: 'bg-[#9BC9AE] border-[#7EB496]' },
  { shape: '■', label: 'D', color: 'text-[#172D2A]', bg: 'bg-[#EBCB78] border-[#D6B45B]' }
];

export const QuizActivity: React.FC<QuizActivityProps> = ({ questions, onFinish }) => {
  const { language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Classroom timer: 30 seconds countdown
  const [timeLeft, setTimeLeft] = useState(30);
  const [isTimerPaused, setIsTimerPaused] = useState(false);

  const currentQ = questions[currentIndex];

  useEffect(() => {
    setTimeLeft(30);
    setIsTimerPaused(false);
  }, [currentIndex]);

  useEffect(() => {
    if (isAnswered || quizFinished || isTimerPaused) return;

    if (timeLeft <= 0) {
      setIsAnswered(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(t => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isAnswered, quizFinished, isTimerPaused]);

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    const isCorrect = idx === currentQ.correctIndex;
    if (isCorrect) {
      setScore(s => s + 1);
      triggerSuccessCelebration({ intensity: 'high', y: 0.55 });
    } else {
      soundService.play('incorrect');
    }
  };

  const handleRevealAnswer = () => {
    soundService.play('click');
    setIsAnswered(true);
  };

  const handleNext = () => {
    soundService.play('click');
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(i => i + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
      triggerSuccessCelebration({ intensity: 'milestone', y: 0.5 });
    }
  };

  const handleRestart = () => {
    soundService.play('click');
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
    setTimeLeft(30);
  };

  if (!questions || questions.length === 0) {
    return (
      <div className="p-8 text-center text-indigo-300 font-malayalam">
        ചോദ്യങ്ങൾ ലഭ്യമല്ല (No quiz questions available).
      </div>
    );
  }

  // Quiz Finished Screen (Celebration Podium)
  if (quizFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#203B35] text-[#F4EEDC] p-8 sm:p-14 rounded-2xl border border-[#31544C] shadow-editorial text-center max-w-2xl mx-auto space-y-6 select-none animate-fadeIn"
      >
        <div className="w-24 h-24 bg-[#EBCB78] text-[#172D2A] rounded-2xl mx-auto flex items-center justify-center shadow-lg font-bold border border-[#D6B45B]">
          <Trophy className="w-12 h-12 text-[#172D2A]" />
        </div>

        <div className="space-y-2">
          <span className="text-xs uppercase tracking-widest px-4 py-1.5 rounded-full bg-[#172D2A] text-[#9BC9AE] font-bold border border-[#31544C] inline-block">
            Classroom Challenge Complete
          </span>
          <h3 className="text-3xl sm:text-4xl font-serif font-semibold font-malayalam text-[#F4EEDC] tracking-tight">
            {language === 'ml' ? 'അഭിനന്ദനങ്ങൾ കുട്ടികളേ!' : 'Congratulations Class 4!'}
          </h3>
          <p className="text-[#EBCB78] text-lg sm:text-2xl font-bold font-malayalam">
            {language === 'ml'
              ? `${questions.length} ചോദ്യങ്ങളിൽ ${score} എണ്ണം ശരിയായി!`
              : `Class scored ${score} out of ${questions.length} (${percentage}%)`}
          </p>
        </div>

        {/* Score Stars */}
        <div className="flex justify-center gap-2.5 py-2 flex-wrap">
          {Array.from({ length: questions.length }).map((_, i) => (
            <div 
              key={i} 
              className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-transform ${
                i < score 
                  ? 'bg-[#EBCB78] text-[#172D2A] border border-[#D6B45B] font-bold scale-105' 
                  : 'bg-[#172D2A] text-[#C5C9C3]/35 border border-[#31544C]'
              }`}
            >
              ★
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3.5 justify-center pt-4">
          <button
            onClick={handleRestart}
            className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#20252C] hover:bg-[#2B323B] text-[#F4EEDC] font-bold transition-colors border border-[#3D4652] active:scale-95 cursor-pointer"
          >
            <RotateCcw className="w-5 h-5 text-[#9BC9AE]" />
            <span className="font-malayalam">{language === 'ml' ? 'വീണ്ടും കളിക്കാം' : 'Play Again'}</span>
          </button>

          {onFinish && (
            <button
              onClick={onFinish}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#B9A4E8] hover:bg-[#AA91E0] text-[#172D2A] font-bold transition-colors active:scale-95 text-base cursor-pointer"
            >
              <span className="font-malayalam">{language === 'ml' ? 'പാഠത്തിലേക്ക് മടങ്ങുക' : 'Return to Lesson'}</span>
              <ArrowRight className="w-5 h-5 text-[#172D2A]" />
            </button>
          )}
        </div>
      </motion.div>
    );
  }

  const questionText = language === 'ml' ? (currentQ.questionMl || currentQ.questionEn) : (currentQ.questionEn || currentQ.questionMl);
  const options = language === 'ml' ? (currentQ.optionsMl.length ? currentQ.optionsMl : currentQ.optionsEn) : (currentQ.optionsEn.length ? currentQ.optionsEn : currentQ.optionsMl);
  const explanation = language === 'ml' ? (currentQ.explanationMl || currentQ.explanationEn) : (currentQ.explanationEn || currentQ.explanationMl);

  return (
    <div className="bg-[#203B35] p-5 sm:p-8 rounded-2xl border border-[#31544C] shadow-editorial space-y-6 max-w-4xl mx-auto select-none">
      
      {/* Top Game Bar: Progress, Timer & Teacher Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#31544C]">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-[#172D2A] text-[#EBCB78] flex items-center justify-center font-bold border border-[#31544C]">
            <Sparkles className="w-4 h-4" />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-[#9BC9AE] font-sans">
            VAAYANA CLASSROOM CHALLENGE
          </span>
          {currentQ.sourcePageRef && (
            <span className="hidden sm:inline-block text-xs font-semibold text-[#C5C9C3] bg-[#172D2A] px-2.5 py-0.5 rounded-lg border border-[#31544C]">
              {currentQ.sourcePageRef}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          {/* Animated Countdown Timer */}
          <div className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-xs sm:text-sm font-bold border transition-colors ${
            timeLeft <= 5 
              ? 'bg-[#E99A83] text-[#172D2A] border-[#D98268]' 
              : 'bg-[#20252C] text-[#F4EEDC] border-[#3D4652]'
          }`}>
            <Clock className={`w-4 h-4 ${timeLeft <= 5 ? 'text-[#172D2A]' : 'text-[#EBCB78]'}`} />
            <span>{timeLeft}s</span>
          </div>

          <button
            onClick={() => setIsTimerPaused(!isTimerPaused)}
            className="p-2 rounded-xl bg-[#20252C] text-[#F4EEDC] hover:bg-[#2B323B] border border-[#3D4652] transition-colors cursor-pointer"
            title={isTimerPaused ? 'Resume Timer' : 'Pause Timer'}
          >
            {isTimerPaused ? <Play className="w-4 h-4 text-[#9BC9AE]" /> : <Pause className="w-4 h-4 text-[#C5C9C3]" />}
          </button>

          {!isAnswered && (
            <button
              onClick={handleRevealAnswer}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#20252C] hover:bg-[#2B323B] text-[#F4EEDC] text-xs sm:text-sm font-bold border border-[#3D4652] cursor-pointer"
              title="Reveal Answer for Class"
            >
              <Eye className="w-4 h-4 text-[#EBCB78]" />
              <span className="hidden sm:inline">Reveal</span>
            </button>
          )}

          <span className="text-xs sm:text-sm font-bold text-[#172D2A] px-3.5 py-1 bg-[#B9A4E8] rounded-full font-mono">
            {currentIndex + 1} / {questions.length}
          </span>
        </div>
      </div>

      {/* Large Smartboard Question Banner (Warm Ivory Paper) */}
      <div className="surface-paper text-[#172D2A] p-6 sm:p-10 rounded-2xl text-center shadow-paper relative overflow-hidden border border-[#CFC6B0]">
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-semibold leading-snug font-malayalam text-[#172D2A]">
          {questionText}
        </h3>
        {language === 'ml' && currentQ.questionEn && currentQ.questionEn !== currentQ.questionMl && (
          <p className="text-sm text-[#4A5954] mt-3 italic font-medium">
            {currentQ.questionEn}
          </p>
        )}
      </div>

      {/* 4 Accessible Arena Choice Podiums */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
        {options.map((opt, idx) => {
          const scheme = QUIZ_TILE_SCHEMES[idx % QUIZ_TILE_SCHEMES.length];
          const isSelected = selectedOption === idx;
          const isCorrectChoice = idx === currentQ.correctIndex;

          let tileClass = 'bg-[#20252C] text-[#F4EEDC] border border-[#3D4652] hover:border-[#B9A4E8] hover:bg-[#2B323B]';
          let shapeBadgeClass = `${scheme.bg} ${scheme.color}`;

          if (isAnswered) {
            if (isCorrectChoice) {
              tileClass = 'bg-[#E2F1E8] text-[#172D2A] border-2 border-[#9BC9AE] shadow-md scale-[1.01]';
              shapeBadgeClass = 'bg-[#172D2A] text-[#9BC9AE] border-[#172D2A]';
            } else if (isSelected) {
              tileClass = 'bg-[#FBEAE4] text-[#172D2A] border-2 border-[#E99A83]';
              shapeBadgeClass = 'bg-[#172D2A] text-[#E99A83] border-[#172D2A]';
            } else {
              tileClass = 'opacity-45 bg-[#172D2A] text-[#C5C9C3] border border-[#31544C]';
            }
          }

          return (
            <motion.button
              key={idx}
              whileTap={{ scale: isAnswered ? 1 : 0.98 }}
              onClick={() => handleSelect(idx)}
              disabled={isAnswered}
              className={`p-5 sm:p-6 rounded-2xl text-left font-bold transition-all min-h-[88px] sm:min-h-[104px] flex items-center justify-between gap-4 text-lg sm:text-xl cursor-pointer ${tileClass}`}
            >
              <div className="flex items-center gap-4">
                <span className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center font-bold text-lg shrink-0 border ${shapeBadgeClass}`}>
                  {isAnswered && isCorrectChoice ? '✓' : isAnswered && isSelected ? '✕' : scheme.label}
                </span>
                <span className="font-malayalam leading-relaxed">{opt}</span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Answer Feedback & Pedagogical Explanation Banner */}
      {isAnswered && (
        <div className="space-y-4">
          <CelebrationBanner
            show={true}
            type={selectedOption === currentQ.correctIndex ? 'correct' : 'wrong'}
            messageMl={selectedOption === currentQ.correctIndex ? 'ശരിയുത്തരം! ഗംഭീരം! ✨' : 'നമുക്ക് ഒരുമിച്ച് മനസ്സിലാക്കാം 💡'}
            messageEn={selectedOption === currentQ.correctIndex ? 'Correct Answer! Superb!' : "Let's Learn Together"}
            subtextMl={explanation}
          />

          <div className="flex justify-end">
            <button
              onClick={handleNext}
              className="flex items-center gap-2.5 px-8 py-3.5 rounded-xl bg-[#EBCB78] hover:bg-[#E0BE64] text-[#172D2A] font-bold text-sm sm:text-base transition-colors active:scale-95 cursor-pointer"
            >
              <span className="font-malayalam">
                {currentIndex === questions.length - 1 ? 'ഫലം കാണാം (Finish)' : 'അടുത്ത ചോദ്യം (Next)'}
              </span>
              <ArrowRight className="w-5 h-5 text-[#172D2A]" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default QuizActivity;
