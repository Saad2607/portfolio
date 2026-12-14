/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Manrope', 'sans-serif'],
        display: ['Manrope', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        script: ['Caveat', 'cursive'],
      },
      colors: {
        void: '#070916',
        panel: '#0D1020',
        card: '#121629',
        accentPurple: '#853BFF',
        accentBlue: '#258BFF',
        mutedText: '#A7AEC4',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'float-slow': 'float 7.5s ease-in-out 1s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      boxShadow: {
        'purple-glow': '0 0 35px -5px rgba(133, 59, 255, 0.45)',
        'blue-glow': '0 0 35px -5px rgba(37, 139, 255, 0.35)',
        'card-dark': '0 16px 40px -12px rgba(0, 0, 0, 0.65)',
      },
    },
  },
  plugins: [],
};
