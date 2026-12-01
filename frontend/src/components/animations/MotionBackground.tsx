import React from 'react';

interface MotionBackgroundProps {
  intensity?: 'subtle' | 'playful' | 'calm';
  classroomMode?: boolean;
}

/**
 * Calm matte charcoal chalkboard background with subtle notebook drafting texture.
 * Intentionally avoids ambient glowing gradients or distracting space blurs.
 */
export const MotionBackground: React.FC<MotionBackgroundProps> = ({
  classroomMode = false
}) => {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#111114]"
      aria-hidden="true"
    >
      {/* Subtle warm drafting grid for classroom notebook feel */}
      <div
        className={`absolute inset-0 ${classroomMode ? 'opacity-[0.025]' : 'opacity-[0.04]'}`}
        style={{
          backgroundImage: `
            radial-gradient(circle, rgba(245, 240, 230, 0.45) 1px, transparent 1px)
          `,
          backgroundSize: '28px 28px'
        }}
      />

      {/* Very gentle top chalk-board wash without neon glow */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 45% at 50% 0%, rgba(121, 80, 184, 0.06) 0%, transparent 70%)'
        }}
      />
    </div>
  );
};

export default MotionBackground;
