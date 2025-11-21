/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        'neon-purple': '#bf00ff',
        'deep-purple': '#2a0038',
        'off-white': '#f0f0f0',
        'void-black': '#000000',
        'ui-gray': '#111111',
      },
      fontFamily: {
        mono: ['VT323', 'monospace'],
        sans: ['Chakra Petch', 'sans-serif'],
        display: ['Syncopate', 'sans-serif'],
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(to right, #222 1px, transparent 1px), linear-gradient(to bottom, #222 1px, transparent 1px)",
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'marquee': 'marquee 15s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      }
    },
  },
  plugins: [],
}