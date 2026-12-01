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
      colors: ['#7950B8', '#FFD166', '#FF8066', '#65C7F7', '#72D6B0', '#F5F0E6'],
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
            colors: ['#72D6B0', '#65C7F7', '#FFD166'],
            disableForReducedMotion: true
          });
          confetti({
            particleCount: Math.round(count * 0.6),
            spread: 80,
            angle: 120,
            origin: { x: Math.min(0.9, x + 0.2), y },
            colors: ['#FF8066', '#7950B8', '#F5F0E6'],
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
        className={`relative overflow-hidden rounded-2xl select-none border ${
          isSuccess
            ? 'bg-[#F5F0E6] border-[#72D6B0] text-[#1B1922] shadow-paper'
            : isWrong
            ? 'bg-[#F5F0E6] border-[#FF8066] text-[#1B1922] shadow-paper'
            : 'bg-[#18171D] border-[#7950B8]/50 text-[#EDE5F7]'
        } ${compact ? 'p-3' : 'p-4 sm:p-5'} ${className}`}
      >
        <div className="relative z-10 flex items-center gap-3.5 sm:gap-4">
          {/* Icon Emblem */}
          <motion.div
            animate={isSuccess ? { scale: [1, 1.15, 1] } : { x: [-3, 3, -3, 3, 0] }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className={`shrink-0 rounded-xl flex items-center justify-center ${
              compact ? 'w-10 h-10' : 'w-12 h-12 sm:w-14 sm:h-14'
            } ${
              isSuccess
                ? 'bg-[#72D6B0] text-[#124D37]'
                : isWrong
                ? 'bg-[#FF8066] text-[#6B2416]'
                : 'bg-[#7950B8] text-white'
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
              <h4 className={`font-extrabold tracking-tight ${compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'} ${
                isSuccess ? 'text-[#124D37]' : isWrong ? 'text-[#6B2416]' : 'text-[#EDE5F7]'
              } font-malayalam`}>
                {messageMl || defaultTitleMl}
              </h4>
              <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md ${
                isSuccess
                  ? 'bg-[#DFF7ED] text-[#124D37] border border-[#72D6B0]/60'
                  : isWrong
                  ? 'bg-[#FFE3DD] text-[#6B2416] border border-[#FF8066]/60'
                  : 'bg-[#261D35] text-[#EDE5F7]'
              }`}>
                {messageEn || defaultTitleEn}
              </span>
            </div>

            {(subtextMl || subtextEn) && (
              <div className={`mt-1 space-y-0.5 text-xs sm:text-sm leading-snug ${
                isSuccess || isWrong ? 'text-[#524B63]' : 'text-[#BDB4CC]'
              }`}>
                {subtextMl && <p className="font-malayalam font-semibold">{subtextMl}</p>}
                {subtextEn && <p className="font-medium">{subtextEn}</p>}
              </div>
            )}
          </div>

          {/* Celebratory Badge on Right */}
          {isSuccess && (
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 350 }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFD166] border border-[#D8CBB5] text-[#5C4308] font-extrabold text-xs shrink-0"
            >
              <Trophy className="w-4 h-4" />
              <span>100%</span>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CelebrationBanner;
