/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        emeraldDeep: {
          950: '#04120c',
          900: '#071d14',
          850: '#0a2a1c',
          800: '#0f3825',
        },
        neon: {
          DEFAULT: '#22c55e',
          light: '#4ade80',
        },
        gold: {
          DEFAULT: '#facc15',
          light: '#fde047',
          dark: '#eab308',
        },
      },
      boxShadow: {
        'glow-green': '0 0 30px -5px rgba(34, 197, 94, 0.25)',
        'glow-gold': '0 0 32px -4px rgba(250, 204, 21, 0.35)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.45)',
      },
      keyframes: {
        shine: {
          '0%': { transform: 'translateX(-150%) skewX(-20deg)' },
          '100%': { transform: 'translateX(250%) skewX(-20deg)' },
        },
      },
      animation: {
        shine: 'shine 3.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
