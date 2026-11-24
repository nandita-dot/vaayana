/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Immersive Universe Theme Tokens (Midnight Navy #0B1020 & Deep Indigo #171B38)
        universe: {
          void: '#070A14',          // Deepest space void
          navy: '#0B1020',          // Canonical midnight navy
          indigo: '#121630',        // Deep indigo surface
          elevated: '#171B38',      // Deep indigo card container
          surface: '#1A2044',       // Raised panel
          border: 'rgba(139, 92, 246, 0.18)',
          borderBright: 'rgba(167, 139, 250, 0.45)',
          text: '#F1F4FF',
          textMuted: '#CBD5E1',     // High-contrast secondary text
        },
        // Cosmic Realms (Cyan for Math, Emerald for EVS, Amber for English, Violet for Magic)
        realm: {
          math: '#00F2FE',
          mathDark: '#0284C7',
          evs: '#10B981',
          evsDark: '#047857',
          english: '#F59E0B',
          englishDark: '#B45309',
          magic: '#8B5CF6',
          magicDark: '#6D28D9',
        },
        // Cohesive Dark Theme with Purple Identity & Warm Beige Patterns
        vaayana: {
          dark: '#563580',          // Deep purple for important actions & headers
          darkSurface: '#17151B',   // Dark charcoal card / panel
          darkElevated: '#1D1A24',  // Elevated dark charcoal container / pill
          darkBorder: '#2E263B',    // Subtle dark purple border
          darkMuted: '#CBD5E1',     // Secondary muted text (high contrast)
          soft: '#111114',          // Near-black section surface
          softSurface: '#17151B',   // Dark card surface
          softBorder: '#2E263B',    // Subtle purple-tinted border
          softMuted: '#1D1A24',     // Elevated dark surface
          lime: '#7950B8',          // Primary purple accent
          limeHover: '#8C63D0',     // Bright purple interactive hover
          limeDark: '#563580',      // Deep purple
          limeLight: '#1D1A24',     // Dark lavender-purple container
          limeGlow: 'rgba(121, 80, 184, 0.45)',
          textDark: '#EDE5F7',      // Primary main text on dark surfaces
          textDarkMuted: '#CBD5E1', // Secondary muted text (high contrast)
          textLight: '#EDE5F7',     // Main text
          textLightMuted: '#CBD5E1',// Secondary text
          // Deep Black & Warm Beige tokens
          blackBg: '#090909',
          blackSurface: '#111114',
          blackElevated: '#17151B',
          purple: '#7950B8',
          deepPurple: '#563580',
          softLavender: '#EDE5F7',
          warmBeige: '#F5F0E6',
          warmIvory: '#E8DDC8',
          sandBeige: '#D8CBB5',
          mutedGreen: '#8FAF91',
          softGreen: '#A8BFA5',
          deepGreen: '#728D73',
          tenderGreen: '#DCE8D8',
        },
        // Playful Child-Friendly Accents (Selective pops of colour on dark canvas)
        playful: {
          yellow: '#FFD166',
          coral: '#FF8066',
          sky: '#65C7F7',
          mint: '#72D6B0',
          pink: '#F5A6C8',
          orange: '#FFA552',
        },
        // Semantic status feedback (PRESERVED)
        feedback: {
          success: '#16A34A',
          error: '#EF4444',
          warning: '#F59E0B',
          info: '#3B82F6',
        },
        // True Navy tokens for deep classroom backgrounds
        navy: {
          700: '#1E293B',
          800: '#0F172A',
          900: '#0B1020',
          950: '#070A14',
        }
      },
      fontFamily: {
        sans: ['"Noto Sans Malayalam"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        malayalam: ['"Noto Sans Malayalam"', 'sans-serif'],
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.5)',
        'darkCard': '0 8px 24px -4px rgba(0, 0, 0, 0.6), 0 2px 6px -1px rgba(121, 80, 184, 0.1)',
        'lifted': '0 16px 32px -4px rgba(0, 0, 0, 0.7), 0 4px 10px -2px rgba(121, 80, 184, 0.15)',
        'limeGlow': '0 0 25px -2px rgba(121, 80, 184, 0.45)',
        'limeBorder': '0 0 0 2px #7950B8',
        'glow-math': '0 0 28px -4px rgba(0, 242, 254, 0.55)',
        'glow-evs': '0 0 28px -4px rgba(16, 185, 129, 0.55)',
        'glow-english': '0 0 28px -4px rgba(245, 158, 11, 0.55)',
        'glow-magic': '0 0 32px -4px rgba(139, 92, 246, 0.65)',
        'cosmic-card': '0 12px 36px -6px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.08)',
        'cosmic-hover': '0 20px 44px -8px rgba(0, 0, 0, 0.9), 0 0 24px -2px rgba(139, 92, 246, 0.25)',
      }
    },
  },
  plugins: [],
}
