import React from 'react';

interface FooterProps {
  isLessonMode?: boolean;
}

/**
 * Classroom imprint footer for VAAYANA.
 */
export const Footer: React.FC<FooterProps> = ({ isLessonMode = false }) => {
  return (
    <footer
      className={`w-full border-t border-[#2E2A38] bg-[#141318] px-4 sm:px-6 text-[#BDB4CC] text-xs sm:text-sm relative z-20 ${
        isLessonMode ? 'py-4' : 'py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <div className="flex items-center justify-center sm:justify-start gap-2.5">
            <span className="font-extrabold text-[#EDE5F7] text-sm tracking-wide">VAAYANA</span>
            <span className="text-[#453F54]">•</span>
            <span className="font-bold text-[#FFD166] font-malayalam text-sm">വായന</span>
            <span className="text-xs font-bold text-[#1B1922] px-2.5 py-0.5 rounded-md bg-[#F5F0E6]">
              Class 4
            </span>
          </div>
          <div className="font-bold text-[#EDE5F7] text-sm mt-1.5">ALPS KOOTTALA</div>
          <div className="text-xs text-[#BDB4CC] mt-0.5 leading-relaxed">
            KOOTTALA P.O., KUNISSERY 678681 • ALATHUR SUB DT., PALAKKAD • School Code: 21220
          </div>
        </div>

        <div className="text-xs text-[#BDB4CC] text-center sm:text-right space-y-1">
          <div className="text-[#EDE5F7] font-semibold">© 2026 Nandita Nair. All rights reserved.</div>
          <div>Offline-First Smart Classroom Platform • Kerala Government Schools</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
