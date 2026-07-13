/** @type {import('tailwindcss').Config} */

// Builds a Tailwind color function backed by a CSS variable that stores
// space-separated RGB channels (e.g. "20 32 43"), so Tailwind's opacity
// modifiers (text-ink/70, bg-ink/5, etc.) keep working. The variable
// itself is redefined inside `.dark { ... }` in src/index.css, which is
// what makes dark mode apply everywhere these tokens are used — without
// touching a single component file.
function withOpacity(variableName) {
  return ({ opacityValue }) => {
    if (opacityValue !== undefined) return `rgb(var(${variableName}) / ${opacityValue})`;
    return `rgb(var(${variableName}))`;
  };
}

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // === MuunganoAI Design System — Color Palette ===
        // Inspired by Tanzania: the deep navy of night skies over the Union
        // Bridge, the teal of the Zanzibar channel, the gold of Kilimanjaro
        // at dawn, and the warm clay of the mainland's earth.
        //
        // Brand accents (union/zanzibar/kilimanjaro/clay/success/warning/
        // error) stay fixed between light and dark mode — they're chosen to
        // read clearly on both. Only the neutral tokens below (ink/muted/
        // ivory/surface) flip between themes, since those carry the actual
        // page background and body text.
        union: {
          DEFAULT: '#0A2E4D', // primary — trust, heritage, government
          50: '#EAF0F5',
          100: '#CBDAE6',
          200: '#9CB7CE',
          300: '#6D93B5',
          400: '#3E6F9D',
          500: '#0A2E4D',
          600: '#082744',
          700: '#061F38',
          800: '#04172B',
          900: '#020F1E',
        },
        zanzibar: {
          DEFAULT: '#0E6E6B', // secondary — ocean, spice islands, growth
          50: '#E4F4F3',
          100: '#BEE3E1',
          200: '#94D0CD',
          300: '#69BDB8',
          400: '#3EA9A3',
          500: '#0E6E6B',
          600: '#0C5D5A',
          700: '#094B49',
          800: '#073938',
          900: '#042726',
        },
        kilimanjaro: {
          DEFAULT: '#E3A83B', // accent — gold, achievement, sunrise
          50: '#FDF5E7',
          100: '#FAE7C3',
          200: '#F6D89C',
          300: '#F2C975',
          400: '#EDB958',
          500: '#E3A83B',
          600: '#C48C28',
          700: '#976A1F',
          800: '#6A4A15',
          900: '#3D2A0C',
        },
        clay: {
          DEFAULT: '#B4472A', // reserved — warm error / warning-adjacent tone
        },
        // Theme-aware neutrals — see src/index.css for the light/dark
        // variable values.
        ink: {
          DEFAULT: withOpacity('--color-ink-rgb'),
          soft: withOpacity('--color-ink-soft-rgb'),
        },
        muted: withOpacity('--color-muted-rgb'),
        ivory: withOpacity('--color-ivory-rgb'),
        surface: withOpacity('--color-surface-rgb'),
        success: '#2F8F5B',
        warning: '#E3A83B',
        error: '#B4472A',
      },
      fontFamily: {
        // Display face: Fraunces — a warm, editorial serif with real
        // character, used sparingly for headlines only.
        display: ['"Fraunces"', 'Georgia', 'serif'],
        // Body face: Manrope — clean, modern, highly legible geometric sans.
        body: ['"Manrope"', 'system-ui', 'sans-serif'],
        // Utility face: IBM Plex Mono — for stats, dates, timeline markers,
        // and anything that reads as "data".
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'heading-xl': ['clamp(2.75rem, 6vw, 5.5rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        'heading-l': ['clamp(2rem, 4vw, 3.25rem)', { lineHeight: '1.08', letterSpacing: '-0.015em' }],
        'heading-m': ['clamp(1.5rem, 2.5vw, 2.125rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        body: ['1.0625rem', { lineHeight: '1.65' }],
        caption: ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.01em' }],
        quote: ['clamp(1.25rem, 2vw, 1.75rem)', { lineHeight: '1.5' }],
        'timeline-title': ['1.375rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'timeline-desc': ['0.9375rem', { lineHeight: '1.6' }],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
        'section-y': 'clamp(4rem, 10vw, 8rem)',
      },
      maxWidth: {
        container: '1280px',
        prose: '65ch',
      },
      borderRadius: {
        sm: '0.5rem',
        DEFAULT: '0.875rem',
        lg: '1.25rem',
        xl: '1.75rem',
        '2xl': '2.5rem',
      },
      boxShadow: {
        soft: '0 2px 8px rgba(10, 46, 77, 0.06)',
        card: '0 8px 30px rgba(10, 46, 77, 0.08)',
        raised: '0 20px 60px rgba(10, 46, 77, 0.14)',
        glow: '0 0 40px rgba(227, 168, 59, 0.25)',
      },
      backdropBlur: {
        glass: '16px',
      },
      transitionTimingFunction: {
        signature: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        400: '400ms',
        600: '600ms',
      },
      keyframes: {
        'seam-dash': {
          to: { strokeDashoffset: '-40' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        seam: 'seam-dash 3s linear infinite',
        'fade-up': 'fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
