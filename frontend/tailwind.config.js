/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#ffffff', surface: '#eceeef', border: '#d2d5d7', line: '#d2d5d7',
        card: '#ffffff', accent: '#b83a24', ink: '#18191b',
        muted: '#4f5358', caption: '#5e6369', faint: '#5e6369',
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        head: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
