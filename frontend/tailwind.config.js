/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#e2e1e1',
        surface: '#d7d6d6',
        border: 'rgba(8, 9, 18, 0.16)',
        line: 'rgba(8, 9, 18, 0.16)',
        card: '#ffffff',
        accent: '#2a4093',
        cobalt: '#2a4093',
        ink: '#080912',
        muted: '#3f4350',
        caption: '#525666',
        faint: '#525666',
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        head: ['Syne', 'DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
