import React from 'react';

export interface VocabularyIllustration2DProps {
  visualKey?: string;
  word?: string;
  className?: string;
}

/**
 * 100% Offline Bundled SVG Vector Illustrations for Class 4 English Vocabulary Explorer.
 * Zero external URLs or runtime network dependencies.
 */
export const VocabularyIllustration2D: React.FC<VocabularyIllustration2DProps> = ({
  visualKey = '',
  word = '',
  className = 'w-full h-full'
}) => {
  const key = (visualKey || word).toLowerCase().trim();

  // 1. AROMA — steaming bowl of soup with pleasant-smell indicators
  if (key.includes('aroma')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#F59E0B" fillOpacity="0.12" />
        {/* Pleasant aroma waves */}
        <path d="M40 48 Q35 36 43 26 Q49 18 44 12" stroke="#FCD34D" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M60 44 Q55 30 63 20 Q69 12 62 7" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M80 48 Q75 36 83 26 Q89 18 84 12" stroke="#FCD34D" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Sparkles of pleasant smell */}
        <circle cx="32" cy="24" r="2.5" fill="#FDE68A" />
        <circle cx="90" cy="22" r="2.5" fill="#FDE68A" />
        <path d="M72 18 L74 22 L78 24 L74 26 L72 30 L70 26 L66 24 L70 22 Z" fill="#FDE047" />
        {/* Soup Bowl */}
        <ellipse cx="60" cy="62" rx="34" ry="9" fill="#EA580C" stroke="#FB923C" strokeWidth="2" />
        <ellipse cx="60" cy="62" rx="28" ry="6" fill="#FBBF24" />
        <path d="M26 62 C26 88 42 98 60 98 C78 98 94 88 94 62 Z" fill="#C2410C" stroke="#FDBA74" strokeWidth="2" />
        <rect x="44" y="96" width="32" height="5" rx="2.5" fill="#9A3412" />
      </svg>
    );
  }

  // 2. COTTAGE — a small village cottage
  if (key.includes('cottage')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#10B981" fillOpacity="0.12" />
        {/* Ground grass */}
        <ellipse cx="60" cy="96" rx="44" ry="7" fill="#16A34A" fillOpacity="0.45" />
        {/* Chimney */}
        <rect x="76" y="28" width="10" height="22" rx="2" fill="#94A3B8" stroke="#64748B" strokeWidth="1.5" />
        <circle cx="81" cy="21" r="3" fill="#CBD5E1" fillOpacity="0.7" />
        <circle cx="85" cy="15" r="2" fill="#CBD5E1" fillOpacity="0.5" />
        {/* Walls */}
        <rect x="28" y="56" width="64" height="38" rx="3" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        {/* Thatched / Tiled Roof */}
        <polygon points="18,58 60,26 102,58" fill="#B45309" stroke="#F59E0B" strokeWidth="2" strokeLinejoin="round" />
        {/* Wooden Door */}
        <path d="M51 94 V72 C51 67 69 67 69 72 V94 Z" fill="#78350F" stroke="#451A03" strokeWidth="1.5" />
        <circle cx="64" cy="83" r="1.8" fill="#FBBF24" />
        {/* Warm Window */}
        <rect x="34" y="68" width="12" height="12" rx="2" fill="#38BDF8" stroke="#78350F" strokeWidth="1.5" />
        <line x1="40" y1="68" x2="40" y2="80" stroke="#78350F" strokeWidth="1" />
        <line x1="34" y1="74" x2="46" y2="74" stroke="#78350F" strokeWidth="1" />
        <rect x="74" y="68" width="12" height="12" rx="2" fill="#38BDF8" stroke="#78350F" strokeWidth="1.5" />
      </svg>
    );
  }

  // 3. CURIOSITY — a child looking at something with interest
  if (key.includes('curios')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#8B5CF6" fillOpacity="0.14" />
        {/* Curiosity Spark / Question Marks */}
        <text x="86" y="34" fill="#FACC15" fontSize="22" fontWeight="900" fontFamily="sans-serif">?</text>
        <text x="24" y="38" fill="#38BDF8" fontSize="16" fontWeight="900" fontFamily="sans-serif">?</text>
        {/* Child Face */}
        <circle cx="56" cy="64" r="24" fill="#FDBA74" stroke="#C2410C" strokeWidth="2" />
        {/* Hair */}
        <path d="M32 60 C32 40 80 40 80 60 C72 50 40 50 32 60 Z" fill="#1E293B" />
        {/* Wide curious eyes */}
        <circle cx="48" cy="64" r="4.5" fill="#FFFFFF" />
        <circle cx="66" cy="64" r="4.5" fill="#FFFFFF" />
        <circle cx="49" cy="64" r="2.2" fill="#0F172A" />
        <circle cx="67" cy="64" r="2.2" fill="#0F172A" />
        {/* Raised eyebrows */}
        <path d="M43 56 Q48 53 53 56" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M61 55 Q66 52 71 55" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Curious 'o' mouth */}
        <circle cx="58" cy="76" r="3" fill="#9A3412" />
        {/* Magnifying Glass looking at something */}
        <circle cx="84" cy="76" r="11" fill="#BAE6FD" fillOpacity="0.45" stroke="#38BDF8" strokeWidth="2.5" />
        <line x1="92" y1="84" x2="102" y2="95" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  // 4. DELICIOUS — a tasty bowl of food
  if (key.includes('delicious')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#F43F5E" fillOpacity="0.12" />
        {/* Sparkles */}
        <path d="M28 32 L30 37 L35 39 L30 41 L28 46 L26 41 L21 39 L26 37 Z" fill="#FACC15" />
        <path d="M90 28 L92 33 L97 35 L92 37 L90 42 L88 37 L83 35 L88 33 Z" fill="#FACC15" />
        {/* Bowl */}
        <path d="M24 58 C24 85 40 96 60 96 C80 96 96 85 96 58 Z" fill="#0EA5E9" stroke="#38BDF8" strokeWidth="2" />
        <ellipse cx="60" cy="58" rx="36" ry="10" fill="#F59E0B" stroke="#FCD34D" strokeWidth="2" />
        {/* Colorful veggies in soup */}
        <circle cx="46" cy="57" r="4" fill="#EF4444" />
        <circle cx="62" cy="59" r="4.5" fill="#22C55E" />
        <circle cx="74" cy="56" r="3.5" fill="#F97316" />
        <ellipse cx="54" cy="54" rx="4" ry="2.5" fill="#FEF08A" />
        {/* Spoon */}
        <path d="M78 52 L96 28" stroke="#E2E8F0" strokeWidth="3.5" strokeLinecap="round" />
        {/* Happy star heart */}
        <path d="M60 36 C56 30 48 32 48 38 C48 44 60 50 60 50 C60 50 72 44 72 38 C72 32 64 30 60 36 Z" fill="#FB7185" />
      </svg>
    );
  }

  // 5. EXHAUSTED — a tired traveller sitting down
  if (key.includes('exhaust')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#6366F1" fillOpacity="0.14" />
        {/* Stone / bench sitting spot */}
        <ellipse cx="62" cy="92" rx="30" ry="8" fill="#475569" stroke="#64748B" strokeWidth="1.5" />
        {/* Tired sitting traveller */}
        <circle cx="56" cy="44" r="14" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.8" />
        {/* Drooping tired eyes */}
        <path d="M49 44 Q52 47 55 44" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M59 44 Q62 47 65 44" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Sweat drop */}
        <path d="M74 34 C74 34 78 40 74 42 C70 40 74 34 74 34 Z" fill="#38BDF8" />
        {/* Slumped body & resting arm */}
        <path d="M42 60 C40 76 46 86 58 86 L68 86 C72 74 68 60 56 58 Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1.8" />
        {/* Traveller satchel beside him */}
        <rect x="74" y="74" width="16" height="14" rx="3" fill="#92400E" stroke="#F59E0B" strokeWidth="1.5" />
        {/* Zzz */}
        <text x="76" y="28" fill="#A5B4FC" fontSize="12" fontWeight="900">z</text>
        <text x="86" y="21" fill="#C7D2FE" fontSize="14" fontWeight="900">Z</text>
      </svg>
    );
  }

  // 6. FULFILLING — a satisfying meal
  if (key.includes('fulfil')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#22C55E" fillOpacity="0.12" />
        {/* Warm glow lines */}
        <line x1="60" y1="16" x2="60" y2="24" stroke="#4ADE80" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="36" y1="26" x2="41" y2="32" stroke="#4ADE80" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="84" y1="26" x2="79" y2="32" stroke="#4ADE80" strokeWidth="2.5" strokeLinecap="round" />
        {/* Hearty Plate + Full Bowl */}
        <ellipse cx="60" cy="76" rx="40" ry="15" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
        <path d="M32 62 C32 82 44 88 60 88 C76 88 88 82 88 62 Z" fill="#16A34A" stroke="#4ADE80" strokeWidth="2" />
        <ellipse cx="60" cy="62" rx="28" ry="8" fill="#F59E0B" />
        {/* Heart of satisfaction */}
        <path d="M60 40 C57 35 50 37 50 42 C50 47 60 52 60 52 C60 52 70 47 70 42 C70 37 63 35 60 40 Z" fill="#F43F5E" />
      </svg>
    );
  }

  // 7. GIGGLE — a child laughing
  if (key.includes('giggl')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#EC4899" fillOpacity="0.14" />
        {/* Laughing Face */}
        <circle cx="60" cy="62" r="28" fill="#FDBA74" stroke="#EA580C" strokeWidth="2" />
        {/* Hair */}
        <path d="M32 54 C35 32 85 32 88 54 C76 44 44 44 32 54 Z" fill="#451A03" />
        {/* Happy curved laughing eyes */}
        <path d="M44 58 Q49 52 54 58" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M66 58 Q71 52 76 58" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Rosy cheeks */}
        <circle cx="42" cy="66" r="4" fill="#FB7185" fillOpacity="0.55" />
        <circle cx="78" cy="66" r="4" fill="#FB7185" fillOpacity="0.55" />
        {/* Big open laughing mouth */}
        <path d="M48 70 Q60 85 72 70 Z" fill="#BE123C" stroke="#881337" strokeWidth="1.5" />
        <path d="M52 70 H68" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        {/* Laugh sound arcs */}
        <path d="M22 46 Q18 52 22 58" stroke="#F472B6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M98 46 Q102 52 98 58" stroke="#F472B6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <text x="86" y="34" fill="#F9A8D4" fontSize="11" fontWeight="900">Ha!</text>
      </svg>
    );
  }

  // 8. HUM — a child humming a tune
  if (key.includes('hum')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#06B6D4" fillOpacity="0.14" />
        {/* Peaceful Face */}
        <circle cx="52" cy="66" r="24" fill="#FDBA74" stroke="#C2410C" strokeWidth="2" />
        <path d="M28 60 C30 40 74 40 76 60 C66 52 38 52 28 60 Z" fill="#1E293B" />
        {/* Happy closed eyes */}
        <path d="M40 62 Q44 65 48 62" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M56 62 Q60 65 64 62" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Closed gentle smiling mouth (humming without opening mouth) */}
        <path d="M46 74 Q52 78 58 74" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Floating Musical Notes */}
        <g fill="#22D3EE">
          <circle cx="82" cy="46" r="4" />
          <path d="M86 46 V26 L98 22 V42" stroke="#22D3EE" strokeWidth="2.5" fill="none" />
          <circle cx="94" cy="42" r="4" />
          <circle cx="96" cy="64" r="3" fill="#A855F7" />
          <path d="M99 64 V51" stroke="#A855F7" strokeWidth="2" />
        </g>
      </svg>
    );
  }

  // 9. IRRITATED — a person showing mild frustration
  if (key.includes('irritat')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#EF4444" fillOpacity="0.14" />
        {/* Face */}
        <circle cx="60" cy="64" r="26" fill="#FDBA74" stroke="#DC2626" strokeWidth="2" />
        {/* Grey bun / hair */}
        <circle cx="60" cy="34" r="9" fill="#94A3B8" />
        <path d="M34 58 C36 38 84 38 86 58 C74 48 46 48 34 58 Z" fill="#CBD5E1" />
        {/* Furrowed eyebrows */}
        <line x1="43" y1="56" x2="54" y2="60" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="77" y1="56" x2="66" y2="60" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="49" cy="64" r="2.5" fill="#1E293B" />
        <circle cx="71" cy="64" r="2.5" fill="#1E293B" />
        {/* Frown */}
        <path d="M51 79 Q60 73 69 79" stroke="#991B1B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Mild frustration zigzag sparks */}
        <path d="M88 36 L94 30 L90 24" stroke="#F87171" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M24 38 L30 33 L26 27" stroke="#F87171" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }

  // 10. ORDINARY — a simple, ordinary stone
  if (key.includes('ordinary')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#94A3B8" fillOpacity="0.14" />
        {/* Ground shadow */}
        <ellipse cx="60" cy="86" rx="34" ry="7" fill="#334155" fillOpacity="0.5" />
        {/* Simple smooth ordinary round stone */}
        <path
          d="M28 70 C24 52 38 36 60 36 C82 36 96 52 92 70 C89 82 76 86 60 86 C44 86 31 82 28 70 Z"
          fill="#94A3B8"
          stroke="#CBD5E1"
          strokeWidth="2.5"
        />
        {/* Subtle stone highlight & texture spots */}
        <path d="M42 46 Q56 41 70 46" stroke="#E2E8F0" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.6" />
        <circle cx="48" cy="66" r="2.2" fill="#64748B" />
        <circle cx="72" cy="60" r="3" fill="#64748B" />
        <circle cx="62" cy="74" r="1.8" fill="#64748B" />
      </svg>
    );
  }

  // 11. PEEK — someone looking through a slightly open door
  if (key.includes('peek')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#3B82F6" fillOpacity="0.14" />
        {/* Door Frame */}
        <rect x="30" y="22" width="60" height="76" rx="3" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
        {/* Inside dark gap where eyes peek */}
        <rect x="34" y="26" width="22" height="68" fill="#0F172A" />
        {/* Peeking eyes */}
        <ellipse cx="44" cy="54" rx="4" ry="3" fill="#FFFFFF" />
        <circle cx="45" cy="54" r="1.8" fill="#0F172A" />
        <ellipse cx="52" cy="54" rx="3.5" ry="2.8" fill="#FFFFFF" />
        <circle cx="53" cy="54" r="1.6" fill="#0F172A" />
        {/* Slightly ajar wooden door */}
        <polygon points="56,26 86,20 86,100 56,94" fill="#92400E" stroke="#D97706" strokeWidth="2" />
        <circle cx="62" cy="60" r="2.5" fill="#FBBF24" />
      </svg>
    );
  }

  // 12. SLICED — vegetables cut into thin pieces
  if (key.includes('slic')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#F97316" fillOpacity="0.14" />
        {/* Wooden Cutting Board */}
        <rect x="18" y="42" width="84" height="50" rx="8" fill="#92400E" stroke="#D97706" strokeWidth="2" />
        <rect x="23" y="47" width="74" height="40" rx="5" fill="#B45309" />
        {/* Onion / Carrot Slices */}
        <circle cx="42" cy="66" r="10" fill="#FDE68A" stroke="#F59E0B" strokeWidth="2" />
        <circle cx="42" cy="66" r="6" fill="none" stroke="#D97706" strokeWidth="1.2" />
        <circle cx="63" cy="68" r="9" fill="#FB923C" stroke="#EA580C" strokeWidth="2" />
        <circle cx="63" cy="68" r="4" fill="#FED7AA" />
        <circle cx="82" cy="65" r="8" fill="#FDE68A" stroke="#F59E0B" strokeWidth="2" />
        <circle cx="82" cy="65" r="4.5" fill="none" stroke="#D97706" strokeWidth="1.2" />
        {/* Kitchen Knife */}
        <path d="M36 26 L68 38 L64 46 L34 32 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
        <rect x="66" y="38" width="18" height="6" rx="2" transform="rotate(20 66 38)" fill="#1E293B" />
      </svg>
    );
  }

  // 13. STIR — a spoon stirring soup in a pot
  if (key.includes('stir')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#14B8A6" fillOpacity="0.14" />
        {/* Stirring circular motion arrow */}
        <path d="M38 30 A22 10 0 1 1 82 30" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" fill="none" strokeDasharray="4 3" />
        <polygon points="82,34 86,26 78,27" fill="#38BDF8" />
        {/* Wooden Spoon inside pot */}
        <line x1="60" y1="60" x2="78" y2="20" stroke="#D97706" strokeWidth="5" strokeLinecap="round" />
        {/* Pot Body */}
        <rect x="28" y="54" width="64" height="38" rx="8" fill="#334155" stroke="#94A3B8" strokeWidth="2" />
        {/* Pot Handles */}
        <path d="M28 62 H20 C18 62 18 70 20 70 H28" stroke="#94A3B8" strokeWidth="2.5" fill="none" />
        <path d="M92 62 H100 C102 62 102 70 100 70 H92" stroke="#94A3B8" strokeWidth="2.5" fill="none" />
        {/* Swirling Soup Surface */}
        <ellipse cx="60" cy="54" rx="30" ry="8" fill="#F59E0B" stroke="#FCD34D" strokeWidth="2" />
        <path d="M44 54 Q60 58 76 54" stroke="#FEF08A" strokeWidth="1.5" fill="none" />
      </svg>
    );
  }

  // 14. BRUSH / TEETH — toothbrush and sparkling tooth (Being Healthy Stanza 1)
  if (key.includes('brush') || key.includes('teeth')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#38BDF8" fillOpacity="0.14" />
        {/* Sparkling Clean Tooth */}
        <path
          d="M32 34 C24 34 22 44 26 54 C28 60 28 74 34 78 C38 80 41 66 44 66 C47 66 50 80 54 78 C60 74 60 60 62 54 C66 44 64 34 56 34 C50 34 48 38 44 38 C40 38 38 34 32 34 Z"
          fill="#F8FAFC"
          stroke="#7DD3FC"
          strokeWidth="2.5"
        />
        {/* Cute Tooth Smile */}
        <circle cx="38" cy="48" r="2" fill="#0F172A" />
        <circle cx="50" cy="48" r="2" fill="#0F172A" />
        <path d="M40 54 Q44 58 48 54" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Sparkles */}
        <path d="M24 24 L26 28 L30 30 L26 32 L24 36 L22 32 L18 30 L22 28 Z" fill="#FACC15" />
        <path d="M66 22 L68 25 L71 27 L68 29 L66 32 L64 29 L61 27 L64 25 Z" fill="#38BDF8" />
        {/* Toothbrush */}
        <rect x="44" y="82" width="58" height="9" rx="4.5" transform="rotate(-18 44 82)" fill="#06B6D4" stroke="#22D3EE" strokeWidth="1.5" />
        {/* Bristles */}
        <rect x="76" y="65" width="22" height="10" rx="2" transform="rotate(-18 76 65)" fill="#FFFFFF" />
        {/* Mint Toothpaste Swirl */}
        <path d="M76 63 Q84 55 94 59" stroke="#4ADE80" strokeWidth="4" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  // 15. BATH / FRESH — taking a bath & staying clean and fresh (Being Healthy Stanza 2)
  if (key.includes('bath') || key.includes('fresh')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#0EA5E9" fillOpacity="0.14" />
        {/* Shower / Water Droplets */}
        <path d="M36 22 C36 22 41 30 36 33 C31 30 36 22 36 22 Z" fill="#38BDF8" />
        <path d="M58 18 C58 18 63 26 58 29 C53 26 58 18 58 18 Z" fill="#7DD3FC" />
        <path d="M80 24 C80 24 85 32 80 35 C75 32 80 24 80 24 Z" fill="#38BDF8" />
        {/* Fluffy Soap Bubbles */}
        <circle cx="42" cy="54" r="11" fill="#E0F2FE" fillOpacity="0.7" stroke="#7DD3FC" strokeWidth="1.8" />
        <circle cx="60" cy="50" r="14" fill="#F0F9FF" fillOpacity="0.8" stroke="#38BDF8" strokeWidth="1.8" />
        <circle cx="78" cy="55" r="10" fill="#E0F2FE" fillOpacity="0.7" stroke="#7DD3FC" strokeWidth="1.8" />
        {/* Classic Bathtub */}
        <path d="M22 60 H98 L90 86 C88 92 80 94 60 94 C40 94 32 92 30 86 Z" fill="#F8FAFC" stroke="#38BDF8" strokeWidth="2.5" />
        <rect x="18" y="56" width="84" height="6" rx="3" fill="#BAE6FD" />
        {/* Clean Sparkle Star */}
        <path d="M92 38 L94 42 L98 44 L94 46 L92 50 L90 46 L86 44 L90 42 Z" fill="#FACC15" />
      </svg>
    );
  }

  // 16. WASH HANDS / BETWEEN — clean hands & soap bubbles (Being Healthy Stanza 3)
  if (key.includes('wash') || key.includes('hand') || key.includes('between')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#14B8A6" fillOpacity="0.14" />
        {/* Soap Bubbles */}
        <circle cx="34" cy="34" r="7" fill="#CCFBF1" fillOpacity="0.7" stroke="#2DD4BF" strokeWidth="1.5" />
        <circle cx="60" cy="24" r="9" fill="#E0F2FE" fillOpacity="0.8" stroke="#38BDF8" strokeWidth="1.8" />
        <circle cx="86" cy="36" r="6" fill="#CCFBF1" fillOpacity="0.7" stroke="#2DD4BF" strokeWidth="1.5" />
        {/* Clean Pair of Hands */}
        <path
          d="M30 88 V62 C30 58 36 58 36 62 V72 C36 52 42 52 42 70 V50 C42 46 48 46 48 50 V70 C48 52 54 52 54 70 V60 C54 56 59 56 59 60 V88 Z"
          fill="#FDBA74"
          stroke="#C2410C"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M62 88 V60 C62 56 67 56 67 60 V70 C67 52 73 52 73 70 V50 C73 46 79 46 79 50 V70 C79 52 85 52 85 72 V62 C85 58 91 58 91 62 V88 Z"
          fill="#FDBA74"
          stroke="#C2410C"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Sparkling Clean Foam Badge in between */}
        <circle cx="60" cy="68" r="10" fill="#FFFFFF" fillOpacity="0.9" stroke="#38BDF8" strokeWidth="2" />
        <path d="M60 62 L62 66 L66 68 L62 70 L60 74 L58 70 L54 68 L58 66 Z" fill="#22D3EE" />
      </svg>
    );
  }

  // 17. VEGETABLES — fresh carrots, leafy greens, and tomato (Being Healthy Stanza 4)
  if (key.includes('vegetabl') || key.includes('veggie')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#22C55E" fillOpacity="0.14" />
        {/* Leafy Broccoli / Greens */}
        <path d="M66 64 V86" stroke="#15803D" strokeWidth="8" strokeLinecap="round" />
        <circle cx="58" cy="48" r="12" fill="#22C55E" stroke="#16A34A" strokeWidth="1.5" />
        <circle cx="74" cy="48" r="12" fill="#16A34A" stroke="#15803D" strokeWidth="1.5" />
        <circle cx="66" cy="38" r="12" fill="#4ADE80" stroke="#16A34A" strokeWidth="1.5" />
        {/* Crunchy Carrot */}
        <path d="M26 52 L54 88 L36 92 L22 58 Z" fill="#F97316" stroke="#EA580C" strokeWidth="2" strokeLinejoin="round" />
        <path d="M24 54 Q18 42 26 38 M26 54 Q30 40 36 42" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" />
        {/* Ripe Red Tomato */}
        <circle cx="84" cy="78" r="14" fill="#EF4444" stroke="#B91C1C" strokeWidth="2" />
        <path d="M84 64 L80 59 M84 64 L88 59 M84 64 L84 58" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  // 18. ENERGY / HEALTHY — cheerful energetic kid / vitality spark
  if (key.includes('energ') || key.includes('health')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#EAB308" fillOpacity="0.15" />
        {/* Radiant Sun Glow */}
        <circle cx="60" cy="58" r="28" fill="#FACC15" fillOpacity="0.25" />
        {/* Lightning Bolt / Energy Star */}
        <polygon
          points="66,20 42,62 58,62 52,98 80,52 62,52"
          fill="#FACC15"
          stroke="#F59E0B"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Heart & Vitality Sparkles */}
        <path d="M32 38 C30 34 24 35 24 39 C24 43 32 48 32 48 C32 48 40 43 40 39 C40 35 34 34 32 38 Z" fill="#FB7185" />
        <circle cx="90" cy="36" r="4" fill="#4ADE80" />
        <circle cx="88" cy="82" r="3" fill="#38BDF8" />
      </svg>
    );
  }

  // 19. CONSOLE — a raindrop comforting another raindrop
  if (key.includes('consol')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#38BDF8" fillOpacity="0.14" />
        {/* Big comforting raindrop */}
        <path d="M44 26 C44 26 24 54 24 68 C24 80 33 88 44 88 C55 88 64 80 64 68 C64 54 44 26 44 26 Z" fill="#38BDF8" stroke="#7DD3FC" strokeWidth="2" />
        <circle cx="38" cy="64" r="2" fill="#0F172A" />
        <circle cx="50" cy="64" r="2" fill="#0F172A" />
        <path d="M39 71 Q44 75 49 71" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Smaller sad raindrop being comforted */}
        <path d="M80 42 C80 42 64 64 64 75 C64 85 71 91 80 91 C89 91 96 85 96 75 C96 64 80 42 80 42 Z" fill="#60A5FA" stroke="#93C5FD" strokeWidth="2" />
        <circle cx="75" cy="72" r="1.8" fill="#0F172A" />
        <circle cx="85" cy="72" r="1.8" fill="#0F172A" />
        <path d="M76 80 Q80 77 84 80" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        {/* Gentle arm & heart */}
        <path d="M58 68 Q68 62 72 68" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M62 34 C60 30 55 31 55 35 C55 38 62 42 62 42 C62 42 69 38 69 35 C69 31 64 30 62 34 Z" fill="#FB7185" />
      </svg>
    );
  }

  // 20. FLUTTER — a bird fluttering its wings
  if (key.includes('flutter')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#22D3EE" fillOpacity="0.14" />
        {/* Motion arcs */}
        <path d="M24 38 Q30 30 38 32" stroke="#7DD3FC" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M82 32 Q90 30 96 38" stroke="#7DD3FC" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Left & right wings */}
        <path d="M56 58 Q34 30 20 48 Q34 64 56 64 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
        <path d="M64 58 Q86 30 100 48 Q86 64 64 64 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
        {/* Bird body & head */}
        <ellipse cx="60" cy="68" rx="14" ry="18" fill="#0EA5E9" stroke="#BAE6FD" strokeWidth="2" />
        <circle cx="60" cy="48" r="10" fill="#38BDF8" stroke="#BAE6FD" strokeWidth="1.5" />
        <circle cx="57" cy="46" r="1.8" fill="#0F172A" />
        <polygon points="60,48 67,50 60,53" fill="#FACC15" />
      </svg>
    );
  }

  // 21. FUR — close-up of soft animal fur
  if (key === 'fur' || key.includes('cat_fur') || key.includes('fur ')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#D97706" fillOpacity="0.16" />
        {/* Soft brown cat fur tufts */}
        <path d="M26 78 Q34 40 46 56 Q56 26 68 50 Q80 28 92 66 Q96 86 60 88 Q30 88 26 78 Z" fill="#B45309" stroke="#F59E0B" strokeWidth="2" />
        {/* Soft hair strands */}
        <path d="M38 66 Q42 50 48 44" stroke="#FDE68A" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M54 68 Q58 46 64 40" stroke="#FDE68A" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M70 68 Q75 50 82 46" stroke="#FDE68A" strokeWidth="2.5" strokeLinecap="round" />
        {/* Cute brown cat ears peek */}
        <polygon points="34,42 40,26 50,38" fill="#92400E" stroke="#F59E0B" strokeWidth="1.5" />
        <polygon points="86,42 80,26 70,38" fill="#92400E" stroke="#F59E0B" strokeWidth="1.5" />
      </svg>
    );
  }

  // 22. PIERCE — sharp ray of light passing through a cloud
  if (key.includes('pierc') || key.includes('lightning')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#EAB308" fillOpacity="0.14" />
        {/* Cloud */}
        <path d="M30 56 C22 56 18 48 22 40 C24 32 34 28 42 32 C48 22 66 22 72 32 C82 30 92 36 92 46 C94 54 88 58 80 58 Z" fill="#475569" stroke="#94A3B8" strokeWidth="2" />
        {/* Sharp lightning / ray piercing through cloud */}
        <polygon points="64,20 50,56 62,56 48,96 78,48 64,48" fill="#FACC15" stroke="#FEF08A" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    );
  }

  // 23. PUDDLE — small pool of water on the ground
  if (key.includes('puddl')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#0EA5E9" fillOpacity="0.14" />
        {/* Falling tiny raindrops */}
        <path d="M44 26 C44 26 40 34 44 37 C48 34 44 26 44 26 Z" fill="#7DD3FC" />
        <path d="M74 22 C74 22 70 30 74 33 C78 30 74 22 74 22 Z" fill="#38BDF8" />
        {/* Small water puddle */}
        <ellipse cx="60" cy="78" rx="38" ry="13" fill="#0284C7" stroke="#38BDF8" strokeWidth="2.5" />
        <ellipse cx="60" cy="78" rx="22" ry="6" fill="none" stroke="#BAE6FD" strokeWidth="1.5" />
        <ellipse cx="52" cy="74" rx="8" ry="2" fill="#E0F2FE" fillOpacity="0.6" />
      </svg>
    );
  }

  // 24. REFRESHING — refreshing rain scene with green leaf
  if (key.includes('refresh')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#10B981" fillOpacity="0.14" />
        {/* Fresh Green Leaf */}
        <path d="M30 78 C30 48 58 30 88 32 C86 64 68 88 30 78 Z" fill="#22C55E" stroke="#4ADE80" strokeWidth="2.5" />
        <path d="M32 76 Q58 56 84 35" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
        {/* Fresh Dew / Raindrop */}
        <path d="M62 46 C62 46 53 60 53 66 C53 72 57 75 62 75 C67 75 71 72 71 66 C71 60 62 46 62 46 Z" fill="#38BDF8" stroke="#BAE6FD" strokeWidth="2" />
        <path d="M34 26 L36 30 L40 32 L36 34 L34 38 L32 34 L28 32 L32 30 Z" fill="#A7F3D0" />
      </svg>
    );
  }

  // 25. RUMBLE — dark cloud with thunder
  if (key.includes('rumbl')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#6366F1" fillOpacity="0.16" />
        {/* Dark Thunder Cloud */}
        <path d="M28 66 C18 66 14 56 20 46 C22 34 34 28 46 34 C54 22 74 22 82 36 C94 34 102 44 100 56 C100 64 92 66 84 66 Z" fill="#334155" stroke="#94A3B8" strokeWidth="2.5" />
        {/* Sound rumble zigzags */}
        <path d="M34 76 L42 84 L38 92" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M62 72 L54 84 L64 84 L56 96" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M84 76 L76 84 L82 92" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }

  // 26. RUSTLE — leaves moving in gentle breeze
  if (key.includes('rustl')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#22C55E" fillOpacity="0.14" />
        {/* Gentle Wind Lines */}
        <path d="M18 44 Q42 36 62 44" stroke="#7DD3FC" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M22 68 Q46 60 66 68" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Swaying Paddy Leaves */}
        <path d="M58 92 Q62 56 84 30 Q74 64 58 92 Z" fill="#22C55E" stroke="#4ADE80" strokeWidth="2" />
        <path d="M56 92 Q42 62 44 34 Q58 60 56 92 Z" fill="#16A34A" stroke="#4ADE80" strokeWidth="2" />
        <path d="M60 92 Q78 72 94 56 Q78 82 60 92 Z" fill="#4ADE80" stroke="#16A34A" strokeWidth="1.5" />
      </svg>
    );
  }

  // 27. SEEP — water slowly entering soil / paddy roots
  if (key.includes('seep') || key.includes('paddy_roots')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#92400E" fillOpacity="0.16" />
        {/* Soil Layer */}
        <path d="M22 58 H98 V88 C98 94 84 98 60 98 C36 98 22 94 22 88 Z" fill="#78350F" stroke="#B45309" strokeWidth="2" />
        {/* Paddy Shoot & Roots */}
        <path d="M60 58 V28" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M60 36 Q46 26 38 30" stroke="#4ADE80" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M60 40 Q74 28 82 32" stroke="#4ADE80" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M60 58 Q50 74 44 86 M60 58 Q62 76 60 88 M60 58 Q72 72 78 84" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Droplets seeping down into soil */}
        <path d="M40 42 C40 42 36 48 40 51 C44 48 40 42 40 42 Z" fill="#38BDF8" />
        <path d="M46 64 C46 64 43 69 46 72 C49 69 46 64 46 64 Z" fill="#7DD3FC" />
        <path d="M74 62 C74 62 71 67 74 70 C77 67 74 62 74 62 Z" fill="#7DD3FC" />
      </svg>
    );
  }

  // 28. SHONE — sun shining brightly
  if (key.includes('shone')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#FACC15" fillOpacity="0.16" />
        {/* Sun Rays */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <line
            key={deg}
            x1="60"
            y1="20"
            x2="60"
            y2="30"
            stroke="#FACC15"
            strokeWidth="3.5"
            strokeLinecap="round"
            transform={`rotate(${deg} 60 60)`}
          />
        ))}
        <circle cx="60" cy="60" r="22" fill="#FACC15" stroke="#FEF08A" strokeWidth="3" />
      </svg>
    );
  }

  // 29. SIGH — character taking a relieved breath
  if (key.includes('sigh')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#10B981" fillOpacity="0.14" />
        {/* Relieved character */}
        <circle cx="52" cy="62" r="24" fill="#FDBA74" stroke="#D97706" strokeWidth="2" />
        {/* Peaceful closed eyes */}
        <path d="M40 58 Q44 54 48 58" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M56 58 Q60 54 64 58" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Soft breath mouth */}
        <circle cx="58" cy="70" r="3" fill="#9A3412" />
        {/* Gentle breath / relief swirl */}
        <path d="M66 70 Q84 68 92 58 Q96 52 90 48" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M68 76 Q86 78 96 72" stroke="#BAE6FD" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  // 30. SPLASH — raindrop splashing into water
  if (key.includes('splash')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#0284C7" fillOpacity="0.16" />
        {/* Water Pool */}
        <ellipse cx="60" cy="84" rx="38" ry="11" fill="#0284C7" stroke="#38BDF8" strokeWidth="2" />
        {/* Crown Splash */}
        <path d="M36 80 Q44 58 50 74 Q60 50 70 74 Q76 58 84 80" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Flying Splash Droplets */}
        <circle cx="34" cy="54" r="3.5" fill="#BAE6FD" />
        <circle cx="60" cy="40" r="4" fill="#38BDF8" />
        <circle cx="86" cy="54" r="3.5" fill="#BAE6FD" />
      </svg>
    );
  }

  // 31. SPLAT — raindrop landing on a surface
  if (key.includes('splat')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#06B6D4" fillOpacity="0.14" />
        {/* Surface */}
        <ellipse cx="60" cy="82" rx="38" ry="12" fill="#92400E" stroke="#F59E0B" strokeWidth="2" />
        {/* Splat star-shape wet landing */}
        <path
          d="M60 64 Q66 56 70 66 Q82 64 74 74 Q84 82 70 82 Q64 90 58 82 Q44 86 48 76 Q36 68 48 66 Q52 56 60 64 Z"
          fill="#38BDF8"
          stroke="#BAE6FD"
          strokeWidth="2"
        />
        <circle cx="38" cy="54" r="3" fill="#7DD3FC" />
        <circle cx="82" cy="52" r="3" fill="#7DD3FC" />
      </svg>
    );
  }

  // 32. SUNBEAM / RAINBOW — sunlight passing through clouds
  if (key.includes('sunbeam') || key.includes('rainbow')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#F59E0B" fillOpacity="0.14" />
        {/* Sunbeams */}
        <polygon points="82,24 30,96 48,96" fill="#FDE047" fillOpacity="0.35" />
        <polygon points="88,28 56,96 72,96" fill="#FACC15" fillOpacity="0.3" />
        <polygon points="94,32 82,96 96,96" fill="#FDE047" fillOpacity="0.25" />
        {/* Sun */}
        <circle cx="86" cy="28" r="14" fill="#FACC15" stroke="#FEF08A" strokeWidth="2" />
        {/* Cloud */}
        <path d="M24 52 C18 52 16 44 22 38 C24 30 34 26 42 32 C48 24 62 24 68 34 C74 34 78 40 76 48 C76 52 70 52 64 52 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
      </svg>
    );
  }

  // 33. TRICKLE — water flowing slowly drop by drop
  if (key.includes('trickl')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#38BDF8" fillOpacity="0.14" />
        {/* Slanted Leaf / Surface */}
        <path d="M22 36 Q56 44 86 68" stroke="#22C55E" strokeWidth="6" strokeLinecap="round" fill="none" />
        {/* Trickling drops flowing down drop by drop */}
        <path d="M48 48 C48 48 44 55 48 58 C52 55 48 48 48 48 Z" fill="#7DD3FC" />
        <path d="M68 62 C68 62 63 70 68 74 C73 70 68 62 68 62 Z" fill="#38BDF8" />
        <path d="M84 78 C84 78 78 88 84 93 C90 88 84 78 84 78 Z" fill="#0EA5E9" />
      </svg>
    );
  }

  // 34. VANISH — cloud or raindrop disappearing
  if (key.includes('vanish')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#A855F7" fillOpacity="0.14" />
        {/* Fading dotted cloud outline */}
        <path
          d="M32 72 C24 72 20 62 26 54 C28 42 40 36 50 42 C58 32 74 34 80 44 C90 44 96 52 94 62 C94 70 86 72 78 72 Z"
          fill="#E2E8F0"
          fillOpacity="0.22"
          stroke="#CBD5E1"
          strokeWidth="2.5"
          strokeDasharray="5 4"
        />
        {/* Vanishing poof sparkles */}
        <circle cx="46" cy="30" r="2.5" fill="#C4B5FD" />
        <circle cx="76" cy="26" r="3" fill="#DDD6FE" />
        <circle cx="96" cy="40" r="2" fill="#C4B5FD" />
      </svg>
    );
  }

  // 35. WHEE / CLOUD RAINDROP — happy raindrop enjoying its journey
  if (key.includes('whee') || key.includes('cloud_raindrop')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="60" cy="60" r="50" fill="#38BDF8" fillOpacity="0.16" />
        {/* Motion lines */}
        <line x1="36" y1="22" x2="42" y2="34" stroke="#7DD3FC" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="84" y1="22" x2="78" y2="34" stroke="#7DD3FC" strokeWidth="2.5" strokeLinecap="round" />
        {/* Happy Joyful Raindrop */}
        <path d="M60 24 C60 24 34 56 34 72 C34 86 45 96 60 96 C75 96 86 86 86 72 C86 56 60 24 60 24 Z" fill="#38BDF8" stroke="#BAE6FD" strokeWidth="2.5" />
        {/* Cheerful smiling eyes & mouth */}
        <path d="M47 68 Q51 63 55 68" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M65 68 Q69 63 73 68" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M51 77 Q60 87 69 77 Z" fill="#0F172A" />
        <circle cx="30" cy="46" r="3" fill="#FACC15" />
        <circle cx="90" cy="48" r="3" fill="#FACC15" />
      </svg>
    );
  }

  // Default Vocabulary Word Illustration
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="60" cy="60" r="48" fill="#6366F1" fillOpacity="0.14" />
      <rect x="30" y="32" width="60" height="56" rx="8" fill="#1E293B" stroke="#818CF8" strokeWidth="2" />
      <path d="M42 52 H78 M42 64 H70 M42 76 H60" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
      <circle cx="82" cy="36" r="10" fill="#F59E0B" />
      <text x="82" y="40" fill="#0F172A" fontSize="11" fontWeight="900" textAnchor="middle">Aa</text>
    </svg>
  );
};

export default VocabularyIllustration2D;
