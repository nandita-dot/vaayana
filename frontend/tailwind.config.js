/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Consolidated Warm Chalkboard & Storybook Studio Tokens
        studio: {
          canvas: '#111114',        // Matte charcoal shell background
          surface: '#18171D',       // Cards, header bar, panels
          elevated: '#211F28',      // Inputs, tabs, hovered charcoal controls
          border: '#2E2A38',        // Crisp 1px charcoal border
          borderStrong: '#453F54',  // Emphasized border on focus/hover
          text: '#EDE5F7',          // Primary warm light text on charcoal
          muted: '#BDB4CC',         // High-contrast secondary text on charcoal
          paper: '#F5F0E6',         // Warm beige paper surface for reading & learning cards
          paperWarm: '#EFE6D5',     // Nested warm paper strip / table header
          paperBorder: '#D8CBB5',   // Tactile paper divider & card outline
          ink: '#1B1922',           // Deep charcoal ink on warm paper
          inkMuted: '#524B63',      // Muted ink on warm paper
        },
        // Primary Purple Identity & Supporting Classroom Accents
        brand: {
          DEFAULT: '#7950B8',
          hover: '#8B62CC',
          deep: '#563580',
          tint: '#261D35',
          soft: '#EDE5F7',
        },
        classroom: {
          yellow: '#FFD166',
          yellowSoft: '#FFF3D1',
          yellowInk: '#5C4308',
          coral: '#FF8066',
          coralSoft: '#FFE3DD',
          coralInk: '#6B2416',
          sky: '#65C7F7',
          skySoft: '#DFF3FD',
          skyInk: '#0D4363',
          mint: '#72D6B0',
          mintSoft: '#DFF7ED',
          mintInk: '#124D37',
        },
        // Semantic feedback colors
        feedback: {
          success: '#72D6B0',
          error: '#FF8066',
          warning: '#FFD166',
          info: '#65C7F7',
        },
        // Legacy aliases preserved for incremental phase migration (Phases B-F)
        universe: {
          void: '#111114',
          navy: '#18171D',
          indigo: '#18171D',
          elevated: '#211F28',
          surface: '#211F28',
          border: '#2E2A38',
          borderBright: '#7950B8',
          text: '#EDE5F7',
          textMuted: '#BDB4CC',
        },
        realm: {
          math: '#65C7F7',
          mathDark: '#0D4363',
          evs: '#72D6B0',
          evsDark: '#124D37',
          english: '#FFD166',
          englishDark: '#5C4308',
          magic: '#7950B8',
          magicDark: '#563580',
        },
        vaayana: {
          dark: '#563580',
          darkSurface: '#18171D',
          darkElevated: '#211F28',
          darkBorder: '#2E2A38',
          darkMuted: '#BDB4CC',
          soft: '#111114',
          softSurface: '#18171D',
          softBorder: '#2E2A38',
          softMuted: '#211F28',
          lime: '#7950B8',
          limeHover: '#8B62CC',
          limeDark: '#563580',
          limeLight: '#211F28',
          limeGlow: 'rgba(121, 80, 184, 0.3)',
          textDark: '#EDE5F7',
          textDarkMuted: '#BDB4CC',
          textLight: '#EDE5F7',
          textLightMuted: '#BDB4CC',
          blackBg: '#111114',
          blackSurface: '#18171D',
          blackElevated: '#211F28',
          purple: '#7950B8',
          deepPurple: '#563580',
          softLavender: '#EDE5F7',
          warmBeige: '#F5F0E6',
          warmIvory: '#EFE6D5',
          sandBeige: '#D8CBB5',
          mutedGreen: '#72D6B0',
          softGreen: '#A8BFA5',
          deepGreen: '#124D37',
          tenderGreen: '#DFF7ED',
        },
        playful: {
          yellow: '#FFD166',
          coral: '#FF8066',
          sky: '#65C7F7',
          mint: '#72D6B0',
          pink: '#F5A6C8',
          orange: '#FFA552',
        },
        navy: {
          700: '#2E2A38',
          800: '#211F28',
          900: '#18171D',
          950: '#111114',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Malayalam"', 'system-ui', '-apple-system', 'sans-serif'],
        reading: ['"Lora"', '"Noto Sans Malayalam"', 'Georgia', 'serif'],
        serif: ['"Lora"', '"Noto Sans Malayalam"', 'Georgia', 'serif'],
        malayalam: ['"Noto Sans Malayalam"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      borderRadius: {
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.25rem',
        '4xl': '1.5rem',
      },
      boxShadow: {
        'soft': '0 2px 10px -2px rgba(0, 0, 0, 0.35)',
        'paper': '0 4px 16px -4px rgba(0, 0, 0, 0.28)',
        'darkCard': '0 4px 16px -4px rgba(0, 0, 0, 0.4)',
        'lifted': '0 10px 24px -6px rgba(0, 0, 0, 0.48)',
        'card': '0 2px 12px -2px rgba(0, 0, 0, 0.32)',
        'limeGlow': '0 0 0 2px rgba(121, 80, 184, 0.35)',
        'limeBorder': '0 0 0 2px #7950B8',
        'cosmic-card': '0 4px 16px -4px rgba(0, 0, 0, 0.45)',
        'cosmic-hover': '0 10px 24px -6px rgba(0, 0, 0, 0.55)',
      }
    },
  },
  plugins: [],
}
