import type { Config } from 'tailwindcss';

/** A colour read from a CSS variable holding "R G B", so Tailwind's /opacity modifiers still work. */
const v = (name: string) => `rgb(var(${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Colours come from CSS variables (see globals.css) so one component can be
        // themed per audience: :root keeps the original dark look (media, gateway),
        // .theme-client is the light software look for business owners and
        // .theme-dev is the dark software look for developers.
        glg: {
          bg: {
            DEFAULT: v('--glg-bg'),
            elevated: v('--glg-bg-elevated'),
            subtle: v('--glg-bg-subtle'),
            border: 'var(--glg-bg-border)',
          },
          emerald: {
            DEFAULT: v('--glg-emerald'),
            glow: v('--glg-emerald-glow'),
            dark: v('--glg-emerald-dark'),
            accent: v('--glg-emerald-accent'),
          },
          gold: {
            DEFAULT: v('--glg-gold'),
            bright: v('--glg-gold-bright'),
            champagne: v('--glg-gold-champagne'),
            dark: v('--glg-gold-dark'),
            glow: 'var(--glg-gold-glow)',
          },
          text: {
            primary: v('--glg-text-primary'),
            secondary: v('--glg-text-secondary'),
            muted: v('--glg-text-muted'),
            gold: v('--glg-text-gold'),
          },
          green: {
            DEFAULT: v('--glg-emerald'),
            light: v('--glg-emerald-accent'),
            dark: v('--glg-emerald-dark'),
          },
          // Text that sits on an emerald or gold button.
          onaccent: v('--glg-onaccent'),
          // Hairlines and faint fills that follow the theme (light lines on dark, dark lines on light).
          line: v('--glg-line'),
          paper: v('--glg-bg'),
          ink: v('--glg-text-primary'),
        },
        atelier: {
          bg: '#faf8f5',            // Luminous Warm Alabaster Canvas
          card: '#ffffff',          // Crisp Gallery White Card
          surface: '#ffffff',       // Elevated Pure White Surface
          subtle: '#f3efe8',        // Soft Warm Paper Surface
          border: 'rgba(184, 144, 71, 0.2)', // Delicate Champagne Gold Border
          text: {
            primary: '#121115',     // Deep Studio Onyx Charcoal
            secondary: '#4b4754',   // Slate Charcoal
            muted: '#787280',       // Muted Editorial Ash
          },
          champagne: {
            DEFAULT: '#b89047',     // Rich Atelier Gold
            bright: '#c59b3f',      // Warm Champagne Foil
            muted: '#9e7526',       // Antique Bronze
            dark: '#6e4f13',        // Deep Gold Ink
            soft: '#f7f1e6',        // Soft Gold Tint
          },
          ivory: '#ffffff',
          ash: '#787280',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.05em',
        subtle: '-0.02em',
        eyebrow: '0.2em',
      },
      boxShadow: {
        editorial: 'var(--glg-shadow)',
        'editorial-hover': 'var(--glg-shadow-hover)',
        'gold-glow': 'var(--glg-shadow-gold)',
        'emerald-glow': 'var(--glg-shadow-emerald)',
        soft: '0 1px 2px rgb(var(--glg-shadow-ink) / 0.06), 0 8px 24px -12px rgb(var(--glg-shadow-ink) / 0.18)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-33.33%)' },
        },
      },
      animation: {
        marquee: 'marquee 35s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
