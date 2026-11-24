import React from 'react';

interface FooterProps {
  isLessonMode?: boolean;
}

/**
 * Natural application footer for VAAYANA.
 * Follows content naturally on long pages and sits at the bottom of the viewport
 * on short pages via parent flex layout.
 */
export const Footer: React.FC<FooterProps> = ({ isLessonMode = false }) => {
  return (
    <footer className="w-full border-t border-white/10 bg-[#070A14] py-6 px-4 sm:px-6 text-[#9BA3C7] text-xs relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <span className="font-black text-white text-sm tracking-wide">VAAYANA</span>
            <span className="text-white/40">|</span>
            <span className="font-bold text-violet-300 font-malayalam text-sm">വായന</span>
            <span className="text-[11px] font-semibold text-cyan-300 px-2 py-0.5 rounded-full bg-cyan-950/60 border border-cyan-500/20 ml-1">
              Class 4
            </span>
          </div>
          <div className="font-extrabold text-white text-sm mt-1">ALPS KOOTTALA</div>
          <div className="text-xs text-slate-300 mt-0.5 leading-relaxed">
            KOOTTALA P.O., KUNISSERY 678681 • ALATHUR SUB DT., PALAKKAD<br />
            School Code: 21220
          </div>
        </div>

        <div className="text-xs text-slate-300 text-center sm:text-right space-y-1">
          <div>© 2026 Nandita Nair. All rights reserved.</div>
          <div className="text-[11px] text-slate-400 font-medium">
            Smartboard Teaching System • Kerala Government School Education
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
