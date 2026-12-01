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
    <div className="bg-[#F5F0E6] rounded-2xl p-6 sm:p-7 border border-[#D8CBB5] shadow-paper space-y-5 text-[#1B1922]">
      
      {/* Header with Title and Step Dots */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#D8CBB5]">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#563580] bg-[#EDE5F7] px-3 py-1 rounded-md border border-[#7950B8]/30 inline-block">
            Concept Visualizer
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#1B1922] mt-2 font-malayalam">
            {conceptAnimation.titleMl || conceptAnimation.titleEn}
          </h3>
          <p className="text-sm text-[#524B63]">{conceptAnimation.titleEn}</p>
        </div>

        {/* Step Progress Pills */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto">
          {steps.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStepIndex(idx)}
              className={`transition-all cursor-pointer ${
                idx === currentStepIndex
                  ? 'w-7 h-3 bg-[#7950B8] rounded-full'
                  : idx < currentStepIndex
                  ? 'w-3 h-3 bg-[#72D6B0] rounded-full'
                  : 'w-3 h-3 bg-[#D8CBB5] rounded-full'
              }`}
              title={`Go to step ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Main Interactive Stage for the Animated Step */}
      <div className="bg-[#EFE6D5] border border-[#D8CBB5] rounded-xl p-5 min-h-[200px] flex flex-col items-center justify-center text-center relative overflow-hidden">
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
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F5F0E6] text-[#1B1922] font-bold text-xs border border-[#D8CBB5]">
              <span className="w-5 h-5 rounded-md bg-[#FFD166] text-[#5C4308] flex items-center justify-center text-xs font-extrabold">
                {currentStep.stepNumber}
              </span>
              <span className="font-malayalam">{currentStep.labelMl}</span>
              <span className="text-[#524B63]">({currentStep.labelEn})</span>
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
                      idx === currentStepIndex ? 'bg-[#72D6B0] text-[#124D37] border-[#124D37]/30' : 'bg-[#F5F0E6] text-[#524B63] border-[#D8CBB5]'
                    }`}>
                      {idx === 0 ? '🌱' : idx === 1 ? '🌿' : idx === 2 ? '🪴' : '🌸'}
                    </div>
                    <span className="text-xs font-bold text-[#524B63] mt-1 font-malayalam">{s.labelMl}</span>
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
                          ? 'bg-[#F5F0E6] border-[#7950B8] text-[#1B1922]'
                          : 'bg-[#F5F0E6]/70 border-[#D8CBB5] text-[#524B63]'
                      }`}
                    >
                      <span className="text-base">{idx === 0 ? '🌾' : idx === 1 ? '🦗' : idx === 2 ? '🐸' : idx === 3 ? '🐍' : '🦅'}</span>
                      <span className="font-malayalam">{s.labelMl}</span>
                    </motion.div>
                    {idx < steps.length - 1 && (
                      <ArrowRight className={`w-4 h-4 ${idx < currentStepIndex ? 'text-[#124D37]' : 'text-[#524B63]/40'}`} />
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
                    className="p-3 bg-[#F5F0E6] rounded-xl border border-[#D8CBB5] flex items-center gap-2"
                  >
                    <span className="text-lg">🥥</span>
                    <span className="text-lg">🥥</span>
                    <span className="text-lg">🥥</span>
                    <span className="text-xs font-bold text-[#1B1922]">3 nos</span>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Malayalam and English Explanation */}
            <div className="space-y-1.5 max-w-xl mx-auto pt-2">
              <p className="text-base sm:text-lg font-bold text-[#1B1922] font-malayalam leading-relaxed">
                {currentStep.descriptionMl}
              </p>
              <p className="text-sm text-[#524B63]">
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
          className="flex items-center gap-1.5 px-4 min-h-[42px] rounded-xl bg-[#EFE6D5] hover:bg-[#E5DAC4] disabled:opacity-40 text-[#1B1922] font-bold text-xs border border-[#D8CBB5] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>മുൻപത്തേത് (Previous)</span>
        </button>

        <span className="text-xs font-mono font-bold text-[#524B63]">
          Step {currentStepIndex + 1} of {steps.length}
        </span>

        {currentStepIndex < steps.length - 1 ? (
          <button
            onClick={handleNext}
            className="flex items-center gap-1.5 px-5 min-h-[42px] rounded-xl bg-[#7950B8] hover:bg-[#8B62CC] text-white font-bold text-xs transition-colors cursor-pointer"
          >
            <span>അടുത്ത ഘട്ടം (Next Step)</span>
            <ChevronRight className="w-4 h-4 text-[#FFD166]" />
          </button>
        ) : (
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-4 min-h-[42px] rounded-xl bg-[#FFD166] hover:bg-[#F5C24D] text-[#5C4308] font-bold text-xs border border-[#D8CBB5] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>വീണ്ടും കാണാം (Replay)</span>
          </button>
        )}
      </div>

    </div>
  );
};
