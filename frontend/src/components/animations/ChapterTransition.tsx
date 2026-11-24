import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { Sparkles, Trophy, ArrowRight, X, Star } from 'lucide-react';
import { triggerSuccessCelebration } from '../common/CelebrationFeedback';
import { soundService } from '../../services/soundService';

interface ChapterTransitionProps {
  isOpen: boolean;
  chapterTitleEn: string;
  chapterTitleMl: string;
  nextChapterTitleEn?: string;
  nextChapterTitleMl?: string;
  onProceed?: () => void;
  onClose?: () => void;
}

export const ChapterTransition: React.FC<ChapterTransitionProps> = ({
  isOpen,
  chapterTitleEn,
  chapterTitleMl,
  nextChapterTitleEn,
  nextChapterTitleMl,
  onProceed,
  onClose
}) => {
  const { language } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<'flying' | 'milestone'>('flying');

  useEffect(() => {
    if (isOpen) {
      setPhase(shouldReduceMotion ? 'milestone' : 'flying');

      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      // Audio effects: peaceful engine/wind glide then victory chime
      soundService.play('whoosh');
      const fanfareTimeout = setTimeout(() => {
        soundService.play('celebration');
      }, 700);

      // Trigger celebratory particle burst at the start
      triggerSuccessCelebration({ intensity: 'high', y: 0.45, playSound: false });

      // Serene, majestic chapter flight duration (11.0s) before revealing the chapter milestone card
      const flightTimer = setTimeout(() => {
        setPhase('milestone');
        // Extra congratulatory burst on reaching destination card
        triggerSuccessCelebration({ intensity: 'standard', y: 0.5, playSound: false });
      }, 11000);

      return () => {
        clearTimeout(fanfareTimeout);
        clearTimeout(flightTimer);
        document.body.style.overflow = originalOverflow;
        soundService.stopCelebration();
      };
    } else {
      soundService.stopCelebration();
    }
  }, [isOpen, shouldReduceMotion]);

  if (!isOpen) return null;

  const content = (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] z-[9999] flex items-center justify-center p-4 bg-[#060814]/95 backdrop-blur-2xl overflow-hidden select-none transition-all duration-300"
        onClick={() => {
          // Allow teacher or child to tap anywhere during flight to land immediately on the milestone card
          if (phase === 'flying') {
            setPhase('milestone');
            triggerSuccessCelebration({ intensity: 'standard', y: 0.5, playSound: false });
          }
        }}
      >
        {/* =========================================================================
            PHASE 1: THE CALM, MAJESTIC CHAPTER FLIGHT
            Atmospheric twilight sky with parallax clouds, twinkling stars, and an
            expressive, polished cartoon explorer airplane with gentle banking.
           ========================================================================= */}
        {phase === 'flying' && !shouldReduceMotion && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">

            {/* Horizon Warmth / Sunset Glow */}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-amber-500/10 via-violet-900/10 to-transparent pointer-events-none" />

            {/* Distant Twinkling Stars */}
            <div className="absolute inset-0 pointer-events-none">
              {[
                { top: '15%', left: '12%', size: 'w-2 h-2', delay: '0s' },
                { top: '25%', left: '35%', size: 'w-2.5 h-2.5', delay: '1.2s' },
                { top: '18%', left: '65%', size: 'w-2 h-2', delay: '0.6s' },
                { top: '30%', left: '85%', size: 'w-3 h-3', delay: '1.8s' },
                { top: '70%', left: '20%', size: 'w-2 h-2', delay: '2.1s' },
                { top: '65%', left: '75%', size: 'w-2.5 h-2.5', delay: '0.9s' },
              ].map((s, idx) => (
                <div
                  key={idx}
                  className={`absolute ${s.size} bg-amber-200 rounded-full animate-starTwinkle shadow-[0_0_8px_rgba(253,230,138,0.8)]`}
                  style={{ top: s.top, left: s.left, animationDelay: s.delay }}
                />
              ))}
            </div>

            {/* Parallax Cloud Layer 1: Distant Slow Deep Clouds */}
            <motion.div
              initial={{ x: '10%' }}
              animate={{ x: '-30%' }}
              transition={{ duration: 26, ease: 'linear', repeat: Infinity }}
              className="absolute inset-0 pointer-events-none opacity-20"
            >
              <div className="absolute top-1/4 left-[15%] w-72 h-24 bg-violet-400/20 rounded-full blur-2xl" />
              <div className="absolute top-1/3 left-[60%] w-96 h-28 bg-indigo-400/20 rounded-full blur-2xl" />
              <div className="absolute bottom-1/4 left-[40%] w-80 h-32 bg-cyan-400/15 rounded-full blur-3xl" />
            </motion.div>

            {/* Parallax Cloud Layer 2: Floating Midground Fluffy Cumulus Clouds */}
            <motion.div
              initial={{ x: '100vw' }}
              animate={{ x: '-100vw' }}
              transition={{ duration: 20, ease: 'linear', repeat: Infinity }}
              className="absolute top-[28%] pointer-events-none opacity-30 flex items-center gap-96"
            >
              <div className="flex items-center">
                <div className="w-40 h-16 bg-white/20 rounded-full blur-md" />
                <div className="w-24 h-24 bg-white/25 rounded-full -ml-16 -mt-8 blur-md" />
                <div className="w-32 h-16 bg-white/20 rounded-full -ml-8 blur-md" />
              </div>
              <div className="flex items-center">
                <div className="w-52 h-20 bg-white/20 rounded-full blur-md" />
                <div className="w-32 h-32 bg-white/25 rounded-full -ml-20 -mt-10 blur-md" />
              </div>
            </motion.div>

            {/* Cruising Airplane with Streaming Celebration Banner */}
            <motion.div
              initial={{ x: '-38vw', y: 32 }}
              animate={{
                x: '118vw',
                y: [32, 10, -22, -5, 18, 0, -16, -2, 14, 0],
                rotate: [-1, 2.8, -2.2, 2.0, -1.8, 1.5, -1.2, 1.0, 0]
              }}
              transition={{
                x: {
                  duration: 11.0,
                  ease: [0.35, 0.05, 0.25, 0.95]
                },
                y: {
                  duration: 11.0,
                  ease: 'easeInOut'
                },
                rotate: {
                  duration: 11.0,
                  ease: 'easeInOut'
                }
              }}
              onAnimationComplete={() => setPhase('milestone')}
              className="flex items-center gap-7 scale-110 sm:scale-130 md:scale-140 will-change-transform"
            >
              {/* Detailed, Child-Friendly Cartoon Aircraft SVG */}
              <div className="relative filter drop-shadow-[0_20px_45px_rgba(139,92,246,0.5)]">
                <svg width="270" height="135" viewBox="0 0 270 135" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    {/* Fuselage Top Deck Gradient (Glossy Sky Pearl White) */}
                    <linearGradient id="planeBodyTop" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="100%" stopColor="#E2E8F0" />
                    </linearGradient>

                    {/* Fuselage Underbelly Gradient (Warm Kerala Gold / Amber) */}
                    <linearGradient id="planeBelly" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#D97706" />
                    </linearGradient>

                    {/* Wing and Tail Gradient (Deep Indigo Royal Purple) */}
                    <linearGradient id="planeWing" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#7C3AED" />
                      <stop offset="100%" stopColor="#4C1D95" />
                    </linearGradient>

                    {/* Cockpit Bubble Glass Gradient */}
                    <linearGradient id="cockpitGlass" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#67E8F9" />
                      <stop offset="60%" stopColor="#06B6D4" />
                      <stop offset="100%" stopColor="#0E7490" />
                    </linearGradient>

                    {/* Engine Turbine Glow */}
                    <radialGradient id="engineGlow" cx="0.5" cy="0.5" r="0.5">
                      <stop offset="0%" stopColor="#FEF08A" />
                      <stop offset="60%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="transparent" />
                    </radialGradient>
                  </defs>

                  {/* Gentle Jet Contrail Vapor Stream from Wingtip */}
                  <path
                    d="M 28 65 Q -40 68 -110 75"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="8 6"
                  />

                  {/* Horizontal Stabilizer (Rear Small Wing) */}
                  <path d="M 22 66 L 56 66 L 46 78 L 18 78 Z" fill="url(#planeWing)" stroke="#3B0764" strokeWidth="2.5" />

                  {/* Main Fuselage Upper White Half */}
                  <path
                    d="M 45 64 Q 130 38 230 64 C 238 66 238 68 230 70 Q 130 70 45 68 Z"
                    fill="url(#planeBodyTop)"
                    stroke="#1E1B4B"
                    strokeWidth="3"
                  />

                  {/* Main Fuselage Underbelly Golden Stripe */}
                  <path
                    d="M 45 68 Q 130 70 230 70 C 220 86 170 94 90 88 C 60 84 45 74 45 68 Z"
                    fill="url(#planeBelly)"
                    stroke="#1E1B4B"
                    strokeWidth="3"
                  />

                  {/* Vertical Tail Fin */}
                  <path
                    d="M 40 62 L 68 62 L 48 18 C 45 12 36 12 34 18 L 22 62 Z"
                    fill="url(#planeWing)"
                    stroke="#1E1B4B"
                    strokeWidth="3"
                  />

                  {/* Tail Top White Flashing Beacon Light */}
                  <motion.circle
                    cx="41"
                    cy="14"
                    r="3.5"
                    fill="#FFFFFF"
                    animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.3, 0.8] }}
                    transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }}
                  />

                  {/* VAAYANA Malayalam Branding on Tail Fin */}
                  <text
                    x="35"
                    y="46"
                    fill="#FDE68A"
                    fontSize="11"
                    fontWeight="900"
                    fontFamily="sans-serif"
                    letterSpacing="0.5"
                  >
                    വായന
                  </text>

                  {/* Cockpit Bubble Windshield (Curved Aerodynamic Glass) */}
                  <path
                    d="M 188 51 Q 212 55 220 64 L 184 64 Z"
                    fill="url(#cockpitGlass)"
                    stroke="#1E1B4B"
                    strokeWidth="2.5"
                  />
                  {/* Cockpit Gloss Highlight */}
                  <path
                    d="M 194 53 Q 206 56 210 60"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  {/* Cabin Windows (Round Portholes with warm interior glow) */}
                  {[95, 118, 141, 164].map((wx, idx) => (
                    <g key={idx}>
                      <circle cx={wx} cy="63" r="5.5" fill="#FEF3C7" stroke="#1E1B4B" strokeWidth="2" />
                      <circle cx={wx - 1} cy="61.5" r="2" fill="#FFFFFF" opacity="0.8" />
                    </g>
                  ))}

                  {/* Underwing Jet Engine / Turboprop Nacelle */}
                  <g transform="translate(132, 75)">
                    <rect x="-18" y="-6" width="36" height="15" rx="7" fill="#4B5563" stroke="#1E1B4B" strokeWidth="2.5" />
                    <ellipse cx="-18" cy="1.5" rx="3.5" ry="6.5" fill="#1F2937" />
                    {/* Warm Engine Exhaust Glow */}
                    <circle cx="-19" cy="1.5" r="5" fill="url(#engineGlow)" />
                    {/* Front Intake Rim */}
                    <ellipse cx="18" cy="1.5" rx="3.5" ry="6.5" fill="#9CA3AF" stroke="#1E1B4B" strokeWidth="1.5" />
                  </g>

                  {/* Swept Main Wing (Large Aerodynamic Wing with Bevel) */}
                  <polygon
                    points="115,66 160,66 132,118 96,118"
                    fill="url(#planeWing)"
                    stroke="#1E1B4B"
                    strokeWidth="3"
                  />
                  {/* Wing Shading Stripe */}
                  <polygon
                    points="126,66 138,66 118,118 106,118"
                    fill="#3B0764"
                    opacity="0.3"
                  />

                  {/* Wingtip Navigation LED (Flashing Starboard Green) */}
                  <motion.circle
                    cx="98"
                    cy="118"
                    r="4"
                    fill="#10B981"
                    animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.4, 0.9] }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                  />

                  {/* Spinning Propeller Hub at Nose Tip */}
                  <g transform="translate(233, 67)">
                    <ellipse cx="0" cy="0" rx="3.5" ry="6" fill="#F59E0B" stroke="#1E1B4B" strokeWidth="2" />
                    {/* Spinning Propeller Blur Disc */}
                    <motion.ellipse
                      cx="0"
                      cy="0"
                      rx="3"
                      ry="28"
                      fill="rgba(255, 255, 255, 0.35)"
                      stroke="rgba(192, 132, 252, 0.5)"
                      strokeWidth="1.5"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.16, repeat: Infinity, ease: 'linear' }}
                    />
                  </g>
                </svg>
              </div>

              {/* Flexible Twin Tow Cables */}
              <div className="flex flex-col gap-1.5 -ml-2">
                <div className="w-16 h-[2px] bg-gradient-to-r from-amber-400/80 via-white/80 to-amber-300/80 rounded" />
                <div className="w-16 h-[2px] bg-gradient-to-r from-amber-400/80 via-white/80 to-amber-300/80 rounded" />
              </div>

              {/* Trailing Congratulations Banner (Smooth Animated Ribbon) */}
              <motion.div
                animate={{
                  y: [-3, 3, -3],
                  rotate: [-0.8, 0.8, -0.8]
                }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                className="px-8 py-4 sm:py-5 rounded-3xl bg-gradient-to-r from-[#111633] via-[#1A214D] to-[#111633] text-white border-2 border-amber-400/80 shadow-[0_12px_40px_rgba(245,158,11,0.45)] flex items-center gap-4 whitespace-nowrap backdrop-blur-xl"
              >
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-[#070A14] shadow-md shrink-0">
                  <Trophy className="w-6 h-6 text-[#070A14] stroke-[2.5]" />
                </div>
                <div>
                  <span className="font-black text-lg sm:text-xl font-malayalam tracking-tight text-white block">
                    {language === 'ml'
                      ? 'അഭിനന്ദനങ്ങൾ! അടുത്ത പാഠത്തിലേക്ക് പറക്കാം! ✈️'
                      : 'Congratulations! Flying to the Next Chapter! ✈️'}
                  </span>
                  <span className="text-xs text-amber-300 font-bold uppercase tracking-wider block">
                    {language === 'ml' ? 'നാലാം ക്ലാസ്സ് വിജയം • Class 4 Milestone' : 'Class 4 Milestone Achieved'}
                  </span>
                </div>
              </motion.div>
            </motion.div>

            {/* Tap Prompt at Bottom of Sky */}
            <div className="absolute bottom-8 text-xs font-bold text-slate-200 tracking-widest uppercase bg-[#0B1020]/90 px-4 py-1.5 rounded-full border border-white/20 backdrop-blur-md shadow-sm">
              {language === 'ml' ? 'തുടരാൻ എവിടെയും തൊടുക (Tap anywhere to proceed)' : 'Tap anywhere to land on chapter'}
            </div>
          </div>
        )}

        {/* =========================================================================
            PHASE 2: CENTRAL MILESTONE DESTINATION CARD
            Displays chapter summary, destination preview, and smartboard navigation.
           ========================================================================= */}
        {phase === 'milestone' && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 22, stiffness: 280 }}
            className="relative z-30 max-w-xl w-full bg-[#0D1226]/95 border-2 border-violet-500/35 rounded-4xl p-8 sm:p-12 text-center shadow-[0_0_60px_rgba(139,92,246,0.35)] space-y-7 backdrop-blur-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            {onClose && (
              <button
                onClick={onClose}
                className="absolute top-5 right-5 w-11 h-11 rounded-2xl bg-[#171B38] hover:bg-[#202752] text-slate-200 hover:text-white flex items-center justify-center transition-all border border-white/20 cursor-pointer shadow-md"
                title="Close Chapter Window"
              >
                <X className="w-5 h-5" />
              </button>
            )}

            {/* Glowing Golden Trophy Emblem */}
            <div className="relative inline-block">
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 border-2 border-amber-300 flex items-center justify-center text-[#070A14] shadow-xl shadow-amber-950/80 mx-auto p-4">
                <Trophy className="w-14 h-14 stroke-[2.2] text-[#070A14] drop-shadow-sm" />
              </div>
              <Sparkles className="w-8 h-8 text-amber-300 absolute -top-2 -right-2 animate-bounce" />
              <Star className="w-6 h-6 text-cyan-300 absolute -bottom-1 -left-2 animate-pulse" />
            </div>

            <div className="space-y-2.5">
              <span className="inline-block px-4 py-1.5 rounded-full bg-violet-950/80 text-violet-300 font-black text-xs uppercase tracking-widest border border-violet-500/30">
                {language === 'ml' ? 'അധ്യായ വിജയം (Chapter Mastered)' : 'Chapter Mastered!'}
              </span>

              <h3 className="text-2xl sm:text-4xl font-black text-white font-malayalam pt-1 leading-snug">
                {language === 'ml' ? chapterTitleMl : chapterTitleEn}
              </h3>

              <p className="text-xs sm:text-base text-slate-200 font-medium font-malayalam leading-relaxed pt-1">
                {language === 'ml'
                  ? 'നിങ്ങൾ ഈ പാഠത്തിലെ എല്ലാ ആശയങ്ങളും സംവേദനാത്മക പ്രവർത്തനങ്ങളും വിജയകരമായി പൂർത്തിയാക്കി!'
                  : 'You have mastered all concepts, visual activities, and interactive challenges in this chapter!'}
              </p>
            </div>

            {/* Next Chapter Destination Card */}
            {nextChapterTitleEn && (
              <div className="p-5 rounded-2xl bg-[#141936] border border-cyan-500/30 text-left space-y-1.5 shadow-inner">
                <span className="text-[11px] font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5" />
                  {language === 'ml' ? 'അടുത്ത ലക്ഷ്യസ്ഥാനം (Next Destination):' : 'Next Destination:'}
                </span>
                <p className="text-lg font-black text-white font-malayalam leading-snug">
                  {language === 'ml' ? nextChapterTitleMl : nextChapterTitleEn}
                </p>
              </div>
            )}

            {/* Smartboard-Grade Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-2">
              {onClose && (
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto flex-1 py-4 px-6 rounded-2xl bg-[#171B38] hover:bg-[#202752] text-white font-bold text-sm sm:text-base border border-white/20 transition-all active:scale-95 cursor-pointer"
                >
                  {language === 'ml' ? 'പാഠത്തിൽ തുടരുക' : 'Stay in Lesson'}
                </button>
              )}

              {onProceed && (
                <button
                  onClick={onProceed}
                  className="w-full sm:w-auto flex-1 py-4 px-7 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-600 hover:from-violet-500 hover:to-indigo-500 text-white font-black text-sm sm:text-base shadow-xl shadow-violet-950/70 active:scale-95 transition-all flex items-center justify-center gap-2.5 border border-cyan-400/40 cursor-pointer"
                >
                  <span className="font-malayalam">
                    {language === 'ml' ? 'അടുത്ത പാഠത്തിലേക്ക് പറക്കാം ➔' : 'Fly to Next Chapter ➔'}
                  </span>
                </button>
              )}
            </div>
          </motion.div>
        )}

      </div>
    </AnimatePresence>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : null;
};

export default ChapterTransition;
