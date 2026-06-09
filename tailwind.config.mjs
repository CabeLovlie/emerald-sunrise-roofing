/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'esr-bg': '#0d0d0d',
        'esr-surface': '#141414',
        'esr-surface-alt': '#1a1a1a',
        'esr-green': '#2a6e2a',
        'esr-green-light': '#3d9e3d',
        'esr-green-dim': '#1e4f1e',
        'esr-gray-light': '#e5e5e5',
        'esr-gray-mid': '#a3a3a3',
        'esr-gray-dark': '#404040',
        'esr-gold': '#c8a44a',
      },
      fontFamily: {
        display: ['Oswald', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
