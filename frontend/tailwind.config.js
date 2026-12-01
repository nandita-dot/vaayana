/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Editorial Storybook & Projector System
        forest: {
          DEFAULT: '#172D2A',       // Deep forest green primary canvas
          surface: '#203B35',       // Dark green card / container surface
          elevated: '#264740',      // Hovered forest container
          border: '#31544C',        // Crisp forest hairline border
        },
        charcoal: {
          DEFAULT: '#20252C',       // Navigation, studio & structural slate
          surface: '#2B323B',       // Elevated charcoal panel / control
          border: '#3D4652',        // Crisp slate border
        },
        ivory: {
          DEFAULT: '#F4EEDC',       // Warm ivory primary light ink & paper surface
          warm: '#EAE2CC',          // Nested warm paper inset
          border: '#CFC6B0',        // Tactile paper divider
          ink: '#172D2A',           // High-contrast ink on warm paper
          inkMuted: '#4A5954',      // Secondary ink on warm paper
        },
        studio: {
          canvas: '#172D2A',
          surface: '#203B35',
          elevated: '#2B323B',
          border: '#31544C',
          borderStrong: '#4A6E65',
          text: '#F4EEDC',
          muted: '#C5C9C3',
          paper: '#F4EEDC',
          paperWarm: '#EAE2CC',
          paperBorder: '#CFC6B0',
          ink: '#172D2A',
          inkMuted: '#4A5954',
        },
        brand: {
          DEFAULT: '#B9A4E8',       // Soft lavender accent
          hover: '#C8B6F0',
          deep: '#4D3C7A',
          tint: '#2D2742',
          soft: '#F4EEDC',
        },
        classroom: {
          yellow: '#EBCB78',        // Warm yellow (English / emphasis)
          yellowSoft: '#FAF1D6',
          yellowInk: '#4A3809',
          coral: '#E99A83',         // Muted coral (Maths / warm interactive cue)
          coralSoft: '#FBE6DF',
          coralInk: '#592316',
          mint: '#9BC9AE',          // Muted mint (EVS / success / audio)
          mintSoft: '#E2F1E8',
          mintInk: '#143326',
          lavender: '#B9A4E8',      // Soft lavender (Primary highlight / phonics)
          lavenderSoft: '#EFEAF9',
          lavenderInk: '#2B1F4E',
          sky: '#9BC9AE',
          skySoft: '#E2F1E8',
          skyInk: '#143326',
        },
        feedback: {
          success: '#9BC9AE',
          error: '#E99A83',
          warning: '#EBCB78',
          info: '#B9A4E8',
        },
        // Harmonized legacy tokens (Phases C-F compatibility)
        universe: {
          void: '#172D2A',
          navy: '#20252C',
          indigo: '#203B35',
          elevated: '#2B323B',
          surface: '#2B323B',
          border: '#31544C',
          borderBright: '#B9A4E8',
          text: '#F4EEDC',
          textMuted: '#C5C9C3',
        },
        realm: {
          math: '#E99A83',
          mathDark: '#592316',
          evs: '#9BC9AE',
          evsDark: '#143326',
          english: '#EBCB78',
          englishDark: '#4A3809',
          magic: '#B9A4E8',
          magicDark: '#2B1F4E',
        },
        vaayana: {
          dark: '#2B323B',
          darkSurface: '#203B35',
          darkElevated: '#2B323B',
          darkBorder: '#31544C',
          darkMuted: '#C5C9C3',
          soft: '#172D2A',
          softSurface: '#203B35',
          softBorder: '#31544C',
          softMuted: '#2B323B',
          lime: '#B9A4E8',
          limeHover: '#C8B6F0',
          limeDark: '#2B1F4E',
          limeLight: '#2B323B',
          limeGlow: 'rgba(185, 164, 232, 0.25)',
          textDark: '#F4EEDC',
          textDarkMuted: '#C5C9C3',
          textLight: '#F4EEDC',
          textLightMuted: '#C5C9C3',
          blackBg: '#172D2A',
          blackSurface: '#20252C',
          blackElevated: '#2B323B',
          purple: '#B9A4E8',
          deepPurple: '#2B1F4E',
          softLavender: '#F4EEDC',
          warmBeige: '#F4EEDC',
          warmIvory: '#EAE2CC',
          sandBeige: '#CFC6B0',
          mutedGreen: '#9BC9AE',
          softGreen: '#9BC9AE',
          deepGreen: '#172D2A',
          tenderGreen: '#E2F1E8',
        },
        playful: {
          yellow: '#EBCB78',
          coral: '#E99A83',
          sky: '#9BC9AE',
          mint: '#9BC9AE',
          pink: '#B9A4E8',
          orange: '#E99A83',
        },
        navy: {
          700: '#31544C',
          800: '#2B323B',
          900: '#203B35',
          950: '#172D2A',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Malayalam"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Lora"', '"Noto Sans Malayalam"', 'Georgia', 'serif'],
        reading: ['"Lora"', '"Noto Sans Malayalam"', 'Georgia', 'serif'],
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
        'soft': '0 2px 10px -2px rgba(10, 20, 18, 0.3)',
        'paper': '0 6px 20px -6px rgba(10, 20, 18, 0.32)',
        'darkCard': '0 4px 16px -4px rgba(10, 20, 18, 0.35)',
        'lifted': '0 10px 24px -6px rgba(10, 20, 18, 0.42)',
        'card': '0 2px 12px -2px rgba(10, 20, 18, 0.28)',
        'limeGlow': '0 0 0 2px rgba(185, 164, 232, 0.35)',
        'limeBorder': '0 0 0 2px #B9A4E8',
        'cosmic-card': '0 4px 16px -4px rgba(10, 20, 18, 0.38)',
        'cosmic-hover': '0 10px 24px -6px rgba(10, 20, 18, 0.48)',
      }
    },
  },
  plugins: [],
}
