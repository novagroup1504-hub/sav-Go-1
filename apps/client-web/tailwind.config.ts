import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sav: {
          bg: '#FFFFFF',
          surface: '#F7F7F7',
          'surface-2': '#F0F0F0',
          border: '#EBEBEB',
          gold: '#B8860B',
          'gold-light': '#D4A017',
          text: '#1A1A1A',
          'text-secondary': '#555555',
          'text-muted': '#999999',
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
