import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sav: {
          bg: '#0A0A0A',
          surface: '#141414',
          'surface-2': '#1C1C1C',
          border: '#2A2A2A',
          gold: '#C8A04A',
          'gold-light': '#D4B86A',
          text: '#FFFFFF',
          'text-secondary': '#A0A0A0',
          'text-muted': '#606060',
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
