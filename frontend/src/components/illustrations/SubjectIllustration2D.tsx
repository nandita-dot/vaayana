import React from 'react';
import { ILLUSTRATION_PALETTE as P } from './illustrationPalette';

export interface SubjectIllustration2DProps {
  subject: 'Mathematics' | 'Environmental Studies' | 'English' | string;
  className?: string;
}

/**
 * Hand-drawn, warm-paper 2D subject illustrations for VAAYANA.
 */
export const SubjectIllustration2D: React.FC<SubjectIllustration2DProps> = ({
  subject,
  className = 'w-full h-full'
}) => {
  const s = subject.toLowerCase();

  // 1. MATHEMATICS — ഗണിതം
  if (s.includes('math') || s.includes('ഗണിത')) {
    return (
      <svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        {/* Soft warm paper wash */}
        <circle cx="120" cy="82" r="56" fill={P.sky} fillOpacity="0.14" stroke={P.sky} strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="5 5" />

        {/* Wooden Ruler Set-Square */}
        <polygon points="154,116 206,116 176,66" fill={P.yellow} stroke={P.ink} strokeWidth="2" strokeLinejoin="round" />
        <polygon points="166,108 193,108 176,81" fill={P.paper} stroke={P.ink} strokeWidth="1.5" strokeLinejoin="round" />

        {/* Hand-drawn Geometry Cube */}
        <g transform="translate(88, 40)">
          <polygon points="32,2 59,17 32,32 5,17" fill={P.paper} stroke={P.ink} strokeWidth="2" strokeLinejoin="round" />
          <polygon points="5,17 32,32 32,64 5,49" fill={P.sky} stroke={P.ink} strokeWidth="2" strokeLinejoin="round" />
          <polygon points="32,32 59,17 59,49 32,64" fill={P.purple} stroke={P.ink} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="32" cy="17" r="2.6" fill={P.ink} />
          <circle cx="18" cy="40" r="2.6" fill={P.paper} />
          <circle cx="46" cy="36" r="2.6" fill={P.paper} />
        </g>

        {/* Abacus Rod & Beads */}
        <line x1="28" y1="98" x2="78" y2="98" stroke={P.ink} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="43" cy="98" r="10" fill={P.mint} stroke={P.ink} strokeWidth="2" />
        <circle cx="62" cy="98" r="10" fill={P.coral} stroke={P.ink} strokeWidth="2" />

        {/* Chalk Math Symbols */}
        <text x="48" y="54" fill={P.paper} fontSize="18" fontWeight="800" fontFamily="sans-serif">+</text>
        <text x="184" y="52" fill={P.yellow} fontSize="18" fontWeight="800" fontFamily="sans-serif">×</text>
        <text x="108" y="135" fill={P.mint} fontSize="14" fontWeight="800" fontFamily="sans-serif">½</text>
      </svg>
    );
  }

  // 2. ENVIRONMENTAL STUDIES — പരിസരപഠനം
  if (s.includes('env') || s.includes('evs') || s.includes('പരിസര')) {
    return (
      <svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="120" cy="82" r="56" fill={P.mint} fillOpacity="0.14" stroke={P.mint} strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="5 5" />

        {/* Hand-drawn Earth Globe */}
        <circle cx="115" cy="80" r="33" fill={P.sky} stroke={P.ink} strokeWidth="2" />
        <path d="M 98 69 Q 110 62 121 67 Q 128 76 120 86 Q 108 90 96 80 Z" fill={P.mint} stroke={P.ink} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M 124 81 Q 134 79 140 87 Q 133 97 123 92 Z" fill={P.mint} stroke={P.ink} strokeWidth="1.5" strokeLinejoin="round" />

        {/* Botanical Sprout */}
        <g transform="translate(154, 56)">
          <path d="M 10 48 Q 12 26 23 15" stroke={P.mint} strokeWidth="3" strokeLinecap="round" />
          <path d="M 23 15 Q 11 4 29 0 Q 36 11 23 15 Z" fill={P.mint} stroke={P.ink} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M 18 28 Q 4 22 9 35 Q 21 33 18 28 Z" fill={P.mint} stroke={P.ink} strokeWidth="1.6" strokeLinejoin="round" />
        </g>

        {/* Field Compass Badge */}
        <g transform="translate(52, 66)">
          <circle cx="17" cy="17" r="15" fill={P.paper} stroke={P.ink} strokeWidth="2" />
          <polygon points="17,6 21,17 17,19 13,17" fill={P.coral} stroke={P.ink} strokeWidth="1.2" strokeLinejoin="round" />
          <polygon points="17,28 21,17 17,19 13,17" fill={P.purple} stroke={P.ink} strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="17" cy="17" r="2.2" fill={P.yellow} />
        </g>
      </svg>
    );
  }

  // 3. ENGLISH — ഇംഗ്ലീഷ്
  return (
    <svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="120" cy="82" r="56" fill={P.yellow} fillOpacity="0.14" stroke={P.yellow} strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="5 5" />

      {/* Open Storybook */}
      <g transform="translate(68, 52)">
        <path d="M 0 44 C 20 48 45 42 52 36 C 59 42 84 48 104 44 L 104 52 C 84 56 59 50 52 44 C 45 50 20 56 0 52 Z" fill={P.purple} stroke={P.ink} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M 5 41 C 22 44 46 39 52 34 L 52 9 C 46 14 22 17 5 14 Z" fill={P.paper} stroke={P.ink} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M 99 41 C 82 44 58 39 52 34 L 52 9 C 58 14 82 17 99 14 Z" fill={P.paper} stroke={P.ink} strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="15" y1="21" x2="41" y2="21" stroke={P.deepPurple} strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
        <line x1="15" y1="27" x2="39" y2="27" stroke={P.deepPurple} strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
        <line x1="15" y1="33" x2="35" y2="33" stroke={P.deepPurple} strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
        <line x1="63" y1="21" x2="88" y2="21" stroke={P.deepPurple} strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
        <line x1="63" y1="27" x2="85" y2="27" stroke={P.deepPurple} strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Hand-drawn Quill Feather */}
      <path
        d="M 157 70 Q 168 38 190 24 Q 180 46 173 60 L 151 73 Z"
        fill={P.yellow}
        stroke={P.ink}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <line x1="151" y1="73" x2="188" y2="26" stroke={P.ink} strokeWidth="1.4" strokeLinecap="round" />

      {/* Paper Alphabet Badge */}
      <circle cx="52" cy="54" r="14" fill={P.paper} stroke={P.purple} strokeWidth="2" />
      <text x="52" y="59" textAnchor="middle" fill={P.deepPurple} fontSize="14" fontWeight="800" fontFamily="sans-serif">A</text>

      {/* Hand-drawn Mini Book Icon Badge */}
      <g transform="translate(174, 86)">
        <circle cx="14" cy="14" r="13" fill={P.paper} stroke={P.mint} strokeWidth="2" />
        <path d="M 7 10 L 14 12 L 21 10 L 21 19 L 14 21 L 7 19 Z" fill={P.mint} fillOpacity="0.35" stroke={P.ink} strokeWidth="1.4" strokeLinejoin="round" />
        <line x1="14" y1="12" x2="14" y2="21" stroke={P.ink} strokeWidth="1.4" />
      </g>
    </svg>
  );
};
