import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EmphasisWord, EmphasisAnimationEffect } from '../../types';
import { RotateCcw, Volume2, Sparkles, Flame, Snowflake, ArrowUp, ArrowDown, Zap, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';

interface EmphasisWordAnimatorProps {
  emphasisWord: EmphasisWord;
  onComplete?: () => void;
}

export const EmphasisWordAnimator: React.FC<EmphasisWordAnimatorProps> = ({
  emphasisWord,
  onComplete
}) => {
  const [animationKey, setAnimationKey] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const replay = () => {
    setAnimationKey(prev => prev + 1);
    setIsPlaying(true);
    if (emphasisWord.effect === 'enormous' || emphasisWord.effect === 'huge') {
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (e) {}
    }
  };

  const getEffectVariants = (effect: EmphasisAnimationEffect) => {
    switch (effect) {
      case 'enormous':
      case 'huge':
        return {
          initial: { scale: 0.15, opacity: 0, rotate: -5 },
          animate: { 
            scale: [0.15, 1.45, 1.15, 1.3], 
            opacity: 1, 
            rotate: [-5, 4, -2, 0],
            transition: { 
              duration: 1.8, 
              times: [0, 0.5, 0.75, 1],
              ease: "easeOut"
            } 
          }
        };

      case 'tiny':
        return {
          initial: { scale: 2.2, opacity: 0 },
          animate: { 
            scale: [2.2, 0.25, 0.4], 
            opacity: 1,
            transition: { duration: 1.6, times: [0, 0.7, 1], ease: "easeInOut" } 
          }
        };

      case 'fast':
        return {
          initial: { x: -600, opacity: 0, skewX: 20 },
          animate: { 
            x: [ -600, 40, -15, 0 ], 
            opacity: 1,
            skewX: [20, -10, 0],
            transition: { duration: 0.8, ease: "backOut" } 
          }
        };

      case 'slow':
        return {
          initial: { x: -300, opacity: 0 },
          animate: { 
            x: 0, 
            opacity: 1,
            transition: { duration: 3.2, ease: "linear" } 
          }
        };

      case 'up':
        return {
          initial: { y: 250, opacity: 0 },
          animate: { 
            y: [250, -30, 0], 
            opacity: 1,
            transition: { duration: 1.4, ease: "easeOut" } 
          }
        };

      case 'down':
        return {
          initial: { y: -250, opacity: 0 },
          animate: { 
            y: [-250, 30, 0], 
            opacity: 1,
            transition: { duration: 1.2, type: "spring", bounce: 0.6 } 
          }
        };

      case 'hot':
        return {
          initial: { scale: 0.8, opacity: 0 },
          animate: { 
            scale: [0.8, 1.1, 1.05], 
            opacity: 1,
            filter: [
              "drop-shadow(0px 0px 0px rgba(239,68,68,0))", 
              "drop-shadow(0px 0px 30px rgba(239,68,68,0.8))", 
              "drop-shadow(0px 0px 15px rgba(245,158,11,0.6))"
            ],
            transition: { duration: 1.6, repeat: Infinity, repeatType: "reverse" as const } 
          }
        };

      case 'cold':
        return {
          initial: { scale: 0.9, opacity: 0 },
          animate: { 
            scale: [0.9, 1.02, 1], 
            opacity: 1,
            filter: [
              "drop-shadow(0px 0px 0px rgba(59,130,246,0))", 
              "drop-shadow(0px 0px 25px rgba(59,130,246,0.8))", 
              "drop-shadow(0px 0px 10px rgba(147,197,253,0.5))"
            ],
            transition: { duration: 2.0, repeat: Infinity, repeatType: "reverse" as const } 
          }
        };

      case 'bounce':
      default:
        return {
          initial: { y: -100, opacity: 0 },
          animate: { 
            y: [ -100, 0, -30, 0, -10, 0 ], 
            opacity: 1,
            transition: { duration: 1.4, ease: "easeOut" } 
          }
        };
    }
  };

  const effectStyleConfig: Record<EmphasisAnimationEffect, {
    bg: string;
    border: string;
    textColor: string;
    badgeBg: string;
    icon: React.ReactNode;
  }> = {
    enormous: {
      bg: 'bg-[#F5F0E6]',
      border: 'border-[#FFD166]',
      textColor: 'text-[#1B1922]',
      badgeBg: 'bg-[#FFF3D1] text-[#5C4308] border-[#FFD166]',
      icon: <Sparkles className="w-5 h-5 text-[#B45309]" />
    },
    huge: {
      bg: 'bg-[#F5F0E6]',
      border: 'border-[#7950B8]',
      textColor: 'text-[#563580]',
      badgeBg: 'bg-[#EDE5F7] text-[#563580] border-[#7950B8]/40',
      icon: <Sparkles className="w-5 h-5 text-[#7950B8]" />
    },
    tiny: {
      bg: 'bg-[#F5F0E6]',
      border: 'border-[#72D6B0]',
      textColor: 'text-[#124D37]',
      badgeBg: 'bg-[#DFF7ED] text-[#124D37] border-[#72D6B0]',
      icon: <Sparkles className="w-4 h-4 text-[#124D37]" />
    },
    fast: {
      bg: 'bg-[#F5F0E6]',
      border: 'border-[#FF8066]',
      textColor: 'text-[#6B2416]',
      badgeBg: 'bg-[#FFE3DD] text-[#6B2416] border-[#FF8066]',
      icon: <Zap className="w-5 h-5 text-[#C2410C]" />
    },
    slow: {
      bg: 'bg-[#F5F0E6]',
      border: 'border-[#65C7F7]',
      textColor: 'text-[#0D4363]',
      badgeBg: 'bg-[#DFF3FD] text-[#0D4363] border-[#65C7F7]',
      icon: <Clock className="w-5 h-5 text-[#0D4363]" />
    },
    up: {
      bg: 'bg-[#F5F0E6]',
      border: 'border-[#72D6B0]',
      textColor: 'text-[#124D37]',
      badgeBg: 'bg-[#DFF7ED] text-[#124D37] border-[#72D6B0]',
      icon: <ArrowUp className="w-5 h-5 text-[#124D37]" />
    },
    down: {
      bg: 'bg-[#F5F0E6]',
      border: 'border-[#FFD166]',
      textColor: 'text-[#5C4308]',
      badgeBg: 'bg-[#FFF3D1] text-[#5C4308] border-[#FFD166]',
      icon: <ArrowDown className="w-5 h-5 text-[#5C4308]" />
    },
    hot: {
      bg: 'bg-[#F5F0E6]',
      border: 'border-[#FF8066]',
      textColor: 'text-[#6B2416]',
      badgeBg: 'bg-[#FFE3DD] text-[#6B2416] border-[#FF8066]',
      icon: <Flame className="w-5 h-5 text-[#C2410C]" />
    },
    cold: {
      bg: 'bg-[#F5F0E6]',
      border: 'border-[#65C7F7]',
      textColor: 'text-[#0D4363]',
      badgeBg: 'bg-[#DFF3FD] text-[#0D4363] border-[#65C7F7]',
      icon: <Snowflake className="w-5 h-5 text-[#0D4363]" />
    },
    bounce: {
      bg: 'bg-[#F5F0E6]',
      border: 'border-[#7950B8]',
      textColor: 'text-[#563580]',
      badgeBg: 'bg-[#EDE5F7] text-[#563580] border-[#7950B8]/40',
      icon: <Sparkles className="w-5 h-5 text-[#7950B8]" />
    },
    none: {
      bg: 'bg-[#F5F0E6]',
      border: 'border-[#D8CBB5]',
      textColor: 'text-[#1B1922]',
      badgeBg: 'bg-[#EFE6D5] text-[#1B1922] border-[#D8CBB5]',
      icon: <Sparkles className="w-5 h-5 text-[#524B63]" />
    }
  };

  const style = effectStyleConfig[emphasisWord.effect] || effectStyleConfig.enormous;
  const variants = getEffectVariants(emphasisWord.effect);

  return (
    <div className={`relative overflow-hidden rounded-2xl p-6 sm:p-8 border-2 ${style.border} ${style.bg} shadow-paper flex flex-col items-center justify-center min-h-[280px] text-center select-none`}>
      
      {/* Top Tag & Effect Badge */}
      <div className="w-full flex items-center justify-between gap-2 pb-4">
        <span className="text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg bg-[#EFE6D5] text-[#1B1922] border border-[#D8CBB5] flex items-center gap-1.5">
          {style.icon}
          <span>Word Power: {emphasisWord.effect.toUpperCase()}</span>
        </span>

        <button
          onClick={replay}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#18171D] hover:bg-[#211F28] text-[#EDE5F7] font-bold text-xs border border-[#2E2A38] transition-colors cursor-pointer"
          title="Replay animation"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#FFD166]" />
          <span>Replay</span>
        </button>
      </div>

      {/* Main Animated Word Display */}
      <div className="my-auto py-6 cursor-pointer" onClick={replay}>
        <AnimatePresence mode="wait">
          <motion.div
            key={animationKey}
            initial={variants.initial}
            animate={variants.animate}
            className="flex flex-col items-center justify-center"
          >
            <h1 className={`font-extrabold tracking-tight ${style.textColor} leading-none font-reading ${
              emphasisWord.effect === 'enormous' || emphasisWord.effect === 'huge'
                ? 'text-5xl sm:text-7xl'
                : emphasisWord.effect === 'tiny'
                ? 'text-3xl sm:text-4xl'
                : 'text-4xl sm:text-6xl'
            }`}>
              {emphasisWord.word}
            </h1>
          </motion.div>
        </AnimatePresence>

        {/* Malayalam Meaning Reveal Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="mt-5 flex flex-col items-center gap-2"
        >
          <div className={`px-5 py-2 rounded-xl font-malayalam font-extrabold text-xl sm:text-2xl border ${style.badgeBg}`}>
            {emphasisWord.meaningMl}
          </div>
          {emphasisWord.exampleSentenceEn && (
            <p className="text-base sm:text-lg font-reading font-medium text-[#1B1922] mt-2 italic max-w-xl">
              "{emphasisWord.exampleSentenceEn}"
            </p>
          )}
          {emphasisWord.exampleSentenceMl && (
            <p className="text-sm font-malayalam text-[#524B63] max-w-xl">
              {emphasisWord.exampleSentenceMl}
            </p>
          )}
        </motion.div>
      </div>

      {/* Bottom Hint */}
      <div className="text-xs font-semibold text-[#524B63] mt-2">
        Touch the word to replay animation
      </div>

    </div>
  );
};
