import React, { useMemo } from 'react';

interface MotionBackgroundProps {
  intensity?: 'subtle' | 'playful' | 'calm';
  classroomMode?: boolean;
}

/**
 * Authentic, Calm Classroom Background for VAAYANA.
 * Provides a deep dark chalkboard/slate ambient environment with soft starlight,
 * avoiding distracting neon drifts or excessive AI-style blurs.
 */
export const MotionBackground: React.FC<MotionBackgroundProps> = ({
  intensity = 'subtle',
  classroomMode = false
}) => {
  // Deterministic starfield data to avoid hydration / re-render jitter
  const stars = useMemo(() => {
    const starList = [];
    const count = classroomMode ? 20 : 36; // Minimal star count to keep complete focus on curriculum content
    for (let i = 0; i < count; i++) {
      const x = ((i * 37 + 13) % 100);
      const y = ((i * 49 + 7) % 100);
      const size = (i % 3 === 0) ? 2 : 1.2;
      const duration = 4 + (i % 4) * 2;
      const delay = (i % 5) * 1.2;
      const opacity = 0.15 + (i % 3) * 0.15;
      starList.push({ id: i, x, y, size, duration, delay, opacity });
    }
    return starList;
  }, [classroomMode]);

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#070A14]"
      aria-hidden="true"
    >
      {/* 1. Deep Midnight Atmosphere Gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 70% 50% at 50% 0%, rgba(20, 26, 48, 0.6) 0%, transparent 70%),
            linear-gradient(180deg, #070A14 0%, #0A0E1C 50%, #070A14 100%)
          `
        }}
      />

      {/* 2. Soft Ambient Vignettes (Subtle subject tones) */}
      <div 
        className="absolute -top-32 -left-20 w-[450px] h-[450px] rounded-full bg-cyan-600/05 blur-[120px]" 
      />
      <div 
        className="absolute top-1/2 -right-32 w-[450px] h-[450px] rounded-full bg-emerald-600/04 blur-[130px]"
      />

      {/* 3. Subtle Classroom Grid Texture */}
      <div 
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      {/* 4. Soft Subtle Starlight Points */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-slate-300"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default MotionBackground;
