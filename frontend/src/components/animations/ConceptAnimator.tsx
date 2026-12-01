import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ConceptAnimationData } from '../../types';
import { 
  ChevronRight, 
  ChevronLeft, 
  Play, 
  RotateCcw, 
  Sparkles, 
  CheckCircle2,
  TreePine,
  ArrowRight,
  Calculator
} from 'lucide-react';

interface ConceptAnimatorProps {
  conceptAnimation: ConceptAnimationData;
}

export const ConceptAnimator: React.FC<ConceptAnimatorProps> = ({ conceptAnimation }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const steps = conceptAnimation.steps || [];
  const currentStep = steps[currentStepIndex];

  const handleNext = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(i => i + 1);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(i => i - 1);
    }
  };

  const handleReset = () => {
    setCurrentStepIndex(0);
  };

  if (!steps.length) return null;

  return (
    <div className="bg-[#F4EEDC] rounded-2xl p-6 sm:p-7 border border-[#CFC6B0] shadow-paper space-y-5 text-[#172D2A]">
      
      {/* Header with Title and Step Dots */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#CFC6B0]">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#2B1F4E] bg-[#EFEAF9] px-3 py-1 rounded-md border border-[#B9A4E8] inline-block">
            Concept Visualizer
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-[#172D2A] mt-2 font-malayalam">
            {conceptAnimation.titleMl || conceptAnimation.titleEn}
          </h3>
          <p className="text-sm text-[#4A5954]">{conceptAnimation.titleEn}</p>
        </div>

        {/* Step Progress Pills */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto">
          {steps.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStepIndex(idx)}
              className={`transition-all cursor-pointer ${
                idx === currentStepIndex
                  ? 'w-7 h-3 bg-[#203B35] rounded-full'
                  : idx < currentStepIndex
                  ? 'w-3 h-3 bg-[#9BC9AE] rounded-full'
                  : 'w-3 h-3 bg-[#CFC6B0] rounded-full'
              }`}
              title={`Go to step ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Main Interactive Stage for the Animated Step */}
      <div className="bg-[#EAE2CC] border border-[#CFC6B0] rounded-xl p-5 min-h-[190px] flex flex-col items-center justify-center text-center relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStepIndex}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="w-full space-y-4"
          >
            {/* Step Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F4EEDC] text-[#172D2A] font-bold text-xs border border-[#CFC6B0]">
              <span className="w-5 h-5 rounded-md bg-[#EBCB78] text-[#4A3809] flex items-center justify-center text-xs font-extrabold">
                {currentStep.stepNumber}
              </span>
              <span className="font-malayalam">{currentStep.labelMl}</span>
              <span className="text-[#4A5954]">({currentStep.labelEn})</span>
            </div>

            {/* Visual Subject Stage representation */}
            {conceptAnimation.type === 'plant_growth' && (
              <div className="py-4 flex justify-center items-end gap-6 h-28">
                {steps.map((s, idx) => (
                  <motion.div
                    key={idx}
                    animate={{
                      scale: idx === currentStepIndex ? 1.2 : 0.9,
                      opacity: idx <= currentStepIndex ? 1 : 0.35
                    }}
                    className="flex flex-col items-center"
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg border ${
                      idx === currentStepIndex ? 'bg-[#9BC9AE] text-[#143326] border-[#143326]/30' : 'bg-[#F4EEDC] text-[#4A5954] border-[#CFC6B0]'
                    }`}>
                      {idx === 0 ? '🌱' : idx === 1 ? '🌿' : idx === 2 ? '🪴' : '🌸'}
                    </div>
                    <span className="text-xs font-bold text-[#4A5954] mt-1 font-malayalam">{s.labelMl}</span>
                  </motion.div>
                ))}
              </div>
            )}

            {conceptAnimation.type === 'food_chain' && (
              <div className="py-4 flex flex-wrap justify-center items-center gap-3">
                {steps.map((s, idx) => (
                  <React.Fragment key={idx}>
                    <motion.div
                      animate={{
                        scale: idx === currentStepIndex ? 1.08 : 0.95,
                        opacity: idx <= currentStepIndex ? 1 : 0.4
                      }}
                      className={`p-3 rounded-xl border font-bold text-xs flex items-center gap-2 ${
                        idx === currentStepIndex
                          ? 'bg-[#F4EEDC] border-[#203B35] text-[#172D2A]'
                          : 'bg-[#F4EEDC]/70 border-[#CFC6B0] text-[#4A5954]'
                      }`}
                    >
                      <span className="text-base">{idx === 0 ? '🌾' : idx === 1 ? '🦗' : idx === 2 ? '🐸' : idx === 3 ? '🐍' : '🦅'}</span>
                      <span className="font-malayalam">{s.labelMl}</span>
                    </motion.div>
                    {idx < steps.length - 1 && (
                      <ArrowRight className={`w-4 h-4 ${idx < currentStepIndex ? 'text-[#143326]' : 'text-[#4A5954]/40'}`} />
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}

            {conceptAnimation.type === 'count_group' && (
              <div className="py-2 flex flex-wrap justify-center gap-3">
                {Array.from({ length: currentStep.stepNumber || 3 }).map((_, gIdx) => (
                  <motion.div
                    key={gIdx}
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    className="p-3 bg-[#F4EEDC] rounded-xl border border-[#CFC6B0] flex items-center gap-2"
                  >
                    <span className="text-lg">🥥</span>
                    <span className="text-lg">🥥</span>
                    <span className="text-lg">🥥</span>
                    <span className="text-xs font-bold text-[#172D2A]">3 nos</span>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Malayalam and English Explanation */}
            <div className="space-y-1.5 max-w-xl mx-auto pt-2">
              <p className="text-base sm:text-lg font-bold text-[#172D2A] font-malayalam leading-relaxed">
                {currentStep.descriptionMl}
              </p>
              <p className="text-sm text-[#4A5954]">
                {currentStep.descriptionEn}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Step Navigation Controls */}
      <div className="flex items-center justify-between pt-1">
        <button
          onClick={handlePrev}
          disabled={currentStepIndex === 0}
          className="flex items-center gap-1.5 px-4 min-h-[44px] rounded-xl bg-[#EAE2CC] hover:bg-[#DFD5BC] disabled:opacity-40 text-[#172D2A] font-bold text-xs sm:text-sm border border-[#CFC6B0] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>മുൻപത്തേത് (Previous)</span>
        </button>

        <span className="text-xs sm:text-sm font-mono font-bold text-[#4A5954]">
          Step {currentStepIndex + 1} of {steps.length}
        </span>

        {currentStepIndex < steps.length - 1 ? (
          <button
            onClick={handleNext}
            className="flex items-center gap-1.5 px-5 min-h-[44px] rounded-xl bg-[#203B35] hover:bg-[#172D2A] text-[#F4EEDC] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
          >
            <span>അടുത്ത ഘട്ടം (Next)</span>
            <ChevronRight className="w-4 h-4 text-[#EBCB78]" />
          </button>
        ) : (
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-4 min-h-[44px] rounded-xl bg-[#EBCB78] hover:bg-[#E2BE63] text-[#4A3809] font-bold text-xs sm:text-sm border border-[#CFC6B0] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>വീണ്ടും കാണാം (Replay)</span>
          </button>
        )}
      </div>

    </div>
  );
};
