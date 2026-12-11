import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // SAV GO Design System
        sav: {
          bg: '#0A0A0A',
          surface: '#141414',
          'surface-2': '#1E1E1E',
          border: '#2A2A2A',
          'border-2': '#3A3A3A',
          gold: '#C9A84C',
          'gold-light': '#D4AF37',
          'gold-dark': '#A88830',
          text: '#FFFFFF',
          'text-secondary': '#A0A0A0',
          'text-muted': '#6B6B6B',
        },
        // Statuts commande
        status: {
          created: '#6B7280',
          pending: '#F59E0B',
          accepted: '#3B82F6',
          pickup: '#8B5CF6',
          enroute: '#06B6D4',
          delivered: '#22C55E',
          failed: '#EF4444',
          cancelled: '#6B7280',
          disputed: '#F97316',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      animation: {
        'pulse-gold': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
