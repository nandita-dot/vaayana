import React from 'react';

interface FooterProps {
  isLessonMode?: boolean;
}

/**
 * Editorial school imprint footer for VAAYANA.
 */
export const Footer: React.FC<FooterProps> = ({ isLessonMode = false }) => {
  return (
    <footer
      className={`w-full border-t border-[#31544C] bg-[#20252C] px-4 sm:px-6 text-[#C5C9C3] text-sm relative z-20 ${
        isLessonMode ? 'py-4' : 'py-7'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <div className="flex items-center justify-center sm:justify-start gap-2.5">
            <span className="font-serif font-bold text-[#F4EEDC] text-base tracking-tight">VAAYANA</span>
            <span className="text-[#9BC9AE]">•</span>
            <span className="font-bold text-[#EBCB78] font-malayalam text-sm">വായന</span>
            <span className="text-xs font-bold text-[#172D2A] px-2.5 py-0.5 rounded-md bg-[#F4EEDC]">
              Class 4
            </span>
          </div>
          <div className="font-bold text-[#F4EEDC] text-sm mt-1.5">ALPS KOOTTALA</div>
          <div className="text-xs sm:text-sm text-[#C5C9C3] mt-0.5 leading-relaxed">
            KOOTTALA P.O., KUNISSERY 678681 • ALATHUR SUB DT., PALAKKAD • School Code: 21220
          </div>
        </div>

        <div className="text-xs sm:text-sm text-[#C5C9C3] text-center sm:text-right space-y-1">
          <div className="text-[#F4EEDC] font-semibold">© 2026 Nandita Nair. All rights reserved.</div>
          <div>Offline-First Classroom Platform • Kerala Government Schools</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
