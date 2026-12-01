import React from 'react';

export interface ChapterIllustration2DProps {
  topic?: string;
  chapterTitle?: string;
  className?: string;
}

/**
 * Authentic 2D Vector Illustrations for VAAYANA Smartboard Classrooms.
 * Provides distinct, syllabus-accurate vector art for each chapter topic:
 * - Geometry & Shapes (Circles, Triangles, Polygons, Geoboard, 3D Solids)
 * - Number Patterns, Abacus & Place Value (Abacus beads, Number blocks)
 * - Number Wheel & Roman Numerals
 * - Multiplication & Arrays
 * - Time & Clocks (Analogue Clock, Calendar)
 * - Fractions & Equal Parts (Fraction disk sectors, Fraction bars)
 * - Indian Currency (Rupee note ₹ and coins)
 * - EVS: States of Matter (Solid, Liquid, Gas, Thermal transitions)
 * - EVS: Solar System & Moon Phases (Planets, Orbits, Lunar phases)
 * - EVS: Directions, Map & Kerala Rivers (Compass rose, Kerala river & backwaters)
 * - English: The Seed of Truth (Sprouting seedling, storybook, royal crown)
 */
export const ChapterIllustration2D: React.FC<ChapterIllustration2DProps> = ({
  topic = '',
  chapterTitle = '',
  className = 'w-full h-full'
}) => {
  const combined = `${topic} ${chapterTitle}`.toLowerCase();

  // 1. TIME & CLOCKS (Only when explicitly dealing with time/clock/calendar)
  if (
    combined.includes('clock') ||
    combined.includes('time') ||
    combined.includes('elapsed') ||
    combined.includes('calendar') ||
    combined.includes('സമയം') ||
    combined.includes('ക്ലോക്ക്') ||
    combined.includes('കലണ്ടർ') ||
    combined.includes('its-time') ||
    combined.includes("it's time")
  ) {
    return (
      <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="100" cy="60" r="44" fill="#0284C7" fillOpacity="0.12" />
        {/* Wall Clock Outer Rim */}
        <circle cx="82" cy="60" r="34" fill="#1E293B" stroke="#9BC9AE" strokeWidth="2.5" />
        <circle cx="82" cy="60" r="30" fill="#0F172A" />
        {/* Clock Hour Ticks */}
        <line x1="82" y1="33" x2="82" y2="38" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <line x1="82" y1="87" x2="82" y2="82" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <line x1="55" y1="60" x2="60" y2="60" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <line x1="109" y1="60" x2="104" y2="60" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        {/* Clock Hands showing 10:10 */}
        <line x1="82" y1="60" x2="72" y2="44" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />
        <line x1="82" y1="60" x2="98" y2="48" stroke="#9BC9AE" strokeWidth="2.5" strokeLinecap="round" />
        {/* Second hand */}
        <line x1="82" y1="64" x2="82" y2="38" stroke="#F43F5E" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="82" cy="60" r="3" fill="#F43F5E" />
        {/* Calendar sheet side badge */}
        <g transform="translate(132, 38)">
          <rect x="0" y="0" width="36" height="42" rx="5" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />
          <rect x="0" y="0" width="36" height="12" rx="4" fill="#E11D48" />
          <line x1="8" y1="6" x2="8" y2="2" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
          <line x1="28" y1="6" x2="28" y2="2" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
          <text x="18" y="32" fill="#F8FAFC" fontSize="16" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">24</text>
        </g>
      </svg>
    );
  }

  // 2. GEOMETRY, LINES & SHAPES (Circles, Triangles, Geoboard, Tangram, 3D Solids)
  if (
    combined.includes('shape') ||
    combined.includes('line') ||
    combined.includes('geometry') ||
    combined.includes('geoboard') ||
    combined.includes('tangram') ||
    combined.includes('polygon') ||
    combined.includes('രൂപ') ||
    combined.includes('വര') ||
    combined.includes('ജിയോബോർഡ്') ||
    combined.includes('ടാൻഗ്രാം') ||
    combined.includes('ചതുരം') ||
    combined.includes('ത്രികോണം') ||
    combined.includes('വൃത്തം')
  ) {
    return (
      <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="100" cy="60" r="44" fill="#8B5CF6" fillOpacity="0.12" />
        {/* Geoboard Background Board */}
        <rect x="25" y="24" width="76" height="72" rx="8" fill="#1E1B4B" stroke="#6366F1" strokeWidth="2" />
        {/* Geoboard Grid Pegs */}
        {[38, 54, 70, 86].map((x) =>
          [36, 52, 68, 84].map((y) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill="#A5B4FC" opacity="0.6" />
          ))
        )}
        {/* Stretched Colorful Elastic Band (Triangle) */}
        <polygon points="38,84 86,84 54,36" fill="#06B6D4" fillOpacity="0.3" stroke="#9BC9AE" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="38" cy="84" r="3" fill="#F43F5E" />
        <circle cx="86" cy="84" r="3" fill="#F43F5E" />
        <circle cx="54" cy="36" r="3" fill="#F43F5E" />
        {/* 3D Geometric Cube Solid */}
        <g transform="translate(122, 32)">
          {/* Isometric Cube */}
          {/* Top Face */}
          <polygon points="26,0 48,11 24,22 2,11" fill="#C084FC" stroke="#9333EA" strokeWidth="1.5" />
          {/* Left Face */}
          <polygon points="2,11 24,22 24,48 2,37" fill="#7E22CE" stroke="#9333EA" strokeWidth="1.5" />
          {/* Right Face */}
          <polygon points="24,22 48,11 48,37 24,48" fill="#A855F7" stroke="#9333EA" strokeWidth="1.5" />
          {/* Floating Circle Badge */}
          <circle cx="44" cy="46" r="12" fill="#F59E0B" stroke="#FDE68A" strokeWidth="1.5" />
          <path d="M 44 38 L 44 46 L 50 46" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  // 3. NUMBER PATTERNS, SEQUENCES, PLACE VALUE & ABACUS
  if (
    combined.includes('abacus') ||
    combined.includes('relation') ||
    combined.includes('pattern') ||
    combined.includes('toto') ||
    combined.includes('place value') ||
    combined.includes('9999') ||
    combined.includes('increasing') ||
    combined.includes('decreasing') ||
    combined.includes('door') ||
    combined.includes('subtraction') ||
    combined.includes('addition') ||
    combined.includes('ബന്ധം') ||
    combined.includes('അബാക്കസ്') ||
    combined.includes('സംഖ്യ') ||
    combined.includes('പാറ്റേൺ') ||
    combined.includes('സങ്കലനം') ||
    combined.includes('വ്യവകലനം')
  ) {
    return (
      <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="100" cy="60" r="44" fill="#0D9488" fillOpacity="0.12" />
        {/* Abacus Frame */}
        <rect x="36" y="22" width="128" height="76" rx="6" fill="#132E27" stroke="#059669" strokeWidth="2.5" />
        {/* Middle Beam */}
        <line x1="36" y1="46" x2="164" y2="46" stroke="#10B981" strokeWidth="3" />
        {/* 4 Vertical Rods: Th, H, T, O */}
        {[58, 86, 114, 142].map((rx, idx) => (
          <g key={rx}>
            <line x1={rx} y1="24" x2={rx} y2="96" stroke="#6EE7B7" strokeWidth="2" strokeLinecap="round" />
            {/* Upper deck beads (value 5) */}
            <ellipse cx={rx} cy="34" rx="8" ry="5" fill="#F59E0B" stroke="#B45309" strokeWidth="1" />
            {/* Lower deck beads */}
            <ellipse cx={rx} cy="58" rx="8" ry="5" fill="#06B6D4" stroke="#0891B2" strokeWidth="1" />
            <ellipse cx={rx} cy="70" rx="8" ry="5" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1" />
            {/* Place value label */}
            <text x={rx} y="110" fill="#A7F3D0" fontSize="10" fontWeight="900" textAnchor="middle">
              {['Th', 'H', 'T', 'O'][idx]}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  // 4. NUMBER WHEEL & ROMAN NUMERALS
  if (
    combined.includes('wheel') ||
    combined.includes('roman') ||
    combined.includes('numeral') ||
    combined.includes('how many numbers') ||
    combined.includes('ചക്രം') ||
    combined.includes('റോമൻ')
  ) {
    return (
      <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="100" cy="60" r="44" fill="#D97706" fillOpacity="0.12" />
        {/* Segmented Number Wheel */}
        <g transform="translate(75, 60)">
          <circle cx="0" cy="0" r="38" fill="#1E293B" stroke="#F59E0B" strokeWidth="2.5" />
          {/* Wheel spokes */}
          <line x1="-38" y1="0" x2="38" y2="0" stroke="#F59E0B" strokeWidth="1.5" />
          <line x1="0" y1="-38" x2="0" y2="38" stroke="#F59E0B" strokeWidth="1.5" />
          <line x1="-27" y1="-27" x2="27" y2="27" stroke="#F59E0B" strokeWidth="1.5" />
          <line x1="-27" y1="27" x2="27" y2="-27" stroke="#F59E0B" strokeWidth="1.5" />
          {/* Inner Hub */}
          <circle cx="0" cy="0" r="14" fill="#F59E0B" />
          <text x="0" y="4" fill="#0F172A" fontSize="11" fontWeight="900" textAnchor="middle">100</text>
        </g>
        {/* Roman Numerals Parchment Banner */}
        <g transform="translate(134, 30)">
          <rect x="0" y="0" width="46" height="60" rx="5" fill="#292524" stroke="#D97706" strokeWidth="1.5" />
          <text x="23" y="20" fill="#FDE68A" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="serif">XII</text>
          <text x="23" y="38" fill="#FDE68A" fontSize="12" fontWeight="900" textAnchor="middle" fontFamily="serif">IV</text>
          <text x="23" y="52" fill="#F59E0B" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="serif">IX</text>
        </g>
      </svg>
    );
  }

  // 5. MULTIPLICATION & ARRAYS
  if (
    combined.includes('multiplication') ||
    combined.includes('multiply') ||
    combined.includes('array') ||
    combined.includes('table') ||
    combined.includes('times') ||
    combined.includes('ഗുണനം')
  ) {
    return (
      <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="100" cy="60" r="44" fill="#2563EB" fillOpacity="0.12" />
        {/* Multiplication Array Grid (3 rows x 4 cols of luminous dots) */}
        <g transform="translate(42, 28)">
          <rect x="-6" y="-6" width="76" height="68" rx="8" fill="#0F172A" stroke="#3B82F6" strokeWidth="1.5" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <circle
                key={`${r}-${c}`}
                cx={c * 18 + 10}
                cy={r * 18 + 10}
                r="5.5"
                fill="#9BC9AE"
                stroke="#0284C7"
                strokeWidth="1"
              />
            ))
          )}
          <text x="32" y="74" fill="#93C5FD" fontSize="10" fontWeight="bold" textAnchor="middle">
            3 × 4 = 12
          </text>
        </g>
        {/* Big Stylized Multiplication Symbol × */}
        <g transform="translate(142, 54)">
          <circle cx="16" cy="6" r="22" fill="#1E3A8A" stroke="#60A5FA" strokeWidth="2" />
          <line x1="8" y1="-2" x2="24" y2="14" stroke="#F8FAFC" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="24" y1="-2" x2="8" y2="14" stroke="#F8FAFC" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  // 6. FRACTIONS & EQUAL PARTS
  if (
    combined.includes('fraction') ||
    combined.includes('half') ||
    combined.includes('quarter') ||
    combined.includes('ഭാഗം') ||
    combined.includes('ഭിന്നസംഖ്യ')
  ) {
    return (
      <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="100" cy="60" r="44" fill="#EC4899" fillOpacity="0.12" />
        {/* Fraction Pie Disk */}
        <g transform="translate(70, 60)">
          <circle cx="0" cy="0" r="34" fill="#1E293B" stroke="#F43F5E" strokeWidth="2" />
          {/* 1/4 Sector highlighted */}
          <path d="M 0 0 L 0 -34 A 34 34 0 0 1 34 0 Z" fill="#FB7185" />
          {/* 1/2 line */}
          <line x1="-34" y1="0" x2="34" y2="0" stroke="#F43F5E" strokeWidth="1.5" />
          <line x1="0" y1="-34" x2="0" y2="34" stroke="#F43F5E" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="4" fill="#F8FAFC" />
        </g>
        {/* Fraction Bar (1/2, 1/4) */}
        <g transform="translate(126, 34)">
          {/* Whole Bar */}
          <rect x="0" y="0" width="50" height="14" rx="3" fill="#1E293B" stroke="#A855F7" strokeWidth="1.2" />
          <text x="25" y="11" fill="#E9D5FF" fontSize="9" fontWeight="bold" textAnchor="middle">1</text>
          {/* Half Bar */}
          <rect x="0" y="18" width="25" height="14" rx="3" fill="#A855F7" stroke="#7E22CE" strokeWidth="1" />
          <rect x="25" y="18" width="25" height="14" rx="3" fill="#1E293B" stroke="#A855F7" strokeWidth="1" />
          <text x="12" y="29" fill="#F8FAFC" fontSize="9" fontWeight="bold" textAnchor="middle">½</text>
          {/* Quarter Bar */}
          <rect x="0" y="36" width="12.5" height="14" rx="2" fill="#EC4899" />
          <rect x="12.5" y="36" width="37.5" height="14" rx="2" fill="#1E293B" stroke="#EC4899" strokeWidth="1" />
          <text x="6" y="47" fill="#F8FAFC" fontSize="8" fontWeight="bold" textAnchor="middle">¼</text>
        </g>
      </svg>
    );
  }

  // 7. INDIAN CURRENCY: NOTES, COINS & CHANGE
  if (
    combined.includes('currency') ||
    combined.includes('money') ||
    combined.includes('rupee') ||
    combined.includes('coin') ||
    combined.includes('note') ||
    combined.includes('shop') ||
    combined.includes('പണം') ||
    combined.includes('നാണയം') ||
    combined.includes('നോട്ട്') ||
    combined.includes('രൂപ')
  ) {
    return (
      <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="100" cy="60" r="44" fill="#10B981" fillOpacity="0.12" />
        {/* Indian Rupee Currency Note */}
        <g transform="translate(32, 34)">
          <rect x="0" y="0" width="90" height="52" rx="4" fill="#065F46" stroke="#34D399" strokeWidth="2" />
          <rect x="4" y="4" width="82" height="44" rx="2" fill="none" stroke="#6EE7B7" strokeWidth="1" strokeDasharray="3 2" />
          {/* Security Band */}
          <line x1="32" y1="4" x2="32" y2="48" stroke="#10B981" strokeWidth="2" />
          {/* Rupee Symbol ₹ */}
          <text x="64" y="34" fill="#F8FAFC" fontSize="24" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">₹</text>
          <text x="14" y="20" fill="#A7F3D0" fontSize="10" fontWeight="bold">100</text>
        </g>
        {/* Shiny Coins */}
        <g transform="translate(142, 60)">
          {/* 10 Rupee Coin */}
          <circle cx="12" cy="-6" r="20" fill="#CA8A04" stroke="#FDE047" strokeWidth="2" />
          <circle cx="12" cy="-6" r="15" fill="#EAB308" stroke="#FEF08A" strokeWidth="1" />
          <text x="12" y="-1" fill="#78350F" fontSize="13" fontWeight="900" textAnchor="middle">₹10</text>
          {/* 5 Rupee Coin */}
          <circle cx="28" cy="18" r="16" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="1.5" />
          <text x="28" y="23" fill="#1E293B" fontSize="11" fontWeight="900" textAnchor="middle">₹5</text>
        </g>
      </svg>
    );
  }

  // 8. EVS: MARVELS OF THE SKY & SOLAR SYSTEM
  if (
    combined.includes('space') ||
    combined.includes('solar') ||
    combined.includes('moon') ||
    combined.includes('sky') ||
    combined.includes('planet') ||
    combined.includes('rotation') ||
    combined.includes('revolution') ||
    combined.includes('സൂര്യ') ||
    combined.includes('ചന്ദ്ര') ||
    combined.includes('ഭൂമി') ||
    combined.includes('ആകാശം') ||
    combined.includes('ഗ്രഹം')
  ) {
    return (
      <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="100" cy="60" r="44" fill="#6366F1" fillOpacity="0.14" />
        {/* Radiant Sun in corner */}
        <circle cx="18" cy="60" r="26" fill="#F59E0B" stroke="#FCD34D" strokeWidth="2" />
        <circle cx="18" cy="60" r="32" stroke="#FDE68A" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
        {/* Planetary Orbital Paths */}
        <ellipse cx="18" cy="60" rx="72" ry="48" stroke="#475569" strokeWidth="1" strokeDasharray="2 3" fill="none" />
        <ellipse cx="18" cy="60" rx="115" ry="52" stroke="#475569" strokeWidth="1" strokeDasharray="2 3" fill="none" />
        <ellipse cx="18" cy="60" rx="155" ry="56" stroke="#475569" strokeWidth="1" strokeDasharray="2 3" fill="none" />
        {/* Earth with Moon */}
        <g transform="translate(90, 60)">
          <circle cx="0" cy="0" r="11" fill="#0284C7" stroke="#9BC9AE" strokeWidth="1.5" />
          <path d="M -6 -4 Q 0 2 6 -2 Q 2 6 -4 4 Z" fill="#22C55E" />
          {/* Orbiting Moon */}
          <circle cx="16" cy="-10" r="3.5" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="0.8" />
        </g>
        {/* Ringed Saturn */}
        <g transform="translate(152, 54)">
          <ellipse cx="0" cy="0" rx="20" ry="7" stroke="#FDE047" strokeWidth="2" fill="none" transform="rotate(-20)" />
          <circle cx="0" cy="0" r="10" fill="#EAB308" stroke="#CA8A04" strokeWidth="1" />
          <path d="M -16 6 Q 0 10 14 -2" stroke="#FEF08A" strokeWidth="2.5" fill="none" />
        </g>
        {/* Distant Stars */}
        <circle cx="120" cy="22" r="1.5" fill="#FDE68A" />
        <circle cx="65" cy="20" r="1.2" fill="#F8FAFC" />
        <circle cx="178" cy="25" r="1.5" fill="#FDE68A" />
      </svg>
    );
  }

  // 9. EVS: STATES OF MATTER (Solid, Liquid, Gas & Transitions)
  if (
    combined.includes('water') ||
    combined.includes('liquid') ||
    combined.includes('solid') ||
    combined.includes('gas') ||
    combined.includes('matter') ||
    combined.includes('thermal') ||
    combined.includes('ദ്രാവകം') ||
    combined.includes('ഖരം') ||
    combined.includes('വാതകം') ||
    combined.includes('വെള്ളം') ||
    combined.includes('different-forms')
  ) {
    return (
      <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="100" cy="60" r="44" fill="#0284C7" fillOpacity="0.12" />
        {/* Solid: Translucent Ice Cube */}
        <g transform="translate(36, 52)">
          <rect x="0" y="0" width="28" height="28" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" fillOpacity="0.85" />
          <line x1="4" y1="6" x2="24" y2="6" stroke="#F0F9FF" strokeWidth="1.5" strokeLinecap="round" />
          <text x="14" y="42" fill="#7DD3FC" fontSize="9" fontWeight="900" textAnchor="middle">ഖരം</text>
        </g>
        {/* Liquid: Laboratory Beaker with Blue Liquid */}
        <g transform="translate(86, 28)">
          <path d="M 6 0 L 22 0 L 22 18 L 32 44 Q 34 50 28 54 L 0 54 Q -6 50 -4 44 L 6 18 Z" fill="#0C4A6E" stroke="#9BC9AE" strokeWidth="2" />
          {/* Liquid fill inside */}
          <path d="M -1 38 Q 14 34 29 38 L 27 52 L 1 52 Z" fill="#0284C7" />
          {/* Bubbles */}
          <circle cx="10" cy="44" r="2.5" fill="#E0F2FE" opacity="0.8" />
          <circle cx="18" cy="40" r="2" fill="#E0F2FE" opacity="0.8" />
          <text x="14" y="66" fill="#9BC9AE" fontSize="9" fontWeight="900" textAnchor="middle">ദ്രാവകം</text>
        </g>
        {/* Gas: Rising Steam / Vapour */}
        <g transform="translate(144, 40)">
          <path d="M 6 42 Q 12 30 6 18 Q 0 6 6 -4" stroke="#A7F3D0" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M 16 46 Q 22 34 16 22 Q 10 10 16 0" stroke="#6EE7B7" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <text x="11" y="58" fill="#6EE7B7" fontSize="9" fontWeight="900" textAnchor="middle">വാതകം</text>
        </g>
      </svg>
    );
  }

  // 10. EVS: DIRECTIONS, COMPASS & KERALA HOMELAND
  if (
    combined.includes('direction') ||
    combined.includes('compass') ||
    combined.includes('homeland') ||
    combined.includes('kerala') ||
    combined.includes('river') ||
    combined.includes('backwater') ||
    combined.includes('map') ||
    combined.includes('ദിശ') ||
    combined.includes('നാടറിയാം') ||
    combined.includes('നദി') ||
    combined.includes('കായൽ') ||
    combined.includes('ഭൂപടം') ||
    combined.includes('കോമ്പസ്')
  ) {
    return (
      <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="100" cy="60" r="44" fill="#059669" fillOpacity="0.12" />
        {/* Brass Magnetic Compass */}
        <g transform="translate(68, 60)">
          <circle cx="0" cy="0" r="32" fill="#1E293B" stroke="#F59E0B" strokeWidth="2.5" />
          <circle cx="0" cy="0" r="28" fill="#0F172A" />
          {/* Compass Dial Marks */}
          <line x1="0" y1="-28" x2="0" y2="-24" stroke="#F8FAFC" strokeWidth="2" />
          <line x1="0" y1="28" x2="0" y2="24" stroke="#F8FAFC" strokeWidth="2" />
          <line x1="-28" y1="0" x2="-24" y2="0" stroke="#F8FAFC" strokeWidth="2" />
          <line x1="28" y1="0" x2="24" y2="0" stroke="#F8FAFC" strokeWidth="2" />
          {/* Direction Letters */}
          <text x="0" y="-17" fill="#F43F5E" fontSize="9" fontWeight="900" textAnchor="middle">N</text>
          <text x="0" y="24" fill="#94A3B8" fontSize="8" fontWeight="bold" textAnchor="middle">S</text>
          <text x="21" y="3" fill="#94A3B8" fontSize="8" fontWeight="bold" textAnchor="middle">E</text>
          <text x="-21" y="3" fill="#94A3B8" fontSize="8" fontWeight="bold" textAnchor="middle">W</text>
          {/* Magnetic Needle pointing North (Red) and South (Blue) */}
          <polygon points="0,-22 5,0 -5,0" fill="#EF4444" stroke="#B91C1C" strokeWidth="1" />
          <polygon points="0,22 5,0 -5,0" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1" />
          <circle cx="0" cy="0" r="3" fill="#F8FAFC" />
        </g>
        {/* Kerala River Winding to Sea & Coconut Palm */}
        <g transform="translate(120, 26)">
          <path d="M 38 6 Q 22 24 30 42 Q 38 60 18 66" stroke="#9BC9AE" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Little Palm Tree */}
          <path d="M 50 64 Q 48 44 44 32" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 44 32 Q 34 26 26 30" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" />
          <path d="M 44 32 Q 54 24 62 28" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
          <path d="M 44 32 Q 44 18 40 16" stroke="#4ADE80" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  // 11a. ENGLISH: JOURNEY OF THE RAINDROP / MELODY OF RAIN
  if (
    combined.includes('raindrop') ||
    combined.includes('melody of rain')
  ) {
    return (
      <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="100" cy="60" r="46" fill="#0EA5E9" fillOpacity="0.14" />
        {/* Fluffy Cloud */}
        <path d="M56 54 C46 54 42 44 48 36 C50 26 64 20 74 26 C82 16 102 18 108 30 C118 28 126 36 124 46 C124 52 118 54 110 54 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
        {/* Sun & Rainbow Arc */}
        <circle cx="146" cy="34" r="12" fill="#FACC15" />
        <path d="M126 56 A26 26 0 0 1 174 56" stroke="#EF4444" strokeWidth="2.5" fill="none" />
        <path d="M130 56 A22 22 0 0 1 170 56" stroke="#9BC9AE" strokeWidth="2.5" fill="none" />
        <path d="M134 56 A18 18 0 0 1 166 56" stroke="#22C55E" strokeWidth="2.5" fill="none" />
        {/* Smiling Raindrops */}
        <path d="M74 64 C74 64 66 76 66 82 C66 87 70 90 74 90 C78 90 82 87 82 82 C82 76 74 64 74 64 Z" fill="#9BC9AE" stroke="#BAE6FD" strokeWidth="1.5" />
        <path d="M98 70 C98 70 92 80 92 85 C92 89 95 92 98 92 C101 92 104 89 104 85 C104 80 98 70 98 70 Z" fill="#0EA5E9" stroke="#BAE6FD" strokeWidth="1.5" />
        {/* Green Paddy Field Curve */}
        <path d="M24 96 Q100 84 176 98" stroke="#22C55E" strokeWidth="4" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  // 11b. ENGLISH: BEING HEALTHY (Poem — Toothbrush, Bubbles, Vegetables, Energy)
  if (
    combined.includes('being healthy') ||
    combined.includes('being-healthy') ||
    combined.includes('gillian craig')
  ) {
    return (
      <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="100" cy="60" r="44" fill="#10B981" fillOpacity="0.14" />
        {/* Toothbrush & Sparkle (Left) */}
        <g transform="translate(28, 36)">
          <rect x="0" y="34" width="44" height="7" rx="3.5" transform="rotate(-22 0 34)" fill="#06B6D4" />
          <rect x="24" y="19" width="16" height="8" rx="2" transform="rotate(-22 24 19)" fill="#FFFFFF" />
          <path d="M25 17 Q32 10 38 14" stroke="#4ADE80" strokeWidth="3" strokeLinecap="round" />
        </g>
        {/* Clean Bubbles & Heart Center */}
        <circle cx="96" cy="54" r="22" fill="#0F172A" stroke="#34D399" strokeWidth="2.5" />
        <path d="M96 44 C92 38 83 40 83 47 C83 55 96 64 96 64 C96 64 109 55 109 47 C109 40 100 38 96 44 Z" fill="#FB7185" />
        <circle cx="78" cy="30" r="5" fill="#E0F2FE" fillOpacity="0.7" stroke="#9BC9AE" strokeWidth="1.5" />
        <circle cx="114" cy="28" r="4" fill="#E0F2FE" fillOpacity="0.7" stroke="#9BC9AE" strokeWidth="1.5" />
        {/* Crunchy Carrot & Energy Bolt (Right) */}
        <g transform="translate(136, 42)">
          <path d="M4 18 L24 38 L10 42 L0 22 Z" fill="#F97316" stroke="#EA580C" strokeWidth="1.5" />
          <path d="M2 18 Q0 10 6 8 M4 18 Q8 9 13 12" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" />
          <polygon points="34,0 24,18 32,18 28,34 42,14 34,14" fill="#FACC15" stroke="#F59E0B" strokeWidth="1.2" />
        </g>
      </svg>
    );
  }

  // 11b. ENGLISH: THE STONE SOUP / DELIGHTFUL BITES
  if (
    combined.includes('stone soup') ||
    combined.includes('delightful bites') ||
    combined.includes('stone-soup')
  ) {
    return (
      <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="100" cy="60" r="44" fill="#F59E0B" fillOpacity="0.14" />
        {/* Warm aroma steam swirls */}
        <path d="M84 36 Q80 26 86 18" stroke="#FCD34D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M100 32 Q95 20 102 12" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M116 36 Q112 26 118 18" stroke="#FCD34D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Wooden Spoon */}
        <line x1="104" y1="54" x2="128" y2="20" stroke="#D97706" strokeWidth="4.5" strokeLinecap="round" />
        {/* Big Cooking Pot */}
        <path d="M62 52 H138 L130 88 C128 96 116 98 100 98 C84 98 72 96 70 88 Z" fill="#334155" stroke="#94A3B8" strokeWidth="2" />
        {/* Pot Handles */}
        <path d="M62 58 H54 C52 58 52 65 54 65 H63" stroke="#94A3B8" strokeWidth="2.5" fill="none" />
        <path d="M138 58 H146 C148 58 148 65 146 65 H137" stroke="#94A3B8" strokeWidth="2.5" fill="none" />
        {/* Golden Soup Surface & Round Soup Stone */}
        <ellipse cx="100" cy="52" rx="37" ry="8" fill="#F59E0B" stroke="#FDE68A" strokeWidth="1.5" />
        <ellipse cx="100" cy="52" rx="10" ry="6" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="1.2" />
        {/* Fresh Carrot & Greens around pot */}
        <path d="M32 82 L48 74 L52 80 L36 88 Z" fill="#F97316" stroke="#EA580C" strokeWidth="1.2" />
        <circle cx="158" cy="80" r="7" fill="#A855F7" stroke="#F3E8FF" strokeWidth="1.2" />
        <circle cx="168" cy="84" r="5" fill="#22C55E" />
      </svg>
    );
  }

  // 11b. ENGLISH / THE SEED OF TRUTH / STORIES
  if (
    combined.includes('seed') ||
    combined.includes('truth') ||
    combined.includes('pingala') ||
    combined.includes('english') ||
    combined.includes('story') ||
    combined.includes('king') ||
    combined.includes('വിത്ത്') ||
    combined.includes('സത്യം') ||
    combined.includes('കഥ')
  ) {
    return (
      <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="100" cy="60" r="44" fill="#16A34A" fillOpacity="0.12" />
        {/* Clay Flowerpot with Sprouting Green Seedling */}
        <g transform="translate(86, 36)">
          {/* Earthen Clay Pot */}
          <polygon points="4,28 24,28 20,48 8,48" fill="#C2410C" stroke="#7C2D12" strokeWidth="1.5" />
          <rect x="2" y="25" width="24" height="4" rx="1.5" fill="#EA580C" stroke="#7C2D12" strokeWidth="1" />
          {/* Sprout Stem */}
          <path d="M 14 25 Q 13 14 14 4" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Vibrant Green Leaves */}
          <path d="M 14 14 Q 4 10 6 2 Q 14 6 14 14 Z" fill="#22C55E" stroke="#15803D" strokeWidth="1" />
          <path d="M 14 8 Q 24 4 22 -4 Q 14 0 14 8 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="1" />
        </g>
        {/* Open Little Storybook */}
        <g transform="translate(36, 56)">
          <polygon points="0,20 16,22 32,20 32,7 16,9 0,7" fill="#F8FAFC" stroke="#6366F1" strokeWidth="1.5" />
          <line x1="16" y1="9" x2="16" y2="22" stroke="#4F46E5" strokeWidth="1.5" />
        </g>
        {/* Golden Royal Crown */}
        <g transform="translate(138, 48)">
          <polygon points="0,24 24,24 28,12 18,17 12,8 6,17 0,12" fill="#EAB308" stroke="#CA8A04" strokeWidth="1.5" />
          <circle cx="12" cy="7" r="1.5" fill="#F8FAFC" />
        </g>
      </svg>
    );
  }

  // 12. GENERAL MATHEMATICS CHALKBOARD (Default fallback)
  return (
    <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="100" cy="60" r="44" fill="#6366F1" fillOpacity="0.12" />
      {/* Classroom Slate / Chalkboard */}
      <rect x="42" y="26" width="116" height="68" rx="6" fill="#064E3B" stroke="#047857" strokeWidth="2.5" />
      <rect x="46" y="30" width="108" height="60" rx="3" fill="#065F46" />
      {/* Math Symbols in Chalk */}
      <text x="64" y="56" fill="#FDE68A" fontSize="20" fontWeight="900" fontFamily="sans-serif">+</text>
      <text x="96" y="54" fill="#A7F3D0" fontSize="22" fontWeight="900" fontFamily="sans-serif">−</text>
      <text x="128" y="56" fill="#93C5FD" fontSize="20" fontWeight="900" fontFamily="sans-serif">×</text>
      <text x="96" y="78" fill="#FDE047" fontSize="16" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">1 2 3</text>
    </svg>
  );
};

export default ChapterIllustration2D;
