import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0b1f3a', light: '#132d54' },
        gold: { DEFAULT: '#c9a227', soft: '#e8d48b' },
      },
    },
  },
  plugins: [],
};
export default config;
