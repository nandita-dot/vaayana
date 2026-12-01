import React from 'react';
import { ILLUSTRATION_PALETTE as P } from './illustrationPalette';

export const LibraryArtwork2D: React.FC<{ className?: string }> = ({ className = 'w-full h-full' }) => {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="60" cy="60" r="46" fill={P.purple} fillOpacity="0.14" stroke={P.purple} strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* Hand-drawn stack of classroom textbooks */}
      <g transform="translate(24, 38)">
        {/* Bottom Book */}
        <rect x="0" y="34" width="72" height="15" rx="3" fill={P.purple} stroke={P.ink} strokeWidth="1.8" />
        <rect x="8" y="36" width="60" height="10" rx="1.5" fill={P.paper} />
        <line x1="13" y1="38" x2="13" y2="44" stroke={P.yellow} strokeWidth="2" strokeLinecap="round" />

        {/* Middle Book */}
        <rect x="5" y="19" width="64" height="15" rx="3" fill={P.mint} stroke={P.ink} strokeWidth="1.8" />
        <rect x="12" y="21" width="53" height="10" rx="1.5" fill={P.paper} />
        <line x1="17" y1="23" x2="17" y2="29" stroke={P.coral} strokeWidth="2" strokeLinecap="round" />

        {/* Top Book */}
        <rect x="10" y="4" width="56" height="15" rx="3" fill={P.yellow} stroke={P.ink} strokeWidth="1.8" />
        <rect x="16" y="6" width="46" height="10" rx="1.5" fill={P.paper} />
        <line x1="21" y1="8" x2="21" y2="14" stroke={P.purple} strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Hand-drawn dots */}
      <circle cx="88" cy="29" r="3" fill={P.yellow} />
      <circle cx="32" cy="31" r="2.5" fill={P.mint} />
    </svg>
  );
};
