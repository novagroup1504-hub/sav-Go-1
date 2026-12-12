import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sav: {
          bg: '#F5F5F5',
          surface: '#FFFFFF',
          'surface-2': '#EBEBEB',
          border: '#E0E0E0',
          gold: '#B8860B',
          'gold-light': '#D4A017',
          text: '#1A1A1A',
          'text-secondary': '#555555',
          'text-muted': '#888888',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      screens: {
        xs: '375px',
      },
    },
  },
  plugins: [],
};

export default config;
