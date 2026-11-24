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
  { shape: '▲', label: 'A', color: 'text-cyan-300', bg: 'bg-cyan-950/80 border-cyan-500/50' },
  { shape: '◆', label: 'B', color: 'text-violet-300', bg: 'bg-violet-950/80 border-violet-500/50' },
  { shape: '●', label: 'C', color: 'text-emerald-300', bg: 'bg-emerald-950/80 border-emerald-500/50' },
  { shape: '■', label: 'D', color: 'text-amber-300', bg: 'bg-amber-950/80 border-amber-500/50' }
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
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#0B1020]/95 text-[#F1F4FF] p-8 sm:p-14 rounded-4xl border border-violet-500/30 shadow-2xl text-center max-w-2xl mx-auto space-y-6 select-none animate-fadeIn backdrop-blur-xl"
      >
        <div className="w-24 h-24 bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-3xl mx-auto flex items-center justify-center shadow-xl shadow-amber-950/80 font-black border border-amber-300/40">
          <Trophy className="w-14 h-14 text-white drop-shadow-md" />
        </div>

        <div className="space-y-2">
          <span className="text-xs uppercase tracking-widest px-4 py-1.5 rounded-full bg-[#121630] text-cyan-300 font-black border border-cyan-500/30 shadow-sm">
            Classroom Challenge Complete
          </span>
          <h3 className="text-3xl sm:text-4xl font-black font-malayalam text-white tracking-tight">
            {language === 'ml' ? 'അഭിനന്ദനങ്ങൾ കുട്ടികളേ!' : 'Congratulations Class 4!'}
          </h3>
          <p className="text-amber-300 text-lg sm:text-2xl font-black font-malayalam">
            {language === 'ml'
              ? `${questions.length} ചോദ്യങ്ങളിൽ ${score} എണ്ണം ശരിയായി!`
              : `Class scored ${score} out of ${questions.length} (${percentage}%)`}
          </p>
        </div>

        {/* Score Stars */}
        <div className="flex justify-center gap-2.5 py-2">
          {Array.from({ length: questions.length }).map((_, i) => (
            <div 
              key={i} 
              className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xl transition-transform ${
                i < score 
                  ? 'bg-amber-950/80 text-amber-300 border border-amber-500/60 font-black shadow-lg shadow-amber-950/60 scale-105' 
                  : 'bg-[#121630] text-indigo-400/30 border border-violet-500/20'
              }`}
            >
              ★
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3.5 justify-center pt-4">
          <button
            onClick={handleRestart}
            className="flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#121630] hover:bg-[#1A2044] text-[#F1F4FF] font-bold transition-all border border-violet-500/25 active:scale-95 cursor-pointer shadow-md"
          >
            <RotateCcw className="w-5 h-5 text-cyan-300" />
            <span className="font-malayalam">{language === 'ml' ? 'വീണ്ടും കളിക്കാം' : 'Play Again'}</span>
          </button>

          {onFinish && (
            <button
              onClick={onFinish}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white font-black transition-all shadow-xl shadow-violet-950/80 active:scale-95 text-base border border-cyan-400/40 cursor-pointer"
            >
              <span className="font-malayalam">{language === 'ml' ? 'പാഠത്തിലേക്ക് മടങ്ങുക' : 'Return to Lesson'}</span>
              <ArrowRight className="w-5 h-5 text-white" />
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
    <div className="bg-[#0B1020]/95 p-5 sm:p-8 rounded-4xl border border-violet-500/25 shadow-2xl space-y-6 max-w-4xl mx-auto select-none backdrop-blur-xl">
      
      {/* Top Game Bar: Progress, Timer & Teacher Controls */}
      <div className="flex items-center justify-between pb-3.5 border-b border-violet-500/20">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-violet-950/70 text-violet-300 flex items-center justify-center font-bold border border-violet-500/30 shadow-sm">
            <Sparkles className="w-4 h-4 text-cyan-300" />
          </span>
          <span className="text-xs font-black uppercase tracking-wider text-cyan-300 font-sans">
            VAAYANA CLASSROOM CHALLENGE
          </span>
          {currentQ.sourcePageRef && (
            <span className="hidden sm:inline-block text-[11px] font-bold text-indigo-300 bg-[#121630] px-2.5 py-0.5 rounded-lg border border-violet-500/20">
              {currentQ.sourcePageRef}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Animated Countdown Timer */}
          <div className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-xs sm:text-sm font-black border transition-colors ${
            timeLeft <= 5 
              ? 'bg-rose-950/90 text-rose-300 border-rose-500 animate-pulse shadow-[0_0_12px_rgba(244,63,94,0.5)]' 
              : 'bg-[#121630] text-[#F1F4FF] border-violet-500/25'
          }`}>
            <Clock className="w-4 h-4 text-amber-300" />
            <span>{timeLeft}s</span>
          </div>

          <button
            onClick={() => setIsTimerPaused(!isTimerPaused)}
            className="p-2 rounded-xl bg-[#121630] text-[#F1F4FF] hover:bg-[#1A2044] border border-violet-500/20 transition-all cursor-pointer"
            title={isTimerPaused ? 'Resume Timer' : 'Pause Timer'}
          >
            {isTimerPaused ? <Play className="w-4 h-4 text-cyan-300" /> : <Pause className="w-4 h-4 text-indigo-300" />}
          </button>

          {!isAnswered && (
            <button
              onClick={handleRevealAnswer}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#121630] hover:bg-[#1A2044] text-[#F1F4FF] text-xs font-extrabold border border-violet-500/25 shadow-sm cursor-pointer"
              title="Reveal Answer for Class"
            >
              <Eye className="w-3.5 h-3.5 text-cyan-300" />
              <span className="hidden sm:inline">Reveal</span>
            </button>
          )}

          <span className="text-xs font-black text-white px-3.5 py-1 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-full font-mono shadow-sm border border-violet-400/30">
            {currentIndex + 1} / {questions.length}
          </span>
        </div>
      </div>

      {/* Large Smartboard Question Banner */}
      <div className="bg-gradient-to-br from-[#121630] to-[#171B38] text-[#F1F4FF] p-6 sm:p-10 rounded-3xl text-center shadow-xl relative overflow-hidden border border-violet-500/30">
        <h3 className={`text-2xl sm:text-3xl md:text-4xl font-black leading-snug font-malayalam text-white`}>
          {questionText}
        </h3>
        {language === 'ml' && currentQ.questionEn && currentQ.questionEn !== currentQ.questionMl && (
          <p className="text-xs sm:text-sm text-indigo-200/70 mt-2.5 italic">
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

          let tileClass = 'bg-[#121630]/90 text-[#F1F4FF] border border-violet-500/25 hover:border-cyan-400/60 shadow-lg hover:shadow-cyan-500/15';
          let shapeBadgeClass = `${scheme.bg} ${scheme.color}`;

          if (isAnswered) {
            if (isCorrectChoice) {
              tileClass = 'bg-emerald-950/80 text-emerald-100 border-2 border-emerald-400 ring-4 ring-emerald-500/30 shadow-2xl scale-[1.02]';
              shapeBadgeClass = 'bg-emerald-600 text-white border-transparent';
            } else if (isSelected) {
              tileClass = 'bg-rose-950/80 text-rose-100 border-2 border-rose-500 opacity-90 ring-2 ring-rose-500/30';
              shapeBadgeClass = 'bg-rose-600 text-white border-transparent';
            } else {
              tileClass = 'opacity-35 bg-[#070A14] text-neutral-400 border-white/05';
            }
          }

          return (
            <motion.button
              key={idx}
              whileTap={{ scale: isAnswered ? 1 : 0.98 }}
              onClick={() => handleSelect(idx)}
              disabled={isAnswered}
              className={`p-5 sm:p-6 rounded-3xl text-left font-bold transition-all min-h-[90px] sm:min-h-[110px] flex items-center justify-between gap-4 text-lg sm:text-2xl cursor-pointer ${tileClass}`}
            >
              <div className="flex items-center gap-4">
                <span className={`w-11 h-11 sm:w-13 sm:h-13 rounded-2xl flex items-center justify-center font-black text-lg sm:text-xl shrink-0 shadow-md border ${shapeBadgeClass}`}>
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
              className="flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-black text-sm sm:text-base shadow-xl shadow-violet-950/70 transition-all active:scale-95 border border-cyan-400/40 cursor-pointer"
            >
              <span className="font-malayalam">
                {currentIndex === questions.length - 1 ? 'ഫലം കാണാം (Finish)' : 'അടുത്ത ചോദ്യം (Next)'}
              </span>
              <ArrowRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default QuizActivity;
