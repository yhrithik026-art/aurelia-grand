import type { Config } from 'tailwindcss';

/**
 * AURELIA GRAND — design tokens
 * Palette: Warm Ivory, Champagne Gold, Deep Charcoal, Soft Beige, Pure White
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F7F4EE',
        gold: {
          DEFAULT: '#C6A66B',
          dark: '#A98850',
          light: '#DCC292',
        },
        charcoal: {
          DEFAULT: '#242424',
          soft: '#3D3B38',
        },
        beige: '#E9E2D7',
        white: '#FFFFFF',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.28em',
      },
      boxShadow: {
        card: '0 20px 45px -20px rgba(36, 36, 36, 0.25)',
        bar: '0 24px 60px -24px rgba(36, 36, 36, 0.35)',
      },
      keyframes: {
        kenburns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'none' },
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(8px)' },
        },
      },
      animation: {
        kenburns: 'kenburns 14s ease-out forwards',
        fadeIn: 'fadeIn 0.6s ease-out both',
        bounceSoft: 'bounceSoft 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
