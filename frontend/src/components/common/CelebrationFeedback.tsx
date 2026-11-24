import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Sparkles, Trophy, Star, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundService } from '../../services/soundService';

export interface CelebrationOptions {
  intensity?: 'gentle' | 'standard' | 'high' | 'milestone';
  x?: number; // 0 to 1
  y?: number; // 0 to 1
  playSound?: boolean;
}

/**
 * Universal helper to trigger satisfying, performant celebration effects
 * tailored for Kerala Class 4 smartboards.
 */
export const triggerSuccessCelebration = (options: CelebrationOptions = {}) => {
  const {
    intensity = 'standard',
    x = 0.5,
    y = 0.6,
    playSound = true
  } = options;

  if (playSound) {
    if (intensity === 'milestone') {
      soundService.play('celebration');
    } else {
      soundService.play('correct');
    }
  }

  // Throttle confetti counts to avoid GPU stutter on school netbooks/smartboards
  const particleMap = {
    gentle: 30,
    standard: 55,
    high: 85,
    milestone: 120
  };

  const count = particleMap[intensity] || 55;

  try {
    confetti({
      particleCount: count,
      spread: intensity === 'milestone' ? 95 : 70,
      origin: { x, y },
      colors: ['#22D3EE', '#10B981', '#F59E0B', '#8B5CF6', '#F472B6', '#FFFFFF'],
      disableForReducedMotion: true
    });

    if (intensity === 'milestone' || intensity === 'high') {
      setTimeout(() => {
        try {
          confetti({
            particleCount: Math.round(count * 0.6),
            spread: 80,
            angle: 60,
            origin: { x: Math.max(0.1, x - 0.2), y },
            colors: ['#22D3EE', '#10B981', '#FFD166'],
            disableForReducedMotion: true
          });
          confetti({
            particleCount: Math.round(count * 0.6),
            spread: 80,
            angle: 120,
            origin: { x: Math.min(0.9, x + 0.2), y },
            colors: ['#F59E0B', '#8B5CF6', '#FFFFFF'],
            disableForReducedMotion: true
          });
        } catch (_) {}
      }, 200);
    }
  } catch (_) {}
};

interface CelebrationBannerProps {
  show: boolean;
  messageEn?: string;
  messageMl?: string;
  subtextEn?: string;
  subtextMl?: string;
  type?: 'correct' | 'wrong' | 'info';
  className?: string;
  onDismiss?: () => void;
  compact?: boolean;
}

/**
 * Reusable, high-contrast, expressive success & feedback banner
 * for all smartboard learning activities.
 */
export const CelebrationBanner: React.FC<CelebrationBannerProps> = ({
  show,
  messageEn,
  messageMl,
  subtextEn,
  subtextMl,
  type = 'correct',
  className = '',
  onDismiss,
  compact = false
}) => {
  if (!show) return null;

  const isSuccess = type === 'correct';
  const isWrong = type === 'wrong';

  const defaultTitleMl = isSuccess 
    ? 'ശരിയുത്തരം! ഗംഭീരം! ✨' 
    : isWrong 
    ? 'ഒന്നുകൂടി പരിശ്രമിക്കൂ! 💡' 
    : 'ശ്രദ്ധിക്കുക ℹ️';

  const defaultTitleEn = isSuccess 
    ? 'Correct Answer! Superb! ✨' 
    : isWrong 
    ? 'Try Again! 💡' 
    : 'Notice ℹ️';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: -8 }}
        transition={{ type: 'spring', damping: 20, stiffness: 350 }}
        onClick={onDismiss}
        className={`relative overflow-hidden rounded-2xl select-none ${
          isSuccess
            ? 'bg-gradient-to-r from-emerald-950/95 via-[#0B251E] to-emerald-950/95 border-2 border-emerald-400/60 shadow-[0_0_35px_rgba(16,185,129,0.35)] text-white'
            : isWrong
            ? 'bg-gradient-to-r from-rose-950/95 via-[#251015] to-rose-950/95 border-2 border-rose-500/50 shadow-[0_0_30px_rgba(244,63,94,0.3)] text-rose-100'
            : 'bg-[#121630] border-2 border-violet-500/40 text-violet-100'
        } ${compact ? 'p-3' : 'p-4 sm:p-5'} ${className}`}
      >
        {/* Animated background celebratory shimmer */}
        {isSuccess && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1 }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
          />
        )}

        <div className="relative z-10 flex items-center gap-3.5 sm:gap-4">
          {/* Animated Icon Emblem */}
          <motion.div
            animate={isSuccess ? { scale: [1, 1.25, 1], rotate: [0, -8, 8, 0] } : { x: [-3, 3, -3, 3, 0] }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className={`shrink-0 rounded-2xl flex items-center justify-center ${
              compact ? 'w-10 h-10' : 'w-12 h-12 sm:w-14 sm:h-14'
            } ${
              isSuccess
                ? 'bg-gradient-to-br from-emerald-400 to-teal-500 text-[#070A14] shadow-lg shadow-emerald-500/50'
                : isWrong
                ? 'bg-rose-500 text-white shadow-lg shadow-rose-900/60'
                : 'bg-violet-600 text-white'
            }`}
          >
            {isSuccess ? (
              <CheckCircle2 className={compact ? 'w-6 h-6 stroke-[2.5]' : 'w-7 h-7 sm:w-8 sm:h-8 stroke-[2.5]'} />
            ) : isWrong ? (
              <Sparkles className={compact ? 'w-5 h-5' : 'w-7 h-7'} />
            ) : (
              <Star className={compact ? 'w-5 h-5' : 'w-7 h-7'} />
            )}
          </motion.div>

          {/* Text Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className={`font-black tracking-wide ${compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'} ${
                isSuccess ? 'text-emerald-300' : isWrong ? 'text-rose-300' : 'text-violet-200'
              } font-malayalam`}>
                {messageMl || defaultTitleMl}
              </h4>
              <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                isSuccess ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30' : 'bg-rose-500/20 text-rose-200'
              }`}>
                {messageEn || defaultTitleEn}
              </span>
            </div>

            {(subtextMl || subtextEn) && (
              <div className="mt-1 space-y-0.5 text-xs sm:text-sm text-slate-200/90 leading-snug">
                {subtextMl && <p className="font-malayalam font-semibold">{subtextMl}</p>}
                {subtextEn && <p className="font-medium text-slate-300/80">{subtextEn}</p>}
              </div>
            )}
          </div>

          {/* Celebratory Badge on Right */}
          {isSuccess && (
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 400 }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400/20 border border-amber-400/40 text-amber-300 font-black text-xs shrink-0 shadow-sm"
            >
              <Trophy className="w-4 h-4 text-amber-300" />
              <span>100%</span>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CelebrationBanner;
