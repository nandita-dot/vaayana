import React from 'react';

interface MotionBackgroundProps {
  intensity?: 'subtle' | 'playful' | 'calm';
  classroomMode?: boolean;
}

/**
 * Calm Deep Forest Green classroom backdrop with subtle warm ivory drafting dots.
 * Keeps classroom projectors comfortable and glare-free without heavy pure-black or neon glow.
 */
export const MotionBackground: React.FC<MotionBackgroundProps> = ({
  classroomMode = false
}) => {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#172D2A]"
      aria-hidden="true"
    >
      {/* Subtle warm ivory paper-grid drafting dots */}
      <div
        className={`absolute inset-0 ${classroomMode ? 'opacity-[0.03]' : 'opacity-[0.05]'}`}
        style={{
          backgroundImage: `radial-gradient(circle, rgba(244, 238, 220, 0.45) 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }}
      />

      {/* Soft overhead projector wash */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 85% 45% at 50% 0%, rgba(155, 201, 174, 0.06) 0%, transparent 72%)'
        }}
      />
    </div>
  );
};

export default MotionBackground;
