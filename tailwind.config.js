/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // ou 'media' selon ton besoin
  theme: {
    extend: {
      colors: {
        navy: {
          400: '#1e3a5f',   // ajuste selon ta charte
          600: '#0f2b44',
          700: '#0a1e30',
          900: '#05101f',
        },
        accent: {
          DEFAULT: '#f0a500',   // couleur principale
          light: '#ffb82e',     // version plus claire
        },
        slate: {
          200: '#e2e8f0',
          400: '#94a3b8',
          500: '#64748b',
        },
      },
      boxShadow: {
        'accent-sm': '0 2px 8px rgba(240, 165, 0, 0.15)',
      },
      fontFamily: {
        mono: ['"Fira Code"', 'monospace'],
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}